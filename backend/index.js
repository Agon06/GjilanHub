import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import multer from 'multer'
import path from 'path'
import fs from 'fs'
import crypto from 'crypto'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import nodemailer from 'nodemailer'
import { fileURLToPath } from 'url'

dotenv.config()

const app = express()
const port = process.env.PORT || 4000
let dbReady = false

app.use(cors())
app.use(express.json({ limit: '2mb' }))

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const uploadsDir = path.join(__dirname, 'uploads')
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true })
}
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname || '')
    const name = `${Date.now()}-${Math.round(Math.random() * 1e6)}${ext}`
    cb(null, name)
  },
})
const upload = multer({ storage })

app.use('/uploads', express.static(uploadsDir))

const mongoUri = process.env.MONGO_URI
if (!mongoUri) {
  console.error('Missing MONGO_URI in .env')
  process.exit(1)
}
const jwtSecret = process.env.JWT_SECRET || 'gjilanhub_secret_dev'
const appUrl = (process.env.APP_URL || 'http://localhost:5173').replace(/\/$/, '')
const adminEmails = new Set(
  String(process.env.ADMIN_EMAILS || '')
    .split(',')
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean),
)
const bootstrapAdminEmail = String(process.env.BOOTSTRAP_ADMIN_EMAIL || '')
  .trim()
  .toLowerCase()
const bootstrapAdminPassword = String(process.env.BOOTSTRAP_ADMIN_PASSWORD || '').trim()
const maxFailedLoginAttempts = 5
const loginLockDurationMs = 15 * 60 * 1000
const authRequestWindowMs = 15 * 60 * 1000
const maxAuthRequestsPerWindow = 10

mongoose.set('bufferCommands', false)

mongoose.connection.on('connected', () => {
  dbReady = true
  console.log('MongoDB connected')
})

mongoose.connection.on('disconnected', () => {
  dbReady = false
  console.warn('MongoDB disconnected')
})

mongoose.connection.on('error', (error) => {
  dbReady = false
  console.error('MongoDB error:', error.message)
})

const settingsSchema = new mongoose.Schema(
  {
    key: { type: String, unique: true },
    aboutText: String,
    sponsorAds: [String],
    customNews: [
      {
        title: String,
        date: String,
        url: String,
      },
    ],
  },
  { timestamps: true },
)

const Settings = mongoose.model('Settings', settingsSchema)

const postSchema = new mongoose.Schema(
  {
    title: String,
    category: String,
    location: String,
    content: String,
    price: Number,
    authorEmail: String,
    contactPhone: String,
    whatsappNumber: String,
    viberNumber: String,
    facebookUrl: String,
    instagramUrl: String,
    websiteUrl: String,
    documentUrl: String,
    images: [String],
    status: { type: String, default: 'pending' },
    moderationNote: String,
    reviewedBy: String,
    reviewedAt: Date,
    reportCount: { type: Number, default: 0 },
  },
  { timestamps: true },
)
const Post = mongoose.model('Post', postSchema)

const reportSchema = new mongoose.Schema(
  {
    postId: { type: mongoose.Schema.Types.ObjectId, ref: 'Post' },
    reason: String,
    status: { type: String, default: 'open' },
    reporterEmail: String,
    reporterKey: String,
    reporterSource: {
      type: String,
      enum: ['user', 'ip'],
      default: 'ip',
    },
  },
  { timestamps: true },
)
const Report = mongoose.model('Report', reportSchema)

const adSchema = new mongoose.Schema(
  {
    text: String,
    imageUrl: String,
    contactName: String,
    businessName: String,
    email: String,
    phone: String,
    adType: {
      type: String,
      enum: ['ditore', 'mujore', 'gjashtemujore', 'vjetore'],
      default: 'ditore',
    },
    paymentAmount: Number,
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid'],
      default: 'pending',
    },
    cardBrand: String,
    cardLast4: String,
    billingCountry: String,
    active: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
    campaignStart: Date,
    campaignEnd: Date,
  },
  { timestamps: true },
)
const Ad = mongoose.model('Ad', adSchema)

const userSchema = new mongoose.Schema(
  {
    firstName: String,
    lastName: String,
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: String,
    avatarUrl: String,
    role: {
      type: String,
      enum: ['user', 'moderator', 'admin'],
      default: 'user',
    },
    banned: {
      type: Boolean,
      default: false,
    },
    emailVerified: {
      type: Boolean,
      default: false,
    },
    emailVerificationTokenHash: String,
    emailVerificationExpiresAt: Date,
    emailVerifiedAt: Date,
    failedLoginAttempts: {
      type: Number,
      default: 0,
    },
    lockUntil: Date,
    alertPreferences: [
      {
        category: String,
        city: String,
        keyword: String,
        minPrice: Number,
        maxPrice: Number,
        active: { type: Boolean, default: true },
      },
    ],
  },
  { timestamps: true },
)
const User = mongoose.model('User', userSchema)

const auditLogSchema = new mongoose.Schema(
  {
    actorEmail: String,
    actorRole: String,
    action: String,
    targetType: String,
    targetId: String,
    targetLabel: String,
    details: String,
  },
  { timestamps: true },
)
const AuditLog = mongoose.model('AuditLog', auditLogSchema)

const notificationSchema = new mongoose.Schema(
  {
    userEmail: String,
    type: String,
    title: String,
    message: String,
    relatedPostId: { type: mongoose.Schema.Types.ObjectId, ref: 'Post' },
    read: { type: Boolean, default: false },
  },
  { timestamps: true },
)
const Notification = mongoose.model('Notification', notificationSchema)

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const escapeRegex = (value) => String(value || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const normalizeOptionalText = (value) => {
  const trimmed = String(value || '').trim()
  return trimmed || undefined
}

const normalizeOptionalUrl = (value) => {
  const trimmed = String(value || '').trim()
  if (!trimmed) return undefined
  if (/^https?:\/\//i.test(trimmed)) return trimmed
  return `https://${trimmed}`
}

const getRoleForEmail = (email) =>
  adminEmails.has(String(email || '').trim().toLowerCase()) ? 'admin' : 'user'

const isStrongPassword = (password) =>
  typeof password === 'string' &&
  password.length >= 8 &&
  /[a-z]/.test(password) &&
  /[A-Z]/.test(password) &&
  /\d/.test(password)

const ensureBootstrapAdmin = async () => {
  if (!bootstrapAdminEmail || !bootstrapAdminPassword) return
  if (!adminEmails.has(bootstrapAdminEmail)) {
    console.warn(
      `Skipping bootstrap admin for ${bootstrapAdminEmail} because it is not included in ADMIN_EMAILS`,
    )
    return
  }

  const passwordHash = await bcrypt.hash(bootstrapAdminPassword, 10)
  const existingAdmin = await User.findOne({ email: bootstrapAdminEmail })

  if (!existingAdmin) {
    await User.create({
      firstName: 'Admin',
      lastName: 'Local',
      email: bootstrapAdminEmail,
      passwordHash,
      role: 'admin',
      emailVerified: true,
      emailVerifiedAt: new Date(),
    })
    console.log(`Bootstrap admin created for ${bootstrapAdminEmail}`)
    return
  }

  existingAdmin.passwordHash = passwordHash
  existingAdmin.role = 'admin'
  existingAdmin.emailVerified = true
  existingAdmin.emailVerifiedAt = existingAdmin.emailVerifiedAt || new Date()
  existingAdmin.banned = false
  existingAdmin.lockUntil = undefined
  existingAdmin.failedLoginAttempts = 0
  await existingAdmin.save()
  console.log(`Bootstrap admin refreshed for ${bootstrapAdminEmail}`)
}

const createVerificationToken = () => {
  const plainToken = crypto.randomBytes(32).toString('hex')
  const tokenHash = crypto.createHash('sha256').update(plainToken).digest('hex')
  return { plainToken, tokenHash }
}

const createMailTransport = () => {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return null
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })
}

const mailTransport = createMailTransport()
const mailFrom = process.env.SMTP_FROM || process.env.SMTP_USER || 'no-reply@gjilanhub.local'

const sendVerificationEmail = async ({ email, firstName, token }) => {
  const verificationUrl = `${appUrl}/verify-email?token=${encodeURIComponent(token)}`

  if (!mailTransport) {
    console.log(`Verification link for ${email}: ${verificationUrl}`)
    return {
      delivered: false,
      verificationUrl,
    }
  }

  await mailTransport.sendMail({
    from: mailFrom,
    to: email,
    subject: 'Verifiko llogarine tende ne GjilanHub',
    text: [
      `Pershendetje ${firstName || ''},`,
      '',
      'Faleminderit qe u regjistruat ne GjilanHub.',
      'Kliko linkun me poshte per ta aprovuar email-in dhe aktivizuar llogarine:',
      verificationUrl,
      '',
      'Ky link skadon pas 24 oresh.',
    ].join('\n'),
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">
        <h2>Mirë se erdhe në GjilanHub</h2>
        <p>Përshëndetje ${firstName || ''},</p>
        <p>Faleminderit që u regjistruat. Për të aktivizuar llogarinë, aprovo email-in nga butoni më poshtë.</p>
        <p style="margin: 24px 0;">
          <a href="${verificationUrl}" style="background:#111827;color:#ffffff;padding:12px 18px;border-radius:999px;text-decoration:none;font-weight:600;">
            Aprovo email-in
          </a>
        </p>
        <p>Nëse butoni nuk hapet, përdor këtë link:</p>
        <p><a href="${verificationUrl}">${verificationUrl}</a></p>
        <p>Ky link skadon pas 24 orësh.</p>
      </div>
    `,
  })

  return {
    delivered: true,
    verificationUrl,
  }
}

const buildAuthUser = (user) => ({
  id: user._id,
  firstName: user.firstName,
  lastName: user.lastName,
  email: user.email,
  avatarUrl: user.avatarUrl,
  role: user.role,
  banned: Boolean(user.banned),
  emailVerified: Boolean(user.emailVerified),
  alertPreferences: Array.isArray(user.alertPreferences) ? user.alertPreferences : [],
})

const createAuditLog = async ({
  actor,
  action,
  targetType,
  targetId,
  targetLabel,
  details,
}) => {
  if (!dbReady) return null
  return AuditLog.create({
    actorEmail: actor?.email || 'system',
    actorRole: actor?.role || 'system',
    action,
    targetType,
    targetId: String(targetId || ''),
    targetLabel: targetLabel || '',
    details: details || '',
  })
}

const createNotification = async ({
  userEmail,
  type,
  title,
  message,
  relatedPostId,
}) => {
  if (!dbReady || !userEmail) return null
  return Notification.create({
    userEmail: String(userEmail).trim().toLowerCase(),
    type: type || 'info',
    title: title || 'Njoftim',
    message: message || '',
    relatedPostId,
  })
}

const notifyInterestedUsersForPost = async (post, excludedEmail) => {
  if (!dbReady || !post) return

  const interestedUsers = await User.find({
    emailVerified: true,
    banned: { $ne: true },
    email: { $nin: [excludedEmail].filter(Boolean) },
  }).select('email alertPreferences')

  await Promise.all(
    interestedUsers.flatMap((targetUser) =>
      (targetUser.alertPreferences || [])
        .filter((alert) => doesAlertMatchPost(alert, post))
        .slice(0, 1)
        .map(() =>
          createNotification({
            userEmail: targetUser.email,
            type: 'interest_match',
            title: 'Postim i ri qe mund te te interesoje',
            message: `${post.title} u publikua ne ${post.category}${post.price != null ? ` • ${post.price} €` : ''}.`,
            relatedPostId: post._id,
          }),
        ),
    ),
  )
}

const normalizeText = (value) => String(value || '').trim().toLowerCase()

const doesAlertMatchPost = (alert, post) => {
  if (!alert?.active) return false
  const normalizedCategory = normalizeText(alert.category)
  const normalizedCity = normalizeText(alert.city)
  const normalizedKeyword = normalizeText(alert.keyword)
  const haystack = `${post.title || ''} ${post.content || ''}`.toLowerCase()
  const hasPriceRange =
    (alert.minPrice != null && alert.minPrice !== '') ||
    (alert.maxPrice != null && alert.maxPrice !== '')

  if (normalizedCategory && normalizedCategory !== normalizeText(post.category)) {
    return false
  }
  if (normalizedCity && normalizedCity !== normalizeText(post.location)) {
    return false
  }
  if (normalizedKeyword && !haystack.includes(normalizedKeyword)) {
    return false
  }
  if (hasPriceRange && post.price == null) {
    return false
  }
  if (alert.minPrice != null && alert.minPrice !== '' && post.price != null) {
    if (Number(post.price) < Number(alert.minPrice)) return false
  }
  if (alert.maxPrice != null && alert.maxPrice !== '' && post.price != null) {
    if (Number(post.price) > Number(alert.maxPrice)) return false
  }
  return Boolean(
    normalizedCategory ||
      normalizedCity ||
      normalizedKeyword ||
      alert.minPrice != null ||
      alert.maxPrice != null,
  )
}

const authRateLimitStore = new Map()
const reportRateLimitStore = new Map()

const getClientIp = (req) =>
  String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || req.ip || 'unknown')
    .split(',')[0]
    .trim()

const authRateLimit = (action) => (req, res, next) => {
  const key = `${action}:${getClientIp(req)}`
  const now = Date.now()
  const entry = authRateLimitStore.get(key)

  if (!entry || entry.expiresAt <= now) {
    authRateLimitStore.set(key, {
      count: 1,
      expiresAt: now + authRequestWindowMs,
    })
    return next()
  }

  if (entry.count >= maxAuthRequestsPerWindow) {
    return res.status(429).json({ error: 'too_many_requests' })
  }

  entry.count += 1
  authRateLimitStore.set(key, entry)
  next()
}

const reportRequestWindowMs = 60 * 60 * 1000
const maxReportsPerWindow = 5

const reportRateLimit = (reporterKey) => {
  if (!reporterKey) return false

  const key = `report:${reporterKey}`
  const now = Date.now()
  const entry = reportRateLimitStore.get(key)

  if (!entry || entry.expiresAt <= now) {
    reportRateLimitStore.set(key, {
      count: 1,
      expiresAt: now + reportRequestWindowMs,
    })
    return false
  }

  if (entry.count >= maxReportsPerWindow) {
    return true
  }

  entry.count += 1
  reportRateLimitStore.set(key, entry)
  return false
}

const getTokenFromRequest = (req) => {
  const header = req.headers.authorization || ''
  if (!header.startsWith('Bearer ')) return null
  return header.slice('Bearer '.length).trim()
}

const getOptionalUserFromRequest = async (req) => {
  const token = getTokenFromRequest(req)
  if (!token) return null

  try {
    const payload = jwt.verify(token, jwtSecret)
    const user = await User.findById(payload.userId)
    if (!user || user.banned) return null
    return user
  } catch {
    return null
  }
}

const requireAuth = async (req, res, next) => {
  if (!ensureDb(res)) return
  const token = getTokenFromRequest(req)
  if (!token) {
    return res.status(401).json({ error: 'missing_token' })
  }

  try {
    const payload = jwt.verify(token, jwtSecret)
    const user = await User.findById(payload.userId)
    if (!user) {
      return res.status(401).json({ error: 'invalid_token' })
    }
    if (user.banned) {
      return res.status(403).json({ error: 'user_banned' })
    }
    req.user = user
    next()
  } catch {
    return res.status(401).json({ error: 'invalid_token' })
  }
}

const requireAdmin = async (req, res, next) => {
  await requireAuth(req, res, () => {
    if (req.user?.role !== 'admin') {
      return res.status(403).json({ error: 'admin_only' })
    }
    next()
  })
}

const defaultSettings = {
  aboutText:
    'Gjilani ka nje komunitet te bashkuar dhe nje tradite te forte solidariteti. GjilanHub synon te lidh qytetaret me informim te shpejte, njoftime komunale dhe mbeshtetje reale.',
  sponsorAds: [
    'Sponsor: Market Drita • 20% zbritje ne te gjitha produktet',
    'Sponsor: Studio Foto Gjilani • Foto familjare me oferte',
    'Sponsor: Auto Servis Delta • Diagnostikim falas',
  ],
  customNews: [],
}

const createDefaultSettingsPayload = () => ({
  aboutText: defaultSettings.aboutText,
  sponsorAds: [...defaultSettings.sponsorAds],
  customNews: [...defaultSettings.customNews],
})

const createAdImageDataUri = (label, accent, background) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="720" viewBox="0 0 1200 720">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${background}" />
          <stop offset="100%" stop-color="${accent}" />
        </linearGradient>
      </defs>
      <rect width="1200" height="720" rx="48" fill="url(#bg)" />
      <circle cx="980" cy="120" r="170" fill="rgba(255,255,255,0.14)" />
      <circle cx="210" cy="600" r="150" fill="rgba(255,255,255,0.1)" />
      <text x="90" y="180" fill="white" font-size="36" font-family="Arial, sans-serif" letter-spacing="8">GJILANHUB ADS</text>
      <text x="90" y="340" fill="white" font-size="88" font-weight="700" font-family="Arial, sans-serif">${label}</text>
      <text x="90" y="430" fill="rgba(255,255,255,0.92)" font-size="40" font-family="Arial, sans-serif">Biznes lokal • Vizibilitet i larte</text>
    </svg>
  `)}`

const fallbackAds = [
  {
    title: 'Market Drita',
    text: 'Oferta mujore me produkte ushqimore dhe familjare.',
    adType: 'mujore',
    accent: '#3b82f6',
    background: '#1e3a8a',
  },
  {
    title: 'Studio Foto Lumi',
    text: 'Foto familjare, evente dhe xhirime profesionale.',
    adType: 'mujore',
    accent: '#0ea5e9',
    background: '#164e63',
  },
  {
    title: 'Kafeteria City',
    text: 'Menu sezonale dhe ambiente moderne ne qender.',
    adType: 'mujore',
    accent: '#38bdf8',
    background: '#1d4ed8',
  },
  {
    title: 'Auto Servis Delta',
    text: 'Servis i plote, diagnostikim dhe pjese origjinale.',
    adType: 'gjashtemujore',
    accent: '#14b8a6',
    background: '#115e59',
  },
  {
    title: 'Farmacia Plus',
    text: 'Sherbim i shpejte, barna dhe produkte shendetesore.',
    adType: 'gjashtemujore',
    accent: '#22c55e',
    background: '#166534',
  },
  {
    title: 'Mobileri Art',
    text: 'Mobilje moderne per shtepi dhe zyre ne Gjilan.',
    adType: 'gjashtemujore',
    accent: '#f59e0b',
    background: '#b45309',
  },
  {
    title: 'Universiteti Lokal',
    text: 'Regjistrime te hapura dhe programe te reja studimi.',
    adType: 'vjetore',
    accent: '#8b5cf6',
    background: '#4c1d95',
  },
  {
    title: 'Banka Qendrore',
    text: 'Paketa biznesi, kredi dhe sherbime financiare.',
    adType: 'vjetore',
    accent: '#ec4899',
    background: '#9d174d',
  },
  {
    title: 'Qendra Medica',
    text: 'Kontrolle specialistike, laborator dhe vizita.',
    adType: 'vjetore',
    accent: '#f97316',
    background: '#9a3412',
  },
].map((ad, index) => ({
  _id: `fallback-ad-${index + 1}`,
  text: ad.text,
  imageUrl: createAdImageDataUri(ad.title, ad.accent, ad.background),
  contactName: 'GjilanHub',
  businessName: ad.title,
  email: 'gjilanihub@gmail.com',
  phone: '',
  adType: ad.adType,
  paymentAmount: ad.adType === 'mujore' ? 15 : ad.adType === 'gjashtemujore' ? 90 : 150,
  paymentStatus: 'paid',
  cardBrand: '',
  cardLast4: '',
  billingCountry: 'XK',
  active: true,
  createdAt: new Date(2026, 0, index + 1).toISOString(),
  updatedAt: new Date(2026, 0, index + 1).toISOString(),
}))

const ensureDb = (res, fallback = null) => {
  if (dbReady) return true
  if (fallback !== null) {
    res.json(fallback)
    return false
  }
  res.status(503).json({ error: 'database_unavailable' })
  return false
}

const getSettings = async () => {
  if (!dbReady) {
    return createDefaultSettingsPayload()
  }
  let settings = await Settings.findOne({ key: 'global' })
  if (!settings) {
    settings = await Settings.create({ key: 'global', ...defaultSettings })
  }
  return settings
}

const OPEN_METEO_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=42.46045&longitude=21.46986&current=temperature_2m,weathercode,wind_speed_10m,relative_humidity_2m&hourly=temperature_2m,weathercode&daily=temperature_2m_max,temperature_2m_min,weathercode&forecast_days=7&timezone=auto'

const NEWS_URL = 'https://gjilan.rks-gov.net/lajmet/'
const NEWS_FETCH_TIMEOUT_MS = 12000
const newsCachePath = path.join(__dirname, 'news-cache.json')
const AD_PACKAGE_TARGETS = {
  mujore: 5,
  gjashtemujore: 10,
  vjetore: 15,
}
const AD_ROTATION_WINDOW_MS = 60000
const WEATHER_FETCH_TIMEOUT_MS = 8000

const stripTags = (value) => value.replace(/<[^>]*>/g, ' ')

const normalizeSpaces = (value) => value.replace(/\s+/g, ' ').trim()

const defaultNews = [
  {
    title: 'Sadiku: Nënshkruhet kontrata për rifillimin e punimeve në hyrje-daljen e qytetit në drejtim të Prishtinës',
    date: '18/09/2026',
    url: 'https://gjilan.rks-gov.net/lajmet/',
  },
  {
    title: 'Me nderim për dëshmorët, 27 vjet nga rivarrimi në Kodrën e Dëshmorëve',
    date: '17/09/2026',
    url: 'https://gjilan.rks-gov.net/lajmet/',
  },
  {
    title: 'NJOFTIM PËR AFRIMIN E AFATIT TË KËSTIT TË DYTË TË TATIMIT NË PRONË',
    date: '15/09/2026',
    url: 'https://gjilan.rks-gov.net/lajmet/',
  },
]

const loadNewsCache = () => {
  try {
    const cachedNews = JSON.parse(fs.readFileSync(newsCachePath, 'utf8'))
    return Array.isArray(cachedNews) && cachedNews.length ? cachedNews : defaultNews
  } catch {
    return defaultNews
  }
}

const saveNewsCache = (newsItems) => {
  try {
    fs.writeFileSync(newsCachePath, JSON.stringify(newsItems, null, 2))
  } catch (error) {
    console.warn('Unable to save news cache:', error.message)
  }
}

const weatherCodeCycle = [2, 3, 61, 63, 45, 2, 80]
let lastWeatherPayload = null
let lastNewsPayload = loadNewsCache()

const buildWeatherFallback = () => {
  const now = new Date()
  const start = new Date(now)
  start.setHours(12, 0, 0, 0)

  const dailyTime = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(start)
    date.setDate(start.getDate() + index)
    return date.toISOString()
  })

  const hourlyPreview = [0, 1, 2].map((offset) => {
    const time = new Date(now)
    time.setHours(now.getHours() + offset, 0, 0, 0)
    return {
      time: time.toISOString(),
      temperature: 17 + offset,
      weatherCode: weatherCodeCycle[offset] ?? 2,
    }
  })

  return {
    city: 'Gjilan',
    temperature: 18,
    weatherCode: 2,
    windSpeed: 9,
    humidity: 67,
    time: now.toISOString(),
    timezone: 'Europe/Budapest',
    hourlyPreview,
    daily: {
      time: dailyTime,
      tempMax: [22, 23, 21, 19, 20, 24, 22],
      tempMin: [10, 11, 9, 8, 9, 12, 11],
      weatherCode: weatherCodeCycle,
    },
    fallback: true,
  }
}

const buildFairRotationSequence = (ads) => {
  const groups = Object.entries(AD_PACKAGE_TARGETS)
    .map(([adType, target]) => ({
      adType,
      target,
      shown: 0,
      nextIndex: 0,
      ads: ads
        .filter((ad) => ad.adType === adType)
        .sort((left, right) => new Date(left.createdAt) - new Date(right.createdAt)),
    }))
    .filter((group) => group.ads.length && group.target > 0)

  const totalSlots = groups.reduce((sum, group) => sum + group.target, 0)
  if (!totalSlots) {
    return { items: [], sequenceIds: [], totalSlots: 0 }
  }

  const itemMap = new Map(
    ads.map((ad) => [
      ad._id.toString(),
      {
        ...ad,
        _id: ad._id.toString(),
      },
    ]),
  )

  const sequenceIds = []
  let previousId = null

  for (let slot = 1; slot <= totalSlots; slot += 1) {
    const candidates = groups
      .filter((group) => group.shown < group.target)
      .map((group) => ({
        group,
        deficit: (group.target * slot) / totalSlots - group.shown,
      }))
      .sort((left, right) => {
        if (right.deficit !== left.deficit) return right.deficit - left.deficit
        if (right.group.target !== left.group.target) {
          return right.group.target - left.group.target
        }
        return left.group.adType.localeCompare(right.group.adType)
      })

    const selectedEntry =
      candidates.find(
        (entry) =>
          entry.group.ads[entry.group.nextIndex % entry.group.ads.length]._id.toString() !==
          previousId,
      ) || candidates[0]

    const selectedGroup = selectedEntry.group
    const selectedAd = selectedGroup.ads[selectedGroup.nextIndex % selectedGroup.ads.length]

    selectedGroup.shown += 1
    selectedGroup.nextIndex += 1
    previousId = selectedAd._id.toString()
    sequenceIds.push(previousId)
  }

  return {
    items: Array.from(itemMap.values()),
    sequenceIds,
    totalSlots,
  }
}

const fallbackAdRotation = buildFairRotationSequence(fallbackAds)

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'GjilanHub API',
    database: dbReady ? 'connected' : 'disconnected',
  })
})

app.get('/api/content', async (req, res) => {
  const settings = await getSettings()
  res.json({
    aboutText: settings.aboutText,
    sponsorAds: settings.sponsorAds,
    customNews: settings.customNews,
  })
})

app.post('/api/auth/signup', authRateLimit('signup'), upload.single('avatar'), async (req, res) => {
  if (!ensureDb(res)) return
  const { firstName, lastName, email, password, website } = req.body || {}
  if (website) {
    return res.status(400).json({ error: 'invalid_request' })
  }
  if (!firstName || !lastName || !email || !password) {
    return res.status(400).json({ error: 'missing_fields' })
  }
  const normalizedFirstName = String(firstName).trim()
  const normalizedLastName = String(lastName).trim()
  const normalizedEmail = email.toLowerCase().trim()
  if (!emailPattern.test(normalizedEmail)) {
    return res.status(400).json({ error: 'invalid_email' })
  }
  if (!isStrongPassword(password)) {
    return res.status(400).json({ error: 'weak_password' })
  }
  const existingUser = await User.findOne({ email: normalizedEmail })
  if (existingUser) {
    return res.status(409).json({ error: 'email_exists' })
  }
  const passwordHash = await bcrypt.hash(password, 10)
  const avatarUrl = req.file ? `/uploads/${req.file.filename}` : ''
  const { plainToken, tokenHash } = createVerificationToken()
  const user = await User.create({
    firstName: normalizedFirstName,
    lastName: normalizedLastName,
    email: normalizedEmail,
    passwordHash,
    avatarUrl,
    role: getRoleForEmail(normalizedEmail),
    emailVerified: false,
    emailVerificationTokenHash: tokenHash,
    emailVerificationExpiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
  })
  let mailResult
  try {
    mailResult = await sendVerificationEmail({
      email: user.email,
      firstName: user.firstName,
      token: plainToken,
    })
  } catch (error) {
    await User.findByIdAndDelete(user._id)
    console.error('Signup email delivery failed:', error.message)
    return res.status(503).json({ error: 'email_delivery_failed' })
  }
  res.status(201).json({
    message: 'verification_required',
    emailSent: mailResult.delivered,
  })
})

app.post('/api/auth/login', authRateLimit('login'), async (req, res) => {
  if (!ensureDb(res)) return
  const { email, identifier, password } = req.body || {}
  const rawIdentifier = String(identifier || email || '')
    .toLowerCase()
    .trim()
  if (!rawIdentifier || !password) {
    return res.status(400).json({ error: 'missing_fields' })
  }
  let user = null

  if (rawIdentifier.includes('@')) {
    user = await User.findOne({ email: rawIdentifier }).sort({
      createdAt: -1,
    })
  } else {
    const identifierPattern = new RegExp(`^${escapeRegex(rawIdentifier)}@`, 'i')
    const matchingUsers = await User.find({
      $or: [{ email: rawIdentifier }, { email: identifierPattern }],
    })
      .sort({ createdAt: -1 })
      .limit(2)

    if (matchingUsers.length > 1) {
      return res.status(409).json({ error: 'ambiguous_login_identifier' })
    }

    ;[user] = matchingUsers
  }

  if (!user) {
    return res.status(404).json({ error: 'user_not_found' })
  }
  if (user.banned) {
    return res.status(403).json({ error: 'user_banned' })
  }
  if (user.lockUntil && user.lockUntil.getTime() > Date.now()) {
    return res.status(423).json({
      error: 'account_locked',
      retryAfterMs: user.lockUntil.getTime() - Date.now(),
    })
  }
  const match = await bcrypt.compare(password, user.passwordHash || '')
  if (!match) {
    user.failedLoginAttempts = Number(user.failedLoginAttempts || 0) + 1
    if (user.failedLoginAttempts >= maxFailedLoginAttempts) {
      user.lockUntil = new Date(Date.now() + loginLockDurationMs)
      user.failedLoginAttempts = 0
    }
    await user.save()
    return res.status(401).json({ error: 'wrong_password' })
  }
  if (!user.emailVerified) {
    return res.status(403).json({ error: 'email_not_verified' })
  }
  user.failedLoginAttempts = 0
  user.lockUntil = undefined
  user.role = getRoleForEmail(user.email)
  await user.save()
  const token = jwt.sign({ userId: user._id }, jwtSecret, { expiresIn: '7d' })
  res.json({
    token,
    user: buildAuthUser(user),
  })
})

app.post('/api/auth/verify-email', authRateLimit('verify-email'), async (req, res) => {
  if (!ensureDb(res)) return
  const token = String(req.body?.token || '').trim()
  if (!token) {
    return res.status(400).json({ error: 'missing_token' })
  }

  const tokenHash = crypto.createHash('sha256').update(token).digest('hex')
  const user = await User.findOne({
    emailVerificationTokenHash: tokenHash,
    emailVerificationExpiresAt: { $gt: new Date() },
  })

  if (!user) {
    return res.status(400).json({ error: 'invalid_or_expired_token' })
  }

  user.emailVerified = true
  user.emailVerifiedAt = new Date()
  user.emailVerificationTokenHash = undefined
  user.emailVerificationExpiresAt = undefined
  user.role = getRoleForEmail(user.email)
  await user.save()

  res.json({
    message: 'email_verified',
    user: buildAuthUser(user),
  })
})

app.post('/api/auth/resend-verification', authRateLimit('resend-verification'), async (req, res) => {
  if (!ensureDb(res)) return
  const normalizedEmail = String(req.body?.email || '').trim().toLowerCase()
  if (!normalizedEmail || !emailPattern.test(normalizedEmail)) {
    return res.status(400).json({ error: 'invalid_email' })
  }

  const user = await User.findOne({ email: normalizedEmail })
  if (!user || user.emailVerified) {
    return res.json({ message: 'verification_sent_if_pending' })
  }

  const { plainToken, tokenHash } = createVerificationToken()
  user.emailVerificationTokenHash = tokenHash
  user.emailVerificationExpiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000)
  await user.save()

  try {
    await sendVerificationEmail({
      email: user.email,
      firstName: user.firstName,
      token: plainToken,
    })
  } catch (error) {
    console.error('Resend verification failed:', error.message)
    return res.status(503).json({ error: 'email_delivery_failed' })
  }

  res.json({ message: 'verification_sent_if_pending' })
})

app.get('/api/auth/me', requireAuth, async (req, res) => {
  res.json({ user: buildAuthUser(req.user) })
})

app.get('/api/notifications', requireAuth, async (req, res) => {
  if (!ensureDb(res, [])) return
  const notifications = await Notification.find({
    userEmail: String(req.user.email || '').trim().toLowerCase(),
  })
    .sort({ createdAt: -1 })
    .limit(50)
  res.json(notifications)
})

app.put('/api/notifications/:id/read', requireAuth, async (req, res) => {
  if (!ensureDb(res)) return
  const notification = await Notification.findOneAndUpdate(
    {
      _id: req.params.id,
      userEmail: String(req.user.email || '').trim().toLowerCase(),
    },
    { read: true },
    { new: true },
  )
  if (!notification) {
    return res.status(404).json({ error: 'notification_not_found' })
  }
  res.json(notification)
})

app.put('/api/auth/profile', requireAuth, upload.single('avatar'), async (req, res) => {
  const firstName = String(req.body?.firstName || '').trim()
  const lastName = String(req.body?.lastName || '').trim()

  if (!firstName || !lastName) {
    return res.status(400).json({ error: 'missing_fields' })
  }

  req.user.firstName = firstName
  req.user.lastName = lastName
  if (req.file) {
    req.user.avatarUrl = `/uploads/${req.file.filename}`
  }
  await req.user.save()

  res.json({ user: buildAuthUser(req.user) })
})

app.get('/api/auth/alerts', requireAuth, async (req, res) => {
  res.json(req.user.alertPreferences || [])
})

app.put('/api/auth/alerts', requireAuth, async (req, res) => {
  const alerts = Array.isArray(req.body?.alerts) ? req.body.alerts : null
  if (!alerts) {
    return res.status(400).json({ error: 'invalid_alerts_payload' })
  }

  req.user.alertPreferences = alerts
    .map((alert) => ({
      category: String(alert?.category || '').trim(),
      city: String(alert?.city || '').trim(),
      keyword: String(alert?.keyword || '').trim(),
      minPrice:
        alert?.minPrice === '' || alert?.minPrice == null || Number.isNaN(Number(alert.minPrice))
          ? undefined
          : Number(alert.minPrice),
      maxPrice:
        alert?.maxPrice === '' || alert?.maxPrice == null || Number.isNaN(Number(alert.maxPrice))
          ? undefined
          : Number(alert.maxPrice),
      active: alert?.active !== false,
    }))
    .filter(
      (alert) =>
        alert.category ||
        alert.city ||
        alert.keyword ||
        alert.minPrice != null ||
        alert.maxPrice != null,
    )

  await req.user.save()
  res.json(req.user.alertPreferences || [])
})

app.get('/api/ads', async (req, res) => {
  const showAll = req.query.scope === 'all'
  if (showAll) {
    return requireAdmin(req, res, async () => {
      const ads = await Ad.find({}).sort({ createdAt: -1 })
      res.json(ads)
    })
  }
  if (!ensureDb(res, fallbackAds)) return
  const ads = await Ad.find(showAll ? {} : { active: true }).sort({ createdAt: -1 })
  const hasPreviewReadyAds = ads.some(
    (ad) =>
      ad.active &&
      ad.paymentStatus === 'paid' &&
      ['mujore', 'gjashtemujore', 'vjetore'].includes(ad.adType),
  )
  res.json(hasPreviewReadyAds ? ads : fallbackAds)
})

app.get('/api/admin/summary', requireAdmin, async (req, res) => {
  if (!ensureDb(res)) return
  const [
    pendingPosts,
    reviewPosts,
    openReports,
    newUsers,
    pendingUsers,
    featuredAds,
    totalUsers,
    totalPosts,
    activeAds,
  ] =
    await Promise.all([
      Post.countDocuments({ status: 'pending' }),
      Post.countDocuments({ status: 'review' }),
      Report.countDocuments({ status: 'open' }),
      User.countDocuments({
        createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
      }),
      User.countDocuments({ emailVerified: false }),
      Ad.countDocuments({ active: true, featured: true }),
      User.countDocuments({}),
      Post.countDocuments({}),
      Ad.countDocuments({ active: true }),
    ])

  res.json({
    pendingPosts,
    reviewPosts,
    openReports,
    newUsers,
    pendingUsers,
    featuredAds,
    totalUsers,
    totalPosts,
    activeAds,
  })
})

app.get('/api/admin/users', requireAdmin, async (req, res) => {
  if (!ensureDb(res)) return
  const users = await User.find({})
    .select('firstName lastName email role banned emailVerified createdAt avatarUrl')
    .sort({ createdAt: -1 })
  res.json(users)
})

app.put('/api/admin/users/:id', requireAdmin, async (req, res) => {
  if (!ensureDb(res)) return
  const existingUser = await User.findById(req.params.id)
  if (!existingUser) {
    return res.status(404).json({ error: 'user_not_found' })
  }
  const updates = {}
  const normalizedRole = ['user', 'moderator', 'admin'].includes(req.body?.role)
    ? req.body.role
    : null
  const isSelfUpdate =
    String(existingUser.email || '').trim().toLowerCase() ===
    String(req.user?.email || '').trim().toLowerCase()
  if (isSelfUpdate && normalizedRole && normalizedRole !== 'admin') {
    return res.status(400).json({ error: 'cannot_demote_self' })
  }
  if (isSelfUpdate && req.body?.banned === true) {
    return res.status(400).json({ error: 'cannot_ban_self' })
  }
  const isRemovingAdminRole =
    existingUser.role === 'admin' && normalizedRole && normalizedRole !== 'admin'
  const isBanningAdmin = existingUser.role === 'admin' && req.body?.banned === true
  if (isRemovingAdminRole || isBanningAdmin) {
    const adminCount = await User.countDocuments({ role: 'admin', banned: false })
    if (adminCount <= 1) {
      return res.status(400).json({ error: 'cannot_remove_last_admin' })
    }
  }
  if (normalizedRole) updates.role = normalizedRole
  if (typeof req.body?.banned === 'boolean') updates.banned = req.body.banned
  if (typeof req.body?.emailVerified === 'boolean') {
    updates.emailVerified = req.body.emailVerified
    updates.emailVerifiedAt = req.body.emailVerified ? new Date() : undefined
  }
  if (req.body?.banned === false) {
    updates.lockUntil = undefined
    updates.failedLoginAttempts = 0
  }
  const user = await User.findByIdAndUpdate(req.params.id, updates, {
    new: true,
  }).select('firstName lastName email role banned emailVerified createdAt avatarUrl')
  await createAuditLog({
    actor: req.user,
    action: 'user_updated',
    targetType: 'user',
    targetId: user._id,
    targetLabel: user.email,
    details: `role=${user.role}, banned=${user.banned}, verified=${user.emailVerified}`,
  })
  res.json(user)
})

app.get('/api/admin/audit-log', requireAdmin, async (req, res) => {
  if (!ensureDb(res)) return
  const logs = await AuditLog.find({}).sort({ createdAt: -1 }).limit(100)
  res.json(logs)
})

app.get('/api/ads/rotation', async (req, res) => {
  if (
    !ensureDb(res, {
      items: fallbackAdRotation.items,
      sequenceIds: fallbackAdRotation.sequenceIds,
      totalSlots: fallbackAdRotation.totalSlots,
      dailyTargets: AD_PACKAGE_TARGETS,
    })
  ) {
    return
  }
  const activePaidAds = await Ad.find({
    active: true,
    paymentStatus: 'paid',
    adType: { $in: Object.keys(AD_PACKAGE_TARGETS) },
  }).sort({ createdAt: 1 })

  if (!activePaidAds.length) {
    return res.json({
      items: fallbackAdRotation.items,
      sequenceIds: fallbackAdRotation.sequenceIds,
      totalSlots: fallbackAdRotation.totalSlots,
      dailyTargets: AD_PACKAGE_TARGETS,
    })
  }

  const rotation = buildFairRotationSequence(activePaidAds)

  res.json({
    items: rotation.items,
    sequenceIds: rotation.sequenceIds,
    totalSlots: rotation.totalSlots,
    dailyTargets: AD_PACKAGE_TARGETS,
  })
})

app.post('/api/ads', requireAdmin, upload.single('image'), async (req, res) => {
  const {
    text,
    contactName,
    businessName,
    email,
    phone,
    adType,
    active,
    paymentAmount,
    paymentStatus,
    cardBrand,
    cardLast4,
    billingCountry,
  } = req.body || {}
  const normalizedName = (contactName || '').trim()
  const normalizedBusiness = (businessName || '').trim()
  const normalizedEmail = (email || '').trim().toLowerCase()
  const normalizedPhone = (phone || '').trim()
  const normalizedText = (text || '').trim()
  const normalizedType = ['ditore', 'mujore', 'gjashtemujore', 'vjetore'].includes(adType)
    ? adType
    : null
  const expectedPricing = {
    mujore: 15,
    gjashtemujore: 90,
    vjetore: 150,
  }

  if (!normalizedName || !normalizedEmail || !normalizedType) {
    return res.status(400).json({ error: 'missing_ad_fields' })
  }
  if (!expectedPricing[normalizedType]) {
    return res.status(400).json({ error: 'invalid_sponsorship_type' })
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailPattern.test(normalizedEmail)) {
    return res.status(400).json({ error: 'invalid_email' })
  }

  const normalizedAmount = Number(paymentAmount)
  const normalizedPaymentStatus = paymentStatus === 'paid' ? 'paid' : 'pending'
  const normalizedCardBrand = (cardBrand || '').trim()
  const normalizedCardLast4 = String(cardLast4 || '').trim()
  const normalizedBillingCountry = (billingCountry || '').trim()

  if (
    normalizedPaymentStatus !== 'paid' ||
    normalizedAmount !== expectedPricing[normalizedType] ||
    !normalizedCardBrand ||
    !/^\d{4}$/.test(normalizedCardLast4)
  ) {
    return res.status(400).json({ error: 'payment_required' })
  }

  const imageUrl = req.file ? `/uploads/${req.file.filename}` : ''
  const isActive = active === 'true'
  const ad = await Ad.create({
    text:
      normalizedText ||
      [normalizedBusiness, normalizedType && `Reklame ${normalizedType}`]
        .filter(Boolean)
        .join(' • '),
    imageUrl,
    contactName: normalizedName,
    businessName: normalizedBusiness,
    email: normalizedEmail,
    phone: normalizedPhone,
    adType: normalizedType,
    paymentAmount: normalizedAmount,
    paymentStatus: normalizedPaymentStatus,
    cardBrand: normalizedCardBrand,
    cardLast4: normalizedCardLast4,
    billingCountry: normalizedBillingCountry,
    active: isActive,
    featured: isActive,
    campaignStart: new Date(),
    campaignEnd:
      normalizedType === 'mujore'
        ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
        : normalizedType === 'gjashtemujore'
          ? new Date(Date.now() + 180 * 24 * 60 * 60 * 1000)
          : new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
  })
  await createAuditLog({
    actor: req.user,
    action: 'ad_created',
    targetType: 'ad',
    targetId: ad._id,
    targetLabel: ad.businessName || ad.contactName,
    details: `type=${ad.adType}, active=${ad.active}`,
  })
  res.json(ad)
})

app.put('/api/ads/:id', requireAdmin, async (req, res) => {
  const { text, active, featured, campaignStart, campaignEnd } = req.body || {}
  const existingAd = await Ad.findById(req.params.id)
  if (!existingAd) {
    return res.status(404).json({ error: 'ad_not_found' })
  }
  const ad = await Ad.findByIdAndUpdate(
    req.params.id,
    {
      text: typeof text === 'string' ? text : existingAd.text,
      active: typeof active === 'boolean' ? active : existingAd.active,
      featured: typeof featured === 'boolean' ? featured : existingAd.featured,
      campaignStart: campaignStart ?? existingAd.campaignStart,
      campaignEnd: campaignEnd ?? existingAd.campaignEnd,
    },
    { new: true },
  )
  if (ad) {
    await createAuditLog({
      actor: req.user,
      action: 'ad_updated',
      targetType: 'ad',
      targetId: ad._id,
      targetLabel: ad.businessName || ad.contactName,
      details: `active=${ad.active}, featured=${ad.featured}`,
    })
  }
  res.json(ad)
})

app.delete('/api/ads/:id', requireAdmin, async (req, res) => {
  const ad = await Ad.findByIdAndDelete(req.params.id)
  if (ad) {
    await createAuditLog({
      actor: req.user,
      action: 'ad_deleted',
      targetType: 'ad',
      targetId: ad._id,
      targetLabel: ad.businessName || ad.contactName,
      details: 'deleted',
    })
  }
  res.json({ ok: true })
})

app.put('/api/content', requireAdmin, async (req, res) => {
  const { aboutText, sponsorAds, customNews } = req.body || {}
  const settings = await getSettings()
  settings.aboutText =
    typeof aboutText === 'string' ? aboutText : settings.aboutText
  settings.sponsorAds = Array.isArray(sponsorAds)
    ? sponsorAds.filter(Boolean)
    : settings.sponsorAds
  settings.customNews = Array.isArray(customNews) ? customNews : settings.customNews
  await settings.save()
  res.json({
    aboutText: settings.aboutText,
    sponsorAds: settings.sponsorAds,
    customNews: settings.customNews,
  })
})

app.get('/api/posts', async (req, res) => {
  if (!ensureDb(res, [])) return
  const requestUser = await getOptionalUserFromRequest(req)
  const query =
    requestUser?.role === 'admin'
      ? {}
      : requestUser?.email
        ? {
            $or: [{ status: 'active' }, { authorEmail: requestUser.email }],
          }
        : { status: 'active' }
  const posts = await Post.find(query).sort({ createdAt: -1 })
  res.json(posts)
})

app.post('/api/posts', requireAuth, upload.array('images', 10), async (req, res) => {
  const {
    title,
    category,
    location,
    content,
    authorEmail,
    price,
    contactPhone,
    whatsappNumber,
    viberNumber,
    facebookUrl,
    instagramUrl,
    websiteUrl,
    documentUrl,
  } = req.body || {}
  if (!req.user?.emailVerified) {
    return res.status(403).json({ error: 'email_not_verified' })
  }
  if (!authorEmail || authorEmail !== req.user.email) {
    return res.status(403).json({ error: 'author_mismatch' })
  }
  const images = (req.files || []).map((file) => `/uploads/${file.filename}`)
  const post = await Post.create({
    title,
    category,
    location,
    content,
    authorEmail,
    price: price ? Number(price) : undefined,
    contactPhone: normalizeOptionalText(contactPhone),
    whatsappNumber: normalizeOptionalText(whatsappNumber),
    viberNumber: normalizeOptionalText(viberNumber),
    facebookUrl: normalizeOptionalUrl(facebookUrl),
    instagramUrl: normalizeOptionalUrl(instagramUrl),
    websiteUrl: normalizeOptionalUrl(websiteUrl),
    documentUrl: normalizeOptionalUrl(documentUrl),
    images,
    status: 'pending',
  })
  await createAuditLog({
    actor: req.user,
    action: 'post_submitted',
    targetType: 'post',
    targetId: post._id,
    targetLabel: post.title,
    details: `category=${post.category}, status=${post.status}`,
  })

  await notifyInterestedUsersForPost(post, req.user?.email)
  res.json(post)
})

app.put('/api/posts/:id', requireAuth, upload.array('images', 10), async (req, res) => {
  const {
    title,
    category,
    location,
    content,
    status,
    moderationNote,
    authorEmail,
    price,
    contactPhone,
    whatsappNumber,
    viberNumber,
    facebookUrl,
    instagramUrl,
    websiteUrl,
    documentUrl,
  } = req.body || {}
  const existingPost = await Post.findById(req.params.id)
  if (!existingPost) {
    return res.status(404).json({ error: 'post_not_found' })
  }
  const isAdmin = req.user?.role === 'admin'
  const isOwner = existingPost.authorEmail && existingPost.authorEmail === req.user?.email
  if (!isAdmin && !isOwner) {
    return res.status(403).json({ error: 'forbidden' })
  }
  if (!isAdmin && authorEmail && authorEmail !== req.user?.email) {
    return res.status(403).json({ error: 'author_mismatch' })
  }
  const uploadedImages = (req.files || []).map((file) => `/uploads/${file.filename}`)
  const update = {
    title: title ?? existingPost.title,
    category: category ?? existingPost.category,
    location: location ?? existingPost.location,
    content: content ?? existingPost.content,
    price: price === '' ? undefined : price != null ? Number(price) : existingPost.price,
    contactPhone:
      contactPhone !== undefined ? normalizeOptionalText(contactPhone) : existingPost.contactPhone,
    whatsappNumber:
      whatsappNumber !== undefined
        ? normalizeOptionalText(whatsappNumber)
        : existingPost.whatsappNumber,
    viberNumber:
      viberNumber !== undefined ? normalizeOptionalText(viberNumber) : existingPost.viberNumber,
    facebookUrl:
      facebookUrl !== undefined ? normalizeOptionalUrl(facebookUrl) : existingPost.facebookUrl,
    instagramUrl:
      instagramUrl !== undefined ? normalizeOptionalUrl(instagramUrl) : existingPost.instagramUrl,
    websiteUrl:
      websiteUrl !== undefined ? normalizeOptionalUrl(websiteUrl) : existingPost.websiteUrl,
    documentUrl:
      documentUrl !== undefined ? normalizeOptionalUrl(documentUrl) : existingPost.documentUrl,
    images: uploadedImages.length ? uploadedImages : existingPost.images,
  }
  if (isAdmin) {
    update.status = status ?? existingPost.status
    update.moderationNote = moderationNote ?? existingPost.moderationNote
    update.reviewedBy = req.user?.email
    update.reviewedAt = new Date()
  } else {
    update.status = 'pending'
    update.moderationNote = ''
  }
  const post = await Post.findByIdAndUpdate(req.params.id, update, { new: true })
  if (post) {
    if (post.authorEmail && isAdmin && status === 'active' && existingPost?.status !== 'active') {
      await createNotification({
        userEmail: post.authorEmail,
        type: 'post_approved',
        title: 'Postimi u aprovua',
        message: `Postimi "${post.title}" u aprovua dhe tani eshte publik.`,
        relatedPostId: post._id,
      })
      await notifyInterestedUsersForPost(post, post.authorEmail)
    }
    if (post.authorEmail && isAdmin && status === 'rejected' && existingPost?.status !== 'rejected') {
      await createNotification({
        userEmail: post.authorEmail,
        type: 'post_rejected',
        title: 'Postimi u refuzua',
        message:
          moderationNote ||
          `Postimi "${post.title}" u refuzua. Rishiko permbajtjen dhe provo perseri.`,
        relatedPostId: post._id,
      })
    }
    await createAuditLog({
      actor: req.user,
      action: 'post_updated',
      targetType: 'post',
      targetId: post._id,
      targetLabel: post.title,
      details: `${isAdmin ? 'admin' : 'owner'} update, status=${post.status}${moderationNote ? `, note=${moderationNote}` : ''}`,
    })
  }
  res.json(post)
})

app.delete('/api/posts/:id', requireAuth, async (req, res) => {
  const existingPost = await Post.findById(req.params.id)
  if (!existingPost) {
    return res.status(404).json({ error: 'post_not_found' })
  }
  const isAdmin = req.user?.role === 'admin'
  const isOwner = existingPost.authorEmail && existingPost.authorEmail === req.user?.email
  if (!isAdmin && !isOwner) {
    return res.status(403).json({ error: 'forbidden' })
  }
  const post = await Post.findByIdAndDelete(req.params.id)
  if (post) {
    await createAuditLog({
      actor: req.user,
      action: 'post_deleted',
      targetType: 'post',
      targetId: post._id,
      targetLabel: post.title,
      details: 'deleted',
    })
  }
  res.json({ ok: true })
})

app.get('/api/reports', requireAdmin, async (req, res) => {
  const reports = await Report.find({}).populate('postId').sort({ createdAt: -1 })
  res.json(reports)
})

app.post('/api/reports', async (req, res) => {
  if (!ensureDb(res)) return
  const requestUser = await getOptionalUserFromRequest(req)
  const { postId, reason, reporterEmail } = req.body || {}
  if (!postId) {
    return res.status(400).json({ error: 'missing_post_id' })
  }

  const normalizedReason = String(reason || '').trim() || 'Raportim nga useri'
  const normalizedReporterEmail = String(reporterEmail || requestUser?.email || '')
    .trim()
    .toLowerCase()
  const reporterKey = normalizedReporterEmail || getClientIp(req)
  const reporterSource = normalizedReporterEmail ? 'user' : 'ip'

  if (reportRateLimit(reporterKey)) {
    return res.status(429).json({ error: 'too_many_reports' })
  }

  const existingReport = await Report.findOne({
    postId,
    reporterKey,
    status: { $ne: 'closed' },
  })
  if (existingReport) {
    return res.status(409).json({ error: 'report_already_exists' })
  }

  const post = await Post.findById(postId)
  if (!post) {
    return res.status(404).json({ error: 'post_not_found' })
  }

  const report = await Report.create({
    postId,
    reason: normalizedReason,
    reporterEmail: normalizedReporterEmail || undefined,
    reporterKey,
    reporterSource,
  })
  const reportCount = await Report.countDocuments({ postId })
  post.reportCount = reportCount
  if (reportCount >= 5 && post.status === 'active') {
    post.status = 'review'
  }
  await post.save()
  if (reportCount >= 5) {
    await createAuditLog({
      actor: null,
      action: 'post_flagged_for_review',
      targetType: 'post',
      targetId: post._id,
      targetLabel: post.title,
      details: `reportCount=${reportCount}`,
    })
  }
  res.json(report)
})

app.put('/api/reports/:id', requireAdmin, async (req, res) => {
  const { status } = req.body || {}
  const report = await Report.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true },
  )
  if (report) {
    await createAuditLog({
      actor: req.user,
      action: 'report_updated',
      targetType: 'report',
      targetId: report._id,
      targetLabel: String(report.postId || ''),
      details: `status=${report.status}`,
    })
  }
  res.json(report)
})

app.get('/api/categories', (req, res) => {
  res.json([
    'Ble / Shit',
    'Kerkese / Ndihme',
    'Pyetje / Informim',
    'Humanitare / Contribute',
  ])
})

app.get('/api/weather', async (req, res) => {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), WEATHER_FETCH_TIMEOUT_MS)
  try {
    const response = await fetch(OPEN_METEO_URL, { signal: controller.signal })
    if (!response.ok) {
      const fallback = lastWeatherPayload || buildWeatherFallback()
      return res.json(fallback)
    }
    const payload = await response.json()
    const current = payload.current || {}
    const daily = payload.daily || {}
    const hourly = payload.hourly || {}
    const hourlyTimes = hourly.time || []
    const hourlyTemperatures = hourly.temperature_2m || []
    const hourlyWeatherCodes = hourly.weathercode || []
    const currentTimeIndex = Math.max(
      hourlyTimes.findIndex((time) => time >= current.time),
      0,
    )
    const hourlyPreview = hourlyTimes
      .slice(currentTimeIndex, currentTimeIndex + 3)
      .map((time, index) => ({
        time,
        temperature: hourlyTemperatures[currentTimeIndex + index] ?? null,
        weatherCode: hourlyWeatherCodes[currentTimeIndex + index] ?? null,
      }))

    const weatherPayload = {
      city: 'Gjilan',
      temperature: current.temperature_2m,
      weatherCode: current.weathercode,
      windSpeed: current.wind_speed_10m,
      humidity: current.relative_humidity_2m,
      time: current.time,
      timezone: payload.timezone || 'auto',
      hourlyPreview,
      daily: {
        time: daily.time || [],
        tempMax: daily.temperature_2m_max || [],
        tempMin: daily.temperature_2m_min || [],
        weatherCode: daily.weathercode || [],
      },
    }
    lastWeatherPayload = weatherPayload
    res.json(weatherPayload)
  } catch (error) {
    const fallback = lastWeatherPayload || buildWeatherFallback()
    res.json(fallback)
  } finally {
    clearTimeout(timeoutId)
  }
})

app.get('/api/news', async (req, res) => {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), NEWS_FETCH_TIMEOUT_MS)
  try {
    const response = await fetch(NEWS_URL, {
      signal: controller.signal,
      headers: {
        Accept: 'text/html,application/xhtml+xml',
        'User-Agent': 'GjilanHub/1.0 (+https://gjilan.rks-gov.net/)',
      },
    })
    if (!response.ok) {
      throw new Error(`news_source_status_${response.status}`)
    }
    const html = await response.text()
    const anchorRegex = /<a[^>]+href="([^"]+)"[^>]*>(.*?)<\/a>/gis
    const results = []
    const seen = new Set()
    let match

    while ((match = anchorRegex.exec(html)) !== null) {
      const href = match[1]
      const text = normalizeSpaces(stripTags(match[2]))
      const dateMatch = text.match(/\d{2}\/\d{2}\/\d{4}/)
      if (!dateMatch) continue
      const date = dateMatch[0]
      const title = normalizeSpaces(text.split(date)[0])
      if (!title || title.length < 6) continue
      const url = href.startsWith('http')
        ? href
        : `https://gjilan.rks-gov.net${href}`
      if (seen.has(title)) continue
      results.push({ title, date, url })
      seen.add(title)
      if (results.length >= 5) break
    }

    if (!results.length) {
      throw new Error('news_not_found_in_source')
    }

    lastNewsPayload = results
    saveNewsCache(results)
    res.json(results)
  } catch (error) {
    console.warn('News source unavailable:', error.message)
    res.set('X-GjilanHub-News-Source', 'cache')
    res.json(lastNewsPayload)
  } finally {
    clearTimeout(timeoutId)
  }
})

const startServer = async () => {
  try {
    await mongoose.connect(mongoUri)
    await ensureBootstrapAdmin()
  } catch (error) {
    dbReady = false
    console.error('Initial MongoDB connection failed:', error.message)
  }

  app.listen(port, () => {
    console.log(`GjilanHub API running on http://localhost:${port}`)
  })
}

startServer()
