const highlights = [
  {
    title: 'Identitete te verifikuara',
    detail: 'Profile reale per qytetare, biznese dhe organizatore lokale.',
    icon: 'user-check',
  },
  {
    title: 'Postime me peshe lokale',
    detail: 'Shitje, evente dhe njoftime qe i perkasin ritmit te qytetit.',
    icon: 'map-pin',
  },
  {
    title: 'Besim i dukshem',
    detail: 'Verifikim, raportim dhe reputacion qe e mbajne rrjetin te paster.',
    icon: 'shield-check',
  },
];
const topCategories = [
  {
    label: 'Blej',
    id: 'blej',
    icon: 'cart',
    chipClass: 'category-chip--gold',
    cardClass: 'listing-card--gold',
  },
  {
    label: 'Shes',
    id: 'shes',
    icon: 'bag',
    chipClass: 'category-chip--orange',
    cardClass: 'listing-card--orange',
  },
  {
    label: 'Kerkoj',
    id: 'kerkoj',
    icon: 'search',
    chipClass: 'category-chip--green',
    cardClass: 'listing-card--green',
  },
  {
    label: 'Shpallje',
    id: 'shpallje',
    icon: 'megaphone',
    chipClass: 'category-chip--emerald',
    cardClass: 'listing-card--emerald',
  },
  {
    label: 'Evente',
    id: 'evente',
    icon: 'calendar',
    chipClass: 'category-chip--cobalt',
    cardClass: 'listing-card--cobalt',
  },
];
import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  Bell,
  Briefcase,
  Building2,
  Calendar,
  CameraOff,
  CarFront,
  ChevronLeft,
  ChevronRight,
  Check,
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Compass,
  Cpu,
  Download,
  FileText,
  GraduationCap,
  Hospital,
  House,
  ImageUp,
  Landmark,
  LayoutDashboard,
  Lightbulb,
  LoaderCircle,
  MapPinned,
  MapPin,
  Megaphone,
  MousePointerClick,
  Moon,
  Flame,
  Globe,
  Plus,
  Send,
  Search,
  ShieldCheck,
  Shield,
  Siren,
  ShoppingBag,
  Rocket,
  Sparkles,
  Stethoscope,
  Star,
  Sun,
  Trees,
  Ticket,
  User,
  UserCheck,
  Users,
  VolumeX,
  Mail,
  MessageCircle,
  MessageSquare,
  Pencil,
  Eye,
  Flag,
  Heart,
  Clock3,
  Phone,
  Share2,
  Tag,
  Trash2,
  X,
  UtensilsCrossed,
} from 'lucide-react'
import {
  BrowserRouter,
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useSearchParams,
} from 'react-router-dom'

const SocialGlyph = ({ kind, className = 'h-[18px] w-[18px]' }) => {
  if (kind === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={className}>
        <path d="M14.5 8H16V5.5h-2c-2.2 0-3.5 1.3-3.5 3.7V11H8v2.5h2.5V19h3v-5.5H16L16.5 11h-3V9.4c0-.9.3-1.4 1-1.4Z" />
      </svg>
    )
  }

  if (kind === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={className}>
        <rect x="4" y="4" width="16" height="16" rx="4.5" />
        <circle cx="12" cy="12" r="3.5" />
        <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  if (kind === 'website') {
    return <Globe className={className} strokeWidth={1.9} />
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={className}>
      <path d="M8.5 9.5V16H6V8h2.5v1.5Z" />
      <path d="M9 7a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" />
      <path d="M13 16h-2.5v-8H13v1.2c.7-.9 1.6-1.4 2.9-1.4 2.2 0 3.1 1.4 3.1 3.8V16h-2.5v-3.9c0-1.2-.4-2-1.6-2-1 0-1.9.7-1.9 2.2V16Z" />
    </svg>
  )
}

const getStoredToken = () => localStorage.getItem('gh_token') || ''
const getStoredTheme = () => localStorage.getItem('gh_theme') || 'light'
const getStoredEventInterests = () => {
  const raw = localStorage.getItem('gh_event_interests')
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}
const getStoredUser = () => {
  const raw = localStorage.getItem('gh_user')
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

const getAuthHeaders = (extraHeaders = {}) => {
  const token = getStoredToken()
  return token
    ? {
        ...extraHeaders,
        Authorization: `Bearer ${token}`,
      }
    : extraHeaders
}

const emitAuthChanged = () => {
  window.dispatchEvent(new CustomEvent('gh-auth-changed'))
}

const storeAuthUser = (user) => {
  localStorage.setItem('gh_user', JSON.stringify(user))
  emitAuthChanged()
}

const clearStoredAuth = () => {
  localStorage.removeItem('gh_token')
  localStorage.removeItem('gh_user')
  emitAuthChanged()
}

const storeEventInterests = (items) => {
  localStorage.setItem('gh_event_interests', JSON.stringify(items))
}

const applyTheme = (theme) => {
  const resolvedTheme = theme === 'ocean' ? 'ocean' : 'light'
  document.documentElement.classList.toggle('dark', resolvedTheme === 'ocean')
  document.body.classList.toggle('theme-ocean', resolvedTheme === 'ocean')
  localStorage.setItem('gh_theme', resolvedTheme)
  window.dispatchEvent(new CustomEvent('gh-theme-changed', { detail: resolvedTheme }))
}

const getUserInitials = (user) => {
  const first = String(user?.firstName || '').trim().charAt(0)
  const last = String(user?.lastName || '').trim().charAt(0)
  const initials = `${first}${last}`.trim().toUpperCase()
  if (initials) return initials
  return String(user?.email || 'U').trim().charAt(0).toUpperCase() || 'U'
}

const cityOptions = ['Gjilan']
const normalizeUiText = (value) => String(value || '').trim().toLowerCase()
const resolveMediaUrl = (value) => {
  const trimmed = String(value || '').trim()
  if (!trimmed) return ''
  if (/^https?:\/\//i.test(trimmed) || trimmed.startsWith('data:') || trimmed.startsWith('blob:')) {
    return trimmed
  }
  if (trimmed.startsWith('/uploads/')) {
    if (typeof window === 'undefined') return `http://localhost:4000${trimmed}`
    return `${window.location.protocol}//${window.location.hostname}:4000${trimmed}`
  }
  return trimmed
}
const isLegacyDemoPost = (post) => {
  const title = String(post?.title || '').trim()
  const content = String(post?.content || post?.description || '').trim()
  const source = normalizeUiText(`${title} ${content}`)
  return /^gh demo\b/i.test(title) || /postim demo/.test(source)
}
const normalizePostMedia = (post) => ({
  ...post,
  images: (
    Array.isArray(post?.images) && post.images.length
      ? post.images
      : [post?.image, post?.imageUrl, post?.coverImage, post?.heroImage]
  )
    .map(resolveMediaUrl)
    .filter(Boolean),
})
const normalizeExternalUrl = (value) => {
  const trimmed = String(value || '').trim()
  if (!trimmed) return ''
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
}

const sanitizePhoneLinkValue = (value) => String(value || '').replace(/[^\d+]/g, '')
const buildWhatsappUrl = (value) => {
  const normalized = sanitizePhoneLinkValue(value).replace(/^\+/, '')
  return normalized ? `https://wa.me/${normalized}` : ''
}
const buildViberUrl = (value) => {
  const normalized = sanitizePhoneLinkValue(value)
  return normalized ? `viber://chat?number=${encodeURIComponent(normalized)}` : ''
}

const getMarketplaceContactLabel = (post) =>
  normalizeUiText(post?.category) === 'blej' ? 'bleresin' : 'shitesin'

const getMarketplaceSocialLinks = (post) =>
  [
    {
      id: 'facebook',
      label: 'Facebook',
      href: normalizeExternalUrl(post?.facebookUrl),
    },
    {
      id: 'instagram',
      label: 'Instagram',
      href: normalizeExternalUrl(post?.instagramUrl),
    },
    {
      id: 'website',
      label: 'Website',
      href: normalizeExternalUrl(post?.websiteUrl),
    },
  ].filter((entry) => entry.href)

const getMarketplaceChannelLinks = (post) =>
  [
    {
      id: 'phone',
      label: 'Tel',
      href: String(post?.contactPhone || '').trim()
        ? `tel:${String(post.contactPhone).trim()}`
        : '',
      value: String(post?.contactPhone || '').trim(),
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      href: buildWhatsappUrl(post?.whatsappNumber || post?.contactPhone),
      value: String(post?.whatsappNumber || '').trim(),
    },
    {
      id: 'viber',
      label: 'Viber',
      href: buildViberUrl(post?.viberNumber || post?.contactPhone),
      value: String(post?.viberNumber || '').trim(),
    },
  ].filter((entry) => entry.href)

const splitProfileList = (value, limit = Infinity) =>
  String(value || '')
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean)
    .slice(0, limit)

const parseRequestProfile = (post) => {
  const content = String(post?.content || '')
  const readLine = (label) => {
    const match = content.match(new RegExp(`${label}:\\s*(.+)`, 'i'))
    return match?.[1]?.trim() || ''
  }
  return {
    lookingFor: readLine('Kerkoj') || post?.title || '',
    age: readLine('Mosha'),
    village: readLine('Rruga') || readLine('Fshati'),
    skills: readLine('Aftesite'),
    strengths: readLine('Perparesite'),
    experienceYears: readLine('Eksperienca'),
    education: readLine('Shkollimi'),
    languages: readLine('Gjuhet'),
    availability: readLine('Orari'),
    drivingLicense: readLine('Patenta'),
    details: readLine('Pershkrimi') || content,
  }
}

const getEmployerNameFromPost = (post) => {
  const explicit =
    String(post?.businessName || '').trim() ||
    String(post?.contactName || '').trim()
  if (explicit) return explicit
  const authorEmail = String(post?.authorEmail || '').trim()
  if (authorEmail.includes('@')) {
    return authorEmail.split('@')[0].replace(/[._-]+/g, ' ')
  }
  return 'Biznes lokal'
}

const getAnnouncementDemoFallback = (post) => {
  const title = String(post?.title || '')
  if (normalizeUiText(post?.category) !== 'shpallje') return {}
  if (/lina/i.test(title)) {
    return {
      contactPhone: '+38344123456',
      whatsappNumber: '+38344123456',
      authorEmail: 'lina.bajrami@gjilanhub.com',
      facebookUrl: 'https://facebook.com/lina.bajrami.work',
      instagramUrl: 'https://instagram.com/lina.bajrami.work',
      websiteUrl: 'https://linkedin.com/in/lina-bajrami-demo',
      content:
        'Sektori: Gastronomi\nPunedhenesi: Lina Bajrami\nPaga: Me marreveshje\nOrari: Full-time\nKerkesat: Pervoja sipas pozites, Komunikim i mire, Gadishmeri per pune\nShkollimi: I mesem\nGjuhet: Shqip\nPershkrimi: Kerkojme staf te rregullt dhe te pergjegjshem per angazhim te menjehershem ne biznes lokal ne Gjilan.',
    }
  }
  if (/mentor/i.test(title)) {
    return {
      contactPhone: '+38349111223',
      whatsappNumber: '+38349111223',
      authorEmail: 'mentor.lladrovci@gjilanhub.com',
      facebookUrl: 'https://facebook.com/mentor.lladrovci.biz',
      instagramUrl: 'https://instagram.com/mentor.lladrovci.biz',
      websiteUrl: 'https://linkedin.com/in/mentor-lladrovci-demo',
    }
  }
  if (/arta/i.test(title)) {
    return {
      contactPhone: '+38345888770',
      whatsappNumber: '+38345888770',
      authorEmail: 'arta.shala@gjilanhub.com',
      facebookUrl: 'https://facebook.com/arta.shala.office',
      instagramUrl: 'https://instagram.com/arta.shala.office',
      websiteUrl: 'https://linkedin.com/in/arta-shala-demo',
    }
  }
  return {}
}

const enrichAnnouncementPost = (post) => {
  if (normalizeUiText(post?.category) !== 'shpallje') return post
  const fallback = getAnnouncementDemoFallback(post)
  return {
    ...fallback,
    ...post,
    contactPhone: String(post?.contactPhone || fallback.contactPhone || '').trim(),
    whatsappNumber: String(post?.whatsappNumber || fallback.whatsappNumber || '').trim(),
    authorEmail: String(post?.authorEmail || fallback.authorEmail || '').trim(),
    facebookUrl: String(post?.facebookUrl || fallback.facebookUrl || '').trim(),
    instagramUrl: String(post?.instagramUrl || fallback.instagramUrl || '').trim(),
    websiteUrl: String(post?.websiteUrl || fallback.websiteUrl || '').trim(),
    content: String(post?.content || fallback.content || '').trim(),
  }
}

const detectAnnouncementSector = (post) => {
  const source = getPostSource(post)
  if (/(kuzhin|restoran|kamerier|barist|gastronom|fast-food|piceri)/.test(source)) {
    return 'Gastronomi'
  }
  if (/(developer|it|software|web|design|photoshop|canva|program|teknolog)/.test(source)) {
    return 'IT'
  }
  if (/(ndertim|gips|murator|fasad|servis terreni|punetor fizik|montim)/.test(source)) {
    return 'Ndertim'
  }
  if (/(transport|shofer|driver|kamion|vetur|logjistik)/.test(source)) {
    return 'Transport'
  }
  return 'Biznes'
}

const getAnnouncementSectorMeta = (sector) => {
  const normalized = normalizeUiText(sector)
  if (normalized === 'gastronomi') {
    return { label: 'Gastronomi', tone: 'orange' }
  }
  if (normalized === 'patundshmeri' || normalized === 'patundshmeri / qira') {
    return { label: 'Patundshmeri', tone: 'emerald' }
  }
  if (normalized === 'auto' || normalized === 'transport') {
    return { label: normalized === 'transport' ? 'Transport' : 'Auto', tone: 'blue' }
  }
  if (normalized === 'teknologji' || normalized === 'it') {
    return { label: normalized === 'it' ? 'IT' : 'Teknologji', tone: 'purple' }
  }
  if (normalized === 'ndertim') {
    return { label: 'Ndertim', tone: 'emerald' }
  }
  return { label: sector || 'Biznes', tone: 'slate' }
}

const parseAnnouncementProfile = (post) => {
  const content = String(post?.content || '')
  const lines = content
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
  const readLine = (...labels) => {
    const normalizedLabels = labels.map((label) => normalizeUiText(label))
    const match = lines.find((line) => {
      const [rawLabel] = line.split(':')
      return normalizedLabels.includes(normalizeUiText(rawLabel))
    })
    return match?.split(':').slice(1).join(':').trim() || ''
  }
  const sector = readLine('Sektori') || detectAnnouncementSector(post)
  const employer = readLine('Punëdhënësi', 'Punedhenesi', 'Punëdhënës') || getEmployerNameFromPost(post)
  const salary = readLine('Paga') || (post?.price ? `${post.price} €` : 'Me marrëveshje')
  const workType =
    readLine('Orari', 'Orari i punës', 'Lloji i punës', 'Lloji i punes') ||
    (/(part-time|part time|pjesshem)/i.test(content)
      ? 'Part-time'
      : /(night|naten|nderrim)/i.test(content)
        ? 'Night shift'
        : 'Full-time')
  const requirements = splitProfileList(readLine('Kërkesat', 'Kerkesat', 'Aftësitë', 'Aftesite'), 8)
  const languages = splitProfileList(readLine('Gjuhët', 'Gjuhet'), 6)
  const about =
    readLine('Përshkrimi', 'Pershkrimi', 'Rreth punës', 'Rreth punes') ||
    content
  return {
    sector,
    employer,
    salary,
    workType,
    agePreferred: readLine('Mosha') || '18+',
    education: readLine('Shkollimi') || 'I mesëm',
    languages,
    requirements,
    about,
    status: String(post?.status || 'active').toLowerCase() === 'active' ? 'Active' : 'Draft',
  }
}

const getRequestAgeValue = (post) => {
  const profile = parseRequestProfile(post)
  const match = String(profile.age || '').match(/\d+/)
  return match ? Number(match[0]) : null
}

const getRequestExperienceValue = (post) => {
  const profile = parseRequestProfile(post)
  const match = String(profile.experienceYears || '').match(/\d+/)
  return match ? Number(match[0]) : null
}

const DATA = {
  shes: [
    {
      _id: 'shes-iphone-15-pro-max',
      title: 'iPhone 15 Pro Max 256GB i ri',
      category: 'Shes',
      location: 'Lagja Arberia, Gjilan',
      content:
        'Telefoni eshte i blere ne fund te marsit, pa asnje shenje perdorimi dhe me bateri 100%. Vjen me kuti, kabllo origjinale dhe fature. Nese jeni serioz, mund ta shihni live ne Arberi dhe ta testoni para blerjes.',
      price: 1090,
      contactPhone: '+38344980121',
      whatsappNumber: '+38344980121',
      viberNumber: '+38344980121',
      facebookUrl: 'https://facebook.com/market.gjilan.mobile',
      instagramUrl: 'https://instagram.com/mobile.gjilan',
      websiteUrl: '',
      images: [
        'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=1400&q=80',
      ],
      status: 'active',
      createdAt: '2026-05-05T12:10:00.000Z',
    },
    {
      _id: 'shes-golf-7-rline',
      title: 'VW Golf 7 2017 R-Line 2.0 TDI',
      category: 'Shes',
      location: 'Dardania, Gjilan',
      content:
        'Vetura eshte ne gjendje shume te mire, e doganuar dhe me servis te kryer para dy javesh. Ka klime dy-zonale, kamera mbrapa dhe goma vere me fellne 18. Mundesi kontrolli te servisi sipas deshires.',
      price: 13900,
      contactPhone: '+38344331002',
      whatsappNumber: '+38344331002',
      viberNumber: '+38344331002',
      facebookUrl: 'https://facebook.com/auto.gjilani',
      instagramUrl: 'https://instagram.com/auto.gjilani',
      websiteUrl: '',
      images: [
        'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1400&q=80',
      ],
      status: 'active',
      createdAt: '2026-05-04T17:45:00.000Z',
    },
    {
      _id: 'shes-banese-lagja-spitalit',
      title: 'Banese 85m2 te Lagja e Spitalit',
      category: 'Shes',
      location: 'Lagja e Spitalit, Gjilan',
      content:
        'Banesa ka 2 dhoma gjumi, sallon me kuzhine, 2 banjo dhe ballkon me pamje te hapur. Ndodhet ne katin e katert me lift funksional dhe hyrje te rregullt. E pershtatshme si per banim ashtu edhe per investim me qira.',
      price: 78500,
      contactPhone: '+38349200411',
      whatsappNumber: '+38349200411',
      viberNumber: '',
      facebookUrl: 'https://facebook.com/prona.gjilan.center',
      instagramUrl: 'https://instagram.com/prona.gjilan',
      websiteUrl: 'https://prona-gjilan.example/banese-85m2',
      images: [
        'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1400&q=80',
      ],
      status: 'active',
      createdAt: '2026-05-03T09:30:00.000Z',
    },
    {
      _id: 'shes-macbook-air-m2',
      title: 'MacBook Air M2 13-inch 2023',
      category: 'Shes',
      location: 'Qendra, Gjilan',
      content:
        'Laptopi eshte perdorur vetem per fakultet dhe pune zyre, pa gervishtje dhe me performance shume te mire. Ka 8GB RAM dhe 256GB SSD. Vjen me adapter origjinal dhe case mbrojtes falas.',
      price: 920,
      contactPhone: '+38345771144',
      whatsappNumber: '+38345771144',
      viberNumber: '',
      facebookUrl: '',
      instagramUrl: 'https://instagram.com/tech.gjilan.store',
      websiteUrl: '',
      images: [
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1400&q=80',
      ],
      status: 'active',
      createdAt: '2026-05-02T15:20:00.000Z',
    },
    {
      _id: 'shes-sofe-kendore',
      title: 'Shes sofe kendore si e re 280x220',
      category: 'Shes',
      location: 'Lagjja e Muhaxhereve, Gjilan',
      content:
        'Sofja eshte blere vitin e kaluar dhe eshte ruajtur shume mire, pa njolla dhe pa demtime. Hapet edhe per fjetje dhe ka depo te brendshme. Transporti mund te rregullohet ne Gjilan me marreveshje.',
      price: 430,
      contactPhone: '+38344150777',
      whatsappNumber: '+38344150777',
      viberNumber: '+38344150777',
      facebookUrl: 'https://facebook.com/mobilje.gjilan.home',
      instagramUrl: '',
      websiteUrl: '',
      images: [
        'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80',
      ],
      status: 'active',
      createdAt: '2026-05-01T18:05:00.000Z',
    },
    {
      _id: 'shes-audi-a3-2015',
      title: 'Audi A3 2015 automatik ne gjendje shume te mire',
      category: 'Shes',
      location: 'Dardania, Gjilan',
      content:
        'Shitet Audi A3 Sportback 2.0 TDI, automatik, me servis te kryer dhe goma te reja. Vetura eshte e ruajtur mire, me interier te paster dhe mundesi kontrolli te mekaniku sipas deshires.',
      price: 12300,
      contactPhone: '+38344776220',
      whatsappNumber: '+38344776220',
      viberNumber: '+38344776220',
      facebookUrl: 'https://facebook.com/autotregu.dardania',
      instagramUrl: 'https://instagram.com/autotregu.dardania',
      websiteUrl: '',
      images: [
        'https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=80',
      ],
      status: 'active',
      createdAt: '2026-04-30T16:20:00.000Z',
    },
    {
      _id: 'shes-ps5-me-lojera',
      title: 'PlayStation 5 me dy kontrollera dhe loje FIFA',
      category: 'Shes',
      location: 'Qendra, Gjilan',
      content:
        'PS5 eshte ne gjendje perfekte, pa zhurma dhe pa kurrfare problemi teknik. Vjen me dy kontrollera origjinale dhe nje loje FIFA. Mund ta provojme ne vend para se me e marre.',
      price: 520,
      contactPhone: '+38345880123',
      whatsappNumber: '+38345880123',
      viberNumber: '',
      facebookUrl: '',
      instagramUrl: 'https://instagram.com/gaming.gjilan',
      websiteUrl: '',
      images: [
        'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=1400&q=80',
      ],
      status: 'active',
      createdAt: '2026-04-29T19:15:00.000Z',
    },
    {
      _id: 'shes-truall-arberi',
      title: 'Shes truall 4.5 ari ne Arberi me dokumente',
      category: 'Shes',
      location: 'Lagja Arberia, Gjilan',
      content:
        'Trualli ndodhet ne zone te qete dhe ka qasje te mire ne rruge. I pershtatshem per ndertim shtepie familjare ose vile te vogel. Dokumentacioni eshte ne rregull dhe bartja behet menjehere.',
      price: 39500,
      contactPhone: '+38349221009',
      whatsappNumber: '+38349221009',
      viberNumber: '',
      facebookUrl: 'https://facebook.com/prona.arberi.gjilan',
      instagramUrl: '',
      websiteUrl: '',
      images: [
        'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=80',
      ],
      status: 'active',
      createdAt: '2026-04-28T11:45:00.000Z',
    },
    {
      _id: 'shes-bmw-320d-2013',
      title: 'BMW 320d 2013, manual, e ruajtur mire',
      category: 'Shes',
      location: 'Kamnik, Gjilan',
      content:
        'BMW 320d me motor te mire, klimë funksionale dhe interier te paster. Ka 240 mije kilometra dhe serviset jane mbajt me kohe. Vetura eshte per perdorim familjar dhe nuk ka nevoje per investim urgjent.',
      price: 9650,
      contactPhone: '+38349111882',
      whatsappNumber: '+38349111882',
      viberNumber: '+38349111882',
      facebookUrl: '',
      instagramUrl: 'https://instagram.com/auto.kamnik',
      websiteUrl: '',
      images: [
        'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=80',
      ],
      status: 'active',
      createdAt: '2026-04-27T14:35:00.000Z',
    },
    {
      _id: 'shes-krevat-femijesh',
      title: 'Shes krevat per femije me dyshek, shume pak i perdorur',
      category: 'Shes',
      location: 'Lagja e Spitalit, Gjilan',
      content:
        'Krevati eshte i ruajtur mire, pa demtime dhe vjen bashke me dyshek. E kemi perdorur pak muaj dhe tash nuk na duhet me. I pershtatshem per femije te vegjel dhe merret menjehere.',
      price: 115,
      contactPhone: '+38344733018',
      whatsappNumber: '+38344733018',
      viberNumber: '',
      facebookUrl: '',
      instagramUrl: '',
      websiteUrl: '',
      images: [
        'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=80',
      ],
      status: 'active',
      createdAt: '2026-04-26T10:05:00.000Z',
    },
    {
      _id: 'shes-hp-laptop-i7',
      title: 'Shes laptop HP i7 16GB RAM, i pershtatshem per pune',
      category: 'Shes',
      location: 'Qendra, Gjilan',
      content:
        'Laptopi punon shume mire per zyre, fakultet dhe pune online. Ka SSD, 16GB RAM dhe bateri ne gjendje te mire. Nuk ka defekte dhe vjen me karikues origjinal.',
      price: 540,
      contactPhone: '+38344589001',
      whatsappNumber: '+38344589001',
      viberNumber: '',
      facebookUrl: '',
      instagramUrl: 'https://instagram.com/tech.center.gjilan',
      websiteUrl: '',
      images: [
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1400&q=80',
      ],
      status: 'active',
      createdAt: '2026-04-25T17:40:00.000Z',
    },
  ],
  blej: [
    {
      _id: 'blej-veture-5000',
      title: 'Kerkoj veture deri ne 5000€',
      category: 'Blej',
      location: 'Dardania, Gjilan',
      content:
        'Kerkoj veture familjare me nafte ose benzin, mundesisht Golf 5, Astra J ose Focus. Buxheti im eshte deri ne 5000 euro dhe dua qe vetura te jete me dokumente te rregullta. Nese keni diqka te mire, me shkruani me foto dhe kilometrazhen.',
      price: 5000,
      contactPhone: '+38344833221',
      whatsappNumber: '+38344833221',
      viberNumber: '+38344833221',
      facebookUrl: '',
      instagramUrl: '',
      websiteUrl: '',
      images: [
        'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=80',
      ],
      status: 'active',
      createdAt: '2026-05-05T08:35:00.000Z',
    },
    {
      _id: 'blej-laptop-student',
      title: 'Blej laptop per student',
      category: 'Blej',
      location: 'Qendra, Gjilan',
      content:
        'Kerkoj laptop per fakultet dhe pune bazike ne Word, Excel e Zoom. Me mjafton diqka e ruajtur mire me bateri ne gjendje te mire dhe SSD. Buxheti im eshte 200 deri 500 euro, varesisht modelit dhe gjendjes.',
      price: 500,
      contactPhone: '+38349554210',
      whatsappNumber: '+38349554210',
      viberNumber: '',
      facebookUrl: '',
      instagramUrl: 'https://instagram.com/ardian.student.gjilan',
      websiteUrl: '',
      images: [
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1400&q=80',
      ],
      status: 'active',
      createdAt: '2026-05-04T13:25:00.000Z',
    },
    {
      _id: 'blej-banese-qira-universitet',
      title: 'Kerkoj banese me qira afer Universitetit',
      category: 'Blej',
      location: 'Qendra, Gjilan',
      content:
        'Jam ne kerkim te nje banese 1+1 ose garsoniere afer Universitetit "Kadri Zeka". Do te doja kontrate minimale njevjecare dhe banese te mobiluar. Buxheti mujor deri ne 250 euro, me perparesi hyrjet e qeta dhe ngrohja e rregullt.',
      price: 250,
      contactPhone: '+38344778111',
      whatsappNumber: '+38344778111',
      viberNumber: '',
      facebookUrl: '',
      instagramUrl: '',
      websiteUrl: '',
      images: [
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80',
      ],
      status: 'active',
      createdAt: '2026-05-03T19:10:00.000Z',
    },
    {
      _id: 'blej-iphone-14-pro',
      title: 'Kerkoj iPhone 14 Pro ose 15 me garanci',
      category: 'Blej',
      location: 'Lagja Arberia, Gjilan',
      content:
        'Blej iPhone 14 Pro ose iPhone 15, preferoj ngjyre black ose natural titanium. Dua pajisje te paster, pa nderrime pjese dhe me bateri sa me te mire. Buxheti varet prej modelit, por jam gati te paguaj menjehere nese telefoni eshte ne rregull.',
      price: 850,
      contactPhone: '+38345890990',
      whatsappNumber: '+38345890990',
      viberNumber: '+38345890990',
      facebookUrl: '',
      instagramUrl: '',
      websiteUrl: '',
      images: [
        'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1400&q=80',
      ],
      status: 'active',
      createdAt: '2026-05-02T11:50:00.000Z',
    },
    {
      _id: 'blej-opel-corsa-polo',
      title: 'Blej Opel Corsa ose VW Polo deri ne 3000€',
      category: 'Blej',
      location: 'Kamnik, Gjilan',
      content:
        'Kerkoj veture te vogel per qytet, mundesisht me shpenzime te vogla dhe me dokumente te rregullta. Nuk po du me pas investime te medha, veq me qene ne gjendje te mire per perdorim ditor.',
      price: 3000,
      contactPhone: '+38344882012',
      whatsappNumber: '+38344882012',
      viberNumber: '',
      facebookUrl: '',
      instagramUrl: '',
      websiteUrl: '',
      images: [
        'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1400&q=80',
      ],
      status: 'active',
      createdAt: '2026-05-01T16:10:00.000Z',
    },
    {
      _id: 'blej-dru-dimer-12m',
      title: 'Blej dru per dimer, 12 metra me transport',
      category: 'Blej',
      location: 'Lagja e Spitalit, Gjilan',
      content:
        'Kerkoj dru te thata per dimer, rreth 12 metra, me mundesi transporti deri te shtepia. Me intereson me qene mall i mire dhe me cmim korrekt. Kush ka seriozisht le te me shkruaj.',
      price: 650,
      contactPhone: '+38345770044',
      whatsappNumber: '+38345770044',
      viberNumber: '+38345770044',
      facebookUrl: '',
      instagramUrl: '',
      websiteUrl: '',
      images: [
        'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1400&q=80',
      ],
      status: 'active',
      createdAt: '2026-04-30T18:00:00.000Z',
    },
    {
      _id: 'blej-ps5-xbox',
      title: 'Blej PS5 ose Xbox Series S me cmim te mire',
      category: 'Blej',
      location: 'Qendra, Gjilan',
      content:
        'Kerkoj konzolle ne gjendje te mire, me pakten nje kontrollere dhe kabllat origjinale. Nuk po du pajisje te hapura ose me defekte. Buxheti varet prej gjendjes dhe pajisjeve shtese.',
      price: 320,
      contactPhone: '+38344678031',
      whatsappNumber: '+38344678031',
      viberNumber: '',
      facebookUrl: '',
      instagramUrl: '',
      websiteUrl: '',
      images: [
        'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=1400&q=80',
      ],
      status: 'active',
      createdAt: '2026-04-29T13:45:00.000Z',
    },
    {
      _id: 'blej-sofe-sallon',
      title: 'Kerkoj sofe per sallon, ngjyre gri ose bezhe',
      category: 'Blej',
      location: 'Dardania, Gjilan',
      content:
        'Kerkoj sofe te ruajtur mire, mundesisht kendore ose treshe me dysh. Nuk po du me qene e demtuar ose me njolla. Kush ka le te dergoj foto dhe permasat ne WhatsApp.',
      price: 260,
      contactPhone: '+38349200312',
      whatsappNumber: '+38349200312',
      viberNumber: '',
      facebookUrl: '',
      instagramUrl: '',
      websiteUrl: '',
      images: [
        'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1400&q=80',
      ],
      status: 'active',
      createdAt: '2026-04-28T15:25:00.000Z',
    },
    {
      _id: 'blej-frigorifer-banese',
      title: 'Blej frigorifer per banese me qira',
      category: 'Blej',
      location: 'Gjilan',
      content:
        'Kerkoj frigorifer funksional, jo shume te madh, per perdorim ne banese me qira. Nuk ka problem nese ka pak shenja perdorimi, veq me ftohe mire dhe me qene i paster.',
      price: 120,
      contactPhone: '+38344155523',
      whatsappNumber: '+38344155523',
      viberNumber: '',
      facebookUrl: '',
      instagramUrl: '',
      websiteUrl: '',
      images: [
        'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=1400&q=80',
      ],
      status: 'active',
      createdAt: '2026-04-27T11:30:00.000Z',
    },
    {
      _id: 'blej-biciklete-femije',
      title: 'Blej biciklete per femije 8-10 vjec',
      category: 'Blej',
      location: 'Gjilan',
      content:
        'Kerkoj biciklete per djale, me rrota ne gjendje te mire dhe kornize te forte. Nuk ka nevoje me qene e re, veq me qene e rregullt dhe e sigurt per perdorim.',
      price: 90,
      contactPhone: '+38344922112',
      whatsappNumber: '+38344922112',
      viberNumber: '',
      facebookUrl: '',
      instagramUrl: '',
      websiteUrl: '',
      images: [
        'https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?auto=format&fit=crop&w=1400&q=80',
      ],
      status: 'active',
      createdAt: '2026-04-26T09:50:00.000Z',
    },
    {
      _id: 'blej-garsoniere-qender',
      title: 'Kerkoj garsoniere ne qender per qira afatgjate',
      category: 'Blej',
      location: 'Qendra, Gjilan',
      content:
        'Kerkoj garsoniere te vogel per nje person, me banjo dhe kuzhine brenda. Do ta marr per kohe me te gjate, veq me qene e paster dhe ne zone te qete. Buxheti mujor deri ne 180 euro.',
      price: 180,
      contactPhone: '+38344561190',
      whatsappNumber: '+38344561190',
      viberNumber: '',
      facebookUrl: '',
      instagramUrl: '',
      websiteUrl: '',
      images: [
        'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1400&q=80',
      ],
      status: 'active',
      createdAt: '2026-04-25T14:00:00.000Z',
    },
  ],
  pune: [
    {
      _id: 'pune-kamarier-bistro-qendra',
      title: 'Kërkohet kamarier - Bistro Qendra',
      category: 'Shpallje',
      location: 'Qendra, Gjilan',
      content:
        'Sektori: Gastronomi\nPunëdhënësi: Bistro Qendra\nPaga: Me marrëveshje\nOrari: Full-time\nKërkesat: Përvojë e preferuar në shërbim, komunikim i mirë me klientët, korrektësi dhe gatishmëri për turne\nShkollimi: I mesëm\nGjuhët: Shqip, English bazik\nPërshkrimi: Bistro Qendra kërkon kamarier për ekip afatgjatë. Puna është me orar të plotë, ambient i rregullt dhe pagë korrekte sipas angazhimit. Përparësi kanë kandidatët që kanë punuar më parë në lokal ose restorant.',
      contactPhone: '+38344744002',
      whatsappNumber: '+38344744002',
      viberNumber: '+38344744002',
      facebookUrl: 'https://facebook.com/bistroqendra.gjilan',
      instagramUrl: 'https://instagram.com/bistroqendra.gjilan',
      websiteUrl: '',
      status: 'active',
      createdAt: '2026-05-06T08:40:00.000Z',
    },
    {
      _id: 'pune-junior-graphic-designer-remote',
      title: 'Junior Graphic Designer - Remote',
      category: 'Shpallje',
      location: 'Gjilan',
      content:
        'Sektori: IT\nPunëdhënësi: Pixel North Studio\nPaga: 500 € - 700 €\nOrari: Full-time\nKërkesat: Njohuri në Photoshop, Illustrator ose Figma, sy për detaje dhe aftësi për të respektuar afatet\nShkollimi: Fakultet relevant ose kurs profesional\nGjuhët: Shqip, English\nPërshkrimi: Studio kreative po kërkon dizajner junior për punë remote nga Gjilani ose qytetet përreth. Roli përfshin postime sociale, banera reklamues dhe materiale branding. Puna është e përshtatshme për dikë që ka portfolio bazike dhe dëshirë me u rritë në ekip.',
      contactPhone: '+38349488220',
      whatsappNumber: '+38349488220',
      viberNumber: '',
      facebookUrl: '',
      instagramUrl: 'https://instagram.com/pixelnorth.studio',
      websiteUrl: 'https://pixelnorth.example',
      status: 'active',
      createdAt: '2026-05-05T14:25:00.000Z',
    },
    {
      _id: 'pune-mjeshter-knauf-gips',
      title: 'Mjeshtër për Knauf dhe gips',
      category: 'Shpallje',
      location: 'Lagja e Spitalit, Gjilan',
      content:
        'Sektori: Ndërtim\nPunëdhënësi: NTP Muri\nPaga: Me marrëveshje\nOrari: Full-time\nKërkesat: Përvojë praktike në knauf, montim profilesh, nivelim dhe përfundime të pastra në terren\nShkollimi: Nuk kërkohet specifikisht\nGjuhët: Shqip\nPërshkrimi: Kërkohet mjeshtër serioz për projekte banimi në Gjilan dhe rrethinë. Pagesa bëhet me marrëveshje sipas aftësisë dhe volumit të punës. Nëse dini me punu pastër dhe jeni korrekt me orarin, kontaktoni direkt.',
      contactPhone: '+38345880812',
      whatsappNumber: '+38345880812',
      viberNumber: '+38345880812',
      facebookUrl: '',
      instagramUrl: '',
      websiteUrl: '',
      status: 'active',
      createdAt: '2026-05-04T10:10:00.000Z',
    },
    {
      _id: 'pune-shofer-distribucion-lokal',
      title: 'Shofer per distribucion lokal ne Gjilan',
      category: 'Shpallje',
      location: 'Industriale, Gjilan',
      content:
        'Sektori: Transport\nPunedhenesi: Fresh Market Distribution\nPaga: 750 € - 900 €\nOrari: Full-time\nKerkesat: Patente kategoria B, pergjegjesi ne dorezim malli, komunikim i mire dhe njohje te qytetit\nShkollimi: I mesem\nGjuhet: Shqip\nPershkrimi: Kompania kerkon shofer per shperndarje ditore ne markete dhe lokale ne Gjilan. Orari eshte stabil, automjeti i kompanise dhe pagesa e rregullt. Perparesi kane personat me eksperience ne distribucion ushqimor.',
      contactPhone: '+38344710177',
      whatsappNumber: '+38344710177',
      viberNumber: '',
      facebookUrl: 'https://facebook.com/freshmarketdistribution',
      instagramUrl: '',
      websiteUrl: '',
      status: 'active',
      createdAt: '2026-05-03T16:55:00.000Z',
    },
  ],
  evente: [
    {
      _id: 'event-futsall-bashkim-selishta',
      title: 'Turneu i Futbollit te Vogel - Palestra Bashkim Selishta',
      category: 'Evente',
      location: 'Palestra Bashkim Selishta, Gjilan',
      content:
        'Lloji: Sport\nOrganizatori: KF Dardania Junior\nData: 2026-05-10\nOra: 11:00\nHyrja: 2 €\nLokacioni: Palestra Bashkim Selishta, Gjilan\nPershkrimi: Turne nje ditor me ekipe nga lagjet e Gjilanit dhe rrethines. Do te kete lojera gjysme-finale dhe finale ne pasdite, me kupe per tre vendet e para. Regjistrimi i ekipeve mbyllet me 09 maj ne ora 20:00.',
      contactPhone: '+38344950010',
      facebookUrl: 'https://facebook.com/kfdardaniajunior',
      instagramUrl: 'https://instagram.com/kfdardaniajunior',
      websiteUrl: '',
      images: [
        'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1400&q=80',
      ],
      status: 'active',
      createdAt: '2026-05-06T09:00:00.000Z',
    },
    {
      _id: 'event-mbremje-poetike-biblioteka',
      title: 'Mbremje Poetike te Biblioteka e Qytetit',
      category: 'Evente',
      location: 'Biblioteka e Qytetit, Gjilan',
      content:
        'Lloji: Kulture\nOrganizatori: Biblioteka e Qytetit Gjilan\nData: 2026-05-12\nOra: 18:30\nHyrja: Falas\nLokacioni: Biblioteka e Qytetit, Gjilan\nPershkrimi: Nje mbremje e qete me lexime poetike nga autore te rinj dhe dashamires te librit. Programi zgjat rreth dy ore dhe ne fund ka bisede te hapur me publikun. Eventi eshte i hapur per nxenes, studente dhe familje.',
      contactPhone: '+38344288060',
      facebookUrl: 'https://facebook.com/bibliotekagjilan',
      instagramUrl: 'https://instagram.com/biblioteka.gjilan',
      websiteUrl: '',
      images: [
        'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=1400&q=80',
      ],
      status: 'active',
      createdAt: '2026-05-05T13:35:00.000Z',
    },
    {
      _id: 'event-koncert-live-parku-qytetit',
      title: 'Koncert live - Parku i Qytetit',
      category: 'Evente',
      location: 'Parku i Qytetit, Gjilan',
      content:
        'Lloji: Muzike\nOrganizatori: Qendra Rinore Gjilan\nData: 2026-05-14\nOra: 20:00\nHyrja: Falas\nLokacioni: Parku i Qytetit, Gjilan\nPershkrimi: Koncert ne ambient te hapur me bende lokale dhe repertor te perzier, nga pop-rock deri te kenget qytetare. Do te kete zone per ulje, pije freskuese dhe hapesire per familje. Keshillohet me ardh pak me heret per shkak te fluksit.',
      contactPhone: '+38344877001',
      facebookUrl: 'https://facebook.com/qendrarinoregjilan',
      instagramUrl: 'https://instagram.com/qendrarinore.gjilan',
      websiteUrl: '',
      images: [
        'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1400&q=80',
      ],
      status: 'active',
      createdAt: '2026-05-04T18:20:00.000Z',
    },
    {
      _id: 'event-workshop-startup-hub',
      title: 'Punetori per startup dhe freelance - Innovation Hub Gjilan',
      category: 'Evente',
      location: 'Innovation Hub Gjilan',
      content:
        'Lloji: Kulture\nOrganizatori: Innovation Hub Gjilan\nData: 2026-05-16\nOra: 17:00\nHyrja: 5 €\nLokacioni: Innovation Hub Gjilan\nPershkrimi: Sesion praktik per te rinj qe duan me fillu freelance ose me zhvillu ide startup. Do te flitet per klientet e pare, portfolion dhe gabimet qe duhen shmange ne fillim. Vendet jane te limituara dhe rezervimi behet me paraqitje ne WhatsApp.',
      contactPhone: '+38349400550',
      facebookUrl: 'https://facebook.com/innovationhubgjilan',
      instagramUrl: 'https://instagram.com/innovationhubgjilan',
      websiteUrl: 'https://innovationhub.example',
      images: [
        'https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&w=1400&q=80',
      ],
      status: 'active',
      createdAt: '2026-05-03T12:45:00.000Z',
    },
  ],
}

const demoMarketplacePosts = [...DATA.blej, ...DATA.shes]

const demoRequestPosts = [
  {
    _id: 'demo-kerkoj-pune-kuzhine',
    title: 'Kerkoj pune ne kuzhine ose restorant',
    category: 'Kerkoj',
    location: 'Gjilan',
    content:
      'Kerkoj: Pune ne kuzhine, fast-food ose restorant\nMosha: 23\nRruga: Gjilan\nAftesite: Ndihmes kuzhine, pergatitje sallatash, pastrim, sigurime ushqimore\nPerparesite: I shpejte, korrekt, i pergjegjshem, komunikues\nEksperienca: 2 vite\nShkollimi: Shkolla e Mesme Teknike\nGjuhet: Shqip (Native), English (Basic)\nOrari: Full-time, Part-time, Night Shifts\nPatenta: Kategoria B\nPershkrimi: Kerkoj pune me orar te plote ose pjesshem. Jam i gatshem te filloj menjehere dhe mund te punoj edhe ne nderrim te dyte.',
    price: undefined,
    contactPhone: '+38344101010',
    whatsappNumber: '+38344101010',
    viberNumber: '+38344101010',
    facebookUrl: 'https://facebook.com/arbri.pune',
    instagramUrl: 'https://instagram.com/arbri.work',
    websiteUrl: 'https://linkedin.com/in/arbri-demo',
    status: 'active',
    createdAt: '2026-04-28T09:20:00.000Z',
  },
  {
    _id: 'demo-kerkoj-praktike-dizajn',
    title: 'Kerkoj praktike ose pune si dizajnere grafike',
    category: 'Kerkoj',
    location: 'Gjilan',
    content:
      'Kerkoj: Praktike ose pune junior ne dizajn grafik / social media\nMosha: 21\nRruga: Gjilan\nAftesite: Canva, Photoshop, reels, postime sociale, branding bazik\nPerparesite: Kreative, mesoj shpejt, organizim, punoj mire ne ekip\nEksperienca: 1 vit freelance\nShkollimi: Fakulteti i Arteve Digjitale\nGjuhet: Shqip (Native), English (Intermediate)\nOrari: Full-time, Part-time\nPatenta: Jo\nPershkrimi: Kerkoj nje ekip ku mund te rritem profesionalisht. Kam pune te publikuara ne Instagram dhe mund te ndihmoj me postime, storie dhe materiale promocionale.',
    price: undefined,
    contactPhone: '+38349111222',
    whatsappNumber: '+38349111222',
    viberNumber: '',
    facebookUrl: 'https://facebook.com/era.design.work',
    instagramUrl: 'https://instagram.com/dizajn.by.era',
    websiteUrl: 'https://behance.net/era-demo',
    status: 'active',
    createdAt: '2026-04-27T18:10:00.000Z',
  },
  {
    _id: 'demo-kerkoj-ndertimtari',
    title: 'Kerkoj angazhim ne ndertimtari ose servis terreni',
    category: 'Kerkoj',
    location: 'Gjilan',
    content:
      'Kerkoj: Pune ne ndertimtari, montim ose servis terreni\nMosha: 29\nRruga: Gjilan\nAftesite: Gips, ngjyrosje, montim bazik, ngarkim-shkarkim\nPerparesite: Fizik i pergatitur, i perpikte, pa mungesa, punon mire ne ekip\nEksperienca: 5 vite\nShkollimi: Shkolla e Mesme Profesionale\nGjuhet: Shqip (Native), German (Basic)\nOrari: Full-time, Night Shifts\nPatenta: Kategoria B\nPershkrimi: Jam ne kerkim te nje pune stabile ne terren ose kompani ndertimi. Mund te punoj edhe jashte qytetit nese transporti sigurohet.',
    price: undefined,
    contactPhone: '+38345888000',
    viberNumber: '+38345888000',
    facebookUrl: '',
    instagramUrl: '',
    websiteUrl: '',
    status: 'active',
    createdAt: '2026-04-26T12:40:00.000Z',
  },
]

const demoAnnouncementPosts = DATA.pune

const demoEventPosts = DATA.evente

function UserAvatar({ user, size = 'md' }) {
  const dimension = size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-16 w-16' : 'h-11 w-11'
  if (user?.avatarUrl) {
    return (
      <img
        src={user.avatarUrl}
        alt={user?.firstName || 'User'}
        className={`${dimension} rounded-full border border-ink-800/10 object-cover shadow-card`}
      />
    )
  }

  return (
    <div
      className={`${dimension} flex items-center justify-center rounded-full bg-ink-900 text-sm font-semibold text-white shadow-card`}
    >
      {getUserInitials(user)}
    </div>
  )
}

function LogoMark({ size = 'md', tone = 'dark', glow = false }) {
  const dimension = size === 'sm' ? 'h-10 w-10 text-sm' : size === 'lg' ? 'h-12 w-12 text-base' : 'h-11 w-11 text-sm'
  const palette =
    tone === 'light'
      ? 'bg-white text-ink-900 border border-ink-900/10'
      : 'bg-ink-900 text-white border border-white/10'

  return (
    <div
      className={`${dimension} ${palette} ${glow ? 'shadow-glow' : ''} flex items-center justify-center rounded-2xl font-display font-semibold tracking-[0.18em]`}
      aria-label="GjilanHub"
    >
      GH
    </div>
  )
}

function CategoryIcon({ name }) {
  const commonProps = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.9',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: 'category-chip__svg',
    'aria-hidden': 'true',
  }

  switch (name) {
    case 'cart':
      return (
        <svg {...commonProps}>
          <circle cx="9" cy="20" r="1.4" />
          <circle cx="18" cy="20" r="1.4" />
          <path d="M3 4h2l2.2 10.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H7" />
        </svg>
      )
    case 'bag':
      return (
        <svg {...commonProps}>
          <path d="M6 8h12l-.8 10.2a1 1 0 0 1-1 .8H7.8a1 1 0 0 1-1-.8L6 8Z" />
          <path d="M9 9V7a3 3 0 0 1 6 0v2" />
        </svg>
      )
    case 'search':
      return (
        <svg {...commonProps}>
          <circle cx="11" cy="11" r="5.5" />
          <path d="m16 16 4 4" />
        </svg>
      )
    case 'heart':
      return (
        <svg {...commonProps}>
          <path d="m12 20-1.2-1.1C6 14.6 3 11.9 3 8.5A4 4 0 0 1 7 4.5c1.8 0 3 .9 5 3 2-2.1 3.2-3 5-3a4 4 0 0 1 4 4c0 3.4-3 6.1-7.8 10.4L12 20Z" />
        </svg>
      )
    case 'tools':
      return (
        <svg {...commonProps}>
          <path d="m14.5 6.5 3-3 3 3-3 3" />
          <path d="m13 8 3 3" />
          <path d="M4 20 13 11" />
          <path d="m7.5 4.5 3 3-6 6-3-3Z" />
        </svg>
      )
    case 'alert':
      return (
        <svg {...commonProps}>
          <path d="M12 4 3.8 18.2a1 1 0 0 0 .9 1.5h14.6a1 1 0 0 0 .9-1.5L12 4Z" />
          <path d="M12 9v4.5" />
          <path d="M12 17h.01" />
        </svg>
      )
    case 'megaphone':
      return (
        <svg {...commonProps}>
          <path d="M4 13v-2l10-4v10L4 13Z" />
          <path d="M14 9h2a4 4 0 0 1 0 8h-2" />
          <path d="m6 13 1.5 5" />
        </svg>
      )
    case 'calendar':
      return (
        <svg {...commonProps}>
          <rect x="4" y="5" width="16" height="15" rx="2" />
          <path d="M8 3v4M16 3v4M4 9h16" />
          <path d="M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01" />
        </svg>
      )
    default:
      return null
  }
}

function SearchPillIcon({ type }) {
  const commonProps = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '2',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: 'h-[18px] w-[18px]',
    'aria-hidden': 'true',
  }

  if (type === 'layers') {
    return (
      <svg {...commonProps}>
        <path d="M12 3 3 7.5 12 12l9-4.5L12 3Z" />
        <path d="M3 12.5 12 17l9-4.5" />
        <path d="M3 17.5 12 22l9-4.5" />
      </svg>
    )
  }

  if (type === 'map-pin') {
    return (
      <svg {...commonProps}>
        <path d="M12 21s6-5.6 6-11a6 6 0 1 0-12 0c0 5.4 6 11 6 11Z" />
        <circle cx="12" cy="10" r="2.2" />
      </svg>
    )
  }

  return (
    <svg {...commonProps}>
      <circle cx="11" cy="11" r="6" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  )
}

const civicStatusMap = {
  active: { label: 'E hapur', tone: 'pending' },
  open: { label: 'E hapur', tone: 'pending' },
  in_progress: { label: 'Ne proces', tone: 'progress' },
  resolved: { label: 'E zgjidhur', tone: 'resolved' },
  closed: { label: 'E mbyllur', tone: 'resolved' },
  inactive: { label: 'Ne pritje', tone: 'pending' },
}

const categoryDesignMap = {
  blej: 'marketplace',
  shes: 'marketplace',
  kerkoj: 'request',
  humanitare: 'charity',
  komunale: 'civic',
  ankesa: 'civic',
  evente: 'event',
  shpallje: 'announcement',
}

const clampProgress = (value) => Math.min(100, Math.max(12, value))
const shortMonthLabels = ['Jan', 'Shk', 'Mar', 'Pri', 'Maj', 'Qer', 'Kor', 'Gus', 'Sht', 'Tet', 'Nën', 'Dhj']

const formatShortDate = (value) => {
  const date = value ? new Date(value) : new Date()
  const day = String(date.getDate()).padStart(2, '0')
  const month = shortMonthLabels[date.getMonth()] || 'Jan'
  return `${day} ${month}`
}

const formatMonthBadge = (value) => {
  const date = value ? new Date(value) : new Date()
  const parts = new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
  })
    .format(date)
    .split(' ')
  return {
    day: parts[0] || '01',
    month: (parts[1] || 'JAN').toUpperCase(),
  }
}

const getUrgencyLevel = (post) => {
  const source = `${post.title || ''} ${post.content || ''}`.toLowerCase()
  if (/(urgjent|menjeher|sa me shpejt|sot|brenda)/.test(source)) {
    return { label: 'High', tone: 'high' }
  }
  if (/(kerkoj|duhet|shpejt)/.test(source)) {
    return { label: 'Medium', tone: 'medium' }
  }
  return { label: 'Low', tone: 'low' }
}

const getMarketplaceCondition = (post) => {
  const source = `${post.title || ''} ${post.content || ''}`.toLowerCase()
  if (/(e re|i ri|pa perdorur|sealed|new)/.test(source)) return 'E re'
  if (/(shume pak e perdorur|si e re)/.test(source)) return 'Si e re'
  return 'E perdorur'
}

const getCivicStatus = (post) => civicStatusMap[String(post.status || 'open').toLowerCase()] || civicStatusMap.open

const getPostSource = (post) =>
  `${post.title || ''} ${post.content || ''} ${post.location || ''}`.toLowerCase()

const detectMarketplaceSubcategory = (post) => {
  const source = getPostSource(post)
  if (/(vetur|makin|automjet|golf|bmw|audi|mercedes|toyota|opel|seat|skoda)/.test(source)) {
    return 'Makina'
  }
  if (/(telefon|iphone|samsung|laptop|kompjuter|tablet|monitor|ps5|playstation|teknolog)/.test(source)) {
    return 'Teknologji'
  }
  if (/(banes|shtepi|apartament|mobil|frigorifer|lavatri|kuzhin|sofe|tavolin)/.test(source)) {
    return 'Shtepi'
  }
  return 'Te tjera'
}

const detectHumanitarianAidType = (post) => {
  const source = getPostSource(post)
  if (/(ushqim|buk|pako ushqimore|miell|vaj)/.test(source)) return 'Ushqim'
  if (/(veshmbath|rroba|kepuce|xhaket|batanije)/.test(source)) return 'Veshmbathje'
  return 'Para'
}

const detectEventType = (post) => {
  const source = getPostSource(post)
  if (/(sport|futboll|basket|vrap|turnir|ndeshj)/.test(source)) return 'Sport'
  if (/(muzik|koncert|festival|dj|live)/.test(source)) return 'Muzike'
  return 'Kulture'
}

const getEventDateValue = (post) => {
  const content = String(post?.content || '')
  const match = content.match(/Data:\s*(\d{4}-\d{2}-\d{2})/i)
  if (match?.[1]) {
    const date = new Date(`${match[1]}T12:00:00`)
    if (!Number.isNaN(date.getTime())) return date
  }
  const createdAt = post?.createdAt ? new Date(post.createdAt) : null
  if (createdAt && !Number.isNaN(createdAt.getTime())) return createdAt
  return new Date()
}

const getEventTypeMeta = (type) => {
  const normalized = normalizeUiText(type)
  if (normalized === 'muzike') {
    return { label: 'Muzike', tone: 'purple', icon: '🎵' }
  }
  if (normalized === 'sport') {
    return { label: 'Sport', tone: 'pink', icon: '🏟️' }
  }
  if (normalized === 'kulture') {
    return { label: 'Komunale', tone: 'blue', icon: '🏛️' }
  }
  return { label: type || 'Event', tone: 'slate', icon: '📍' }
}

const parseEventProfile = (post) => {
  const content = String(post?.content || '')
  const readLine = (label) => {
    const match = content.match(new RegExp(`${label}:\\s*(.+)`, 'i'))
    return match?.[1]?.trim() || ''
  }
  const type = detectEventType(post)
  return {
    type,
    organizer:
      readLine('Organizatori') ||
      readLine('Organizuesi') ||
      getEmployerNameFromPost(post) ||
      'Komuna e Gjilanit',
    time: readLine('Ora') || readLine('Koha') || '19:00',
    location: readLine('Lokacioni') || readLine('Vendi') || post.location || 'Gjilan',
    entry: readLine('Hyrja') || readLine('Cmimi') || 'Falas',
    audience: readLine('Audience') || readLine('Publiku') || readLine('Audienca') || 'Te gjithe',
    about:
      readLine('Pershkrimi') ||
      readLine('Rreth eventit') ||
      content,
    whoShouldAttend:
      readLine('Kush duhet te vije') ||
      readLine('Per ke eshte') ||
      'I hapur per komunitetin lokal, vizitore dhe pjesemarres te interesuar.',
  }
}

const buildGoogleCalendarUrl = (post, eventProfile) => {
  const baseDate = getEventDateValue(post)
  const timeMatch = String(eventProfile?.time || '').match(/(\d{1,2}):(\d{2})/)
  const start = new Date(baseDate)
  start.setHours(timeMatch ? Number(timeMatch[1]) : 19, timeMatch ? Number(timeMatch[2]) : 0, 0, 0)
  const end = new Date(start)
  end.setHours(end.getHours() + 2)
  const formatStamp = (value) =>
    value
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}Z$/, 'Z')
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: post.title || 'Event',
    dates: `${formatStamp(start)}/${formatStamp(end)}`,
    details: eventProfile?.about || String(post?.content || ''),
    location: eventProfile?.location || String(post?.location || 'Gjilan'),
  })
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

const isSameCalendarDay = (left, right) =>
  left.getFullYear() === right.getFullYear() &&
  left.getMonth() === right.getMonth() &&
  left.getDate() === right.getDate()

const isWithinNextDays = (date, days) => {
  const now = new Date()
  const target = new Date(now)
  target.setDate(target.getDate() + days)
  return date >= new Date(now.setHours(0, 0, 0, 0)) && date <= target
}

const isThisWeekend = (date) => {
  const now = new Date()
  const day = now.getDay()
  const daysUntilSaturday = day === 6 ? 0 : day === 0 ? 6 : 6 - day
  const saturday = new Date(now)
  saturday.setHours(0, 0, 0, 0)
  saturday.setDate(now.getDate() + daysUntilSaturday)
  const sunday = new Date(saturday)
  sunday.setDate(saturday.getDate() + 1)
  sunday.setHours(23, 59, 59, 999)
  return date >= saturday && date <= sunday
}

const isNextCalendarMonth = (date) => {
  const now = new Date()
  const nextMonth = (now.getMonth() + 1) % 12
  const nextMonthYear = now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear()
  return date.getMonth() === nextMonth && date.getFullYear() === nextMonthYear
}

const sortByRecent = (left, right) => new Date(right.createdAt || 0) - new Date(left.createdAt || 0)

const defaultCategoryFilters = {
  marketplaceSort: 'recent',
  marketplacePriceRange: 'all',
  marketplaceSubcategory: 'all',
  marketplaceCity: '',
  marketplaceFreshness: 'all',
  requestAgeRange: 'all',
  requestExperienceRange: 'all',
  requestAvailability: 'all',
  requestSkill: 'all',
  requestCity: '',
  announcementSector: 'all',
  announcementWorkType: 'all',
  civicStatus: 'all',
  civicUrgency: 'all',
  civicLocation: '',
  eventDate: 'all',
  eventType: 'all',
  charityAidType: 'all',
  charityUrgency: 'all',
}

const hasActiveCategoryFilters = (filters) =>
  Object.entries(defaultCategoryFilters).some(([key, value]) => filters[key] !== value)

const filterPostsForCategory = ({
  posts,
  activeMeta,
  filters,
  searchCategory,
  searchLocation,
  searchKeyword,
}) => {
  const label = activeMeta?.label
  const normalizedLocation = searchLocation.trim().toLowerCase()
  const normalizedKeyword = searchKeyword.trim().toLowerCase()
  let filtered = posts
    .filter((post) => !post.status || post.status === 'active')
    .filter((post) => !label || post.category === label)
    .filter((post) => !searchCategory || post.category === searchCategory)
    .filter((post) =>
      !normalizedLocation
        ? true
        : String(post.location || '')
            .toLowerCase()
            .includes(normalizedLocation),
    )
    .filter((post) =>
      !normalizedKeyword
        ? true
        : `${post.title || ''} ${post.content || ''} ${post.category || ''}`
            .toLowerCase()
            .includes(normalizedKeyword),
    )

  if (activeMeta?.id === 'blej' || activeMeta?.id === 'shes') {
    if (filters.marketplaceCity) {
      filtered = filtered.filter(
        (post) => normalizeUiText(post.location) === normalizeUiText(filters.marketplaceCity),
      )
    }
    if (filters.marketplaceSubcategory !== 'all') {
      filtered = filtered.filter(
        (post) => detectMarketplaceSubcategory(post) === filters.marketplaceSubcategory,
      )
    }
    if (filters.marketplaceFreshness === 'today') {
      const today = new Date()
      filtered = filtered.filter((post) =>
        isSameCalendarDay(new Date(post.createdAt || Date.now()), today),
      )
    }
    if (filters.marketplacePriceRange === 'under-10') {
      filtered = filtered.filter((post) => Number(post.price) < 10)
    }
    if (filters.marketplacePriceRange === '10-50') {
      filtered = filtered.filter((post) => Number(post.price) >= 10 && Number(post.price) <= 50)
    }
    if (filters.marketplacePriceRange === '50-plus') {
      filtered = filtered.filter((post) => Number(post.price) >= 50)
    }
    if (filters.marketplaceSort === 'low') {
      filtered = [...filtered].sort(
        (left, right) => Number(left.price || 0) - Number(right.price || 0),
      )
    } else if (filters.marketplaceSort === 'high') {
      filtered = [...filtered].sort(
        (left, right) => Number(right.price || 0) - Number(left.price || 0),
      )
    } else {
      filtered = [...filtered].sort(sortByRecent)
    }
    return filtered
  }

  if (activeMeta?.id === 'kerkoj') {
    if (filters.requestCity) {
      filtered = filtered.filter(
        (post) => normalizeUiText(post.location) === normalizeUiText(filters.requestCity),
      )
    }
    if (filters.requestAgeRange !== 'all') {
      filtered = filtered.filter((post) => {
        const age = getRequestAgeValue(post)
        if (age == null) return false
        if (filters.requestAgeRange === '18-24') return age >= 18 && age <= 24
        if (filters.requestAgeRange === '25-34') return age >= 25 && age <= 34
        if (filters.requestAgeRange === '35-plus') return age >= 35
        return true
      })
    }
    if (filters.requestExperienceRange !== 'all') {
      filtered = filtered.filter((post) => {
        const experience = getRequestExperienceValue(post)
        if (experience == null) return false
        if (filters.requestExperienceRange === '0-1') return experience <= 1
        if (filters.requestExperienceRange === '2-4') return experience >= 2 && experience <= 4
        if (filters.requestExperienceRange === '5-plus') return experience >= 5
        return true
      })
    }
    if (filters.requestAvailability !== 'all') {
      filtered = filtered.filter((post) => {
        const profile = parseRequestProfile(post)
        return String(profile.availability || '')
          .toLowerCase()
          .includes(String(filters.requestAvailability).toLowerCase())
      })
    }
    if (filters.requestSkill !== 'all') {
      filtered = filtered.filter((post) => {
        const profile = parseRequestProfile(post)
        return splitProfileList(profile.skills)
          .map((skill) => normalizeUiText(skill))
          .includes(normalizeUiText(filters.requestSkill))
      })
    }
    return [...filtered].sort(sortByRecent)
  }

  if (activeMeta?.id === 'shpallje') {
    if (filters.announcementSector !== 'all') {
      filtered = filtered.filter(
        (post) => detectAnnouncementSector(post) === filters.announcementSector,
      )
    }
    if (filters.announcementWorkType !== 'all') {
      filtered = filtered.filter((post) =>
        normalizeUiText(parseAnnouncementProfile(post).workType).includes(
          normalizeUiText(filters.announcementWorkType),
        ),
      )
    }
    return [...filtered].sort(sortByRecent)
  }

  if (activeMeta?.id === 'komunale' || activeMeta?.id === 'ankesa') {
    if (filters.civicStatus !== 'all') {
      filtered = filtered.filter((post) => getCivicStatus(post).label === filters.civicStatus)
    }
    if (filters.civicUrgency !== 'all') {
      filtered = filtered.filter((post) => getUrgencyLevel(post).label === filters.civicUrgency)
    }
    if (filters.civicLocation) {
      filtered = filtered.filter((post) =>
        String(post.location || '')
          .toLowerCase()
          .includes(filters.civicLocation.toLowerCase()),
      )
    }
    return [...filtered].sort(sortByRecent)
  }

  if (activeMeta?.id === 'evente') {
    if (filters.eventDate === 'today') {
      const today = new Date()
      filtered = filtered.filter((post) => isSameCalendarDay(getEventDateValue(post), today))
    }
    if (filters.eventDate === 'weekend') {
      filtered = filtered.filter((post) => isThisWeekend(getEventDateValue(post)))
    }
    if (filters.eventDate === 'next-7') {
      filtered = filtered.filter((post) => isWithinNextDays(getEventDateValue(post), 7))
    }
    if (filters.eventDate === 'next-month') {
      filtered = filtered.filter((post) => isNextCalendarMonth(getEventDateValue(post)))
    }
    if (filters.eventType !== 'all') {
      filtered = filtered.filter((post) => detectEventType(post) === filters.eventType)
    }
    return [...filtered].sort((left, right) => getEventDateValue(left) - getEventDateValue(right))
  }

  if (activeMeta?.id === 'humanitare') {
    if (filters.charityAidType !== 'all') {
      filtered = filtered.filter(
        (post) => detectHumanitarianAidType(post) === filters.charityAidType,
      )
    }
    if (filters.charityUrgency !== 'all') {
      filtered = filtered.filter((post) => getUrgencyLevel(post).label === filters.charityUrgency)
    }
    return [...filtered].sort(sortByRecent)
  }

  return [...filtered].sort(sortByRecent)
}

function CategoryDrivenCard({ post, activeMeta, onOpen }) {
  const kind = categoryDesignMap[activeMeta?.id] || 'marketplace'
  const images = Array.isArray(post.images) ? post.images.filter(Boolean) : []
  const image = images[0]
  const monthBadge = formatMonthBadge(post.createdAt)
  const urgency = getUrgencyLevel(post)
  const civicStatus = getCivicStatus(post)
  const referenceId = String(post._id || 'GH-0000').slice(-6).toUpperCase()
  const donationTarget = Math.max(Number(post.price) || 250, 250)
  const donationRaised = Math.max(
    Math.round(donationTarget * 0.62),
    Math.round((Number(post.price) || 80) * 0.72),
  )
  const donationProgress = clampProgress(Math.round((donationRaised / donationTarget) * 100))
  const isBuyPost = normalizeUiText(post.category) === 'blej'
  const previewCategory = String(post.marketplaceCategory || '').trim()
  const previewCondition = String(post.itemCondition || '').trim()
  const isNewCondition = normalizeUiText(previewCondition) === 'e re'
  const marketPlaceholderCode = isBuyPost ? 'BL' : 'SH'
  const [marketImageIndex, setMarketImageIndex] = useState(0)
  const safeMarketImageIndex = images.length ? Math.min(marketImageIndex, images.length - 1) : 0
  const activeMarketImage = images[safeMarketImageIndex] || ''

  const openPost = () => onOpen(post)
  const handleCardKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      openPost()
    }
  }
  const showPrevMarketImage = (event) => {
    event.stopPropagation()
    setMarketImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  }
  const showNextMarketImage = (event) => {
    event.stopPropagation()
    setMarketImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
  }
  const selectMarketImage = (event, index) => {
    event.stopPropagation()
    setMarketImageIndex(index)
  }

  const GenericListingCard = ({
    title,
    category,
    location,
    price,
    schedule,
    description,
    date,
    company,
    onClick,
  }) => {
    const normalizedCategory = normalizeUiText(category)
    const theme =
      normalizedCategory === 'gastronomi'
        ? {
            icon: UtensilsCrossed,
            badgeClass: 'border-slate-200 text-slate-500 dark:border-white/10 dark:text-slate-400',
          }
        : normalizedCategory === 'patundshmeri' || normalizedCategory === 'patundshmeri / qira'
          ? {
              icon: House,
              badgeClass: 'border-slate-200 text-slate-500 dark:border-white/10 dark:text-slate-400',
            }
          : normalizedCategory === 'auto' || normalizedCategory === 'transport'
            ? {
                icon: CarFront,
                badgeClass: 'border-slate-200 text-slate-500 dark:border-white/10 dark:text-slate-400',
              }
            : normalizedCategory === 'teknologji' || normalizedCategory === 'it'
              ? {
                  icon: Cpu,
                  badgeClass: 'border-slate-200 text-slate-500 dark:border-white/10 dark:text-slate-400',
                }
              : {
                  icon: Tag,
                  badgeClass: 'border-slate-200 text-slate-500 dark:border-white/10 dark:text-slate-400',
                }

    const CategoryIcon = theme.icon

    return (
      <button
        type="button"
        onClick={onClick}
        className="group flex h-full w-full flex-col rounded-[2.5rem] border border-slate-100 bg-white p-10 text-left shadow-sm transition duration-300 hover:-translate-y-1 dark:border-white/10 dark:bg-[#020617] dark:shadow-none"
      >
        <div className="flex flex-1 flex-col space-y-7">
          <div className="flex items-start justify-between gap-4">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[0.74rem] font-semibold uppercase tracking-[0.16em] ${theme.badgeClass}`}
            >
              <CategoryIcon size={15} strokeWidth={1.9} />
              {category || 'Biznes'}
            </span>
            <span className="text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-slate-400 dark:text-slate-500">
              {date}
            </span>
          </div>

          <div className="space-y-3">
            <h3 className="text-[2rem] font-black leading-[1.12] tracking-tight text-slate-950 dark:text-white">
              {title}
            </h3>
            {company ? (
              <p className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                <Building2 size={15} strokeWidth={1.9} />
                {company}
              </p>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} strokeWidth={1.9} className="text-indigo-600" />
              {location || 'Gjilan'}
            </span>
            {price ? (
              <span className="inline-flex items-center gap-2">
                <Banknote size={16} strokeWidth={1.9} className="text-indigo-600" />
                {price}
              </span>
            ) : null}
            {schedule ? (
              <span className="inline-flex items-center gap-2">
                <Clock3 size={16} strokeWidth={1.9} className="text-indigo-600" />
                {schedule}
              </span>
            ) : null}
          </div>

          <p className="line-clamp-2 pr-4 text-[1rem] leading-relaxed text-slate-500 dark:text-slate-400">
            {description}
          </p>
        </div>

        <div className="mt-10">
            <span className="inline-flex min-h-[3.9rem] items-center justify-center gap-2 rounded-full border border-slate-200 bg-slate-950 px-7 py-3 text-base font-semibold text-white shadow-sm transition duration-300 dark:border-white/10 dark:bg-slate-950 dark:text-white">
            Lexo më shumë
            <ArrowRight size={16} strokeWidth={2.1} />
          </span>
        </div>
      </button>
    )
  }

  if (activeMeta?.id === 'blej') {
    const BuyIcon = /(vetur|makin|automjet|golf|bmw|audi|mercedes|toyota|opel|seat|skoda)/i.test(
      `${post.title || ''} ${post.content || ''}`,
    )
      ? CarFront
      : ShoppingBag

    return (
      <button
        type="button"
        onClick={() => onOpen(post)}
        className="group flex h-full w-full flex-col rounded-[2.5rem] border border-slate-100 bg-white p-10 text-left shadow-sm transition duration-300 hover:-translate-y-1 dark:border-white/10 dark:bg-[#020617] dark:shadow-none"
      >
        <div className="relative overflow-hidden rounded-[2rem] border border-slate-100 bg-slate-50 p-6 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="relative flex items-start justify-between gap-4">
            <span className="inline-flex rounded-full border border-slate-200 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-slate-500 dark:border-white/10 dark:text-slate-400">
              Kërkon të blejë
            </span>
            {post.price ? (
              <span className="text-2xl font-black tracking-tight text-slate-950 dark:text-white">
                {post.price} €
              </span>
            ) : null}
          </div>

          <div className="relative mt-6 overflow-hidden rounded-[1.1rem]">
            {image ? (
              <>
                <img
                  src={activeMarketImage || image}
                  alt=""
                  className="h-44 w-full object-cover"
                />
                {images.length > 1 ? (
                  <>
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation()
                        showPrevMarketImage(event)
                      }}
                      className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur"
                      aria-label="Foto paraprake"
                    >
                      <ChevronLeft className="h-4 w-4" strokeWidth={2.3} />
                    </button>
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation()
                        showNextMarketImage(event)
                      }}
                      className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur"
                      aria-label="Foto tjeter"
                    >
                      <ChevronRight className="h-4 w-4" strokeWidth={2.3} />
                    </button>
                    <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-2">
                      {images.map((img, index) => (
                        <button
                          key={`${img}-${index}`}
                          type="button"
                          onClick={(event) => selectMarketImage(event, index)}
                          className={`h-2.5 rounded-full transition ${
                            index === safeMarketImageIndex
                              ? 'w-7 bg-white'
                              : 'w-2.5 bg-white/60 hover:bg-white/85'
                          }`}
                          aria-label={`Foto ${index + 1}`}
                        />
                      ))}
                    </div>
                  </>
                ) : null}
              </>
            ) : (
              <div className="relative flex min-h-[9.5rem] items-end">
                <div className="relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm dark:bg-white/10 dark:shadow-none">
                  <BuyIcon className="relative h-5.5 w-5.5 text-indigo-600" strokeWidth={2} />
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-1 flex-col pt-5">
          <div className="mb-3 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <MapPin className="h-3.5 w-3.5 text-indigo-600" strokeWidth={2.2} />
            <span>{post.location || 'Gjilan'}</span>
          </div>
          <h3 className="text-lg font-black leading-tight tracking-tight text-slate-950 dark:text-white">
            {post.title}
          </h3>
          <p className="mt-4 line-clamp-2 text-[1rem] leading-relaxed text-slate-500 dark:text-slate-400">
            {post.content}
          </p>
          <div className="mt-auto pt-6">
            <span className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-slate-950 px-4 py-3 text-sm font-semibold text-white shadow-sm transition duration-300 dark:border-white/10 dark:bg-slate-950 dark:text-white">
              Shiko detajet
              <ArrowRight className="h-4 w-4 transition duration-300 group-hover:translate-x-1" strokeWidth={2.3} />
            </span>
          </div>
        </div>
      </button>
    )
  }

  if (kind === 'request') {
    const profile = parseRequestProfile(post)
    const skills = profile.skills
      ? profile.skills.split(',').map((entry) => entry.trim()).filter(Boolean).slice(0, 3)
      : []
    const title = profile.lookingFor || post.title
    const summaryText = profile.strengths || profile.details || 'Kandidat i motivuar dhe gati per angazhim.'
    const requestChannelLinks = getMarketplaceChannelLinks(post).filter(
      (entry) => entry.id === 'whatsapp' || entry.id === 'viber',
    )
    const avatarInitials = String(post.title || title || 'K')
      .split(' ')
      .slice(0, 2)
      .map((part) => part.charAt(0))
      .join('')
      .toUpperCase()
    return (
      <article className="request-card candidate-request-card group relative flex h-full w-full flex-col overflow-hidden rounded-[2.5rem] border border-slate-100 bg-white p-10 text-left shadow-sm transition duration-300 hover:-translate-y-1 dark:border-white/10 dark:bg-[#020617] dark:shadow-none [font-family:Inter,sans-serif]">
        <div className="pointer-events-none absolute right-0 top-0 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.16),transparent_68%)] opacity-90" />
        <button type="button" onClick={() => onOpen(post)} className="relative flex flex-1 flex-col text-left">
          <div className="mb-7 flex items-start justify-between gap-4">
            <div className="candidate-request-card__avatar inline-flex h-12 w-12 items-center justify-center rounded-[1.1rem] border border-slate-200 bg-slate-50 text-[1.45rem] font-bold text-slate-800 dark:border-white/10 dark:bg-white/10 dark:text-white">
              {avatarInitials || 'KP'}
            </div>
            <span className="candidate-request-card__badge inline-flex pt-1 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
              Kerkoj angazhim
            </span>
          </div>

          <div className="flex flex-1 flex-col space-y-6">
            <h3 className="candidate-request-card__title text-[2rem] font-black leading-[1.12] tracking-tight text-slate-950 dark:text-white">
              {title}
            </h3>

            <div className="candidate-request-card__meta flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-2">
                <MapPin size={16} className="candidate-request-card__pill-icon text-indigo-600" strokeWidth={1.9} />
                {post.location || 'Gjilan'}
              </span>
              {profile.age ? (
                <span className="inline-flex items-center gap-2">
                  <User size={16} className="candidate-request-card__pill-icon text-indigo-600" strokeWidth={1.9} />
                  {profile.age} vjeç
                </span>
              ) : null}
              {profile.experienceYears ? (
                <span className="inline-flex items-center gap-2">
                  <Clock3 size={16} className="candidate-request-card__pill-icon text-indigo-600" strokeWidth={1.9} />
                  {profile.experienceYears}
                </span>
              ) : null}
            </div>

            <p className="candidate-request-card__summary border-l border-slate-200 pl-4 text-[1rem] font-light italic leading-relaxed text-slate-500 line-clamp-2 dark:border-white/10 dark:text-slate-400">
              {summaryText}
            </p>

            {skills.length ? (
              <div className="flex flex-wrap gap-2.5">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="candidate-request-card__skill rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[0.9rem] font-medium text-slate-500 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-400"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </button>

        <div className="relative mt-8 flex w-full items-center justify-between gap-4 border-t border-slate-100 pt-8 pb-0 dark:border-white/10">
          <button
            type="button"
            onClick={() => onOpen(post)}
            className="candidate-request-card__cta inline-flex min-h-[3.7rem] shrink-0 items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-base font-semibold text-white transition duration-300 dark:bg-white dark:text-slate-950 sm:px-7"
          >
            <Send size={18} strokeWidth={2.1} />
            Send Message
          </button>

          <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
            {requestChannelLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className={`candidate-request-card__contact ${
                  link.id === 'whatsapp'
                    ? 'candidate-request-card__contact--whatsapp'
                    : 'candidate-request-card__contact--viber'
                } inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-500 transition duration-200 hover:scale-105 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300`}
                aria-label={link.label}
                title={link.label}
              >
                {link.id === 'whatsapp' ? (
                  <MessageCircle size={18} className="text-emerald-400" strokeWidth={2} />
                ) : (
                  <MessageSquare size={18} className="text-violet-400" strokeWidth={2} />
                )}
              </a>
            ))}
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                fetch('/api/reports', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    postId: post._id,
                    reason: 'Raportim nga useri',
                  }),
                })
              }}
              className="candidate-request-card__report inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-500 transition duration-200 hover:scale-105 hover:border-red-400/20 hover:text-red-400 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300"
              aria-label="Raporto"
              title="Raporto"
            >
              <Flag size={18} strokeWidth={2} />
            </button>
          </div>
        </div>
      </article>
    )
  }

  if (kind === 'charity') {
    return (
      <button type="button" onClick={() => onOpen(post)} className="charity-card">
        <div className="charity-card__media">
          {image ? (
            <img src={image} alt="" className="charity-card__image" />
          ) : (
            <div className="charity-card__placeholder">
              <span className="charity-card__heart" aria-hidden="true">
                ♥
              </span>
              <span>Komuniteti ne veprim</span>
            </div>
          )}
        </div>
        <div className="charity-card__content">
          <div className="charity-card__header">
            <span className="charity-card__badge">Humanitare</span>
            <span className="charity-card__deadline">Afati {formatShortDate(post.createdAt)}</span>
          </div>
          <h3 className="charity-card__title">
            <span className="charity-card__title-icon" aria-hidden="true">
              ♥
            </span>
            {post.title}
          </h3>
          <p className="charity-card__text line-clamp-2">{post.content}</p>
          <div className="charity-card__progress">
            <div className="charity-card__progress-bar">
              <span style={{ width: `${donationProgress}%` }} />
            </div>
            <div className="charity-card__progress-meta">
              <span>{donationRaised} € te mbledhura</span>
              <span>Synimi {donationTarget} €</span>
            </div>
          </div>
          <div className="charity-card__footer">
            <span className="charity-card__trust">Transparence & besim</span>
            <span className="charity-card__cta">Ndihmo Tani</span>
          </div>
        </div>
      </button>
    )
  }

  if (kind === 'civic') {
    return (
      <button type="button" onClick={() => onOpen(post)} className="civic-card">
        <div className="civic-card__top">
          <span className={`civic-card__status civic-card__status--${civicStatus.tone}`}>
            {civicStatus.label}
          </span>
          <span className="civic-card__ref">Ref #{referenceId}</span>
        </div>
        <h3 className="civic-card__title">{post.title}</h3>
        <p className="civic-card__text line-clamp-2">{post.content}</p>
        <div className="civic-card__map">
          <span className="civic-card__pin" aria-hidden="true">
            📍
          </span>
          <div>
            <p className="civic-card__map-label">Lokacioni</p>
            <p className="civic-card__map-value">{post.location || 'Gjilan'}</p>
          </div>
        </div>
        <div className="civic-card__footer">
          <span className="civic-card__support">Mbeshtejtje komunitare 24</span>
          <span className="civic-card__cta">Voto</span>
        </div>
      </button>
    )
  }

  if (kind === 'event') {
    const eventProfile = parseEventProfile(post)
    return (
      <button
        type="button"
        onClick={() => onOpen(post)}
        className="group flex h-full w-full flex-col overflow-hidden rounded-[2.5rem] border border-slate-100 bg-white text-left shadow-sm transition duration-300 hover:-translate-y-1 dark:border-white/10 dark:bg-[#020617] dark:shadow-none"
      >
        <div className="relative overflow-hidden rounded-t-[2.5rem] border-b border-slate-100 bg-slate-50 dark:border-white/10 dark:bg-white/[0.03]">
          {image ? <img src={image} alt="" className="h-64 w-full object-cover" /> : null}
          <div className="absolute left-6 top-6 inline-flex min-w-[74px] flex-col rounded-[1.5rem] bg-white px-4 py-3 text-slate-950 shadow-sm dark:bg-[#0f172a] dark:text-white dark:shadow-none">
            <span className="text-3xl font-black leading-none">{monthBadge.day}</span>
            <span className="mt-2 text-sm font-bold uppercase tracking-[0.22em] text-red-500 dark:text-indigo-400">{monthBadge.month}</span>
          </div>
          <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full border border-white/50 bg-black/25 px-4 py-2 text-sm font-medium text-white backdrop-blur">
            {eventProfile.type || 'Event'}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-8">
          <h3 className="text-[2rem] font-black leading-[1.08] tracking-tight text-slate-950 dark:text-white">{post.title}</h3>
          <p className="mt-3 inline-flex items-center gap-2 text-base font-medium text-slate-500 dark:text-slate-400">
            {eventProfile.organizer}
            <ShieldCheck className="h-4.5 w-4.5 text-indigo-600" strokeWidth={2} />
          </p>
          <div className="mt-5 flex flex-wrap gap-3 text-sm font-medium text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 dark:border-white/10">
              <Clock3 size={15} strokeWidth={1.9} aria-hidden="true" className="text-indigo-600" />
              {eventProfile.time}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 dark:border-white/10">
              <MapPin size={15} strokeWidth={1.9} aria-hidden="true" className="text-indigo-600" />
              {eventProfile.location}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 dark:border-white/10">
              <Ticket size={15} strokeWidth={1.9} aria-hidden="true" className="text-indigo-600" />
              {eventProfile.entry}
            </span>
          </div>
          <p className="mt-6 line-clamp-3 text-base leading-8 text-slate-500 dark:text-slate-400">{eventProfile.description || post.content}</p>
          <div className="mt-auto flex items-end justify-between gap-4 pt-8">
            <span className="inline-flex min-w-[10.5rem] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-slate-200 bg-slate-950 px-6 py-3 text-base font-semibold text-white shadow-sm dark:border-white/10 dark:bg-slate-950 dark:text-white">
              Merr pjese
              <ArrowUpRight size={16} strokeWidth={2.1} />
            </span>
            <div className="text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-2 text-base">
                <Plus size={15} strokeWidth={2} />
                Add to Calendar
              </span>
            </div>
          </div>
        </div>
      </button>
    )
  }

  if (kind === 'announcement') {
    const announcementPost = enrichAnnouncementPost(post)
    const profile = parseAnnouncementProfile(announcementPost)
    const sector = getAnnouncementSectorMeta(profile.sector)
    return (
      <GenericListingCard
        title={post.title}
        category={sector.label}
        location={announcementPost.location || 'Gjilan'}
        price={profile.salary}
        description={profile.about}
        schedule={profile.workType}
        company={profile.employer}
        date={formatShortDate(post.createdAt)}
        onClick={() => onOpen(post)}
      />
    )
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={openPost}
      onKeyDown={handleCardKeyDown}
      className="market-card"
    >
      <div className="market-card__media">
        {image ? (
          <>
            <img src={activeMarketImage || image} alt="" className="market-card__image" />
            {images.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={showPrevMarketImage}
                  className="market-card__nav market-card__nav--prev"
                  aria-label="Foto paraprake"
                >
                  <ChevronLeft size={18} strokeWidth={2.35} />
                </button>
                <button
                  type="button"
                  onClick={showNextMarketImage}
                  className="market-card__nav market-card__nav--next"
                  aria-label="Foto tjeter"
                >
                  <ChevronRight size={18} strokeWidth={2.35} />
                </button>
                <div className="market-card__dots">
                  {images.map((img, index) => (
                    <button
                      key={`${img}-${index}`}
                      type="button"
                      onClick={(event) => selectMarketImage(event, index)}
                      className={`market-card__dot ${
                        index === safeMarketImageIndex ? 'market-card__dot--active' : ''
                      }`}
                      aria-label={`Foto ${index + 1}`}
                    />
                  ))}
                </div>
              </>
            ) : null}
          </>
        ) : (
          <div className={`market-card__placeholder ${isBuyPost ? 'market-card__placeholder--buy' : ''}`}>
            <div className="market-card__placeholder-icon" aria-hidden="true">
              <span />
            </div>
            <div className="market-card__placeholder-mark">{marketPlaceholderCode}</div>
            <p className="market-card__placeholder-text">{isBuyPost ? 'Blej' : 'Shes'}</p>
          </div>
        )}
        {post.price ? <span className="market-card__price">{post.price} €</span> : null}
        <span
          className={`market-card__condition ${
            isBuyPost
              ? 'market-card__condition--buy'
              : isNewCondition
                ? 'market-card__condition--new'
                : ''
          }`}
        >
          {isBuyPost ? 'Kërkon të blejë' : previewCondition || getMarketplaceCondition(post)}
        </span>
      </div>
      <div className="market-card__content">
        <div className="market-card__meta">
          <span>📍 {post.location || 'Gjilan'}</span>
          <span>{isBuyPost ? 'Buxheti i bleresit' : post.category || activeMeta?.label || 'Marketplace'}</span>
        </div>
        <h3 className="market-card__title">{post.title}</h3>
        <p className="market-card__text line-clamp-2">{post.content}</p>
        {!isBuyPost && (previewCategory || previewCondition) ? (
          <div className="market-card__detail-list">
            <p className="market-card__detail-item">
              <strong>Kategoria:</strong> {previewCategory || '-'}
            </p>
            <p className="market-card__detail-item">
              <strong>Gjendja:</strong> {previewCondition || '-'}
            </p>
          </div>
        ) : null}
        <div className="market-card__footer">
          <span className="market-card__cta">Shiko detajet</span>
        </div>
      </div>
    </div>
  )
}

function ThemeToggle() {
  const [theme, setTheme] = useState(() => getStoredTheme())

  useEffect(() => {
    const syncTheme = (event) => {
      setTheme(event?.detail || getStoredTheme())
    }
    window.addEventListener('gh-theme-changed', syncTheme)
    return () => window.removeEventListener('gh-theme-changed', syncTheme)
  }, [])

  const isOcean = theme === 'ocean'

  return (
    <div className="theme-toggle" role="tablist" aria-label="Theme switcher">
      <span
        className={`theme-toggle__slider ${isOcean ? 'theme-toggle__slider--ocean' : ''}`}
        aria-hidden="true"
      />
      <button
        type="button"
        onClick={() => applyTheme('light')}
        className={`theme-toggle__option ${
          !isOcean ? 'theme-toggle__option--active theme-toggle__option--active-light' : ''
        }`}
        aria-pressed={!isOcean}
        role="tab"
        aria-selected={!isOcean}
      >
        <Sun className="h-4 w-4" />
        <span>Light</span>
      </button>
      <button
        type="button"
        onClick={() => applyTheme('ocean')}
        className={`theme-toggle__option ${
          isOcean ? 'theme-toggle__option--active theme-toggle__option--active-ocean' : ''
        }`}
        aria-pressed={isOcean}
        role="tab"
        aria-selected={isOcean}
      >
        <Moon className="h-4 w-4" />
        <span>Dark</span>
      </button>
    </div>
  )
}

function Pagination({ currentPage, totalItems, itemsPerPage = 9, onPageChange }) {
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage))
  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1
  const endItem = totalItems === 0 ? 0 : Math.min(currentPage * itemsPerPage, totalItems)
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1)
  const isPrevDisabled = currentPage === 1
  const isNextDisabled = currentPage === totalPages

  if (totalItems <= itemsPerPage) return null

  return (
    <div className="category-pagination category-pagination--universal mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="category-pagination__meta category-pagination__meta--universal text-sm text-slate-500">
        Duke shfaqur {startItem}-{endItem} nga {totalItems} rezultate
      </p>
      <div className="category-pagination__controls flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={isPrevDisabled}
          className={`category-pagination__nav inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition ${
            isPrevDisabled
              ? 'pointer-events-none opacity-30'
              : 'hover:border-slate-300 hover:text-slate-700'
          }`}
          aria-label="Faqja paraprake"
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={2.3} />
        </button>

        <div className="category-pagination__pages flex items-center gap-1">
          {pages.map((page) => {
            const isActive = page === currentPage
            return (
              <button
                key={page}
                type="button"
                onClick={() => onPageChange(page)}
                className={`pagination__page inline-flex h-10 min-w-10 items-center justify-center rounded-full px-3 text-sm font-semibold transition ${
                  isActive
                    ? 'pagination__page--active'
                    : 'pagination__page--idle'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {page}
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={isNextDisabled}
          className={`category-pagination__nav inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition ${
            isNextDisabled
              ? 'pointer-events-none opacity-30'
              : 'hover:border-slate-300 hover:text-slate-700'
          }`}
          aria-label="Faqja tjeter"
        >
          <ChevronRight className="h-4 w-4" strokeWidth={2.3} />
        </button>
      </div>
    </div>
  )
}

const steps = [
  {
    index: '01',
    icon: 'user-check',
    title: 'Hyr me identitet',
    detail: 'Krijo profilin tend dhe verifiko email-in ose kontaktin per me shume besueshmeri.',
  },
  {
    index: '02',
    icon: 'send',
    title: 'Publiko me qartesi',
    detail: 'Ndaji postimet, eventet ose nevojat e tua me strukture te paster dhe audience lokale.',
  },
  {
    index: '03',
    icon: 'shield-check',
    title: 'Vepro me besim',
    detail: 'Kontakto njerez real dhe leviz shpejt ne zemren digjitale te qytetit.',
  },
]

const aiBlocks = [
  {
    title: 'NLP Kategorizim',
    detail: 'Analizon tekstin dhe e vendos ne kategori brenda sekondash.',
  },
  {
    title: 'Rekomandime lokale',
    detail: 'Sugjeron postime ne baze te lokacionit dhe interesave.',
  },
  {
    title: 'Alert per urgjenca',
    detail: 'Ndihma humanitare del menjehere ne krye te feed-it.',
  },
]

const categoryDetails = {
  blej: [
    'Publiko kerkesa reale per cfare deshiron te blesh me buxhet dhe kontakt.',
    'Shiko shpejt kush kerkon veture, rroba, teknologji ose shtepi.',
  ],
  shes: [
    'Publiko shpallje te plota per shitje me foto, pershkrim dhe kontakt direkt.',
    'Ideale per vetura, shtepi, teknologji dhe produkte te tjera.',
  ],
  kerkoj: [
    'Publiko profil kerkese per pune, bashkepunim ose sherbime me aftesite e tua.',
    'Shfaq moshen, fshatin/qytetin, eksperiencen dhe perparesite ne nje karte profesionale.',
  ],
  humanitare: [
    'Koordinim i donacioneve, ndihmave dhe vullnetareve.',
    'Harta e lokacioneve aktive per ndihme urgjente.',
  ],
  komunale: [
    'Raporto problematika komunale me lokacion dhe foto.',
    'Ndiq statusin e kerkesave ne kohe reale.',
  ],
  ankesa: [
    'Paraqit ankesa me dokumentim te plote.',
    'Zgjidhje transparente dhe komunikim publik.',
  ],
  shpallje: [
    'Njoftime zyrtare, pune dhe informime lokale.',
    'Njoftime te strukturuara me date dhe afate.',
  ],
  evente: [
    'Evente komunitare, sportive dhe kulturore.',
    'Regjistrim i shpejte dhe njoftime per ndryshime.',
  ],
}

const initialPostForm = {
  title: '',
  category: 'Blej',
  location: 'Gjilan',
  village: '',
  streetAddress: '',
  age: '',
  drivingLicense: '',
  skills: '',
  strengths: '',
  experienceYears: '',
  lookingFor: '',
  employerName: '',
  organizerName: '',
  sector: '',
  educationLevel: '',
  languages: '',
  workSchedule: '',
  audience: '',
  marketplaceCategory: '',
  itemCondition: '',
  entryFee: '',
  content: '',
  price: '',
  contactPhone: '',
  whatsappNumber: '',
  viberNumber: '',
  facebookUrl: '',
  instagramUrl: '',
  websiteUrl: '',
  linkedinUrl: '',
  cvUrl: '',
  images: [],
  eventDate: '',
  eventTime: '',
}

const buildPostContentFromForm = (form, selectedPostingKind) => {
  if (selectedPostingKind === 'event') {
    return [
      `Organizatori: ${form.organizerName || '-'}`,
      `Data: ${form.eventDate || '-'}`,
      `Ora: ${form.eventTime || '-'}`,
      `Lokacioni: ${form.streetAddress || form.location || '-'}`,
      `Hyrja: ${form.entryFee || 'Falas'}`,
      `Audience: ${form.audience || 'Te gjithe'}`,
      `Pershkrimi: ${form.content || '-'}`,
    ].join('\n')
  }

  if (selectedPostingKind === 'request') {
    return [
      `Kerkoj: ${form.lookingFor || form.title || '-'}`,
      `Mosha: ${form.age || '-'}`,
      `Rruga: ${form.village || '-'}`,
      `Aftesite: ${form.skills || '-'}`,
      `Perparesite: ${form.strengths || '-'}`,
      `Eksperienca: ${form.experienceYears || '-'}`,
      `Shkollimi: ${form.educationLevel || '-'}`,
      `Gjuhet: ${form.languages || '-'}`,
      `Orari: ${form.workSchedule || '-'}`,
      `Patenta: ${form.drivingLicense || '-'}`,
      `Pershkrimi: ${form.content || '-'}`,
    ].join('\n')
  }

  if (selectedPostingKind === 'marketplace') {
    return [
      `Kategoria: ${form.marketplaceCategory || '-'}`,
      `Gjendja: ${form.itemCondition || '-'}`,
      `Pershkrimi: ${form.content || '-'}`,
    ].join('\n')
  }

  if (normalizeUiText(form.category) === 'shpallje') {
    return [
      `Sektori: ${form.sector || '-'}`,
      `Punedhenesi: ${form.employerName || '-'}`,
      `Paga: ${form.price ? `${form.price} €` : 'Me marreveshje'}`,
      `Orari: ${form.workSchedule || '-'}`,
      `Mosha: ${form.age || '18+'}`,
      `Shkollimi: ${form.educationLevel || '-'}`,
      `Gjuhet: ${form.languages || '-'}`,
      `Kerkesat: ${form.skills || '-'}`,
      `Pershkrimi: ${form.content || '-'}`,
    ].join('\n')
  }

  return form.content
}

function UserDashboard() {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()
  const initialTab = ['new', 'posts', 'profile'].includes(searchParams.get('tab'))
    ? searchParams.get('tab')
    : 'posts'
  const [view, setView] = useState(initialTab)
  const [myPosts, setMyPosts] = useState([])
  const [notifications, setNotifications] = useState([])
  const [alertPreferences, setAlertPreferences] = useState([])
  const [alertForm, setAlertForm] = useState({
    category: 'Blej',
    city: '',
    keyword: '',
    minPrice: '',
    maxPrice: '',
  })
  const [profileStatus, setProfileStatus] = useState('')
  const [postCategoryChosen, setPostCategoryChosen] = useState(false)
  const [postWizardStep, setPostWizardStep] = useState(1)
  const [form, setForm] = useState(initialPostForm)
  const [previewPulse, setPreviewPulse] = useState(false)
  const [user, setUser] = useState(() => getStoredUser())
  const [editingPostId, setEditingPostId] = useState(null)
  const [isSavingPost, setIsSavingPost] = useState(false)
  const [deletingPostId, setDeletingPostId] = useState('')
  const [dashboardPreviewPost, setDashboardPreviewPost] = useState(null)
  const [profileForm, setProfileForm] = useState(() => ({
    firstName: getStoredUser()?.firstName || '',
    lastName: getStoredUser()?.lastName || '',
    avatar: null,
  }))

  useEffect(() => {
    if (!user || !getStoredToken() || !user.emailVerified) {
      navigate('/login')
    }
  }, [navigate, user])

  useEffect(() => {
    if (user?.role === 'admin' && getStoredToken() && user.emailVerified) {
      navigate('/admin', { replace: true })
    }
  }, [navigate, user])

  useEffect(() => {
    const syncUser = () => {
      const nextUser = getStoredUser()
      setUser(nextUser)
      setProfileForm((prev) => ({
        ...prev,
        firstName: nextUser?.firstName || '',
        lastName: nextUser?.lastName || '',
      }))
    }

    window.addEventListener('gh-auth-changed', syncUser)
    return () => window.removeEventListener('gh-auth-changed', syncUser)
  }, [])

  const refreshMyPosts = async () => {
    if (!user?.email || !getStoredToken() || !user.emailVerified) {
      setMyPosts([])
      return
    }
    fetch('/api/posts', { headers: getAuthHeaders() })
      .then((res) => res.json())
      .then((payload) => {
        const filtered = user?.email
          ? payload.filter((post) => post.authorEmail === user.email)
          : []
        setMyPosts(filtered.map(normalizePostMedia))
      })
      .catch(() => setMyPosts([]))
  }

  useEffect(() => {
    refreshMyPosts()
  }, [user?.email])

  useEffect(() => {
    if (!user?.email || !getStoredToken() || !user.emailVerified) return
    const loadNotifications = () =>
      fetch('/api/notifications', { headers: getAuthHeaders() })
        .then((res) => res.json())
        .then((payload) => setNotifications(Array.isArray(payload) ? payload : []))
        .catch(() => setNotifications([]))

    loadNotifications()
    const intervalId = window.setInterval(loadNotifications, 30000)
    return () => window.clearInterval(intervalId)
  }, [user?.email])

  useEffect(() => {
    if (!user?.email || !getStoredToken() || !user.emailVerified) return
    fetch('/api/auth/alerts', { headers: getAuthHeaders() })
      .then((res) => res.json())
      .then((payload) => setAlertPreferences(Array.isArray(payload) ? payload : []))
      .catch(() => setAlertPreferences([]))
  }, [user?.email])

  useEffect(() => {
    const tab = searchParams.get('tab')
    if (tab === 'new') setView('new')
    if (tab === 'posts') setView('posts')
    if (tab === 'profile') setView('profile')
  }, [searchParams])

  useEffect(() => {
    if (!postCategoryChosen) return
    setPreviewPulse(true)
    const timeoutId = window.setTimeout(() => setPreviewPulse(false), 420)
    return () => window.clearTimeout(timeoutId)
  }, [form, postCategoryChosen])

  const selectedPostCategoryMeta = useMemo(
    () => topCategories.find((item) => item.label === form.category) || topCategories[0],
    [form.category],
  )
  const selectedPostingKind = useMemo(() => {
    if (['Blej', 'Shes'].includes(form.category)) return 'marketplace'
    if (form.category === 'Kerkoj') return 'request'
    if (form.category === 'Shpallje') return 'announcement'
    if (['Ankesa', 'Kerkesa komunale'].includes(form.category)) return 'civic'
    if (form.category === 'Evente') return 'event'
    return 'general'
  }, [form.category])
  const livePreviewPost = useMemo(
    () => ({
      _id: 'preview-post',
      title:
        form.title ||
        form.lookingFor ||
        (selectedPostingKind === 'event'
          ? 'Emri i eventit'
          : normalizeUiText(form.category) === 'shpallje'
            ? 'Titulli i shpalljes'
            : 'Titulli i postimit'),
      category: form.category,
      location: form.streetAddress || form.location || 'Gjilan',
      content: buildPostContentFromForm(form, selectedPostingKind),
      price: form.price || '',
      marketplaceCategory: form.marketplaceCategory,
      itemCondition: form.itemCondition,
      contactPhone: form.contactPhone,
      whatsappNumber: form.whatsappNumber,
      viberNumber: form.viberNumber,
      facebookUrl: form.facebookUrl,
      instagramUrl: form.instagramUrl,
      websiteUrl: form.linkedinUrl || form.websiteUrl,
      documentUrl: form.cvUrl,
      authorEmail: user?.email || '',
      images: [],
      status: 'active',
      createdAt: new Date().toISOString(),
    }),
    [form, selectedPostingKind, user?.email],
  )
  const unreadNotificationsCount = notifications.filter((item) => !item.read).length
  const dashboardTabs = [
    { id: 'posts', label: 'Postimet e mia' },
    { id: 'profile', label: 'Profili im' },
    { id: 'new', label: editingPostId ? 'Ndrysho postimin' : 'Shpallje e re' },
  ]
  const fullName =
    `${String(user?.firstName || '').trim()} ${String(user?.lastName || '').trim()}`.trim() ||
    'Përdorues i verifikuar'
  const subtitleLine = `${user?.email || ''}${myPosts.length ? ` • ${myPosts.length} postime` : ''}`
  const statusBadgeMap = {
    pending: {
      label: 'Pending',
      className: 'user-dashboard-status user-dashboard-status--pending',
    },
    active: {
      label: 'Active',
      className: 'user-dashboard-status user-dashboard-status--active',
    },
    rejected: {
      label: 'Rejected',
      className: 'user-dashboard-status user-dashboard-status--rejected',
    },
  }
  const getStatusMeta = (status) =>
    statusBadgeMap[String(status || 'pending').toLowerCase()] || statusBadgeMap.pending
  const openDashboardTab = (tab) => {
    setView(tab)
    setSearchParams({ tab })
    if (tab === 'new' && !editingPostId) {
      setPostCategoryChosen(false)
      setPostWizardStep(1)
      setForm({ ...initialPostForm, images: [] })
    }
  }
  const readStructuredField = (content, ...labels) => {
    const lines = String(content || '')
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
    const normalizedLabels = labels.map((label) => normalizeUiText(label))
    const match = lines.find((line) => {
      const [rawLabel] = line.split(':')
      return normalizedLabels.includes(normalizeUiText(rawLabel))
    })
    return match?.split(':').slice(1).join(':').trim() || ''
  }
  const formatInputDate = (value) => {
    if (!value) return ''
    const date = value instanceof Date ? value : new Date(value)
    if (Number.isNaN(date.getTime())) return ''
    return date.toISOString().slice(0, 10)
  }
  const formatDashboardDate = (value) => {
    if (!value) return 'Sot'
    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return 'Sot'
    return new Intl.DateTimeFormat('sq-AL', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(date)
  }
  const hydrateFormFromPost = (post) => {
    const normalizedPost = normalizePostMedia(post)
    const normalizedCategory = normalizeUiText(normalizedPost.category)
    const baseForm = {
      ...initialPostForm,
      category: normalizedPost.category || 'Blej',
      title: normalizedPost.title || '',
      location: 'Gjilan',
      streetAddress: normalizedPost.location || '',
      price: normalizedPost.price != null ? String(normalizedPost.price) : '',
      content:
        readStructuredField(normalizedPost.content, 'Pershkrimi', 'Përshkrimi') ||
        String(normalizedPost.content || ''),
      contactPhone: String(normalizedPost.contactPhone || '').trim(),
      whatsappNumber: String(normalizedPost.whatsappNumber || '').trim(),
      viberNumber: String(normalizedPost.viberNumber || '').trim(),
      facebookUrl: String(normalizedPost.facebookUrl || '').trim(),
      instagramUrl: String(normalizedPost.instagramUrl || '').trim(),
      websiteUrl: String(normalizedPost.websiteUrl || '').trim(),
      linkedinUrl: String(normalizedPost.websiteUrl || '').trim(),
      cvUrl: String(normalizedPost.documentUrl || normalizedPost.cvUrl || '').trim(),
      images: [],
    }

    if (normalizedCategory === 'kerkoj') {
      const profile = parseRequestProfile(normalizedPost)
      return {
        ...baseForm,
        village: profile.village || '',
        age: profile.age || '',
        experienceYears: profile.experienceYears || '',
        educationLevel: profile.education || '',
        languages: profile.languages || '',
        workSchedule: profile.availability || '',
        drivingLicense: profile.drivingLicense || '',
        lookingFor: profile.lookingFor || '',
        skills: profile.skills || '',
        strengths: profile.strengths || '',
        content: profile.details || baseForm.content,
      }
    }

    if (normalizedCategory === 'shpallje') {
      const profile = parseAnnouncementProfile(normalizedPost)
      return {
        ...baseForm,
        sector: profile.sector || '',
        employerName: profile.employer || '',
        age: profile.agePreferred || '',
        educationLevel: profile.education || '',
        languages: Array.isArray(profile.languages) ? profile.languages.join(', ') : '',
        workSchedule: profile.workType || '',
        skills: Array.isArray(profile.requirements) ? profile.requirements.join(', ') : '',
        content: profile.about || baseForm.content,
      }
    }

    if (normalizedCategory === 'evente') {
      const profile = parseEventProfile(normalizedPost)
      return {
        ...baseForm,
        organizerName: profile.organizer || '',
        eventDate: formatInputDate(getEventDateValue(normalizedPost)),
        eventTime: profile.time || '',
        streetAddress: profile.location || baseForm.streetAddress,
        entryFee: profile.entry || '',
        audience: profile.audience || '',
        content: profile.about || baseForm.content,
      }
    }

    return {
      ...baseForm,
      marketplaceCategory:
        readStructuredField(normalizedPost.content, 'Kategoria') ||
        String(normalizedPost.marketplaceCategory || '').trim(),
      itemCondition:
        readStructuredField(normalizedPost.content, 'Gjendja') ||
        String(normalizedPost.itemCondition || '').trim(),
    }
  }
  const handleEditPost = (post) => {
    setEditingPostId(post._id)
    setDashboardPreviewPost(null)
    setForm(hydrateFormFromPost(post))
    setPostCategoryChosen(true)
    setPostWizardStep(2)
    setView('new')
    setSearchParams({ tab: 'new' })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const handleDeletePost = async (post) => {
    if (!post?._id || deletingPostId) return
    const shouldDelete = window.confirm(`A dëshiron ta fshish postimin "${post.title}"?`)
    if (!shouldDelete) return
    setDeletingPostId(post._id)
    try {
      const response = await fetch(`/api/posts/${post._id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      })
      if (!response.ok) throw new Error('delete_failed')
      if (dashboardPreviewPost?._id === post._id) {
        setDashboardPreviewPost(null)
      }
      await refreshMyPosts()
    } catch {
      window.alert('Fshirja dështoi. Provo përsëri.')
    } finally {
      setDeletingPostId('')
    }
  }

  if (!user || !getStoredToken() || !user.emailVerified) {
    return (
      <div className="relative min-h-screen bg-mist-50 px-6 pb-16 pt-10">
        <div className="mx-auto max-w-lg rounded-3xl border border-ink-800/10 bg-white p-6 shadow-card">
          <p className="font-display text-2xl font-semibold text-ink-900">
            Kyçja kërkohet
          </p>
          <p className="mt-3 text-sm text-ink-700">
            Ky panel hapet vetëm për përdorues të kyçur me email të verifikuar.
          </p>
          <div className="mt-5 flex gap-3">
            <Link
              to="/"
              className="rounded-full border border-ink-800/20 px-4 py-2 text-sm text-ink-900"
            >
              Ballina
            </Link>
            <Link
              to="/login"
              className="rounded-full bg-ink-900 px-4 py-2 text-sm font-semibold text-white"
            >
              Kycu
            </Link>
          </div>
        </div>
      </div>
    )
  }

  if (user.role === 'admin') {
    return <Navigate to="/admin" replace />
  }

  return (
    <div className="user-dashboard-shell relative min-h-screen bg-slate-50 px-6 pb-20 pt-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <header className="user-dashboard-panel flex flex-wrap items-center justify-between gap-6 rounded-[3rem] px-8 py-7">
          <div className="flex items-center gap-5">
            <UserAvatar user={user} size="lg" />
            <div>
              <p className="font-display text-3xl font-black tracking-tight text-ink-900">
                Paneli i përdoruesit
              </p>
              <p className="mt-2 text-sm text-slate-500">{fullName}</p>
              <p className="mt-1 text-sm text-slate-500">{subtitleLine}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              className="user-dashboard-icon-btn relative"
              onClick={() => openDashboardTab('posts')}
              aria-label="Njoftimet"
              title="Njoftimet"
            >
              <Bell className="h-5 w-5" strokeWidth={1.9} />
              {unreadNotificationsCount ? (
                <span className="user-dashboard-icon-badge">
                  {unreadNotificationsCount > 9 ? '9+' : unreadNotificationsCount}
                </span>
              ) : null}
            </button>
            <ThemeToggle />
            <Link
              to="/"
              className="user-dashboard-icon-btn"
              aria-label="Kthehu në Ballinë"
              title="Kthehu në Ballinë"
            >
              <House className="h-5 w-5" strokeWidth={1.9} />
            </Link>
          </div>
        </header>

        <section className="flex flex-wrap items-center justify-between gap-4">
          <div className="user-dashboard-tabs relative inline-flex rounded-full p-1">
            {dashboardTabs.map((tab) => {
              const isActive = view === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  className={`user-dashboard-tab ${isActive ? 'user-dashboard-tab--active' : ''}`}
                  onClick={() => openDashboardTab(tab.id)}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="dashboard-tab-pill"
                      className="user-dashboard-tab-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <span className="user-dashboard-tab__label relative z-[1]">{tab.label}</span>
                </button>
              )
            })}
          </div>
          {view === 'posts' ? (
            <p className="text-sm text-slate-500">
              Menaxho postimet, njoftimet dhe veprimet e shpejta në një vend.
            </p>
          ) : null}
        </section>

        {view === 'posts' ? (
          <div className="grid gap-8">
            <section className="user-dashboard-glass rounded-[3rem] p-8 md:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-3xl font-black tracking-tight text-ink-900">
                    Njoftimet e mia
                  </h2>
                  <p className="mt-2 text-sm text-slate-500">
                    Lëvizjet e fundit dhe aprovimet e postimeve dalin këtu.
                  </p>
                </div>
                <span className="rounded-full border border-white/60 bg-white/70 px-4 py-2 text-xs font-semibold text-slate-600 shadow-sm">
                  {notifications.filter((item) => !item.read).length} pa lexuar
                </span>
              </div>
              <div className="mt-5 space-y-3">
                {notifications.length ? (
                  notifications.slice(0, 5).map((item) => (
                    <div
                      key={item._id}
                      className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-sm ${
                        item.read
                          ? 'border-ink-800/10 bg-white'
                          : 'border-sky-300/40 bg-sky-50'
                      }`}
                    >
                      <div>
                        <p className="font-semibold text-ink-900">{item.title}</p>
                        <p className="mt-1 text-xs text-ink-700">{item.message}</p>
                      </div>
                      {!item.read ? (
                        <button
                          type="button"
                          className="rounded-full border border-ink-800/15 px-3 py-1 text-xs font-semibold text-ink-900"
                          onClick={async () => {
                            await fetch(`/api/notifications/${item._id}/read`, {
                              method: 'PUT',
                              headers: getAuthHeaders(),
                            })
                            setNotifications((prev) =>
                              prev.map((entry) =>
                                entry._id === item._id ? { ...entry, read: true } : entry,
                              ),
                            )
                          }}
                        >
                          Sheno si lexuar
                        </button>
                      ) : null}
                    </div>
                  ))
                ) : (
                  <div className="flex min-h-[220px] flex-col items-center justify-center rounded-[2.25rem] border border-white/60 bg-white/40 px-6 text-center backdrop-blur-xl">
                    <Bell className="h-12 w-12 text-slate-300" strokeWidth={1.6} />
                    <p className="mt-5 font-display text-xl font-semibold text-ink-900">
                      Nuk ka njoftime për momentin
                    </p>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-500">
                      Kur të ketë aprovim, interesim ose përditësim për postimet e tua, do të
                      shfaqet këtu.
                    </p>
                  </div>
                )}
              </div>
            </section>

            <section className="user-dashboard-panel user-dashboard-posts rounded-[3rem] p-8 md:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="font-display text-3xl font-bold tracking-tight text-ink-900">
                      Postimet e mia
                    </h2>
                    <span className="user-dashboard-posts__count">
                      {myPosts.length} GJITHSEJ
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-500">
                    Çdo shpallje e ruajtur këtu mund të hapet, të ndryshohet ose të hiqet.
                  </p>
                </div>
              </div>
              <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200/80 bg-white/80">
                {myPosts.length ? (
                  myPosts.map((post) => (
                    <div
                      key={post._id}
                      className="user-dashboard-post-row group flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-lg font-semibold text-ink-900">{post.title}</p>
                        <p className="mt-2 text-xs text-slate-500">
                          {post.category} • {post.location || 'Gjilan'} •{' '}
                          {formatDashboardDate(post.createdAt)}
                        </p>
                        {post.moderationNote ? (
                          <p className="mt-3 text-sm text-rose-600">{post.moderationNote}</p>
                        ) : null}
                        <p className="mt-3 line-clamp-2 max-w-3xl text-sm leading-relaxed text-slate-500">
                          {readStructuredField(post.content, 'Pershkrimi', 'Përshkrimi') ||
                            post.content}
                        </p>
                      </div>
                      <div className="flex flex-col items-start gap-4 md:items-end">
                        <div className="flex items-center gap-3">
                          <span className={getStatusMeta(post.status).className}>
                            {getStatusMeta(post.status).label}
                          </span>
                          {post.price ? (
                            <span className="text-sm font-semibold text-ink-900">
                              {post.price} €
                            </span>
                          ) : null}
                        </div>
                        <div className="flex items-center gap-1.5 opacity-100 transition md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
                          <button
                            type="button"
                            className="user-dashboard-action-btn"
                            onClick={() => setDashboardPreviewPost(post)}
                            aria-label="Shiko postimin"
                            title="Shiko postimin"
                          >
                            <Eye className="h-4 w-4" strokeWidth={1.9} />
                          </button>
                          <button
                            type="button"
                            className="user-dashboard-action-btn"
                            onClick={() => handleEditPost(post)}
                            aria-label="Ndrysho postimin"
                            title="Ndrysho postimin"
                          >
                            <Pencil className="h-4 w-4" strokeWidth={1.9} />
                          </button>
                          <button
                            type="button"
                            className="user-dashboard-action-btn user-dashboard-action-btn--danger"
                            onClick={() => handleDeletePost(post)}
                            disabled={deletingPostId === post._id}
                            aria-label="Fshij postimin"
                            title="Fshij postimin"
                          >
                            <Trash2 className="h-4 w-4" strokeWidth={1.9} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="rounded-[2.25rem] border border-dashed border-slate-200 bg-slate-50 px-6 py-12 text-center">
                    <p className="font-display text-xl font-semibold text-ink-900">
                      Nuk ke ende postime
                    </p>
                    <p className="mt-2 text-sm text-slate-500">
                      Hap tab-in “Shpallje e re” dhe publiko diçka që dëshiron ta shohë qyteti.
                    </p>
                  </div>
                )}
              </div>
            </section>
          </div>
        ) : view === 'new' ? (
          <section className="post-flow user-dashboard-panel rounded-[3rem] p-6 shadow-card md:p-12">
            {!postCategoryChosen ? (
              <>
                <div className="post-flow__intro">
                  <p className="post-flow__eyebrow">Hapi 1</p>
                  <h2 className="font-display text-3xl font-semibold text-ink-900">
                    Zgjidh cfare po ben
                  </h2>
                  <p className="post-flow__subtitle">
                    Zgjidh kategorine fillimisht, pastaj formulari do te pershtatet vetem
                    me fushat qe te duhen.
                  </p>
                </div>

                <div className="post-category-grid">
                  {topCategories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setPostCategoryChosen(true)
                        setPostWizardStep(1)
                        setForm((prev) => ({
                          ...prev,
                          category: cat.label,
                        }))
                      }}
                      className={`post-category-tile ${
                        form.category === cat.label ? 'post-category-tile--active' : ''
                      }`}
                    >
                      <span className={`post-category-tile__icon ${cat.chipClass}`}>
                        <CategoryIcon name={cat.icon} />
                      </span>
                      <span className="post-category-tile__label">{cat.label}</span>
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="post-flow__intro post-flow__intro--row">
                  <div>
                    <p className="post-flow__eyebrow">Kategoria e zgjedhur</p>
                    <h3 className="font-display text-2xl font-semibold text-ink-900">
                      {selectedPostCategoryMeta.label}
                    </h3>
                    <p className="post-flow__subtitle">
                      Tani ploteso formen per kete kategori.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="post-change-category-btn"
                    onClick={() => {
                      setPostCategoryChosen(false)
                      setPostWizardStep(1)
                    }}
                  >
                    Ndrysho kategorine
                  </button>
                </div>

                <div className="post-dynamic-shell post-dynamic-shell--wizard">
              <div className="post-dynamic-shell__main">
                <div className="post-wizard">
                  <div className="post-wizard__steps" role="tablist" aria-label="Hapat e formës">
                    {[1, 2, 3].map((step) => (
                      (() => {
                        const isActive = postWizardStep === step
                        const isCompleted = postWizardStep > step
                        return (
                      <button
                        key={step}
                        type="button"
                        className={`post-wizard__step ${
                          isActive ? 'post-wizard__step--active' : ''
                        } ${isCompleted ? 'post-wizard__step--completed' : ''}`}
                        aria-selected={isActive}
                        role="tab"
                        tabIndex={isActive ? 0 : -1}
                        aria-current={isActive ? 'step' : undefined}
                        data-step={step}
                        onClick={() => setPostWizardStep(step)}
                      >
                        <span className="post-wizard__step-rail" aria-hidden="true" />
                        <span className="post-wizard__step-head">
                          <span className="post-wizard__step-number">
                            {isCompleted ? <Check className="h-4 w-4" strokeWidth={2.7} /> : `0${step}`}
                          </span>
                          <span className="post-wizard__step-label">
                            {step === 1 ? 'Category' : step === 2 ? 'Details' : 'Contacts'}
                          </span>
                        </span>
                      </button>
                        )
                      })()
                    ))}
                  </div>

                  {postWizardStep === 1 ? (
                    <div className="post-form-grid">
                      <label className="post-field post-field--full">
                        <span className="post-field__label">Titulli i shpalljes</span>
                        <input
                          className="post-field__input"
                          placeholder="Shkruaj titullin kryesor"
                          value={form.title}
                          onChange={(event) =>
                            setForm((prev) => ({ ...prev, title: event.target.value }))
                          }
                        />
                      </label>

                      <label className="post-field">
                        <span className="post-field__label">Qyteti</span>
                        <input
                          className="post-field__input"
                          value="Gjilan"
                          readOnly
                        />
                      </label>

                      <label className="post-field">
                        <span className="post-field__label">Rruga</span>
                        <input
                          className="post-field__input"
                          placeholder="Shkruaj rrugen"
                          value={form.streetAddress}
                          onChange={(event) =>
                            setForm((prev) => ({ ...prev, streetAddress: event.target.value }))
                          }
                        />
                      </label>

                      <div className="post-field post-field--full">
                        <span className="post-field__label">Foto / Avatar / Media</span>
                        <label className="upload-tile" htmlFor="post-images-upload">
                          <span className="upload-tile__icon" aria-hidden="true">
                            <ImageUp className="h-7 w-7" strokeWidth={2} />
                          </span>
                          <span className="upload-tile__title">Tërhiq fotot këtu ose kliko</span>
                          <span className="upload-tile__hint">
                            Ngarko deri në 10 foto që shfaqen direkt në kartën publike dhe në live preview.
                          </span>
                          {form.images.length ? (
                            <span className="upload-tile__hint upload-tile__hint--count">
                              {form.images.length} / 10 foto të zgjedhura
                            </span>
                          ) : null}
                          <input
                            id="post-images-upload"
                            type="file"
                            multiple
                            accept="image/*"
                            onChange={(event) => {
                              const files = Array.from(event.target.files || [])
                              setForm((prev) => ({
                                ...prev,
                                images: [...prev.images, ...files].slice(0, 10),
                              }))
                              event.target.value = ''
                            }}
                            className="sr-only"
                          />
                        </label>
                      </div>
                    </div>
                  ) : null}

                  {postWizardStep === 2 && selectedPostingKind === 'marketplace' ? (
                    <div className="post-form-grid">
                    <label className="post-field">
                      <span className="post-field__label">Titulli</span>
                      <input
                        className="post-field__input"
                        placeholder="Shembull: Shes laptop Lenovo"
                        value={form.title}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, title: event.target.value }))
                        }
                      />
                    </label>

                    <label className="post-field">
                      <span className="post-field__label">Cmimi</span>
                      <div className="post-price-input">
                        <span className="post-price-input__currency">€</span>
                        <input
                          className="post-price-input__control"
                          type="number"
                          inputMode="numeric"
                          placeholder="0"
                          value={form.price}
                          onChange={(event) =>
                            setForm((prev) => ({ ...prev, price: event.target.value }))
                          }
                        />
                      </div>
                    </label>

                    <label className="post-field">
                      <span className="post-field__label">Kategoria e produktit</span>
                      <input
                        className="post-field__input"
                        placeholder="Teknologji, veture, shtepi..."
                        value={form.marketplaceCategory}
                        onChange={(event) =>
                          setForm((prev) => ({
                            ...prev,
                            marketplaceCategory: event.target.value,
                          }))
                        }
                      />
                    </label>

                    <label className="post-field">
                      <span className="post-field__label">Gjendja</span>
                      <select
                        className="post-field__input"
                        value={form.itemCondition}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, itemCondition: event.target.value }))
                        }
                      >
                        <option value="">Zgjidh gjendjen</option>
                        <option value="E re">E re</option>
                        <option value="Si e re">Si e re</option>
                        <option value="E perdorur">E perdorur</option>
                      </select>
                    </label>

                    <label className="post-field post-field--full">
                      <span className="post-field__label">Pershkrimi</span>
                      <textarea
                        className="post-field__input post-field__input--textarea"
                        rows={6}
                        placeholder={
                          form.category === 'Blej'
                            ? 'Shkruaj cfare po kerkon, sa cope deshiron, gjendjen dhe cdo detaj tjeter qe u ndihmon te te kontaktojne.'
                            : 'Shkruaj cfare shet, gjendjen dhe detajet kryesore.'
                        }
                        value={form.content}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, content: event.target.value }))
                        }
                      />
                      <span className="post-field__counter">{form.content.length}/800</span>
                    </label>
                  </div>
                ) : null}

                {postWizardStep === 2 && selectedPostingKind === 'request' ? (
                  <div className="post-form-grid">
                    <label className="post-field post-field--full">
                      <span className="post-field__label">Titulli</span>
                      <input
                        className="post-field__input"
                        placeholder="Shembull: Kerkoj pune si kameriere"
                        value={form.title}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, title: event.target.value }))
                        }
                      />
                    </label>
                    <label className="post-field">
                      <span className="post-field__label">Rruga / Lagjja</span>
                      <input
                        className="post-field__input"
                        placeholder="Shembull: Dardania"
                        value={form.village}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, village: event.target.value }))
                        }
                      />
                    </label>
                    <label className="post-field">
                      <span className="post-field__label">Sektori</span>
                      <input
                        className="post-field__input"
                        placeholder="Gastronomi, IT, Ndertim..."
                        value={form.sector}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, sector: event.target.value }))
                        }
                      />
                    </label>
                    <label className="post-field">
                      <span className="post-field__label">Mosha</span>
                      <input
                        className="post-field__input"
                        placeholder="23"
                        value={form.age}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, age: event.target.value }))
                        }
                      />
                    </label>
                    <label className="post-field">
                      <span className="post-field__label">Eksperienca</span>
                      <input
                        className="post-field__input"
                        placeholder="2 vite"
                        value={form.experienceYears}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, experienceYears: event.target.value }))
                        }
                      />
                    </label>
                    <label className="post-field">
                      <span className="post-field__label">Shkollimi</span>
                      <select
                        className="post-field__input"
                        value={form.educationLevel}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, educationLevel: event.target.value }))
                        }
                      >
                        <option value="">Zgjidh shkollimin</option>
                        <option value="Fillore">Fillore</option>
                        <option value="I mesem">I mesem</option>
                        <option value="Fakultet">Fakultet</option>
                      </select>
                    </label>
                    <label className="post-field">
                      <span className="post-field__label">Gjuhet</span>
                      <input
                        className="post-field__input"
                        placeholder="Shqip, English, German"
                        value={form.languages}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, languages: event.target.value }))
                        }
                      />
                    </label>
                    <label className="post-field">
                      <span className="post-field__label">Orari</span>
                      <select
                        className="post-field__input"
                        value={form.workSchedule}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, workSchedule: event.target.value }))
                        }
                      >
                        <option value="">Zgjidh orarin</option>
                        <option value="Full-time">Full-time</option>
                        <option value="Part-time">Part-time</option>
                        <option value="Night shift">Night shift</option>
                      </select>
                    </label>
                    <label className="post-field">
                      <span className="post-field__label">Patenta</span>
                      <input
                        className="post-field__input"
                        placeholder="Kategoria B / Nuk kam"
                        value={form.drivingLicense}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, drivingLicense: event.target.value }))
                        }
                      />
                    </label>
                    <label className="post-field post-field--full">
                      <span className="post-field__label">Cfare kerkon</span>
                      <input
                        className="post-field__input"
                        placeholder="Pune ne restorant, praktike, bashkepunim..."
                        value={form.lookingFor}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, lookingFor: event.target.value }))
                        }
                      />
                    </label>
                    <label className="post-field post-field--full">
                      <span className="post-field__label">Aftesite</span>
                      <input
                        className="post-field__input"
                        placeholder="Photoshop, Canva, shitje, shofer, kuzhine..."
                        value={form.skills}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, skills: event.target.value }))
                        }
                      />
                    </label>
                    <label className="post-field post-field--full">
                      <span className="post-field__label">Perparesite e tua</span>
                      <input
                        className="post-field__input"
                        placeholder="Komunikues, korrekt, mesoj shpejt..."
                        value={form.strengths}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, strengths: event.target.value }))
                        }
                      />
                    </label>
                    <label className="post-field post-field--full">
                      <span className="post-field__label">Pershkrimi</span>
                      <textarea
                        className="post-field__input post-field__input--textarea"
                        rows={6}
                        placeholder="Shkruaj me gjeresisht per veten, orarin, llojin e punes dhe cfare ofron."
                        value={form.content}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, content: event.target.value }))
                        }
                      />
                      <span className="post-field__counter">{form.content.length}/800</span>
                    </label>
                  </div>
                ) : null}

                {postWizardStep === 2 && selectedPostingKind === 'civic' ? (
                  <div className="post-form-grid">
                    <label className="post-field post-field--full">
                      <span className="post-field__label">Titulli i problemit</span>
                      <input
                        className="post-field__input"
                        placeholder="Shembull: Ndricimi nuk punon ne lagje"
                        value={form.title}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, title: event.target.value }))
                        }
                      />
                    </label>

                    <label className="post-field post-field--full">
                      <span className="post-field__label">Cfare eshte problemi?</span>
                      <textarea
                        className="post-field__input post-field__input--textarea"
                        rows={6}
                        placeholder="Pershkruaj qarte problemin qe po ndodh."
                        value={form.content}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, content: event.target.value }))
                        }
                      />
                    </label>

                    <label className="post-field post-field--full">
                      <span className="post-field__label">Lokacioni</span>
                      <div className="post-location-stack">
                        <input
                          className="post-field__input"
                          placeholder="Lagjja, rruga ose pika me e afert"
                          value={form.location}
                          onChange={(event) =>
                            setForm((prev) => ({ ...prev, location: event.target.value }))
                          }
                        />
                        <button
                          type="button"
                          className="post-secondary-btn"
                          onClick={() => {
                            if (!navigator.geolocation) return
                            navigator.geolocation.getCurrentPosition((position) => {
                              const { latitude, longitude } = position.coords
                              setForm((prev) => ({
                                ...prev,
                                location: `Lokacioni aktual (${latitude.toFixed(4)}, ${longitude.toFixed(4)})`,
                              }))
                            })
                          }}
                        >
                          Perdor lokacionin tim aktual
                        </button>
                      </div>
                    </label>

                    <div className="post-field post-field--full">
                      <span className="post-field__label">Foto e problemit</span>
                      <label className="upload-tile upload-tile--proof" htmlFor="civic-images-upload">
                        <span className="upload-tile__icon" aria-hidden="true">
                          <ImageUp className="h-7 w-7" strokeWidth={2} />
                        </span>
                        <span className="upload-tile__title">Tërhiq fotot këtu ose kliko</span>
                        <span className="upload-tile__hint">
                          Shto deri në 10 foto që e bëjnë situatën më të qartë dhe më të besueshme.
                        </span>
                        {form.images.length ? (
                          <span className="upload-tile__hint upload-tile__hint--count">
                            {form.images.length} / 10 foto të zgjedhura
                          </span>
                        ) : null}
                        <input
                          id="civic-images-upload"
                          type="file"
                          multiple
                          accept="image/*"
                          onChange={(event) => {
                            const files = Array.from(event.target.files || [])
                            setForm((prev) => ({
                              ...prev,
                              images: [...prev.images, ...files].slice(0, 10),
                            }))
                            event.target.value = ''
                          }}
                          className="sr-only"
                        />
                      </label>
                    </div>
                  </div>
                ) : null}

                {postWizardStep === 2 && selectedPostingKind === 'event' ? (
                  <div className="post-form-grid">
                    <label className="post-field post-field--full">
                      <span className="post-field__label">Emri i eventit</span>
                      <input
                        className="post-field__input"
                        placeholder="Shembull: Panairi i pranveres"
                        value={form.title}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, title: event.target.value }))
                        }
                      />
                    </label>

                    <label className="post-field">
                      <span className="post-field__label">Organizatori</span>
                      <input
                        className="post-field__input"
                        placeholder="Komuna e Gjilanit"
                        value={form.organizerName}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, organizerName: event.target.value }))
                        }
                      />
                    </label>

                    <label className="post-field">
                      <span className="post-field__label">Data</span>
                      <input
                        className="post-field__input post-field__input--calendar"
                        type="date"
                        value={form.eventDate}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, eventDate: event.target.value }))
                        }
                      />
                    </label>

                    <label className="post-field">
                      <span className="post-field__label">Ora</span>
                      <input
                        className="post-field__input"
                        type="time"
                        value={form.eventTime}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, eventTime: event.target.value }))
                        }
                      />
                    </label>

                    <label className="post-field post-field--full">
                      <span className="post-field__label">Lokacioni i sakte</span>
                      <input
                        className="post-field__input"
                        placeholder="Shkruaj vendin ose rrugen"
                        value={form.streetAddress}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, streetAddress: event.target.value }))
                        }
                      />
                    </label>

                    <label className="post-field">
                      <span className="post-field__label">Hyrja</span>
                      <input
                        className="post-field__input"
                        placeholder="Falas / 5€ / Me ftesa"
                        value={form.entryFee}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, entryFee: event.target.value }))
                        }
                      />
                    </label>

                    <label className="post-field">
                      <span className="post-field__label">Audience</span>
                      <input
                        className="post-field__input"
                        placeholder="Te gjithe / 18+ / Familjare"
                        value={form.audience}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, audience: event.target.value }))
                        }
                      />
                    </label>

                    <label className="post-field post-field--full">
                      <span className="post-field__label">Pershkrimi</span>
                      <textarea
                        className="post-field__input post-field__input--textarea"
                        rows={5}
                        placeholder="Shkruaj cfare do te ndodhe ne event."
                        value={form.content}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, content: event.target.value }))
                        }
                      />
                      <span className="post-field__counter">{form.content.length}/800</span>
                    </label>
                  </div>
                ) : null}

                {postWizardStep === 2 &&
                selectedPostingKind !== 'marketplace' &&
                selectedPostingKind !== 'request' &&
                selectedPostingKind !== 'civic' &&
                selectedPostingKind !== 'event' ? (
                  <div className="post-form-grid">
                    <label className="post-field post-field--full">
                      <span className="post-field__label">Titulli</span>
                      <input
                        className="post-field__input"
                        placeholder="Shkruaj titullin e postimit"
                        value={form.title}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, title: event.target.value }))
                        }
                      />
                    </label>
                    <label className="post-field">
                      <span className="post-field__label">Lokacioni</span>
                      <input
                        className="post-field__input"
                        placeholder="Gjilan"
                        value={form.location}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, location: event.target.value }))
                        }
                      />
                    </label>
                    <label className="post-field post-field--full">
                      <span className="post-field__label">Pershkrimi</span>
                      <textarea
                        className="post-field__input post-field__input--textarea"
                        rows={6}
                        placeholder="Shkruaj te gjitha detajet qe duhen."
                        value={form.content}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, content: event.target.value }))
                        }
                      />
                      <span className="post-field__counter">{form.content.length}/800</span>
                    </label>
                  </div>
                ) : null}

                {postWizardStep === 2 && normalizeUiText(form.category) === 'shpallje' ? (
                  <div className="post-form-grid">
                    <label className="post-field post-field--full">
                      <span className="post-field__label">Pozita / Titulli i punes</span>
                      <input
                        className="post-field__input"
                        placeholder="Kuzhinier, Kameriere, Menaxher..."
                        value={form.title}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, title: event.target.value }))
                        }
                      />
                    </label>
                    <label className="post-field">
                      <span className="post-field__label">Punedhenesi / Biznesi</span>
                      <input
                        className="post-field__input"
                        placeholder="Emri i biznesit ose personit"
                        value={form.employerName}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, employerName: event.target.value }))
                        }
                      />
                    </label>
                    <label className="post-field">
                      <span className="post-field__label">Sektori</span>
                      <input
                        className="post-field__input"
                        placeholder="Gastronomi, IT, Ndertim..."
                        value={form.sector}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, sector: event.target.value }))
                        }
                      />
                    </label>
                    <label className="post-field">
                      <span className="post-field__label">Pervoja (vite)</span>
                      <input
                        className="post-field__input"
                        type="number"
                        placeholder="2"
                        value={form.experienceYears}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, experienceYears: event.target.value }))
                        }
                      />
                    </label>
                    <label className="post-field">
                      <span className="post-field__label">Mosha</span>
                      <input
                        className="post-field__input"
                        placeholder="18+"
                        value={form.age}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, age: event.target.value }))
                        }
                      />
                    </label>
                    <label className="post-field">
                      <span className="post-field__label">Shkollimi</span>
                      <select
                        className="post-field__input"
                        value={form.educationLevel}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, educationLevel: event.target.value }))
                        }
                      >
                        <option value="">Zgjidh shkollimin</option>
                        <option value="Fillore">Fillore</option>
                        <option value="I mesem">I mesem</option>
                        <option value="Fakultet">Fakultet</option>
                      </select>
                    </label>
                    <label className="post-field">
                      <span className="post-field__label">Gjuhet</span>
                      <input
                        className="post-field__input"
                        placeholder="Shqip, English"
                        value={form.languages}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, languages: event.target.value }))
                        }
                      />
                    </label>
                    <label className="post-field post-field--full">
                      <span className="post-field__label">Aftesite</span>
                      <input
                        className="post-field__input"
                        placeholder="Ndihmes kuzhine, Pastrim, Photoshop..."
                        value={form.skills}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, skills: event.target.value }))
                        }
                      />
                    </label>
                    <label className="post-field">
                      <span className="post-field__label">Paga</span>
                      <input
                        className="post-field__input"
                        placeholder="Me marreveshje ose 500"
                        value={form.price}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, price: event.target.value }))
                        }
                      />
                    </label>
                    <label className="post-field">
                      <span className="post-field__label">Orari</span>
                      <select
                        className="post-field__input"
                        value={form.workSchedule}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, workSchedule: event.target.value }))
                        }
                      >
                        <option value="">Zgjidh orarin</option>
                        <option value="Full-time">Full-time</option>
                        <option value="Part-time">Part-time</option>
                        <option value="Night shift">Night shift</option>
                      </select>
                    </label>
                    <label className="post-field post-field--full">
                      <span className="post-field__label">Rreth punes / Pershkrimi</span>
                      <textarea
                        className="post-field__input post-field__input--textarea"
                        rows={6}
                        placeholder="Pershkruaj poziten, kerkesa, kulturen e punes..."
                        value={form.content}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, content: event.target.value }))
                        }
                      />
                      <span className="post-field__counter">{form.content.length}/800</span>
                    </label>
                  </div>
                  ) : null}

                  {postWizardStep === 3 ? (
                    <div className="post-form-grid post-form-grid--contacts">
                    <label className="post-field">
                      <span className="post-field__label">Telefoni</span>
                      <input
                        className="post-field__input"
                        inputMode="numeric"
                        placeholder="+383 44 123 456"
                        value={form.contactPhone}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, contactPhone: event.target.value }))
                        }
                      />
                    </label>
                    <label className="post-field">
                      <span className="post-field__label">WhatsApp</span>
                      <input
                        className="post-field__input"
                        placeholder="+383 44 123 456"
                        value={form.whatsappNumber}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, whatsappNumber: event.target.value }))
                        }
                      />
                    </label>
                    <label className="post-field">
                      <span className="post-field__label">Viber</span>
                      <input
                        className="post-field__input"
                        placeholder="+383 44 123 456"
                        value={form.viberNumber}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, viberNumber: event.target.value }))
                        }
                      />
                    </label>
                    {selectedPostingKind === 'request' ? (
                      <label className="post-field">
                        <span className="post-field__label">CV PDF URL</span>
                        <input
                          className="post-field__input"
                          placeholder="https://.../cv.pdf"
                          value={form.cvUrl}
                          onChange={(event) =>
                            setForm((prev) => ({ ...prev, cvUrl: event.target.value }))
                          }
                        />
                      </label>
                    ) : null}
                    <div className="post-social-group post-field--full">
                      <p className="post-field__label">Rrjetet sociale</p>
                      <div className="post-social-grid">
                        <label className="post-field">
                          <span className="post-field__label">LinkedIn URL</span>
                          <input
                            className="post-field__input"
                            placeholder="linkedin.com/in/profili"
                            value={form.linkedinUrl}
                            onChange={(event) =>
                              setForm((prev) => ({ ...prev, linkedinUrl: event.target.value }))
                            }
                          />
                        </label>
                        <label className="post-field">
                          <span className="post-field__label">Facebook</span>
                          <input
                            className="post-field__input"
                            placeholder="facebook.com/profili"
                            value={form.facebookUrl}
                            onChange={(event) =>
                              setForm((prev) => ({ ...prev, facebookUrl: event.target.value }))
                            }
                          />
                        </label>
                        <label className="post-field">
                          <span className="post-field__label">Instagram</span>
                          <input
                            className="post-field__input"
                            placeholder="instagram.com/profili"
                            value={form.instagramUrl}
                            onChange={(event) =>
                              setForm((prev) => ({ ...prev, instagramUrl: event.target.value }))
                            }
                          />
                        </label>
                        <label className="post-field">
                          <span className="post-field__label">Website / link shtese</span>
                          <input
                            className="post-field__input"
                            placeholder="website.com ose link tjeter"
                            value={form.websiteUrl}
                            onChange={(event) =>
                              setForm((prev) => ({ ...prev, websiteUrl: event.target.value }))
                            }
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                ) : null}

                <div className="post-flow__sticky">
                  <div className="post-flow__summary">
                    <span className="post-flow__summary-chip">
                      {selectedPostCategoryMeta.label}
                    </span>
                    {form.images.length ? (
                      <span className="post-flow__summary-chip">
                        {form.images.length} foto
                      </span>
                    ) : null}
                  </div>
                  <div className="post-wizard__nav">
                    <button
                      type="button"
                      className="post-secondary-btn"
                      onClick={() => setPostWizardStep((prev) => Math.max(1, prev - 1))}
                      disabled={postWizardStep === 1}
                    >
                      Mbrapa
                    </button>
                    {postWizardStep < 3 ? (
                      <button
                        type="button"
                        className="post-submit-btn post-submit-btn--next"
                        onClick={() => setPostWizardStep((prev) => Math.min(3, prev + 1))}
                      >
                        Vazhdo
                      </button>
                    ) : null}
                  </div>
                  <button
                    className="post-submit-btn"
                    disabled={postWizardStep !== 3 || isSavingPost}
                    onClick={async () => {
                      if (!user?.email || isSavingPost) return
                      setIsSavingPost(true)
                      try {
                        const data = new FormData()
                        data.append('title', form.title)
                        data.append('category', form.category)
                        data.append('location', form.streetAddress || form.location)
                        const normalizedContent = buildPostContentFromForm(
                          form,
                          selectedPostingKind,
                        )
                        data.append('content', normalizedContent)
                        if (form.price) data.append('price', form.price)
                        if (form.contactPhone) data.append('contactPhone', form.contactPhone)
                        if (form.whatsappNumber) data.append('whatsappNumber', form.whatsappNumber)
                        if (form.viberNumber) data.append('viberNumber', form.viberNumber)
                        if (form.facebookUrl) data.append('facebookUrl', form.facebookUrl)
                        if (form.instagramUrl) data.append('instagramUrl', form.instagramUrl)
                        if (form.linkedinUrl || form.websiteUrl) {
                          data.append('websiteUrl', form.linkedinUrl || form.websiteUrl)
                        }
                        if (form.cvUrl) data.append('documentUrl', form.cvUrl)
                        data.append('authorEmail', user.email)
                        form.images.forEach((file) => data.append('images', file))
                        const response = await fetch(
                          editingPostId ? `/api/posts/${editingPostId}` : '/api/posts',
                          {
                            method: editingPostId ? 'PUT' : 'POST',
                            headers: getAuthHeaders(),
                            body: data,
                          },
                        )
                        if (!response.ok) {
                          window.alert('Ruajtja dështoi. Provo përsëri.')
                          return
                        }
                        const refreshed = await fetch('/api/posts', {
                          headers: getAuthHeaders(),
                        }).then((r) => r.json())
                        const filtered = refreshed
                          .filter((post) => post.authorEmail === user.email)
                          .map(normalizePostMedia)
                        setMyPosts(filtered)
                        setForm({ ...initialPostForm, images: [] })
                        setPostWizardStep(1)
                        setPostCategoryChosen(false)
                        setEditingPostId(null)
                        setView('posts')
                        setSearchParams({ tab: 'posts' })
                      } catch {
                        window.alert('Ruajtja dështoi. Provo përsëri.')
                      } finally {
                        setIsSavingPost(false)
                      }
                    }}
                  >
                    <span className="post-submit-btn__content">
                      {isSavingPost ? (
                        <LoaderCircle className="h-5 w-5 animate-spin" strokeWidth={2.2} />
                      ) : (
                        <Rocket className="h-5 w-5" strokeWidth={2.2} />
                      )}
                      <span>
                        {isSavingPost
                          ? editingPostId
                            ? 'Duke ruajtur...'
                            : 'Duke publikuar...'
                          : editingPostId
                            ? 'Ruaj ndryshimet'
                            : 'Publiko postimin'}
                      </span>
                    </span>
                  </button>
                </div>
                </div>
              </div>

              <aside className="post-dynamic-shell__aside">
                <div className="post-aside-card">
                  <span className="post-aside-card__icon">
                    <CategoryIcon name={selectedPostCategoryMeta.icon} />
                  </span>
                  <p className="post-aside-card__title">{selectedPostCategoryMeta.label}</p>
                  <p className="post-aside-card__text">
                    {categoryDetails[selectedPostCategoryMeta.id]?.[0]}
                  </p>
                  <p className="post-aside-card__text">
                    {categoryDetails[selectedPostCategoryMeta.id]?.[1]}
                  </p>
                </div>
                <div className={`post-preview-card ${previewPulse ? 'post-preview-card--pulse' : ''}`}>
                  <div className="post-preview-card__eyebrow">
                    <span className="post-preview-card__eyebrow-dot" aria-hidden="true" />
                    <span>Live Preview</span>
                  </div>
                  <div className="post-preview-card__canvas">
                    <div className="post-preview-card__phone-shell">
                      <CategoryDrivenCard
                        post={livePreviewPost}
                        activeMeta={selectedPostCategoryMeta}
                        onOpen={() => {}}
                      />
                    </div>
                  </div>
                </div>
              </aside>
                </div>
              </>
            )}
          </section>
        ) : (
          <section className="user-dashboard-panel profile-settings-shell rounded-[3rem] px-6 py-4 shadow-card md:px-10">
            <div className="profile-settings-section flex flex-col gap-6 border-b border-slate-200 py-8">
              <div className="flex flex-col gap-6 md:flex-row md:items-center">
                <div className="profile-settings-avatar">
                  <UserAvatar user={user} size="lg" />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="font-display text-3xl font-black tracking-tight text-slate-950">
                    Profili im
                  </h2>
                  <p className="mt-2 text-sm text-slate-500">{user?.email}</p>
                  <p className="mt-3 text-sm font-light italic text-slate-500">
                    Përditëso të dhënat personale dhe foton që shfaqet kur je i kyçur.
                  </p>
                </div>
              </div>
            </div>

            <div className="profile-settings-section border-b border-slate-200 py-8">
              <div className="grid gap-5 md:grid-cols-2">
                <label className="profile-settings-field">
                  <span className="profile-settings-label">Emri</span>
                  <input
                    className="profile-settings-input"
                    placeholder="Agon"
                    value={profileForm.firstName}
                    onChange={(event) =>
                      setProfileForm((prev) => ({
                        ...prev,
                        firstName: event.target.value,
                      }))
                    }
                  />
                </label>
                <label className="profile-settings-field">
                  <span className="profile-settings-label">Mbiemri</span>
                  <input
                    className="profile-settings-input"
                    placeholder="Osmani"
                    value={profileForm.lastName}
                    onChange={(event) =>
                      setProfileForm((prev) => ({
                        ...prev,
                        lastName: event.target.value,
                      }))
                    }
                  />
                </label>
                <label className="profile-settings-field md:col-span-2">
                  <span className="profile-settings-label">Email</span>
                  <input className="profile-settings-input" value={user?.email || ''} disabled />
                </label>
                <div className="profile-settings-field md:col-span-2">
                  <span className="profile-settings-label">Foto e profilit</span>
                  <label className="profile-settings-dropzone">
                    <div className="profile-settings-dropzone__copy">
                      <span className="profile-settings-dropzone__title">
                        Drag & Drop ose Kliko për të ngarkuar
                      </span>
                      <span className="profile-settings-dropzone__hint">
                        PNG, JPG ose WEBP. Përdoret si foto kryesore e profilit.
                      </span>
                      {profileForm.avatar ? (
                        <span className="profile-settings-dropzone__file">
                          {profileForm.avatar.name}
                        </span>
                      ) : null}
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(event) =>
                        setProfileForm((prev) => ({
                          ...prev,
                          avatar: event.target.files?.[0] || null,
                        }))
                      }
                    />
                  </label>
                </div>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  className="profile-settings-save"
                  onClick={async () => {
                    setProfileStatus('')
                    const data = new FormData()
                    data.append('firstName', profileForm.firstName)
                    data.append('lastName', profileForm.lastName)
                    if (profileForm.avatar) data.append('avatar', profileForm.avatar)
                    const response = await fetch('/api/auth/profile', {
                      method: 'PUT',
                      headers: getAuthHeaders(),
                      body: data,
                    })
                    const payload = await response.json().catch(() => null)
                    if (!response.ok || !payload?.user) {
                      setProfileStatus('Ruajtja dështoi. Provo përsëri.')
                      return
                    }
                    setUser(payload.user)
                    storeAuthUser(payload.user)
                    setProfileForm((prev) => ({ ...prev, avatar: null }))
                    setProfileStatus('Profili u përditësua me sukses.')
                  }}
                >
                  Ruaj profilin
                </button>
                {profileStatus ? (
                  <p className="mt-3 text-sm text-slate-500">{profileStatus}</p>
                ) : null}
              </div>
            </div>

            <div className="profile-settings-section border-b border-slate-200 py-8">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="profile-settings-summary">
                  <p className="profile-settings-label">Emri i plotë</p>
                  <p className="mt-3 text-lg font-semibold text-ink-900">
                    {user?.firstName} {user?.lastName}
                  </p>
                </div>
                <div className="profile-settings-summary">
                  <p className="profile-settings-label">Email</p>
                  <p className="mt-3 text-lg font-semibold text-ink-900">{user?.email}</p>
                </div>
                <div className="profile-settings-summary">
                  <p className="profile-settings-label">Statusi</p>
                  <p className="mt-3 text-lg font-semibold text-ink-900">
                    {user?.emailVerified ? 'Email i verifikuar' : 'Në pritje'}
                  </p>
                </div>
              </div>
            </div>

            <div className="profile-settings-section py-8">
              <div>
                <h3 className="font-display text-2xl font-black tracking-tight text-ink-900">
                  Njoftime sipas interesit
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Merr njoftim kur publikohet diçka që përputhet me interesin tënd.
                </p>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
                <label className="profile-settings-field">
                  <span className="profile-settings-label">Kategoria</span>
                  <select
                    className="profile-settings-input"
                    value={alertForm.category}
                    onChange={(event) =>
                      setAlertForm((prev) => ({ ...prev, category: event.target.value }))
                    }
                  >
                    {topCategories.map((cat) => (
                      <option key={cat.label} value={cat.label}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="profile-settings-field">
                  <span className="profile-settings-label">Qyteti</span>
                  <select
                    className="profile-settings-input"
                    value={alertForm.city}
                    onChange={(event) =>
                      setAlertForm((prev) => ({ ...prev, city: event.target.value }))
                    }
                  >
                    <option value="">Çdo qytet</option>
                    {cityOptions.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="profile-settings-field">
                  <span className="profile-settings-label">Fjala kyçe</span>
                  <input
                    className="profile-settings-input"
                    placeholder="Shembull: Vetura"
                    value={alertForm.keyword}
                    onChange={(event) =>
                      setAlertForm((prev) => ({ ...prev, keyword: event.target.value }))
                    }
                  />
                </label>
                <label className="profile-settings-field">
                  <span className="profile-settings-label">Çmimi minimal</span>
                  <input
                    className="profile-settings-input"
                    placeholder="0"
                    type="number"
                    inputMode="numeric"
                    value={alertForm.minPrice}
                    onChange={(event) =>
                      setAlertForm((prev) => ({ ...prev, minPrice: event.target.value }))
                    }
                  />
                </label>
                <label className="profile-settings-field">
                  <span className="profile-settings-label">Çmimi maksimal</span>
                  <input
                    className="profile-settings-input"
                    placeholder="5000"
                    type="number"
                    inputMode="numeric"
                    value={alertForm.maxPrice}
                    onChange={(event) =>
                      setAlertForm((prev) => ({ ...prev, maxPrice: event.target.value }))
                    }
                  />
                </label>
              </div>

              <div className="mt-5">
                <button
                  type="button"
                  className="profile-settings-ghost-btn"
                  onClick={async () => {
                    const nextAlerts = [
                      ...alertPreferences,
                      {
                        category: alertForm.category,
                        city: alertForm.city,
                        keyword: alertForm.keyword,
                        minPrice: alertForm.minPrice,
                        maxPrice: alertForm.maxPrice,
                        active: true,
                      },
                    ]
                    const response = await fetch('/api/auth/alerts', {
                      method: 'PUT',
                      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
                      body: JSON.stringify({ alerts: nextAlerts }),
                    })
                    const payload = await response.json().catch(() => [])
                    setAlertPreferences(Array.isArray(payload) ? payload : [])
                    setAlertForm({
                      category: 'Blej',
                      city: '',
                      keyword: '',
                      minPrice: '',
                      maxPrice: '',
                    })
                  }}
                >
                  Shto interes
                </button>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                {alertPreferences.length ? (
                  alertPreferences.map((alert, index) => (
                    <div
                      key={`${alert.category}-${alert.city}-${alert.keyword}-${alert.minPrice}-${alert.maxPrice}-${index}`}
                      className="profile-settings-pill"
                    >
                      <span className="profile-settings-pill__text">
                        {alert.category}
                        {alert.keyword ? ` • ${alert.keyword}` : ''}
                        {alert.city ? ` • ${alert.city}` : ''}
                        {alert.minPrice || alert.maxPrice
                          ? ` • ${alert.minPrice || '0'}-${alert.maxPrice || '∞'} €`
                          : ''}
                      </span>
                      <button
                        type="button"
                        className={`profile-settings-pill__toggle ${
                          alert.active === false
                            ? 'profile-settings-pill__toggle--inactive'
                            : ''
                        }`}
                        onClick={async () => {
                          const nextAlerts = alertPreferences.map((item, itemIndex) =>
                            itemIndex === index
                              ? { ...item, active: item.active === false }
                              : item,
                          )
                          const response = await fetch('/api/auth/alerts', {
                            method: 'PUT',
                            headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
                            body: JSON.stringify({ alerts: nextAlerts }),
                          })
                          const payload = await response.json().catch(() => [])
                          setAlertPreferences(Array.isArray(payload) ? payload : [])
                        }}
                      >
                        {alert.active === false ? 'Aktivizo' : 'Aktiv'}
                      </button>
                      <button
                        type="button"
                        className="profile-settings-pill__remove"
                        onClick={async () => {
                          if (!window.confirm('A jeni i sigurt qe doni ta largoni kete interes?')) {
                            return
                          }
                          const nextAlerts = alertPreferences.filter(
                            (_, itemIndex) => itemIndex !== index,
                          )
                          const response = await fetch('/api/auth/alerts', {
                            method: 'PUT',
                            headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
                            body: JSON.stringify({ alerts: nextAlerts }),
                          })
                          const payload = await response.json().catch(() => [])
                          setAlertPreferences(Array.isArray(payload) ? payload : [])
                        }}
                      >
                        Largo
                      </button>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-500">
                    Ende nuk ke shtuar interesa për njoftime automatike.
                  </p>
                )}
              </div>
            </div>
          </section>
        )}

        <AnimatePresence>
          {dashboardPreviewPost ? (
            <motion.div
              className="fixed inset-0 z-[120] flex items-start justify-center overflow-y-auto bg-slate-950/55 px-4 py-4 backdrop-blur-sm sm:items-center sm:py-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="user-dashboard-preview my-auto w-full max-w-3xl rounded-[2.5rem] p-6 md:p-8"
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 14, scale: 0.98 }}
                transition={{ duration: 0.24, ease: 'easeOut' }}
              >
                {(() => {
                  const previewStatus = getStatusMeta(dashboardPreviewPost.status)
                  const previewDetails = String(dashboardPreviewPost.content || '')
                    .split('\n')
                    .map((line) => line.trim())
                    .filter(Boolean)
                  const detailLines =
                    previewDetails.length > 1
                      ? previewDetails
                      : [readStructuredField(dashboardPreviewPost.content, 'Pershkrimi', 'Përshkrimi') || 'Nuk ka përshkrim të detajuar.']
                  return (
                    <>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="user-dashboard-preview__badge">
                      {dashboardPreviewPost.category}
                    </p>
                    <h3 className="mt-5 font-display text-3xl font-black tracking-tight text-ink-900">
                      {dashboardPreviewPost.title}
                    </h3>
                    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-400">
                      <span className="inline-flex items-center gap-2">
                        <MapPin className="h-4 w-4" strokeWidth={1.9} />
                        <span>{dashboardPreviewPost.location || 'Gjilan'}</span>
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <Calendar className="h-4 w-4" strokeWidth={1.9} />
                        <span>{formatDashboardDate(dashboardPreviewPost.createdAt)}</span>
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="user-dashboard-action-btn"
                    onClick={() => setDashboardPreviewPost(null)}
                    aria-label="Mbyll"
                  >
                    <X className="h-4 w-4" strokeWidth={1.9} />
                  </button>
                </div>
                {dashboardPreviewPost.images?.[0] ? (
                  <div className="mt-6 overflow-hidden rounded-[2rem]">
                    <img
                      src={dashboardPreviewPost.images[0]}
                      alt={dashboardPreviewPost.title}
                      className="h-[260px] w-full object-cover"
                    />
                  </div>
                ) : null}
                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  <div className="user-dashboard-preview__stat user-dashboard-preview__stat--status">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                      Statusi
                    </p>
                    <div className="mt-3 inline-flex items-center gap-2">
                      <Clock3 className="h-4 w-4" strokeWidth={1.9} />
                      <p className="text-base font-semibold">
                        {previewStatus.label}
                      </p>
                    </div>
                  </div>
                  <div className="user-dashboard-preview__stat">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                      Çmimi
                    </p>
                    <div className="mt-3 inline-flex items-center gap-2">
                      <Tag className="h-4 w-4 text-indigo-500" strokeWidth={1.9} />
                      <p
                        className={`text-base font-semibold ${
                          dashboardPreviewPost.price ? 'text-indigo-600' : 'text-slate-400'
                        }`}
                      >
                        {dashboardPreviewPost.price
                          ? `${dashboardPreviewPost.price} €`
                          : 'Nuk është caktuar'}
                      </p>
                    </div>
                  </div>
                  <div className="user-dashboard-preview__stat">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                      Kontakti
                    </p>
                    <div className="mt-3 inline-flex items-center gap-2">
                      <Phone className="h-4 w-4 text-slate-400" strokeWidth={1.9} />
                      <p className="text-base font-semibold text-ink-900">
                        {dashboardPreviewPost.contactPhone || 'Mungon informata'}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="user-dashboard-preview__description mt-8">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Përshkrimi i shpalljes
                  </p>
                  <div className="mt-4 grid gap-3">
                    {detailLines.map((line, index) => (
                      <div key={`${line}-${index}`} className="inline-flex items-start gap-3 text-sm leading-relaxed text-slate-600">
                        <span className="user-dashboard-preview__check" aria-hidden="true">
                          <Check className="h-3.5 w-3.5" strokeWidth={2.7} />
                        </span>
                        <span>{line}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    className="user-dashboard-preview__edit-btn"
                    onClick={() => {
                      const post = dashboardPreviewPost
                      setDashboardPreviewPost(null)
                      handleEditPost(post)
                    }}
                  >
                    Ndrysho Postimin
                  </button>
                  <button
                    type="button"
                    className="user-dashboard-preview__ghost-btn"
                    onClick={() => setDashboardPreviewPost(null)}
                  >
                    Mbyll
                  </button>
                </div>
                    </>
                  )
                })()}
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  )
}

function AdminDashboard() {
  const navigate = useNavigate()
  const [activeAdminSection, setActiveAdminSection] = useState('dashboard')
  const [form, setForm] = useState({
    aboutText: '',
    aboutItems: [],
    aboutDraft: '',
    customNewsText: '',
  })
  const [status, setStatus] = useState('')
  const [summary, setSummary] = useState({
    pendingPosts: 0,
    reviewPosts: 0,
    openReports: 0,
    newUsers: 0,
    pendingUsers: 0,
    featuredAds: 0,
    totalUsers: 0,
    totalPosts: 0,
    activeAds: 0,
  })
  const [adminPosts, setAdminPosts] = useState([])
  const [reports, setReports] = useState([])
  const [ads, setAds] = useState([])
  const [users, setUsers] = useState([])
  const [auditLogs, setAuditLogs] = useState([])
  const [selectedAdminPost, setSelectedAdminPost] = useState(null)
  const [rejectModal, setRejectModal] = useState({ open: false, post: null, reason: '' })
  const [deleteModal, setDeleteModal] = useState({ open: false, post: null })
  const [userSearch, setUserSearch] = useState('')
  const [postSearch, setPostSearch] = useState('')
  const [moderationCategoryFilter, setModerationCategoryFilter] = useState('all')
  const [isAdminLoading, setIsAdminLoading] = useState(true)
  const [adminFeedback, setAdminFeedback] = useState({ type: '', message: '' })
  const [adminBusyKey, setAdminBusyKey] = useState('')
  const [postForm, setPostForm] = useState({
    title: '',
    category: 'Blej',
    location: 'Gjilan',
    content: '',
    price: '',
    images: [],
  })
  const [adForm, setAdForm] = useState({
    text: '',
    file: null,
  })
  const [user] = useState(() => {
    const raw = localStorage.getItem('gh_user')
    return raw ? JSON.parse(raw) : null
  })

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/login')
    }
  }, [navigate, user])

  const loadAdminResources = async ({ silent = false } = {}) => {
    if (!silent) setIsAdminLoading(true)
    try {
      const [summaryRes, postsRes, reportsRes, adsRes, usersRes, logsRes] = await Promise.all([
        fetch('/api/admin/summary', { headers: getAuthHeaders() }),
        fetch('/api/posts', { headers: getAuthHeaders() }),
        fetch('/api/reports', { headers: getAuthHeaders() }),
        fetch('/api/ads?scope=all', { headers: getAuthHeaders() }),
        fetch('/api/admin/users', { headers: getAuthHeaders() }),
        fetch('/api/admin/audit-log', { headers: getAuthHeaders() }),
      ])
      if (
        !summaryRes.ok ||
        !postsRes.ok ||
        !reportsRes.ok ||
        !adsRes.ok ||
        !usersRes.ok ||
        !logsRes.ok
      ) {
        throw new Error('admin_load_failed')
      }
      const [summaryData, postsData, reportsData, adsData, usersData, logsData] =
        await Promise.all([
          summaryRes.json(),
          postsRes.json(),
          reportsRes.json(),
          adsRes.json(),
          usersRes.json(),
          logsRes.json(),
        ])
      setSummary(summaryData)
      setAdminPosts(postsData)
      setReports(reportsData)
      setAds(adsData)
      setUsers(usersData)
      setAuditLogs(logsData)
    } catch (error) {
      setAdminFeedback({
        type: 'error',
        message: 'Nuk u arrit te ngarkohen te dhenat e panelit admin.',
      })
    } finally {
      if (!silent) setIsAdminLoading(false)
    }
  }

  const runAdminAction = async (key, successMessage, task) => {
    setAdminBusyKey(key)
    try {
      await task()
      await loadAdminResources({ silent: true })
      setAdminFeedback({ type: 'success', message: successMessage })
    } catch (error) {
      setAdminFeedback({
        type: 'error',
        message: 'Veprimi deshtoi. Provo perseri.',
      })
    } finally {
      setAdminBusyKey('')
    }
  }

  useEffect(() => {
    if (!user || user.role !== 'admin') return undefined

    const loadContent = async () => {
      try {
        const response = await fetch('/api/content')
        if (!response.ok) throw new Error('content_failed')
        const payload = await response.json()
        const aboutItems = parseAboutEntries(payload.aboutText, [defaultAboutText])
        setForm({
          aboutText: payload.aboutText || '',
          aboutItems,
          aboutDraft: '',
          customNewsText: '',
        })
      } catch (error) {
        setStatus('Nuk u arrit te ngarkohen te dhenat.')
      }
    }

    loadContent()
    loadAdminResources()
  }, [user])

  if (!user || user.role !== 'admin') {
    return (
      <div className="relative min-h-screen bg-ink-900 px-6 pb-16 pt-10 text-white">
        <div className="mx-auto max-w-lg rounded-3xl border border-white/10 bg-white/5 p-6">
          <p className="font-display text-2xl font-semibold">Qasje e ndaluar</p>
          <p className="mt-3 text-sm text-white/70">
            Ky panel lejohet vetem per administratoret e verifikuar.
          </p>
          <div className="mt-5 flex gap-3">
            <Link
              to="/"
              className="rounded-full border border-white/20 px-4 py-2 text-sm text-white"
            >
              Kthehu ne Balline
            </Link>
            <Link
              to="/login"
              className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink-900"
            >
              Kycu
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const handleSave = async () => {
    const cleanedAboutItems = (form.aboutItems || [])
      .map((item) => String(item || '').trim())
      .filter(Boolean)

    try {
      const response = await fetch('/api/content', {
        method: 'PUT',
        headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({
          aboutText: cleanedAboutItems.join('\n'),
          customNews: [],
        }),
      })
      if (!response.ok) throw new Error('save_failed')
      setForm((prev) => ({
        ...prev,
        aboutText: cleanedAboutItems.join('\n'),
        aboutItems: cleanedAboutItems,
        aboutDraft: '',
      }))
      setStatus('U ruajt me sukses.')
    } catch (error) {
      setStatus('Ruajtja deshtoi.')
    }
  }

  const refreshAdminData = async () => {
    await loadAdminResources()
  }

  const handleModeratePost = async (post, nextStatus, moderationNote = '') => {
    await runAdminAction(
      `post-${post?._id}-${nextStatus}`,
      `Postimi "${post?.title || 'Pa titull'}" u perditesua me sukses.`,
      async () => {
        const response = await fetch(`/api/posts/${post._id}`, {
          method: 'PUT',
          headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
          body: JSON.stringify({
            title: post.title,
            category: post.category,
            location: post.location,
            content: post.content,
            status: nextStatus,
            moderationNote,
          }),
        })
        if (!response.ok) throw new Error('moderation_failed')
        setSelectedAdminPost(null)
        setRejectModal({ open: false, post: null, reason: '' })
        setDeleteModal({ open: false, post: null })
      },
    )
  }

  const handleDeletePost = async (post) => {
    if (!post?._id) return
    await runAdminAction(
      `delete-${post._id}`,
      `Postimi "${post.title}" u fshi.`,
      async () => {
        const response = await fetch(`/api/posts/${post._id}`, {
          method: 'DELETE',
          headers: getAuthHeaders(),
        })
        if (!response.ok) throw new Error('delete_failed')
        setSelectedAdminPost(null)
        setRejectModal({ open: false, post: null, reason: '' })
        setDeleteModal({ open: false, post: null })
      },
    )
  }

  const handleUserUpdate = async (targetUser, updates) => {
    await runAdminAction(
      `user-${targetUser._id}`,
      `Perdoruesi ${targetUser.email} u perditesua.`,
      async () => {
        const response = await fetch(`/api/admin/users/${targetUser._id}`, {
          method: 'PUT',
          headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
          body: JSON.stringify(updates),
        })
        if (!response.ok) {
          const payload = await response.json().catch(() => ({}))
          const messageMap = {
            cannot_demote_self: 'Nuk mund ta heqesh rolin admin nga vetja.',
            cannot_ban_self: 'Nuk mund ta bllokosh veten.',
            cannot_remove_last_admin: 'Sistemi duhet ta kete te pakten nje admin aktiv.',
          }
          throw new Error(messageMap[payload?.error] || 'user_update_failed')
        }
      },
    )
  }

  const pendingModerationPosts = adminPosts.filter((post) =>
    ['pending', 'review'].includes(post.status || 'pending'),
  )
  const filteredModerationPosts = adminPosts.filter((post) =>
    `${post.title || ''} ${post.category || ''} ${post.authorEmail || ''}`
      .toLowerCase()
      .includes(postSearch.toLowerCase()),
  )
  .filter((post) =>
    moderationCategoryFilter === 'all' ? true : post.category === moderationCategoryFilter,
  )
  const complaintPosts = adminPosts.filter((post) =>
    ['Ankesa', 'Kerkesa komunale'].includes(post.category),
  )
  const filteredUsers = users.filter((entry) =>
    `${entry.firstName || ''} ${entry.lastName || ''} ${entry.email || ''}`
      .toLowerCase()
      .includes(userSearch.toLowerCase()),
  )
  const notificationCount =
    summary.pendingPosts + summary.reviewPosts + summary.openReports

  return (
    <AdminControlTower
      user={user}
      activeAdminSection={activeAdminSection}
      setActiveAdminSection={setActiveAdminSection}
      summary={summary}
      notificationCount={notificationCount}
      filteredModerationPosts={filteredModerationPosts}
      postSearch={postSearch}
      setPostSearch={setPostSearch}
      moderationCategoryFilter={moderationCategoryFilter}
      setModerationCategoryFilter={setModerationCategoryFilter}
      selectedAdminPost={selectedAdminPost}
      setSelectedAdminPost={setSelectedAdminPost}
      rejectModal={rejectModal}
      setRejectModal={setRejectModal}
      deleteModal={deleteModal}
      setDeleteModal={setDeleteModal}
      handleModeratePost={handleModeratePost}
      handleDeletePost={handleDeletePost}
      filteredUsers={filteredUsers}
      userSearch={userSearch}
      setUserSearch={setUserSearch}
      handleUserUpdate={handleUserUpdate}
      ads={ads}
      refreshAdminData={refreshAdminData}
      runAdminAction={runAdminAction}
      complaintPosts={complaintPosts}
      reports={reports}
      form={form}
      setForm={setForm}
      handleSave={handleSave}
      status={status}
      auditLogs={auditLogs}
      isAdminLoading={isAdminLoading}
      adminFeedback={adminFeedback}
      adminBusyKey={adminBusyKey}
    />
  )

  return (
    <div className="relative min-h-screen bg-ink-900 px-6 pb-16 pt-10 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3">
            <LogoMark size="sm" tone="light" />
            <div>
              <p className="font-display text-lg font-semibold">Paneli i adminit</p>
              <p className="text-xs text-white/70">GjilanHub</p>
            </div>
          </Link>
          <div className="flex gap-2 text-sm">
            <ThemeToggle />
            <Link
              to="/"
              className="rounded-full border border-white/20 px-4 py-2 text-white"
            >
              Kthehu ne Balline
            </Link>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[0.28fr_0.72fr]">
          <aside className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-white/60">
              Navigim
            </p>
            <div className="mt-4 flex flex-col gap-2 text-sm">
              {[
                'Menaxho Ballinen',
                'Postime',
                'Raportime',
                'Perdorues',
                'Reklama',
                'Lajme',
                'Moti',
                'Loget',
              ].map((item) => (
                <button
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/10 px-4 py-2 text-left text-white"
                >
                  {item}
                </button>
              ))}
            </div>
          </aside>

          <div className="flex flex-col gap-6">
            <section className="grid gap-4 md:grid-cols-3">
              {[
                { label: 'Postime aktive', value: '1,284' },
                { label: 'Raportime sot', value: '16' },
                { label: 'Perdorues aktiv', value: '4,210' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-3xl border border-white/10 bg-white/5 p-5"
                >
                  <p className="text-xs text-white/60">{item.label}</p>
                  <p className="mt-3 font-display text-2xl font-semibold">
                    {item.value}
                  </p>
                </div>
              ))}
            </section>

            <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                Menaxho Ballinen
              </p>
              <div className="mt-4 grid gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="font-display text-lg font-semibold">
                    Rreth Gjilanit
                  </p>
                  <textarea
                    className="mt-3 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80"
                    rows={5}
                    value={form.aboutText}
                    onChange={(event) =>
                      setForm((prev) => ({
                        ...prev,
                        aboutText: event.target.value,
                      }))
                    }
                    placeholder="Shkruaj pershkrimin e Gjilanit..."
                  />
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="font-display text-lg font-semibold">
                    Lajmet kryesore
                  </p>
                  <p className="mt-2 text-sm text-white/70">
                    Nje lajm per rresht. Format: Titulli | Data | Linku
                  </p>
                  <textarea
                    className="mt-3 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80"
                    rows={5}
                    value={form.customNewsText}
                    onChange={(event) =>
                      setForm((prev) => ({
                        ...prev,
                        customNewsText: event.target.value,
                      }))
                    }
                    placeholder="Titull | 2025-03-25 | https://"
                  />
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  onClick={handleSave}
                  className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink-900"
                  type="button"
                >
                  Ruaj ballinen
                </button>
                {status && <span className="text-xs text-white/70">{status}</span>}
              </div>
            </section>

            <section className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                  Menaxho postime
                </p>
                <div className="mt-4 grid gap-3">
                  <input
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white"
                    placeholder="Titulli"
                    value={postForm.title}
                    onChange={(event) =>
                      setPostForm((prev) => ({ ...prev, title: event.target.value }))
                    }
                  />
                  <select
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white"
                    value={postForm.category}
                    onChange={(event) =>
                      setPostForm((prev) => ({
                        ...prev,
                        category: event.target.value,
                      }))
                    }
                  >
                    {topCategories.map((cat) => (
                      <option key={cat.label} value={cat.label}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                  <input
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white"
                    placeholder="Lokacioni"
                    value={postForm.location}
                    onChange={(event) =>
                      setPostForm((prev) => ({
                        ...prev,
                        location: event.target.value,
                      }))
                    }
                  />
                  <textarea
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white"
                    rows={3}
                    placeholder="Permbajtja"
                    value={postForm.content}
                    onChange={(event) =>
                      setPostForm((prev) => ({
                        ...prev,
                        content: event.target.value,
                      }))
                    }
                  />
                  <input
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white"
                    placeholder="Cmimi (opsional)"
                    type="number"
                    value={postForm.price}
                    onChange={(event) =>
                      setPostForm((prev) => ({
                        ...prev,
                        price: event.target.value,
                      }))
                    }
                  />
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={(event) =>
                      setPostForm((prev) => ({
                        ...prev,
                        images: Array.from(event.target.files || []),
                      }))
                    }
                    className="text-xs text-white/70"
                  />
                  <button
                    type="button"
                    onClick={async () => {
                      const data = new FormData()
                      data.append('title', postForm.title)
                      data.append('category', postForm.category)
                      data.append('location', postForm.location)
                      data.append('content', postForm.content)
                      if (postForm.price) data.append('price', postForm.price)
                      postForm.images.forEach((file) => data.append('images', file))
                      await fetch('/api/posts', {
                        method: 'POST',
                        headers: getAuthHeaders(),
                        body: data,
                      })
                      const refreshed = await fetch('/api/posts', {
                        headers: getAuthHeaders(),
                      }).then((r) => r.json())
                      setAdminPosts(refreshed)
                      setPostForm({
                        title: '',
                        category: 'Blej',
                        location: 'Gjilan',
                        content: '',
                        price: '',
                        images: [],
                      })
                    }}
                    className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink-900"
                  >
                    Shto postim
                  </button>
                </div>
                <div className="mt-5 space-y-3 text-sm">
                  {adminPosts.map((post) => (
                    <div
                      key={post._id}
                      className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                    >
                      <div>
                        <p className="font-semibold">{post.title}</p>
                        <p className="text-xs text-white/70">
                          {post.category} • {post.location}
                        </p>
                      </div>
                      <div className="flex gap-2 text-xs">
                        <button
                          className="rounded-full border border-white/20 px-3 py-1"
                          onClick={async () => {
                            await fetch(`/api/posts/${post._id}`, {
                              method: 'PUT',
                              headers: getAuthHeaders({
                                'Content-Type': 'application/json',
                              }),
                              body: JSON.stringify({ status: 'inactive' }),
                            })
                            const refreshed = await fetch('/api/posts', {
                              headers: getAuthHeaders(),
                            }).then((r) => r.json())
                            setAdminPosts(refreshed)
                          }}
                        >
                          Fsheh
                        </button>
                        <button
                          className="rounded-full border border-white/20 px-3 py-1"
                          onClick={async () => {
                            if (!window.confirm('A jeni i sigurt qe doni ta fshini kete postim?')) {
                              return
                            }
                            await fetch(`/api/posts/${post._id}`, {
                              method: 'DELETE',
                              headers: getAuthHeaders(),
                            })
                            const refreshed = await fetch('/api/posts', {
                              headers: getAuthHeaders(),
                            }).then((r) => r.json())
                            setAdminPosts(refreshed)
                          }}
                        >
                          Fshi
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                  Reklama & Sponsor
                </p>
                <p className="mt-3 text-sm text-white/70">
                  Shto reklama me tekst ose foto.
                </p>
                <div className="mt-4 grid gap-3">
                  <input
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white"
                    placeholder="Teksti i reklames"
                    value={adForm.text}
                    onChange={(event) =>
                      setAdForm((prev) => ({ ...prev, text: event.target.value }))
                    }
                  />
                  <input
                    type="file"
                    onChange={(event) =>
                      setAdForm((prev) => ({
                        ...prev,
                        file: event.target.files?.[0] || null,
                      }))
                    }
                    className="text-xs text-white/70"
                  />
                  <button
                    type="button"
                    onClick={async () => {
                      const data = new FormData()
                      data.append('text', adForm.text)
                      data.append('contactName', 'Admin GjilanHub')
                      data.append('email', 'gjilanihub@gmail.com')
                      data.append('adType', 'mujore')
                      data.append('active', 'true')
                      data.append('paymentAmount', '15')
                      data.append('paymentStatus', 'paid')
                      data.append('cardBrand', 'Mastercard')
                      data.append('cardLast4', '0000')
                      data.append('billingCountry', 'Kosove')
                      if (adForm.file) data.append('image', adForm.file)
                      await fetch('/api/ads', {
                        method: 'POST',
                        headers: getAuthHeaders(),
                        body: data,
                      })
                      const refreshed = await fetch('/api/ads?scope=all').then((r) =>
                        r.json(),
                      )
                      setAds(refreshed)
                      setAdForm({ text: '', file: null })
                    }}
                    className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink-900"
                  >
                    Shto reklame
                  </button>
                </div>
                <div className="mt-4 space-y-3 text-sm">
                  {ads.map((ad) => (
                    <div
                      key={ad._id}
                      className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        {ad.imageUrl ? (
                          <img
                            src={ad.imageUrl}
                            alt=""
                            className="h-10 w-10 rounded-xl object-cover"
                          />
                        ) : null}
                        <div>
                          <span>{ad.text || 'Reklame'}</span>
                          <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-white/50">
                            {ad.active ? 'Aktive' : 'Ne pritje'}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          className="rounded-full border border-white/20 px-3 py-1 text-xs"
                          onClick={async () => {
                            await fetch(`/api/ads/${ad._id}`, {
                              method: 'PUT',
                              headers: getAuthHeaders({
                                'Content-Type': 'application/json',
                              }),
                              body: JSON.stringify({
                                text: ad.text,
                                active: !ad.active,
                              }),
                            })
                            const refreshed = await fetch('/api/ads?scope=all').then(
                              (r) => r.json(),
                            )
                            setAds(refreshed)
                          }}
                        >
                          {ad.active ? 'Caktivizo' : 'Aprovo'}
                        </button>
                        <button
                          className="rounded-full border border-white/20 px-3 py-1 text-xs"
                          onClick={async () => {
                            if (!window.confirm('A jeni i sigurt qe doni ta fshini kete reklame?')) {
                              return
                            }
                            await fetch(`/api/ads/${ad._id}`, {
                              method: 'DELETE',
                              headers: getAuthHeaders(),
                            })
                            const refreshed = await fetch('/api/ads?scope=all').then(
                              (r) => r.json(),
                            )
                            setAds(refreshed)
                          }}
                        >
                          Fshi
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                Moderim raportimesh
              </p>
              <div className="mt-4 space-y-3 text-sm">
                {reports.map((report) => (
                  <div
                    key={report._id}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                  >
                    <div>
                      <p className="font-semibold">
                        {report.postId?.title || 'Postim i fshire'}
                      </p>
                      <p className="text-xs text-white/70">{report.reason}</p>
                    </div>
                    <button
                      className="rounded-full border border-white/20 px-3 py-1 text-xs"
                      onClick={async () => {
                        await fetch(`/api/reports/${report._id}`, {
                          method: 'PUT',
                          headers: getAuthHeaders({
                            'Content-Type': 'application/json',
                          }),
                          body: JSON.stringify({ status: 'closed' }),
                        })
                        const refreshed = await fetch('/api/reports').then((r) =>
                          r.json(),
                        )
                        setReports(refreshed)
                      }}
                    >
                      Mbyll
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </section>
      </div>
    </div>
  )
}

function AdminControlTower({
  user,
  activeAdminSection,
  setActiveAdminSection,
  summary,
  notificationCount,
  filteredModerationPosts,
  postSearch,
  setPostSearch,
  moderationCategoryFilter,
  setModerationCategoryFilter,
  selectedAdminPost,
  setSelectedAdminPost,
  rejectModal,
  setRejectModal,
  deleteModal,
  setDeleteModal,
  handleModeratePost,
  handleDeletePost,
  filteredUsers,
  userSearch,
  setUserSearch,
  handleUserUpdate,
  ads,
  refreshAdminData,
  runAdminAction,
  complaintPosts,
  reports,
  form,
  setForm,
  handleSave,
  status,
  auditLogs,
  isAdminLoading,
  adminFeedback,
  adminBusyKey,
}) {
  const moderationCategoryCards = useMemo(() => {
    const known = topCategories.map((category) => ({
      id: category.id,
      label: category.label,
      count: filteredModerationPosts.filter((post) => post.category === category.label).length,
    }))

    const extras = Array.from(
      new Set(filteredModerationPosts.map((post) => post.category).filter(Boolean)),
    )
      .filter((label) => !known.some((entry) => entry.label === label))
      .map((label) => ({
        id: label,
        label,
        count: filteredModerationPosts.filter((post) => post.category === label).length,
      }))

    return [...known, ...extras].filter((entry) => entry.count > 0)
  }, [filteredModerationPosts])

  const moderationGroups = useMemo(() => {
    if (moderationCategoryFilter !== 'all') {
      return [
        {
          label: moderationCategoryFilter,
          posts: filteredModerationPosts.filter(
            (post) => post.category === moderationCategoryFilter,
          ),
        },
      ]
    }

    return moderationCategoryCards.map((entry) => ({
      label: entry.label,
      posts: filteredModerationPosts.filter((post) => post.category === entry.label),
    }))
  }, [filteredModerationPosts, moderationCategoryCards, moderationCategoryFilter])
  const openReports = reports.filter((report) => report.status !== 'closed')

  return (
    <div className="relative min-h-screen bg-mist-50 px-6 pb-16 pt-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <header className="admin-shell__header">
          <div className="flex items-center gap-3">
            <LogoMark size="sm" tone="light" />
            <div>
              <p className="font-display text-xl font-semibold text-ink-900">Paneli i Adminit</p>
              <p className="text-sm text-ink-700">
                Miresevjen, {user?.firstName || 'Admin'} • Panel profesional moderimi
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" className="admin-notice-btn">
              Njoftime
              <span className="admin-notice-btn__count">{notificationCount}</span>
            </button>
            <button
              type="button"
              className="admin-action-btn admin-action-btn--neutral"
              onClick={refreshAdminData}
              disabled={isAdminLoading}
            >
              {isAdminLoading ? 'Po rifreskohet...' : 'Rifresko panelin'}
            </button>
            <ThemeToggle />
            <Link
              to="/"
              className="rounded-full border border-ink-800/15 bg-white px-4 py-2 text-sm font-semibold text-ink-900"
            >
              Kthehu ne Balline
            </Link>
          </div>
        </header>

        {adminFeedback.message ? (
          <div
            className={`admin-feedback ${
              adminFeedback.type === 'error'
                ? 'admin-feedback--error'
                : 'admin-feedback--success'
            }`}
          >
            {adminFeedback.message}
          </div>
        ) : null}

        <section className="admin-shell">
          <aside className="admin-sidebar">
            {[
              ['dashboard', 'Pulti Kryesor'],
              ['moderation', 'Moderimi i Postimeve'],
              ['users', 'Menaxhimi i Perdoruesve'],
              ['sponsorships', 'Sponsorizimet'],
              ['complaints', 'Kerkesat Komunale'],
              ['settings', 'Cilesimet'],
              ['audit', 'Historiku i Veprimeve'],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveAdminSection(id)}
                className={`admin-sidebar__link ${
                  activeAdminSection === id ? 'admin-sidebar__link--active' : ''
                }`}
              >
                {label}
              </button>
            ))}
          </aside>

          <div className="admin-content">
            <section className="admin-stats">
              {[
                ['Postime ne pritje', summary.pendingPosts],
                ['Ne rishikim', summary.reviewPosts],
                ['Raporte te hapura', summary.openReports],
                ['Perdorues te rinj', summary.newUsers],
                ['Perdorues gjithsej', summary.totalUsers],
                ['Reklama aktive', summary.activeAds],
              ].map(([label, value]) => (
                <div key={label} className="admin-stat-card">
                  <p className="admin-stat-card__label">{label}</p>
                  <p className="admin-stat-card__value">{value}</p>
                </div>
              ))}
            </section>

            {activeAdminSection === 'dashboard' ? (
              <section className="admin-panel">
                <div className="admin-panel__header">
                  <div>
                    <p className="admin-panel__eyebrow">Permbledhje</p>
                    <h2 className="admin-panel__title">Puna qe kerkon vemendje tani</h2>
                  </div>
                </div>
                <div className="grid gap-4 lg:grid-cols-2">
                  <div className="admin-card-list">
                    <p className="admin-card-list__title">Radha e Moderimit</p>
                    {filteredModerationPosts.slice(0, 4).map((post) => (
                      <div key={post._id} className="admin-list-item">
                        <div>
                          <p className="admin-list-item__title">{post.title}</p>
                          <p className="admin-list-item__meta">
                            {post.category} • {post.authorEmail || 'Pa autor'}
                          </p>
                        </div>
                        <button
                          type="button"
                          className="admin-action-btn admin-action-btn--neutral"
                          onClick={() => setSelectedAdminPost(post)}
                        >
                          Shiko detajet
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="admin-card-list">
                    <p className="admin-card-list__title">Historiku i Veprimeve</p>
                    {auditLogs.slice(0, 4).map((entry) => (
                      <div key={entry._id} className="admin-list-item">
                        <div>
                          <p className="admin-list-item__title">{entry.action}</p>
                          <p className="admin-list-item__meta">
                            {entry.actorEmail || 'system'} • {entry.targetLabel || entry.targetType}
                          </p>
                        </div>
                        <span className="admin-list-item__timestamp">
                          {new Date(entry.createdAt).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            ) : null}

            {activeAdminSection === 'moderation' ? (
              <section className="admin-panel">
                <div className="admin-panel__header flex-col items-stretch gap-4 lg:flex-row lg:items-end lg:justify-between">
                  <div>
                    <p className="admin-panel__eyebrow">Menaxhim i plote</p>
                    <h2 className="admin-panel__title">Te gjitha postimet</h2>
                  </div>
                  <div className="grid w-full gap-3 lg:max-w-3xl md:grid-cols-2">
                    <input
                      className="admin-search w-full bg-white text-ink-900"
                      placeholder="Kerko sipas titullit, kategorise ose autorit"
                      value={postSearch}
                      onChange={(event) => setPostSearch(event.target.value)}
                    />
                  </div>
                </div>
                <div className="mb-5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    className={`rounded-full px-4 py-2 text-sm font-semibold ${
                      moderationCategoryFilter === 'all'
                        ? 'bg-ink-900 text-white'
                        : 'border border-ink-800/15 bg-white text-ink-900'
                    }`}
                    onClick={() => setModerationCategoryFilter('all')}
                  >
                    Te gjitha
                  </button>
                  {moderationCategoryCards.map((entry) => (
                    <button
                      key={entry.id}
                      type="button"
                      className={`rounded-full px-4 py-2 text-sm font-semibold ${
                        moderationCategoryFilter === entry.label
                          ? 'bg-ink-900 text-white'
                          : 'border border-ink-800/15 bg-white text-ink-900'
                      }`}
                      onClick={() => setModerationCategoryFilter(entry.label)}
                    >
                      {entry.label} ({entry.count})
                    </button>
                  ))}
                </div>
                <div className="grid gap-6">
                  {moderationGroups.map((group) => (
                    <section key={group.label} className="grid gap-4">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="admin-panel__eyebrow">Kategoria</p>
                          <h3 className="admin-panel__title">{group.label}</h3>
                        </div>
                        <span className="rounded-full bg-mist-50 px-3 py-1 text-xs font-semibold text-ink-700">
                          {group.posts.length} postime
                        </span>
                      </div>
                      <div className="admin-moderation-grid">
                        {group.posts.map((post) => (
                          <article key={post._id} className="admin-post-card">
                            <div className="admin-post-card__media">
                              {post.images?.[0] ? (
                                <img src={post.images[0]} alt="" className="admin-post-card__image" />
                              ) : (
                                <div className="admin-post-card__placeholder">Pamje</div>
                              )}
                            </div>
                            <div className="admin-post-card__body">
                              <div className="admin-post-card__meta">
                                <span>{post.category}</span>
                                <span>{post.authorEmail || 'Pa email'}</span>
                                <span>Statusi: {post.status || 'pending'}</span>
                              </div>
                              <h3 className="admin-post-card__title">{post.title}</h3>
                              <p className="admin-post-card__text line-clamp-2">{post.content}</p>
                              <div className="admin-post-card__actions">
                                {post.status !== 'active' ? (
                                  <button
                                    type="button"
                                    className="admin-action-btn admin-action-btn--success"
                                    onClick={() => handleModeratePost(post, 'active')}
                                  >
                                    Aprovo
                                  </button>
                                ) : null}
                                <button
                                  type="button"
                                  className="admin-action-btn admin-action-btn--danger"
                                  onClick={() => setDeleteModal({ open: true, post })}
                                >
                                  Fshi
                                </button>
                                <button
                                  type="button"
                                  className="admin-action-btn admin-action-btn--warning"
                                  onClick={() =>
                                    setRejectModal({
                                      open: true,
                                      post,
                                      reason: post.moderationNote || '',
                                    })
                                  }
                                >
                                  Refuzo
                                </button>
                                <button
                                  type="button"
                                  className="admin-action-btn admin-action-btn--neutral"
                                  onClick={() => setSelectedAdminPost(post)}
                                >
                                  Shiko detajet
                                </button>
                              </div>
                            </div>
                          </article>
                        ))}
                      </div>
                    </section>
                  ))}
                  {!moderationGroups.some((group) => group.posts.length) ? (
                    <div className="rounded-3xl border border-ink-800/10 bg-white p-6 text-sm text-ink-700">
                      Nuk ka postime ne kete filtër per momentin.
                    </div>
                  ) : null}
                </div>
              </section>
            ) : null}

            {activeAdminSection === 'users' ? (
              <section className="admin-panel">
                <div className="admin-panel__header">
                  <div>
                    <p className="admin-panel__eyebrow">Lista e Perdoruesve</p>
                    <h2 className="admin-panel__title">Menaxhimi i Perdoruesve</h2>
                  </div>
                  <input
                    className="admin-search"
                    placeholder="Kerko perdoruesin"
                    value={userSearch}
                    onChange={(event) => setUserSearch(event.target.value)}
                  />
                </div>
                <div className="admin-table">
                  {filteredUsers.map((entry) => (
                    <div key={entry._id} className="admin-table__row">
                      <div>
                        <p className="admin-list-item__title">
                          {entry.firstName} {entry.lastName}
                        </p>
                        <p className="admin-list-item__meta">{entry.email}</p>
                      </div>
                      <span
                        className={`admin-status admin-status--${
                          entry.banned ? 'danger' : entry.emailVerified ? 'success' : 'warning'
                        }`}
                      >
                        {entry.banned ? 'I bllokuar' : entry.emailVerified ? 'Aktiv' : 'Ne pritje te verifikimit'}
                      </span>
                      <select
                        className="admin-inline-select"
                        value={entry.role}
                        onChange={(event) =>
                          handleUserUpdate(entry, { role: event.target.value })
                        }
                        disabled={
                          adminBusyKey === `user-${entry._id}` ||
                          entry.email === user?.email
                        }
                      >
                        <option value="user">perdorues</option>
                        <option value="moderator">moderator</option>
                        <option value="admin">admin</option>
                      </select>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          className="admin-action-btn admin-action-btn--neutral"
                          onClick={() =>
                            handleUserUpdate(entry, { emailVerified: !entry.emailVerified })
                          }
                          disabled={adminBusyKey === `user-${entry._id}`}
                        >
                          {entry.emailVerified ? 'Hiq verifikimin' : 'Verifiko'}
                        </button>
                        <button
                          type="button"
                          className={`admin-action-btn ${
                            entry.banned ? 'admin-action-btn--success' : 'admin-action-btn--danger'
                          }`}
                          onClick={() => handleUserUpdate(entry, { banned: !entry.banned })}
                          disabled={
                            adminBusyKey === `user-${entry._id}` ||
                            entry.email === user?.email
                          }
                        >
                          {entry.banned ? 'Zhblloko' : 'Blloko'}
                        </button>
                      </div>
                    </div>
                  ))}
                  {!filteredUsers.length ? (
                    <div className="admin-empty-state">
                      Nuk u gjet asnje perdorues per kete kerkim.
                    </div>
                  ) : null}
                </div>
              </section>
            ) : null}

            {activeAdminSection === 'sponsorships' ? (
              <section className="admin-panel">
                <div className="admin-panel__header">
                  <div>
                    <p className="admin-panel__eyebrow">Te sponsorizuara</p>
                    <h2 className="admin-panel__title">Menaxhimi i Sponsorizimeve</h2>
                  </div>
                </div>
                <div className="admin-card-list">
                  {ads.map((ad) => (
                    <div key={ad._id} className="admin-list-item admin-list-item--block">
                      <div>
                        <p className="admin-list-item__title">{ad.businessName || ad.text || 'Reklame'}</p>
                        <p className="admin-list-item__meta">
                          {ad.email} • {ad.adType} • {ad.featured ? 'E vequar' : 'Normale'} •{' '}
                          {ad.active ? 'Aktive' : 'Jo aktive'}
                        </p>
                        <p className="admin-list-item__meta">
                          {ad.campaignStart ? new Date(ad.campaignStart).toLocaleDateString() : '-'} →{' '}
                          {ad.campaignEnd ? new Date(ad.campaignEnd).toLocaleDateString() : '-'}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          className="admin-action-btn admin-action-btn--neutral"
                          onClick={() =>
                            runAdminAction(
                              `ad-active-${ad._id}`,
                              `Statusi i reklames "${ad.businessName || ad.text || 'Reklame'}" u perditesua.`,
                              async () => {
                                const response = await fetch(`/api/ads/${ad._id}`, {
                                  method: 'PUT',
                                  headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
                                  body: JSON.stringify({
                                    active: !ad.active,
                                  }),
                                })
                                if (!response.ok) throw new Error('ad_update_failed')
                              },
                            )
                          }
                          disabled={adminBusyKey === `ad-active-${ad._id}`}
                        >
                          {ad.active ? 'Caktivizo' : 'Aktivizo'}
                        </button>
                        <button
                          type="button"
                          className="admin-action-btn admin-action-btn--warning"
                          onClick={() =>
                            runAdminAction(
                              `ad-featured-${ad._id}`,
                              `Reklama "${ad.businessName || ad.text || 'Reklame'}" u perditesua.`,
                              async () => {
                                const response = await fetch(`/api/ads/${ad._id}`, {
                                  method: 'PUT',
                                  headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
                                  body: JSON.stringify({
                                    featured: !ad.featured,
                                  }),
                                })
                                if (!response.ok) throw new Error('ad_update_failed')
                              },
                            )
                          }
                          disabled={adminBusyKey === `ad-featured-${ad._id}`}
                        >
                          {ad.featured ? 'Hiqe nga te vequarat' : 'Beje te vequar'}
                        </button>
                        <button
                          type="button"
                          className="admin-action-btn admin-action-btn--danger"
                          onClick={() => {
                            if (!window.confirm('A jeni i sigurt qe doni ta fshini kete reklame?')) {
                              return
                            }
                            runAdminAction(
                              `ad-delete-${ad._id}`,
                              `Reklama "${ad.businessName || ad.text || 'Reklame'}" u fshi.`,
                              async () => {
                                const response = await fetch(`/api/ads/${ad._id}`, {
                                  method: 'DELETE',
                                  headers: getAuthHeaders(),
                                })
                                if (!response.ok) throw new Error('ad_delete_failed')
                              },
                            )
                          }}
                          disabled={adminBusyKey === `ad-delete-${ad._id}`}
                        >
                          Fshi
                        </button>
                      </div>
                    </div>
                  ))}
                  {!ads.length ? (
                    <div className="admin-empty-state">Ende nuk ka sponsorizime te regjistruara.</div>
                  ) : null}
                </div>
              </section>
            ) : null}

            {activeAdminSection === 'complaints' ? (
              <section className="admin-panel">
                <div className="admin-panel__header">
                  <div>
                    <p className="admin-panel__eyebrow">Ndjekja e Statusit</p>
                    <h2 className="admin-panel__title">Ankesat dhe kerkesat komunale</h2>
                  </div>
                </div>
                <div className="admin-card-list">
                  {complaintPosts.map((post) => (
                    <div key={post._id} className="admin-list-item admin-list-item--block">
                      <div>
                        <p className="admin-list-item__title">{post.title}</p>
                        <p className="admin-list-item__meta">
                          {post.location} • statusi aktual: {post.status || 'pending'}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          className="admin-action-btn admin-action-btn--warning"
                          onClick={() => handleModeratePost(post, 'in_progress')}
                          disabled={adminBusyKey === `post-${post._id}-in_progress`}
                        >
                          Ne proces
                        </button>
                        <button
                          type="button"
                          className="admin-action-btn admin-action-btn--success"
                          onClick={() => handleModeratePost(post, 'resolved')}
                          disabled={adminBusyKey === `post-${post._id}-resolved`}
                        >
                          E kryer
                        </button>
                      </div>
                    </div>
                  ))}
                  <div className="admin-card-list__subsection">
                    <p className="admin-card-list__title">Raportet e Hapura ({openReports.length})</p>
                    {openReports.map((report) => (
                      <div key={report._id} className="admin-list-item">
                        <div>
                          <p className="admin-list-item__title">
                            {report.postId?.title || 'Postim i fshire'}
                          </p>
                          <p className="admin-list-item__meta">{report.reason}</p>
                        </div>
                        <button
                          type="button"
                          className="admin-action-btn admin-action-btn--neutral"
                          onClick={() =>
                            runAdminAction(
                              `report-${report._id}`,
                              'Raporti u mbyll me sukses.',
                              async () => {
                                const response = await fetch(`/api/reports/${report._id}`, {
                                  method: 'PUT',
                                  headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
                                  body: JSON.stringify({ status: 'closed' }),
                                })
                                if (!response.ok) throw new Error('report_close_failed')
                              },
                            )
                          }
                          disabled={adminBusyKey === `report-${report._id}`}
                        >
                          Mbyll
                        </button>
                      </div>
                    ))}
                    {!openReports.length ? (
                      <div className="admin-empty-state">
                        Nuk ka raporte te hapura per momentin.
                      </div>
                    ) : null}
                  </div>
                </div>
              </section>
            ) : null}

            {activeAdminSection === 'settings' ? (
              <section className="admin-panel">
                <div className="admin-panel__header">
                  <div>
                    <p className="admin-panel__eyebrow">Platforma</p>
                    <h2 className="admin-panel__title">Rreth Gjilanit</h2>
                  </div>
                </div>
                <div className="grid gap-4">
                  <div className="rounded-3xl border border-ink-800/10 bg-white p-5">
                    <p className="text-sm text-ink-700">
                      Shto pikat per Gjilanin nje nga nje. Kur t’i perfundosh te gjitha,
                      kliko `Perfundo`.
                    </p>
                    <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                      <input
                        className="admin-search w-full"
                        placeholder="Shkruaj nje fakt ose pershkrim per Gjilanin"
                        value={form.aboutDraft}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, aboutDraft: event.target.value }))
                        }
                      />
                      <button
                        type="button"
                        className="admin-action-btn admin-action-btn--neutral"
                        onClick={() => {
                          const nextItem = String(form.aboutDraft || '').trim()
                          if (!nextItem) return
                          setForm((prev) => ({
                            ...prev,
                            aboutItems: [...(prev.aboutItems || []), nextItem],
                            aboutDraft: '',
                          }))
                        }}
                      >
                        Shto piken
                      </button>
                    </div>
                  </div>
                  <div className="grid gap-3">
                    {(form.aboutItems || []).map((item, index) => (
                      <div
                        key={`${index}-${item}`}
                        className="rounded-3xl border border-ink-800/10 bg-white p-4"
                      >
                        <div className="flex items-start gap-3">
                          <span className="mt-3 rounded-full bg-mist-50 px-3 py-1 text-xs font-semibold text-ink-700">
                            {index + 1}
                          </span>
                          <textarea
                            rows={3}
                            className="admin-textarea"
                            value={item}
                            onChange={(event) =>
                              setForm((prev) => ({
                                ...prev,
                                aboutItems: prev.aboutItems.map((entry, entryIndex) =>
                                  entryIndex === index ? event.target.value : entry,
                                ),
                              }))
                            }
                          />
                          <button
                            type="button"
                            className="admin-action-btn admin-action-btn--danger"
                            onClick={() => {
                              if (!window.confirm('A jeni i sigurt qe doni ta hiqni kete pike?')) {
                                return
                              }
                              setForm((prev) => ({
                                ...prev,
                                aboutItems: prev.aboutItems.filter(
                                  (_, entryIndex) => entryIndex !== index,
                                ),
                              }))
                            }}
                          >
                            Hiqe
                          </button>
                        </div>
                      </div>
                    ))}
                    {!(form.aboutItems || []).length ? (
                      <div className="rounded-3xl border border-ink-800/10 bg-white p-5 text-sm text-ink-700">
                        Ende nuk ka pika te ruajtura per seksionin `Rreth Gjilanit`.
                      </div>
                    ) : null}
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={handleSave}
                      className="admin-action-btn admin-action-btn--success"
                      type="button"
                    >
                      Perfundo
                    </button>
                    {status ? <span className="text-sm text-ink-700">{status}</span> : null}
                  </div>
                </div>
              </section>
            ) : null}

            {activeAdminSection === 'audit' ? (
              <section className="admin-panel">
                <div className="admin-panel__header">
                  <div>
                    <p className="admin-panel__eyebrow">Siguria</p>
                    <h2 className="admin-panel__title">Historiku i Veprimeve</h2>
                  </div>
                </div>
                <div className="admin-table">
                  {auditLogs.map((entry) => (
                    <div key={entry._id} className="admin-table__row admin-table__row--audit">
                      <div>
                        <p className="admin-list-item__title">{entry.action}</p>
                        <p className="admin-list-item__meta">{entry.details || 'Pa detaje shtese'}</p>
                      </div>
                      <span className="admin-list-item__meta">{entry.actorEmail || 'system'}</span>
                      <span className="admin-list-item__meta">{entry.targetLabel || entry.targetType}</span>
                      <span className="admin-list-item__timestamp">
                        {new Date(entry.createdAt).toLocaleString()}
                      </span>
                    </div>
                  ))}
                  {!auditLogs.length ? (
                    <div className="admin-empty-state">
                      Ende nuk ka veprime te regjistruara ne audit log.
                    </div>
                  ) : null}
                </div>
              </section>
            ) : null}
          </div>
        </section>

        {selectedAdminPost ? (
          <div className="admin-modal-backdrop">
            <div className="admin-modal">
              <div className="admin-panel__header">
                <div>
                  <p className="admin-panel__eyebrow">Detajet</p>
                  <h3 className="admin-panel__title">{selectedAdminPost.title}</h3>
                </div>
                <button
                  type="button"
                  className="admin-action-btn admin-action-btn--neutral"
                  onClick={() => setSelectedAdminPost(null)}
                >
                  Mbyll
                </button>
              </div>
              <p className="admin-list-item__meta">
                {selectedAdminPost.category} • {selectedAdminPost.location} • {selectedAdminPost.authorEmail}
              </p>
              {selectedAdminPost.images?.[0] ? (
                <img src={selectedAdminPost.images[0]} alt="" className="admin-modal__image" />
              ) : null}
              <p className="admin-modal__text">{selectedAdminPost.content}</p>
              <div className="flex gap-3">
                {selectedAdminPost.status !== 'active' ? (
                  <button
                    type="button"
                    className="admin-action-btn admin-action-btn--success"
                    onClick={() => handleModeratePost(selectedAdminPost, 'active')}
                  >
                    Aprovo
                  </button>
                ) : null}
                <button
                  type="button"
                  className="admin-action-btn admin-action-btn--warning"
                  onClick={() =>
                    setRejectModal({
                      open: true,
                      post: selectedAdminPost,
                      reason: selectedAdminPost.moderationNote || '',
                    })
                  }
                >
                  Refuzo
                </button>
                <button
                  type="button"
                  className="admin-action-btn admin-action-btn--danger"
                  onClick={() => setDeleteModal({ open: true, post: selectedAdminPost })}
                >
                  Fshi
                </button>
              </div>
            </div>
          </div>
        ) : null}

        {rejectModal.open ? (
          <div className="admin-modal-backdrop">
            <div className="admin-modal admin-modal--small">
              <div className="admin-panel__header">
                <div>
                  <p className="admin-panel__eyebrow">Refuzo postimin</p>
                  <h3 className="admin-panel__title">Pse po refuzohet?</h3>
                </div>
              </div>
              <textarea
                rows={5}
                className="admin-textarea"
                placeholder="Shembull: Permbajtje e papershtatshme ose foto e paqarte."
                value={rejectModal.reason}
                onChange={(event) =>
                  setRejectModal((prev) => ({ ...prev, reason: event.target.value }))
                }
              />
              <div className="flex gap-3">
                <button
                  type="button"
                  className="admin-action-btn admin-action-btn--danger"
                  onClick={() =>
                    handleModeratePost(rejectModal.post, 'rejected', rejectModal.reason)
                  }
                >
                  Konfirmo refuzimin
                </button>
                <button
                  type="button"
                  className="admin-action-btn admin-action-btn--neutral"
                  onClick={() => setRejectModal({ open: false, post: null, reason: '' })}
                >
                  Anulo
                </button>
              </div>
            </div>
          </div>
        ) : null}

        {deleteModal.open ? (
          <div className="admin-modal-backdrop">
            <div className="admin-modal admin-modal--small">
              <div className="admin-panel__header">
                <div>
                  <p className="admin-panel__eyebrow">Fshirja e postimit</p>
                  <h3 className="admin-panel__title">A jeni i sigurt?</h3>
                </div>
              </div>
              <p className="admin-modal__text">
                Postimi "{deleteModal.post?.title || 'Pa titull'}" do te fshihet
                perfundimisht nga sistemi.
              </p>
              <div className="flex gap-3">
                <button
                  type="button"
                  className="admin-action-btn admin-action-btn--danger"
                  onClick={() => handleDeletePost(deleteModal.post)}
                >
                  Po, fshije
                </button>
                <button
                  type="button"
                  className="admin-action-btn admin-action-btn--neutral"
                  onClick={() => setDeleteModal({ open: false, post: null })}
                >
                  Anulo
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}

function Signup() {
  const [status, setStatus] = useState('')
  const [pendingEmail, setPendingEmail] = useState('')
  const [resendStatus, setResendStatus] = useState('')
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    website: '',
    avatar: null,
  })

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('')
    if (form.password !== form.confirmPassword) {
      setStatus('Fjalekalimet nuk perputhen.')
      return
    }
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}/.test(form.password)) {
      setStatus(
        'Fjalekalimi duhet te kete te pakten 8 karaktere, nje shkronje te madhe, nje te vogel dhe nje numer.',
      )
      return
    }
    const data = new FormData()
    data.append('firstName', form.firstName)
    data.append('lastName', form.lastName)
    data.append('email', form.email)
    data.append('password', form.password)
    data.append('website', form.website)
    if (form.avatar) data.append('avatar', form.avatar)
    const response = await fetch('/api/auth/signup', {
      method: 'POST',
      body: data,
    })
    if (response.ok) {
      const payload = await response.json()
      setPendingEmail(form.email)
      setStatus(
        payload.emailSent
          ? 'U regjistruat me sukses. Kontrollo email-in dhe aprovoje llogarine para kyçjes.'
          : 'Llogaria u krijua, por dërgimi real i email-it ende nuk është konfiguruar në server.',
      )
    } else if (response.status === 409) {
      setStatus('Ky email eshte perdorur me pare.')
    } else {
      const payload = await response.json().catch(() => null)
      if (payload?.error === 'weak_password') {
        setStatus(
          'Fjalekalimi duhet te kete te pakten 8 karaktere, nje shkronje te madhe, nje te vogel dhe nje numer.',
        )
      } else if (payload?.error === 'invalid_email') {
        setStatus('Shkruaj nje email te vlefshem.')
      } else {
        setStatus('Regjistrimi deshtoi.')
      }
    }
  }

  return (
    <div className="relative min-h-screen bg-mist-50 px-6 pb-16 pt-10">
      <div className="mx-auto flex max-w-lg flex-col gap-6">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-sm text-ink-700">
              Kthehu ne Balline
            </Link>
            <ThemeToggle />
          </div>
          <Link to="/login" className="text-sm text-ink-700">
            Kycu
          </Link>
        </header>
        <div className="rounded-3xl border border-ink-800/10 bg-white p-6 shadow-card">
          <h2 className="font-display text-2xl font-semibold text-ink-900">
            Regjistrohu
          </h2>
          <form
            onSubmit={handleSubmit}
            className="mt-4 grid gap-3"
            autoComplete="off"
          >
            <input
              type="text"
              name="fake-email"
              autoComplete="username"
              className="hidden"
            />
            <input
              type="password"
              name="fake-password"
              autoComplete="new-password"
              className="hidden"
            />
            <input
              type="text"
              name="website"
              className="hidden"
              tabIndex="-1"
              autoComplete="off"
              value={form.website}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, website: event.target.value }))
              }
            />
            <input
              className="rounded-2xl border border-ink-800/10 px-4 py-2"
              placeholder="Emri"
              name="first-name"
              autoComplete="off"
              value={form.firstName}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, firstName: event.target.value }))
              }
            />
            <input
              className="rounded-2xl border border-ink-800/10 px-4 py-2"
              placeholder="Mbiemri"
              name="last-name"
              autoComplete="off"
              value={form.lastName}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, lastName: event.target.value }))
              }
            />
            <input
              className="rounded-2xl border border-ink-800/10 px-4 py-2"
              placeholder="example@gmail.com"
              type="email"
              name="new-email"
              autoComplete="off"
              value={form.email}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, email: event.target.value }))
              }
            />
            <input
              className="rounded-2xl border border-ink-800/10 px-4 py-2"
              placeholder="Fjalekalimi"
              type="password"
              name="new-password"
              autoComplete="new-password"
              value={form.password}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, password: event.target.value }))
              }
            />
            <input
              className="rounded-2xl border border-ink-800/10 px-4 py-2"
              placeholder="Konfirmo fjalekalimin"
              type="password"
              name="confirm-password"
              autoComplete="new-password"
              value={form.confirmPassword}
              onChange={(event) =>
                setForm((prev) => ({
                  ...prev,
                  confirmPassword: event.target.value,
                }))
              }
            />
            <p className="px-1 text-xs text-ink-700">
              Minimum 8 karaktere, me shkronje te madhe, te vogel dhe numer.
            </p>
            <button
              type="submit"
              className="rounded-full bg-ink-900 px-4 py-2 text-sm font-semibold text-white"
            >
              Regjistrohu
            </button>
            {status && <p className="text-xs text-ink-700">{status}</p>}
            {pendingEmail ? (
              <button
                type="button"
                className="rounded-full border border-ink-800/20 px-4 py-2 text-sm font-semibold text-ink-900"
                onClick={async () => {
                  setResendStatus('')
                  const response = await fetch('/api/auth/resend-verification', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email: pendingEmail }),
                  })
                  if (response.ok) {
                    setResendStatus('Nese llogaria pret verifikim, email-i u ridergua.')
                  } else {
                    setResendStatus('Ridërgimi dështoi. Provo përsëri më vonë.')
                  }
                }}
              >
                Ridërgo email-in e verifikimit
              </button>
            ) : null}
            {resendStatus ? <p className="text-xs text-ink-700">{resendStatus}</p> : null}
          </form>
        </div>
      </div>
    </div>
  )
}

function Login() {
  const [status, setStatus] = useState('')
  const [showResendVerification, setShowResendVerification] = useState(false)
  const [resendStatus, setResendStatus] = useState('')
  const [form, setForm] = useState({ email: '', password: '' })
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('')
    setResendStatus('')
    setShowResendVerification(false)
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (response.ok) {
        const payload = await response.json()
        localStorage.setItem('gh_token', payload.token)
        storeAuthUser(payload.user)
        setStatus('U kyq me sukses.')
        navigate(payload.user?.role === 'admin' ? '/admin' : '/')
        return
      }

      const payload = await response.json().catch(() => null)
      if (payload?.error === 'user_not_found') {
        setStatus('Kjo llogari nuk ekziston ende. Regjistrohu fillimisht.')
      } else if (payload?.error === 'ambiguous_login_identifier') {
        setStatus('Ka me shume se nje llogari me kete username. Shkruaj email-in e plote.')
      } else if (payload?.error === 'wrong_password') {
        setStatus('Fjalekalimi eshte i gabuar.')
      } else if (payload?.error === 'email_not_verified') {
        setStatus('Email-i nuk eshte aprovuar ende. Hap linkun qe ke marre ne email.')
        setShowResendVerification(true)
      } else if (payload?.error === 'account_locked') {
        setStatus('Llogaria eshte bllokuar perkohesisht pas disa tentimeve te gabuara. Provo me vone.')
      } else if (payload?.error === 'too_many_requests') {
        setStatus('Ka shume kerkesa nga kjo pajisje. Prit pak dhe provo perseri.')
      } else if (payload?.error === 'missing_fields') {
        setStatus('Ploteso email-in dhe fjalekalimin.')
      } else {
        setStatus('Kyçja deshtoi. Provo perseri.')
      }
    } catch {
      setStatus('Nuk po lidhet me serverin. Kontrollo backend-in.')
    }
  }

  return (
    <div className="relative min-h-screen bg-mist-50 px-6 pb-16 pt-10">
      <div className="mx-auto flex max-w-lg flex-col gap-6">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-sm text-ink-700">
              Kthehu ne Balline
            </Link>
            <ThemeToggle />
          </div>
          <Link to="/signup" className="text-sm text-ink-700">
            Regjistrohu
          </Link>
        </header>
        <div className="rounded-3xl border border-ink-800/10 bg-white p-6 shadow-card">
          <h2 className="font-display text-2xl font-semibold text-ink-900">
            Kycu
          </h2>
          <form onSubmit={handleSubmit} className="mt-4 grid gap-3">
            <input
              className="rounded-2xl border border-ink-800/10 px-4 py-2"
              placeholder="Email ose username"
              type="text"
              value={form.email}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, email: event.target.value }))
              }
            />
            <input
              className="rounded-2xl border border-ink-800/10 px-4 py-2"
              placeholder="Fjalekalimi"
              type="password"
              value={form.password}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, password: event.target.value }))
              }
            />
            <button
              type="submit"
              className="rounded-full bg-ink-900 px-4 py-2 text-sm font-semibold text-white"
            >
              Kycu
            </button>
            {status && <p className="text-xs text-ink-700">{status}</p>}
            {showResendVerification ? (
              <button
                type="button"
                className="rounded-full border border-ink-800/20 px-4 py-2 text-sm font-semibold text-ink-900"
                onClick={async () => {
                  setResendStatus('')
                  const response = await fetch('/api/auth/resend-verification', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email: form.email }),
                  })
                  if (response.ok) {
                    setResendStatus('Email-i i verifikimit u ridërgua. Kontrollo inbox dhe spam.')
                  } else {
                    const payload = await response.json().catch(() => null)
                    if (payload?.error === 'too_many_requests') {
                      setResendStatus('Ka shume kerkesa. Prit pak dhe provo perseri.')
                    } else {
                      setResendStatus('Ridërgimi dështoi. Provo përsëri më vonë.')
                    }
                  }
                }}
              >
                Ridergo email-in e verifikimit
              </button>
            ) : null}
            {resendStatus ? <p className="text-xs text-ink-700">{resendStatus}</p> : null}
          </form>
        </div>
      </div>
    </div>
  )
}

function VerifyEmail() {
  const location = useLocation()
  const [status, setStatus] = useState('Duke verifikuar email-in...')
  const [verified, setVerified] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const token = params.get('token')

    if (!token) {
      setStatus('Linku i verifikimit mungon ose eshte i pavlefshem.')
      return
    }

    fetch('/api/auth/verify-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token }),
    })
      .then(async (response) => {
        if (!response.ok) {
          const payload = await response.json().catch(() => null)
          throw new Error(payload?.error || 'verify_failed')
        }
        return response.json()
      })
      .then(() => {
        setVerified(true)
        setStatus('Email-i u aprovua me sukses. Tani mund te kyçesh.')
      })
      .catch(() => {
        setVerified(false)
        setStatus('Linku i verifikimit eshte i pavlefshem ose ka skaduar.')
      })
  }, [location.search])

  return (
    <div className="relative min-h-screen bg-mist-50 px-6 pb-16 pt-10">
      <div className="mx-auto flex max-w-lg flex-col gap-6">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-sm text-ink-700">
              Kthehu ne Balline
            </Link>
            <ThemeToggle />
          </div>
          <Link to="/login" className="text-sm text-ink-700">
            Kycu
          </Link>
        </header>
        <div className="rounded-3xl border border-ink-800/10 bg-white p-6 shadow-card">
          <h2 className="font-display text-2xl font-semibold text-ink-900">
            Verifikimi i email-it
          </h2>
          <p className="mt-4 text-sm text-ink-700">{status}</p>
          <div className="mt-5 flex gap-3">
            <Link
              to="/"
              className="rounded-full border border-ink-800/20 px-4 py-2 text-sm text-ink-900"
            >
              Ballina
            </Link>
            {verified ? (
              <Link
                to="/login"
                className="rounded-full bg-ink-900 px-4 py-2 text-sm font-semibold text-white"
              >
                Vazhdo te kyçja
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}

function PaymentCardPreview({
  brand,
  fundingType,
  company,
  cardNumber,
  cardHolder,
  cardExpiration,
}) {
  const normalizedBrand = normalizeUiText(brand)
  const displayNumber = cardNumber.trim() || '1234 1234 1234 1234'
  const displayHolder = cardHolder.trim() || 'OLIVIA RHYE'
  const displayCompany = company.trim() || 'Untitled.'
  const displayExpiration = cardExpiration.trim() || '06/28'
  const brandLabel = normalizedBrand === 'mastercard' ? 'mastercard' : 'visa'

  return (
    <div className="payment-card-preview">
      <div className="payment-card-preview__glow" aria-hidden="true" />
      <div className="payment-card-preview__top">
        <div>
          <p className="payment-card-preview__company">{displayCompany}</p>
          <span className="payment-card-preview__funding">{fundingType}</span>
        </div>
        <div className="payment-card-preview__wave" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>
      <p className="payment-card-preview__number">{displayNumber}</p>
      <div className="payment-card-preview__footer">
        <div>
          <p className="payment-card-preview__label">Card holder</p>
          <p className="payment-card-preview__value">{displayHolder}</p>
        </div>
        <div>
          <p className="payment-card-preview__label">Expires</p>
          <p className="payment-card-preview__value">{displayExpiration}</p>
        </div>
        <div className="payment-card-preview__brand" aria-label={brandLabel}>
          <span className="payment-card-preview__brand-circle payment-card-preview__brand-circle--left" />
          <span className="payment-card-preview__brand-circle payment-card-preview__brand-circle--right" />
        </div>
      </div>
    </div>
  )
}

function AdvertisePage() {
  const [form, setForm] = useState({
    contactName: '',
    businessName: '',
    email: '',
    phone: '',
    adType: 'mujore',
    text: '',
    image: null,
    cardBrand: 'Visa',
    cardFunding: 'Credit',
    cardholderName: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
    billingCountry: 'Kosove',
  })
  const [status, setStatus] = useState({ type: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const selectedPrice = adPrices[form.adType] || 0

  const digitsOnly = (value) => value.replace(/\D/g, '')
  const formatCardNumber = (value) =>
    digitsOnly(value)
      .slice(0, 16)
      .replace(/(\d{4})(?=\d)/g, '$1 ')
      .trim()
  const formatExpiry = (value) => {
    const digits = digitsOnly(value).slice(0, 4)
    if (digits.length <= 2) return digits
    return `${digits.slice(0, 2)}/${digits.slice(2)}`
  }

  const isValidCardNumber = (value) => {
    const digits = digitsOnly(value)
    if (digits.length < 13 || digits.length > 19) return false
    let sum = 0
    let shouldDouble = false
    for (let index = digits.length - 1; index >= 0; index -= 1) {
      let digit = Number(digits[index])
      if (shouldDouble) {
        digit *= 2
        if (digit > 9) digit -= 9
      }
      sum += digit
      shouldDouble = !shouldDouble
    }
    return sum % 10 === 0
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!form.contactName.trim() || !form.email.trim()) {
      setStatus({
        type: 'error',
        message: 'Ploteso emrin dhe email-in para dergimit.',
      })
      return
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(form.email.trim())) {
      setStatus({
        type: 'error',
        message: 'Shkruaj nje email valid.',
      })
      return
    }

    if (!form.cardholderName.trim()) {
      setStatus({
        type: 'error',
        message: 'Ploteso emrin e mbajtesit te karteles.',
      })
      return
    }

    if (!isValidCardNumber(form.cardNumber)) {
      setStatus({
        type: 'error',
        message: 'Numri i karteles nuk eshte valid.',
      })
      return
    }

    if (!/^\d{2}\/\d{2}$/.test(form.expiry)) {
      setStatus({
        type: 'error',
        message: 'Shkruaj daten e skadimit ne formen MM/YY.',
      })
      return
    }

    if (!/^\d{3,4}$/.test(digitsOnly(form.cvv))) {
      setStatus({
        type: 'error',
        message: 'CVV duhet te kete 3 ose 4 shifra.',
      })
      return
    }

    setSubmitting(true)
    setStatus({ type: '', message: '' })

    try {
      const data = new FormData()
      data.append('contactName', form.contactName.trim())
      data.append('businessName', form.businessName.trim())
      data.append('email', form.email.trim())
      data.append('phone', form.phone.trim())
      data.append('adType', form.adType)
      data.append('text', form.text.trim())
      data.append('paymentAmount', String(selectedPrice))
      data.append('paymentStatus', 'paid')
      data.append('cardBrand', form.cardBrand)
      data.append('cardLast4', digitsOnly(form.cardNumber).slice(-4))
      data.append('billingCountry', form.billingCountry.trim())
      if (form.image) data.append('image', form.image)

      const response = await fetch('/api/ads', {
        method: 'POST',
        body: data,
      })

      if (!response.ok) {
        throw new Error('submit_failed')
      }

        setForm({
          contactName: '',
        businessName: '',
        email: '',
        phone: '',
        adType: 'mujore',
        text: '',
        image: null,
        cardBrand: 'Visa',
        cardFunding: 'Credit',
        cardholderName: '',
        cardNumber: '',
        expiry: '',
        cvv: '',
        billingCountry: 'Kosove',
      })
      setStatus({
        type: 'success',
        message:
          'Pagesa u regjistrua dhe sponsorizimi u dergua me sukses. Tani pret aprovim nga admini para se te shfaqet publikisht.',
      })
    } catch (error) {
      setStatus({
        type: 'error',
        message: 'Nuk u arrit dergimi i reklames. Provo perseri.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-mist-50 px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <div className="rounded-3xl border border-ink-800/10 bg-white/90 p-8 shadow-card">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-ink-700">
                Reklamim
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold text-ink-900">
                Rezervo sponsorizim ne GjilanHub
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-ink-700">
                Kjo faqe vlen per seksionin e sponsorizimeve poshte ne balline.
                Zgjidh vetem paketen mujore, 6 mujorshe ose vjetore dhe ngarko
                logon ose imazhin e biznesit. Pas dergimit, sponsorizimi do te
                shfaqet ne ate seksion.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <a
                href="/"
                className="rounded-full border border-ink-800/15 px-4 py-2 text-sm font-semibold text-ink-900"
              >
                Kthehu te ballina
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="grid gap-4">
              <label className="grid gap-2 text-sm text-ink-700">
                Emri dhe mbiemri
                <input
                  required
                  value={form.contactName}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, contactName: event.target.value }))
                  }
                  className="rounded-2xl border border-ink-800/10 bg-mist-50 px-4 py-3 text-ink-900 outline-none transition focus:border-sky-400"
                  placeholder="Shkruaj emrin e plote"
                />
              </label>

              <label className="grid gap-2 text-sm text-ink-700">
                Emri i biznesit
                <input
                  value={form.businessName}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, businessName: event.target.value }))
                  }
                  className="rounded-2xl border border-ink-800/10 bg-mist-50 px-4 py-3 text-ink-900 outline-none transition focus:border-sky-400"
                  placeholder="P.sh. Marketi Qendra"
                />
              </label>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="grid gap-2 text-sm text-ink-700">
                  Email
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(event) =>
                      setForm((prev) => ({ ...prev, email: event.target.value }))
                    }
                    className="rounded-2xl border border-ink-800/10 bg-mist-50 px-4 py-3 text-ink-900 outline-none transition focus:border-sky-400"
                    placeholder="email@biznesi.com"
                  />
                </label>

                <label className="grid gap-2 text-sm text-ink-700">
                  Telefoni
                  <input
                    value={form.phone}
                    onChange={(event) =>
                      setForm((prev) => ({ ...prev, phone: event.target.value }))
                    }
                    className="rounded-2xl border border-ink-800/10 bg-mist-50 px-4 py-3 text-ink-900 outline-none transition focus:border-sky-400"
                    placeholder="+383 44 000 000"
                  />
                </label>
              </div>

              <label className="grid gap-2 text-sm text-ink-700">
                Lloji i reklames
                <select
                  value={form.adType}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, adType: event.target.value }))
                  }
                  className="rounded-2xl border border-ink-800/10 bg-mist-50 px-4 py-3 text-ink-900 outline-none transition focus:border-sky-400"
                >
                  {adTypeOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <div className="rounded-3xl border border-ink-800/10 bg-white p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-ink-700">
                      Pagesa
                    </p>
                    <h2 className="mt-2 text-xl font-semibold text-ink-900">
                      Paketa: {adTypeLabels[form.adType]}
                    </h2>
                  </div>
                  <div className="rounded-2xl bg-sky-50 px-4 py-3 text-right">
                    <p className="text-xs uppercase tracking-[0.2em] text-sky-700">
                      Totali
                    </p>
                    <p className="text-2xl font-semibold text-sky-700">
                      {selectedPrice} €
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <label className="grid gap-2 text-sm text-ink-700">
                    Lloji i karteles
                    <select
                      value={form.cardBrand}
                      onChange={(event) =>
                        setForm((prev) => ({ ...prev, cardBrand: event.target.value }))
                      }
                      className="rounded-2xl border border-ink-800/10 bg-mist-50 px-4 py-3 text-ink-900 outline-none transition focus:border-sky-400"
                    >
                      {supportedCardOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="grid gap-2 text-sm text-ink-700">
                    Shteti i faturimit
                    <input
                      value={form.billingCountry}
                      onChange={(event) =>
                        setForm((prev) => ({
                          ...prev,
                          billingCountry: event.target.value,
                        }))
                      }
                      className="rounded-2xl border border-ink-800/10 bg-mist-50 px-4 py-3 text-ink-900 outline-none transition focus:border-sky-400"
                      placeholder="Kosove ose jashte vendit"
                    />
                  </label>
                </div>

                <div className="mt-4 grid gap-2 text-sm text-ink-700">
                  <span>Lloji i pageses</span>
                  <div className="payment-funding-toggle">
                    {['Credit', 'Debit'].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            cardFunding: type,
                          }))
                        }
                        className={`payment-funding-toggle__option ${
                          form.cardFunding === type
                            ? 'payment-funding-toggle__option--active'
                            : ''
                        }`}
                      >
                        <span className="payment-funding-toggle__dot" aria-hidden="true" />
                        <span>{type}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5">
                  <PaymentCardPreview
                    brand={form.cardBrand}
                    fundingType={form.cardFunding}
                    company={form.businessName}
                    cardNumber={form.cardNumber}
                    cardHolder={form.cardholderName}
                    cardExpiration={form.expiry}
                  />
                </div>

                <div className="mt-4 grid gap-4">
                  <label className="grid gap-2 text-sm text-ink-700">
                    Emri ne kartele
                    <input
                      value={form.cardholderName}
                      onChange={(event) =>
                        setForm((prev) => ({
                          ...prev,
                          cardholderName: event.target.value,
                        }))
                      }
                      className="rounded-2xl border border-ink-800/10 bg-mist-50 px-4 py-3 text-ink-900 outline-none transition focus:border-sky-400"
                      placeholder="Emri si ne kartele"
                    />
                  </label>

                  <label className="grid gap-2 text-sm text-ink-700">
                    Numri i karteles
                    <input
                      inputMode="numeric"
                      value={form.cardNumber}
                      onChange={(event) =>
                        setForm((prev) => ({
                          ...prev,
                          cardNumber: formatCardNumber(event.target.value),
                        }))
                      }
                      className="rounded-2xl border border-ink-800/10 bg-mist-50 px-4 py-3 text-ink-900 outline-none transition focus:border-sky-400"
                      placeholder="4111 1111 1111 1111"
                    />
                  </label>

                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="grid gap-2 text-sm text-ink-700">
                      Skadimi
                      <input
                        value={form.expiry}
                        onChange={(event) =>
                          setForm((prev) => ({
                            ...prev,
                            expiry: formatExpiry(event.target.value),
                          }))
                        }
                        className="rounded-2xl border border-ink-800/10 bg-mist-50 px-4 py-3 text-ink-900 outline-none transition focus:border-sky-400"
                        placeholder="MM/YY"
                      />
                    </label>

                    <label className="grid gap-2 text-sm text-ink-700">
                      CVV
                      <input
                        inputMode="numeric"
                        value={form.cvv}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, cvv: event.target.value }))
                        }
                        className="rounded-2xl border border-ink-800/10 bg-mist-50 px-4 py-3 text-ink-900 outline-none transition focus:border-sky-400"
                        placeholder="123"
                      />
                    </label>
                  </div>
                </div>

                <p className="mt-4 text-xs leading-5 text-ink-600">
                  Pagesa kerkohet para dergimit te sponsorizimit. Sistemi ruan
                  vetem statusin e pageses, llojin e karteles dhe 4 shifrat e
                  fundit, jo numrin e plote te karteles apo CVV.
                </p>
              </div>

              <label className="grid gap-2 text-sm text-ink-700">
                Pershkrimi i reklames
                <textarea
                  value={form.text}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, text: event.target.value }))
                  }
                  className="min-h-28 rounded-2xl border border-ink-800/10 bg-mist-50 px-4 py-3 text-ink-900 outline-none transition focus:border-sky-400"
                  placeholder="Shkruaj nje mesazh te shkurter promocional..."
                />
              </label>

              <label className="grid gap-2 text-sm text-ink-700">
                Logo ose imazh i biznesit
                <input
                  type="file"
                  accept="image/*"
                  onChange={(event) =>
                    setForm((prev) => ({
                      ...prev,
                      image: event.target.files?.[0] || null,
                    }))
                  }
                  className="rounded-2xl border border-ink-800/10 bg-mist-50 px-4 py-3 text-sm text-ink-700"
                />
              </label>
            </div>

            <div className="rounded-3xl border border-ink-800/10 bg-mist-50 p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-ink-700">
                Parapamje
              </p>
              <div className="mt-4 flex h-full min-h-80 flex-col rounded-3xl border border-dashed border-sky-300 bg-white p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-lg font-semibold text-ink-900">
                      {form.businessName.trim() || 'Biznesi yt'}
                    </p>
                    <p className="text-sm text-ink-700">{adTypeLabels[form.adType]}</p>
                  </div>
                  <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700">
                    {selectedPrice} € pagesa
                  </span>
                </div>
                <div className="mt-5 flex flex-1 items-center justify-center overflow-hidden rounded-2xl bg-mist-50">
                  {form.image ? (
                    <img
                      src={URL.createObjectURL(form.image)}
                      alt="Parapamje reklame"
                      className="h-full max-h-48 w-full object-contain"
                    />
                  ) : (
                    <div className="px-6 text-center text-sm text-ink-600">
                      Logo ose imazhi i ngarkuar do te shfaqet ketu.
                    </div>
                  )}
                </div>
                <p className="mt-5 text-sm text-ink-700">
                  {form.text.trim() ||
                    'Shkruaj nje mesazh te shkurter qe do te shfaqet bashke me reklamen.'}
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-6 rounded-full bg-ink-900 px-5 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? 'Duke u derguar...' : 'Dergo reklamen'}
                </button>
                {status.message ? (
                  <p
                    className={`mt-4 text-sm ${
                      status.type === 'error' ? 'text-red-600' : 'text-leaf-600'
                    }`}
                  >
                    {status.message}
                  </p>
                ) : null}
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  useEffect(() => {
    applyTheme(getStoredTheme())
  }, [])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/advertise" element={<AdvertisePage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/user" element={<UserDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  )
}

const filterOptions = [
  { id: 'te-gjitha', label: 'Te gjitha' },
  { id: 'sot', label: 'Sot' },
  { id: '7-dite', label: '7 dite' },
  { id: 'me-te-rejat', label: 'Me te rejat' },
  { id: 'me-te-ndjekurat', label: 'Me te ndjekurat' },
]

const searchCategoryOptions = [
  { value: '', label: 'Te gjitha kategorite' },
  { value: 'Blej', label: 'Blej' },
  { value: 'Shes', label: 'Shes' },
  { value: 'Kerkoj', label: 'Kerkoj' },
  { value: 'Humanitare', label: 'Humanitare' },
  { value: 'Kerkesa komunale', label: 'Kerkesa komunale' },
  { value: 'Ankesa', label: 'Ankesa' },
  { value: 'Shpallje', label: 'Shpallje' },
  { value: 'Evente', label: 'Evente' },
]

const sponsorAds = [
  'Sponsor: Market Drita • 20% zbritje ne te gjitha produktet',
  'Sponsor: Studio Foto Gjilani • Foto familjare me oferte',
  'Sponsor: Auto Servis Delta • Diagnostikim falas',
]

const helpMapLocations = [
  {
    name: 'Qendra e Gjilanit',
    query: 'Qendra e Gjilanit, Kosovo',
    top: false,
  },
  {
    name: 'Spitali Rajonal',
    query: 'Spitali Rajonal Gjilan, Kosovo',
    top: true,
  },
  {
    name: 'Stacioni i Autobuseve',
    query: 'Stacioni i Autobuseve Gjilan, Kosovo',
    top: true,
  },
  {
    name: 'Policia',
    query: 'Policia e Kosoves Gjilan, Kosovo',
    top: true,
  },
  {
    name: 'ATK',
    query: 'ATK Gjilan, Kosovo',
    top: false,
  },
  {
    name: 'Komuna e Gjilanit',
    query: 'Komuna e Gjilanit, Kosovo',
    top: true,
  },
  {
    name: 'Emergjenca',
    query: 'Emergjenca Gjilan, Kosovo',
    top: false,
  },
  {
    name: 'Muzeu i Gjilanit',
    query: 'Muzeu i Gjilanit, Kosovo',
    top: false,
  },
  {
    name: 'Posta',
    query: 'Posta e Kosoves Gjilan, Kosovo',
    top: false,
  },
  {
    name: 'KEDS',
    query: 'KEDS Gjilan, Kosovo',
    top: false,
  },
  {
    name: 'KESCO',
    query: 'KESCO Gjilan, Kosovo',
    top: false,
  },
  {
    name: 'Fakulteti',
    query: 'Fakulteti ne Gjilan, Kosovo',
    top: false,
  },
  {
    name: 'Shkolla e Mesme Teknike',
    query: 'Shkolla e Mesme Teknike Gjilan, Kosovo',
    top: false,
  },
  {
    name: 'Gjimnazi',
    query: 'Gjimnazi Zenel Hajdini Gjilan, Kosovo',
    top: false,
  },
  {
    name: 'Medreseja',
    query: 'Medreseja Alauddin Gjilan, Kosovo',
    top: false,
  },
  {
    name: 'Teatri i Gjilanit',
    query: 'Teatri i Gjilanit, Kosovo',
    top: false,
  },
  {
    name: 'Stadiumi i Qytetit',
    query: 'Stadiumi i Qytetit Gjilan, Kosovo',
    top: false,
  },
  {
    name: 'Monumentet dhe Parku i Deshmoreve',
    query: 'Parku i Deshmoreve Gjilan, Kosovo',
    top: false,
  },
  {
    name: 'Kodra e Deshmoreve',
    query: 'Kodra e Deshmoreve Gjilan, Kosovo',
    top: false,
  },
  {
    name: 'Kryqi i Kuq',
    query: 'Kryqi i Kuq Gjilan, Kosovo',
    top: false,
  },
  {
    name: 'Sahat Kulla',
    query: 'Sahat Kulla Gjilan, Kosovo',
    top: false,
  },
  {
    name: 'Tregu i Gjelbert',
    query: 'Tregu i Gjelbert Gjilan, Kosovo',
    top: false,
  },
  {
    name: 'Gjykata',
    query: 'Gjykata Gjilan, Kosovo',
    top: false,
  },
  {
    name: 'Drejtoria e Sherbimeve Publike',
    query: 'Drejtoria e Sherbimeve Publike Gjilan, Kosovo',
    top: false,
  },
  {
    name: 'Shkolla e Muzikes',
    query: 'Shkolla e Muzikes Gjilan, Kosovo',
    top: false,
  },
  {
    name: 'Qendra per Sherbim me Qytetare',
    query: 'Qendra per Sherbim me Qytetare Gjilan, Kosovo',
    top: false,
  },
  {
    name: 'Zyra e Gjendjes Civile',
    query: 'Zyra e Gjendjes Civile Gjilan, Kosovo',
    top: false,
  },
  {
    name: 'Sherbimi i AutoParkut',
    query: 'Sherbimi i AutoParkut Gjilan, Kosovo',
    top: false,
  },
  {
    name: 'Drejtoria per Urbanizem, Planifikim dhe Mbrojtje te Mjedisit',
    query:
      'Drejtoria per Urbanizem, Planifikim dhe Mbrojtje te Mjedisit Gjilan, Kosovo',
    top: false,
  },
  {
    name: 'Drejtoria per Shendetesi dhe Mireqenie Sociale',
    query: 'Drejtoria per Shendetesi dhe Mireqenie Sociale Gjilan, Kosovo',
    top: false,
  },
  {
    name: 'Drejtoria per Buxhet dhe Financa',
    query: 'Drejtoria per Buxhet dhe Financa Gjilan, Kosovo',
    top: false,
  },
  {
    name: 'Drejtoria per Zhvillim Ekonomik',
    query: 'Drejtoria per Zhvillim Ekonomik Gjilan, Kosovo',
    top: false,
  },
  {
    name: 'e-Prokurimi',
    query: 'e-Prokurimi Gjilan, Kosovo',
    top: false,
  },
  {
    name: 'Zyra Nderlidhese me Diaspore',
    query: 'Zyra nderlidhese me Diaspore Gjilan, Kosovo',
    top: false,
  },
  {
    name: 'Gjimnazi Zenel Hajdini',
    query: 'Gjimnazi Zenel Hajdini Gjilan, Kosovo',
    top: false,
  },
  {
    name: 'Halla e Sporteve Bashkim Selishta',
    query: 'Halla e Sporteve Bashkim Selishta Gjilan, Kosovo',
    top: false,
  },
]

const buildMapSearchUrl = (query) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`

const helpMapOverviewUrl = buildMapSearchUrl(
  'Qendra e Gjilanit, Spitali Rajonal Gjilan, Stacioni i Autobuseve Gjilan, Policia e Kosoves Gjilan, ATK Gjilan, Komuna e Gjilanit',
)

const defaultHelpMapLocations = [
  helpMapLocations.find((place) => place.name === 'Komuna e Gjilanit'),
  helpMapLocations.find((place) => place.name === 'Spitali Rajonal'),
  helpMapLocations.find((place) => place.name === 'Policia'),
].filter(Boolean)

const fallbackRecentPosts = [
  {
    _id: 'fallback-post-1',
    title: 'Ndihme per mjekim',
    category: 'Humanitare',
    createdAt: null,
    isFallback: true,
  },
  {
    _id: 'fallback-post-2',
    title: 'Shitet laptop',
    category: 'Ble/Shit',
    createdAt: null,
    isFallback: true,
  },
  {
    _id: 'fallback-post-3',
    title: 'Dhurim rrobash',
    category: 'Ble/Shit',
    createdAt: null,
    isFallback: true,
  },
]

const quickEmergencyContacts = [
  {
    label: 'Emergjenca 112',
    number: '112',
    detail: 'Qendra unike e emergjencave ne Kosove',
    icon: 'stethoscope',
    tone: 'cyan',
  },
  {
    label: 'Policia e Gjilanit',
    number: '0280330061',
    displayNumber: '0280 330 061',
    detail: 'Stacioni policor ne Gjilan',
    icon: 'siren',
    tone: 'blue',
  },
  {
    label: 'Policia',
    number: '192',
    detail: 'Linja pa pagese 24/7',
    icon: 'siren',
    tone: 'blue',
  },
  {
    label: 'Zjarrfikesit',
    number: '193',
    detail: 'Sherbimi i zjarrfikjes dhe shpetimit',
    icon: 'flame',
    tone: 'red',
  },
  {
    label: 'Ambulanca',
    number: '194',
    detail: 'Ndihma e shpejte mjekesore',
    icon: 'stethoscope',
    tone: 'emerald',
  },
  {
    label: 'KESCO',
    number: '080079100',
    displayNumber: '0800 79100',
    detail: 'Raste emergjente me energjine elektrike',
    icon: 'lightbulb',
    tone: 'amber',
  },
]

const adTypeOptions = [
  { value: 'mujore', label: 'Mujore' },
  { value: 'gjashtemujore', label: '6 mujorshe' },
  { value: 'vjetore', label: 'Vjetore' },
]

const adTypeLabels = {
  ditore: '1 ditore',
  mujore: 'Mujore',
  gjashtemujore: '6 mujorshe',
  vjetore: 'Vjetore',
}

const adPrices = {
  mujore: 15,
  gjashtemujore: 90,
  vjetore: 150,
}

const featuredAdWeights = {
  mujore: 1,
  gjashtemujore: 2,
  vjetore: 4,
}

const featuredAdTierMeta = {
  mujore: {
    eyebrow: 'Promoted',
    label: 'Basic',
    accent: 'Light Reach',
    badge: 'Starter',
  },
  gjashtemujore: {
    eyebrow: 'Promoted',
    label: 'Pro',
    accent: 'Blue Boost',
    badge: 'Pro',
  },
  vjetore: {
    eyebrow: 'Promoted',
    label: 'Elite',
    accent: 'VIP Visibility',
    badge: 'Diamond VIP',
  },
}

const normalizeFeaturedAdTier = (value) => {
  if (value === 'vjetore') return 'vjetore'
  if (value === 'gjashtemujore') return 'gjashtemujore'
  return 'mujore'
}

const buildBusinessInitials = (value) =>
  String(value || '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('') || 'GH'

const shuffleItems = (items) => {
  const next = [...items]
  for (let index = next.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1))
    ;[next[index], next[randomIndex]] = [next[randomIndex], next[index]]
  }
  return next
}

const buildWeightedFeaturedAds = (ads) => {
  const normalizedAds = ads
    .filter(
      (ad) =>
        ad?.active &&
        ad?.paymentStatus === 'paid' &&
        ['mujore', 'gjashtemujore', 'vjetore'].includes(ad?.adType),
    )
    .map((ad) => {
      const tier = normalizeFeaturedAdTier(ad.adType)
      return {
        id: ad._id || `${ad.businessName}-${ad.email}`,
        businessName:
          String(ad.businessName || ad.contactName || '').trim() || 'Biznes lokal',
        description:
          String(ad.description || ad.text || '').trim() ||
          'Prezence premium ne GjilanHub per te fituar me shume vemendje lokale.',
        tier,
        logo: String(ad.logo || '').trim(),
        backgroundImage: String(ad.backgroundImage || ad.imageUrl || '').trim(),
        email: String(ad.email || '').trim(),
        phone: String(ad.phone || '').trim(),
        websiteUrl: normalizeExternalUrl(ad.websiteUrl || ad.facebookUrl || ad.instagramUrl || ''),
        createdAt: ad.createdAt,
      }
    })

  const weightedAds = normalizedAds.flatMap((ad) =>
    Array.from({ length: featuredAdWeights[ad.tier] || 1 }, (_, index) => ({
      ...ad,
      rotationKey: `${ad.id}-${index + 1}`,
    })),
  )

  return shuffleItems(weightedAds)
}

const cityPartnerLogos = [
  { name: 'Segment', mark: 'S', accent: 'from-sky-500 via-cyan-400 to-teal-400' },
  { name: 'Vercel', mark: 'V', accent: 'from-slate-900 via-slate-700 to-slate-500' },
  { name: 'Stripe', mark: 'S', accent: 'from-indigo-500 via-violet-500 to-fuchsia-500' },
  { name: 'Notion', mark: 'N', accent: 'from-neutral-900 via-neutral-700 to-neutral-500' },
  { name: 'Figma', mark: 'F', accent: 'from-rose-500 via-orange-400 to-sky-500' },
  { name: 'Linear', mark: 'L', accent: 'from-violet-500 via-fuchsia-500 to-cyan-400' },
  { name: 'Framer', mark: 'F', accent: 'from-fuchsia-500 via-pink-500 to-indigo-500' },
  { name: 'Supabase', mark: 'S', accent: 'from-emerald-500 via-green-400 to-lime-300' },
]

function PartnerLogoMarquee() {
  const marqueeLogos = [...cityPartnerLogos, ...cityPartnerLogos]

  return (
    <div className="partner-marquee-shell rounded-[1.9rem] border border-slate-200 bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(241,245,249,0.88))] p-3 shadow-[0_20px_45px_rgba(15,23,42,0.08)]">
      <div className="partner-marquee-edge partner-marquee-edge--left" />
      <div className="partner-marquee-edge partner-marquee-edge--right" />
      <div className="partner-marquee-track">
        {marqueeLogos.map((logo, index) => (
          <div
            key={`${logo.name}-${index}`}
            className="partner-marquee-card group"
            aria-hidden={index >= cityPartnerLogos.length}
          >
            <div className={`partner-marquee-mark bg-gradient-to-br ${logo.accent}`}>
              <span>{logo.mark}</span>
            </div>
            <div className="min-w-0">
              <p className="partner-marquee-name">{logo.name}</p>
              <p className="partner-marquee-label">Trusted local tech ally</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

const supportedCardOptions = [
  { value: 'Visa', label: 'Visa Debit / Credit' },
  { value: 'Mastercard', label: 'Mastercard Debit / Credit' },
]

const defaultAboutText =
  'Gjilani ka ritmin, bizneset, eventet dhe solidaritetin e vet. GjilanHub i bashkon ne nje platforme moderne ku qytetaret hyjne per te zbuluar, verifikuar dhe vepruar me me shume besim.'

const fallbackGjilanFacts = [
  'Komuna e Gjilanit gjendet ne pjesen juglindore te Kosoves, rajoni i Anamoraves.',
  'Gjilani perfshin qytetin dhe nje numer fshatrash e lagjesh aktive ne rajonin e Anamoraves.',
  'Hapesira e komunes: 392 km2 dhe 42 zona kadastrale.',
  'Deri ne vitin 2010 komuna kishte 515 km2, 63 vendbanime dhe 54 zona kadastrale; decentralizimi e zvogeloi per 123 km2.',
  'Popullsia e komunes (regjistrimi 2024): 82,980 banore.',
  'Ndarja gjinore (2024): meshkuj 41,764 dhe femra 41,216.',
  'Shumica e popullsise jane shqiptare.',
  'Ka edhe komunitete: serbe, turke, rome, boshnjake.',
  'Ka pasur levizje te medha popullsie pas viteve 1877–1878.',
  'Shqiptaret jane shumice; komunitete serbe, turke, rome, boshnjake, ashkali, gorane, egjiptian dhe te tjere.',
  'Vetem qyteti i Gjilanit ka 54,239 banore.',
  'Qyteti perbehet prej 11 lagjeve, 5 shesheve dhe ka 641 rruge te emertuara.',
  'Fshati me i madh per banore: Livoci i Ulet me 3,497 banore.',
  'Dy vendbanime (Burince dhe Terzijaj) nuk kane banore sipas regjistrimit 2011.',
  'Neper qytet kalojne lumenjte Mirusha, Banja dhe Stanishori, qe bashkohen dhe derdhen ne Morave, prane fshatit Uglar.',
  'Lumenjte derdhen ne Moraven e Binces.',
  'Temperatura mesatare vjetore: 10.6°C.',
  'Klima eshte e mesme kontinentale; temperatura mesatare e janarit eshte -0.9C dhe e korrikut 21.5C.',
  'Reshjet mesatare: vjeshte 177 mm, vere 129 mm, pranvere 145 mm, dimer 130 mm.',
  'Gjilani shtrihet ne 42° veri dhe 21.20° lindje, ne lartesi 501-590 m mbi det.',
  'Rajoni shtrihet nga 475 m ne Budrike deri ne 1000 m ne zonen kufitare me Maqedonine (Stanciq).',
  'Morava e Binces mbledh lumenjte e vegjel me prurje mesatare 6.7 m3/s.',
  'Rrethina eshte e pasur me xehe (hekur e leucid) dhe burime minerale ne keto fshatra Nasale, Pidiq, Kmetoc, Uglar dhe Perlepnice.',
  'Gjilani njihet si rajon me rrezik sizmik; ne 2002 termeti la nje te vdekur dhe mbi 8,000 objekte te demtuara.',
  'Gjilani eshte binjakezuar me Luterbah (France), Iper (Belgjike) dhe Jelderim (Turqi).',
  'Gjilani u zhvillua nga familja Gjinolli ne shekullin XVIII.',
  'Ne te kaluaren njihej edhe si Morave.',
  'Permendet qe nga periudha osmane si kadillek.',
  'Ka gjurme ilire dhe dardane ne zonen perreth.',
  'Ka disa shkolla te mesme dhe fillore.',
  'Ka universitet: Universiteti Kadri Zeka.',
  'Ka edhe kolegje si UBT College dhe Fama College.',
  'Ka dy klube te medha: FC Drita dhe SC Gjilani.',
  'Derbi mes tyre eshte nder me te medhenjte ne Kosove.',
  'Organizohet eventi kulturor “Flaka e Janarit”.',
  'Njihet si qytet agro-industrial.',
  'Ekonomia bazohet ne bujqesi dhe industri (duhan, tekstil).',
  'Ka pasur Kombinat te Duhanit shume te zhvilluar.',
  'Gjilani eshte zone me rrezik sizmik (termete).',
  'Ka pasuri natyrore si ujera minerale dhe toke pjellore.',
  'Ka liqene artificiale si Livoci dhe Perlepnica.',
  'Gjilani njihet si qytet agro-industrial dhe ka kushte te mira per bujqesi.',
]

const parseAboutEntries = (value, fallback = []) => {
  const rawValue = String(value || '').trim()
  const items = rawValue
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean)

  const uniqueMerge = (primaryItems = [], secondaryItems = []) =>
    Array.from(
      new Set(
        [...primaryItems, ...secondaryItems]
          .map((item) => String(item || '').trim())
          .filter(Boolean),
      ),
    )

  if (items.length > 1) return items

  if (items.length === 1) {
    const sentenceItems = rawValue
      .split(/(?<=[.!?])\s+/)
      .map((item) => item.trim())
      .filter((item) => item.length > 24)

    if (sentenceItems.length > 1) return uniqueMerge(sentenceItems, fallback)
  }

  if (items.length) return uniqueMerge(items, fallback)
  return fallback
}

const gjilanInfoSliderThemes = [
  {
    badge: 'Komuniteti',
    title: 'Qytet i gjalle me komunitet aktiv',
    accent: 'from-indigo-500 via-sky-500 to-cyan-400',
    icon: Users,
  },
  {
    badge: 'Pozicioni',
    title: 'Gjilani si nyje e Anamoraves',
    accent: 'from-sky-500 via-cyan-400 to-emerald-400',
    icon: MapPinned,
  },
  {
    badge: 'Urbanizmi',
    title: 'Qytet qe rritet me ritmin e vet',
    accent: 'from-indigo-500 via-violet-500 to-sky-500',
    icon: Building2,
  },
  {
    badge: 'Historia',
    title: 'Shtresa historie dhe identiteti lokal',
    accent: 'from-amber-400 via-orange-400 to-rose-400',
    icon: Landmark,
  },
  {
    badge: 'Natyra',
    title: 'Peizazh, lumej dhe hapesire e gjalle',
    accent: 'from-emerald-400 via-teal-400 to-sky-500',
    icon: Trees,
  },
  {
    badge: 'Energjia',
    title: 'Qytet me levizje, sport dhe kulture',
    accent: 'from-fuchsia-500 via-indigo-500 to-sky-500',
    icon: Sparkles,
  },
]

const inferGjilanSlideTheme = (fact, index) => {
  const source = normalizeUiText(fact)
  const fallbackTheme = gjilanInfoSliderThemes[index % gjilanInfoSliderThemes.length]

  if (/(populls|banor|komunitet|shqiptar|serb|turk|rome|boshnjak)/.test(source)) {
    return gjilanInfoSliderThemes[0]
  }
  if (/(anamorav|km2|kadastr|veri|lindje|lartesi|gjendet|rajon)/.test(source)) {
    return gjilanInfoSliderThemes[1]
  }
  if (/(lagje|shesh|rruge|qytet|vendbanim|fshat)/.test(source)) {
    return gjilanInfoSliderThemes[2]
  }
  if (/(shekull|osman|ilir|dardan|morave|zhvillua)/.test(source)) {
    return gjilanInfoSliderThemes[3]
  }
  if (/(lumenj|morav|ujera|minerale|liqen|klima|temperatura|reshjet|toke)/.test(source)) {
    return gjilanInfoSliderThemes[4]
  }
  if (/(drita|gjilani|derbi|flaka e janarit|universitet|shkolla|ekonomi|industri)/.test(source)) {
    return gjilanInfoSliderThemes[5]
  }

  return fallbackTheme
}

function GjilanInfoSlider({ facts, activeIndex, onSelect }) {
  const prefersReducedMotion = useReducedMotion()
  const activeFact = facts[activeIndex] || ''
  const activeTheme = inferGjilanSlideTheme(activeFact, activeIndex)
  const ActiveIcon = activeTheme.icon || Compass

  return (
    <div className="gjilan-info-slider relative overflow-hidden rounded-3xl border border-white/10 bg-white/10 p-6 shadow-card backdrop-blur-2xl sm:p-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(129,140,248,0.2),_transparent_34%),radial-gradient(circle_at_bottom_left,_rgba(56,189,248,0.18),_transparent_28%)]" />
      <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />

      <div className="relative flex min-h-[18rem] flex-col justify-between">
        <div>
          <div className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${activeTheme.accent} px-4 py-2 text-[0.68rem] font-extrabold uppercase tracking-[0.28em] text-white shadow-lg shadow-sky-500/20`}>
            <ActiveIcon className="h-4 w-4" strokeWidth={2.2} />
            {activeTheme.badge}
          </div>

          <div className="mt-5 flex items-start gap-4">
            <div className="hidden rounded-2xl border border-white/10 bg-white/10 p-3 text-sky-100 shadow-inner sm:flex">
              <ActiveIcon className="h-6 w-6" strokeWidth={2.1} />
            </div>
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                Rreth Gjilanit
              </p>
              <h3 className="mt-3 max-w-2xl font-display text-3xl font-extrabold tracking-tight text-indigo-600 sm:text-[2.35rem]">
                {activeTheme.title}
              </h3>
            </div>
          </div>

          <div className="mt-6 min-h-[8.5rem]">
            <AnimatePresence mode="wait">
              <motion.p
                key={`${activeIndex}-${activeFact}`}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-4xl text-lg leading-8 text-slate-700 sm:text-[1.35rem] sm:leading-9"
              >
                {activeFact}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        <div className="relative mt-8">
          <div className="mb-4">
            <div className="flex w-full flex-wrap items-center gap-2">
              {facts.map((fact, index) => {
                const theme = inferGjilanSlideTheme(fact, index)
                const isActive = index === activeIndex
                return (
                  <button
                    key={`${theme.badge}-${index}`}
                    type="button"
                    aria-label={`Shfaq piken ${index + 1} per Gjilanin`}
                    aria-pressed={isActive}
                    onClick={() => onSelect(index)}
                    className={`h-3 rounded-full transition-all duration-300 ${
                      isActive
                        ? `min-w-10 flex-1 bg-gradient-to-r ${theme.accent} shadow-lg shadow-sky-500/25`
                        : 'min-w-3 flex-1 bg-slate-300/80 hover:bg-slate-400/90'
                    }`}
                  />
                )
              })}
            </div>
          </div>

          <div className="h-1.5 overflow-hidden rounded-full bg-white/30">
            <motion.div
              key={activeIndex}
              initial={{ scaleX: 0, transformOrigin: 'left' }}
              animate={{ scaleX: 1, transformOrigin: 'left' }}
              transition={{ duration: prefersReducedMotion ? 0 : 6, ease: 'linear' }}
              className={`h-full rounded-full bg-gradient-to-r ${activeTheme.accent}`}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

const getFeatureStepIcon = (name) => {
  if (name === 'user-check') return UserCheck
  if (name === 'send') return Send
  if (name === 'shield-check') return ShieldCheck
  return Sparkles
}

const getHeroHighlightIcon = (name) => {
  if (name === 'user-check') return UserCheck
  if (name === 'map-pin') return MapPin
  if (name === 'shield-check') return ShieldCheck
  return Sparkles
}

const getHeroFeedIcon = (category) => {
  const normalizedCategory = normalizeUiText(category)
  if (normalizedCategory === 'evente') return Calendar
  if (normalizedCategory === 'shpallje') return Megaphone
  return MapPin
}

const getEmergencyIcon = (name) => {
  if (name === 'siren') return Siren
  if (name === 'flame') return Flame
  if (name === 'stethoscope') return Stethoscope
  if (name === 'lightbulb') return Lightbulb
  return Shield
}

const getEmergencyToneClasses = (tone) => {
  if (tone === 'red') {
    return {
      glow: 'hover:shadow-[0_24px_56px_rgba(244,63,94,0.16)]',
      icon: 'text-rose-500 dark:text-rose-300',
      orb: 'bg-rose-400/20 dark:bg-rose-400/16',
    }
  }
  if (tone === 'blue') {
    return {
      glow: 'hover:shadow-[0_24px_56px_rgba(59,130,246,0.16)]',
      icon: 'text-blue-600 dark:text-sky-300',
      orb: 'bg-blue-400/20 dark:bg-sky-400/16',
    }
  }
  if (tone === 'amber') {
    return {
      glow: 'hover:shadow-[0_24px_56px_rgba(245,158,11,0.14)]',
      icon: 'text-amber-500 dark:text-amber-300',
      orb: 'bg-amber-300/20 dark:bg-amber-300/12',
    }
  }
  if (tone === 'emerald') {
    return {
      glow: 'hover:shadow-[0_24px_56px_rgba(16,185,129,0.16)]',
      icon: 'text-emerald-500 dark:text-emerald-300',
      orb: 'bg-emerald-400/20 dark:bg-emerald-400/16',
    }
  }
  return {
    glow: 'hover:shadow-[0_24px_56px_rgba(34,211,238,0.16)]',
    icon: 'text-cyan-500 dark:text-cyan-300',
    orb: 'bg-cyan-400/20 dark:bg-cyan-400/16',
  }
}

const getWeeklyWeatherIcon = (condition) => {
  if (condition === 'sunny') {
    return { Icon: Sun, className: 'text-amber-400' }
  }
  if (condition === 'rain') {
    return { Icon: CloudRain, className: 'text-sky-500' }
  }
  if (condition === 'thunder') {
    return { Icon: CloudLightning, className: 'text-violet-500' }
  }
  if (condition === 'snow') {
    return { Icon: CloudSnow, className: 'text-cyan-400' }
  }
  if (condition === 'clouds') {
    return { Icon: CloudSun, className: 'text-sky-400' }
  }
  return { Icon: CloudFog, className: 'text-slate-400' }
}

function HelpMapOfflineCard() {
  const [searchValue, setSearchValue] = useState('')
  const filteredLocations = useMemo(() => {
    const normalizedQuery = searchValue.trim().toLowerCase()
    if (!normalizedQuery) {
      return [...helpMapLocations].sort((a, b) => Number(b.top) - Number(a.top))
    }

    return helpMapLocations
      .map((location) => {
        const name = String(location.name || '').toLowerCase()
        const query = String(location.query || '').toLowerCase()
        const haystack = `${name} ${query}`

        if (!haystack.includes(normalizedQuery)) return null

        let score = 4
        if (name === normalizedQuery) score = 0
        else if (name.startsWith(normalizedQuery)) score = 1
        else if (name.split(/\s+/).some((part) => part.startsWith(normalizedQuery))) score = 2
        else if (name.includes(normalizedQuery)) score = 3

        return { location, score }
      })
      .filter(Boolean)
      .sort((a, b) => {
        if (a.score !== b.score) return a.score - b.score
        if (a.location.top !== b.location.top) return Number(b.location.top) - Number(a.location.top)
        return a.location.name.localeCompare(b.location.name)
      })
      .map((entry) => entry.location)
  }, [searchValue])

  const featuredLocations = filteredLocations.slice(0, 5)

  const getLocationIcon = (locationName) => {
    const normalizedName = String(locationName || '').toLowerCase()
    if (normalizedName.includes('komuna')) return Building2
    if (normalizedName.includes('spital') || normalizedName.includes('emergjenca')) return Hospital
    if (normalizedName.includes('policia')) return Shield
    if (
      normalizedName.includes('drejtoria') ||
      normalizedName.includes('gjykata') ||
      normalizedName.includes('atk')
    ) {
      return Building2
    }
    return MapPin
  }

  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[linear-gradient(180deg,#171f35_0%,#0b1221_100%)] p-4 text-white shadow-sm [font-family:Inter,sans-serif] sm:p-[18px]">
      <div className="pointer-events-none absolute right-0 top-0 h-44 w-44 rounded-full bg-indigo-500/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-36 w-36 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="relative flex h-full flex-col">
        <p className="text-[0.7rem] uppercase tracking-[0.26em] text-white/55">
          Harta e Ndihmes
        </p>
        <h3 className="mt-2 text-[1.85rem] font-bold tracking-tight text-white">
          Lokacione aktive
        </h3>
        <p className="mt-2 max-w-md text-[0.88rem] leading-[1.45] text-white/68">
          Qasje e shpejte ne pikat kryesore te qytetit me sinjale te qarta dhe
          kerkues te shpejte per lokacionet kryesore.
        </p>
        <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[0.68rem] uppercase tracking-[0.18em] text-white/58">
          <span className="font-semibold text-cyan-300">{filteredLocations.length}</span>
          lokacione aktive
        </div>

        <div className="mt-3 rounded-[1.1rem] border border-white/10 bg-white/[0.06] px-4 py-2 shadow-inner">
          <div className="flex items-center gap-3 text-white/55">
            <Search className="h-4 w-4" strokeWidth={2.2} />
            <input
              type="text"
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              placeholder="Kerko lokacionin..."
              className="w-full border-0 bg-transparent text-sm text-white outline-none placeholder:text-white/38"
            />
          </div>
        </div>

        <div className="mt-3 rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-2.5 shadow-sm">
          <div className="grid gap-2.5">
            {featuredLocations.map((location) => {
              const Icon = getLocationIcon(location.name)

              return (
                <div
                  key={location.name}
                  className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/[0.04] px-3.5 py-2.5 transition hover:bg-white/5"
                >
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-white/[0.07] text-cyan-300">
                      <Icon className="h-4.5 w-4.5" strokeWidth={2.1} />
                    </div>
                    <span className="text-[0.98rem] font-medium text-white">{location.name}</span>
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/10 px-3 py-1 text-[0.72rem] font-semibold text-emerald-200">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inset-0 rounded-full bg-emerald-400 opacity-75 animate-ping" />
                      <span className="relative rounded-full bg-emerald-400 p-[4px]" />
                    </span>
                    Live
                  </span>
                </div>
              )
            })}

            {!featuredLocations.length ? (
              <div className="rounded-2xl border border-white/8 bg-white/[0.04] px-4 py-4 text-sm text-white/65">
                Nuk u gjet asnje lokacion per kerkimin tend.
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}

const weatherDescriptions = {
  0: 'Kthjellet',
  1: 'Kryesisht kthjellet',
  2: 'Pjeserisht me re',
  3: 'Me re',
  45: 'Mjegull',
  48: 'Mjegull e dendur',
  51: 'Rreshje te lehta',
  61: 'Shi i lehte',
  63: 'Shi mesatar',
  65: 'Shi i forte',
  71: 'Bore e lehte',
  73: 'Bore mesatare',
  75: 'Bore e forte',
  80: 'Rreshje te shkurtra',
  81: 'Rreshje te forta',
  95: 'Stuhi',
}

const getWeatherCondition = (code) => {
  if (code === 0 || code === 1) return 'sunny'
  if (code === 2 || code === 3 || code === 45 || code === 48) return 'clouds'
  if ([71, 73, 75, 77, 85, 86].includes(code)) return 'snow'
  if ([95, 96, 99].includes(code)) return 'thunder'
  if (
    [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)
  )
    return 'rain'
  return 'clouds'
}

function WeatherScene({ condition }) {
  if (condition === 'sunny') {
    return (
      <svg viewBox="0 0 220 180" className="weather-visual-svg" aria-hidden>
        <defs>
          <radialGradient id="weatherSunGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.28" />
          </radialGradient>
        </defs>
        <circle cx="112" cy="70" r="34" fill="url(#weatherSunGlow)" />
        <g className="weather-sun-rays" stroke="#fbbf24" strokeWidth="5" strokeLinecap="round">
          <line x1="112" y1="10" x2="112" y2="28" />
          <line x1="112" y1="112" x2="112" y2="130" />
          <line x1="52" y1="70" x2="70" y2="70" />
          <line x1="154" y1="70" x2="172" y2="70" />
          <line x1="72" y1="30" x2="84" y2="42" />
          <line x1="152" y1="110" x2="140" y2="98" />
          <line x1="72" y1="110" x2="84" y2="98" />
          <line x1="152" y1="30" x2="140" y2="42" />
        </g>
        <g className="weather-cloud-drift">
          <path
            d="M72 126c-14 0-25-10-25-23 0-12 10-21 22-23 4-16 18-26 35-26 21 0 38 14 41 33 14 2 25 12 25 25 0 14-12 24-28 24H72z"
            fill="#f8fafc"
            opacity="0.94"
          />
        </g>
      </svg>
    )
  }

  if (condition === 'rain') {
    return (
      <svg viewBox="0 0 220 180" className="weather-visual-svg" aria-hidden>
        <g className="weather-cloud-drift">
          <path
            d="M64 114c-17 0-30-12-30-27 0-14 11-25 25-28 5-18 22-31 42-31 24 0 44 17 48 39 17 2 31 15 31 30 0 17-15 30-34 30H64z"
            fill="#e2e8f0"
          />
        </g>
        <g className="weather-rain-lines">
          <line x1="78" y1="126" x2="72" y2="152" />
          <line x1="104" y1="130" x2="98" y2="158" />
          <line x1="130" y1="126" x2="124" y2="154" />
          <line x1="154" y1="130" x2="148" y2="160" />
        </g>
      </svg>
    )
  }

  if (condition === 'snow') {
    return (
      <svg viewBox="0 0 220 180" className="weather-visual-svg" aria-hidden>
        <g className="weather-cloud-drift">
          <path
            d="M64 114c-17 0-30-12-30-27 0-14 11-25 25-28 5-18 22-31 42-31 24 0 44 17 48 39 17 2 31 15 31 30 0 17-15 30-34 30H64z"
            fill="#e2e8f0"
          />
        </g>
        <g className="weather-snow-dots">
          <circle cx="80" cy="138" r="4" />
          <circle cx="108" cy="148" r="4" />
          <circle cx="136" cy="140" r="4" />
          <circle cx="158" cy="150" r="4" />
        </g>
      </svg>
    )
  }

  if (condition === 'thunder') {
    return (
      <svg viewBox="0 0 220 180" className="weather-visual-svg" aria-hidden>
        <g className="weather-cloud-drift">
          <path
            d="M64 114c-17 0-30-12-30-27 0-14 11-25 25-28 5-18 22-31 42-31 24 0 44 17 48 39 17 2 31 15 31 30 0 17-15 30-34 30H64z"
            fill="#dbe4f0"
          />
        </g>
        <path
          className="weather-lightning-bolt"
          d="M118 118l-16 26h14l-8 24 32-38h-16l10-12h-16z"
          fill="#facc15"
        />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 220 180" className="weather-visual-svg" aria-hidden>
      <g className="weather-cloud-drift">
        <path
          d="M64 114c-17 0-30-12-30-27 0-14 11-25 25-28 5-18 22-31 42-31 24 0 44 17 48 39 17 2 31 15 31 30 0 17-15 30-34 30H64z"
          fill="#f1f5f9"
        />
      </g>
    </svg>
  )
}


const weatherDayLabels = ['SOT', 'NESËR', 'PASNESËR']

const formatRelativePostTime = (value) => {
  if (!value) return 'Tani'

  const timestamp = new Date(value).getTime()
  if (Number.isNaN(timestamp)) return 'Tani'

  const diffMinutes = Math.max(1, Math.floor((Date.now() - timestamp) / 60000))

  if (diffMinutes < 60) return `${diffMinutes} min`

  const diffHours = Math.floor(diffMinutes / 60)
  if (diffHours < 24) return `${diffHours} ore`

  const diffDays = Math.floor(diffHours / 24)
  if (diffDays < 7) return `${diffDays} dite`

  return new Date(value).toLocaleDateString()
}

const formatHourLabel = (value) => {
  if (!value) return '--:--'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleTimeString('sq-AL', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
}

const formatWeatherTimestamp = (value) => {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleString('sq-AL', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
}

function WeatherGlyph({ kind, size = 28, title }) {
  const iconProps = {
    width: size,
    height: size,
    viewBox: '0 0 64 64',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    'aria-hidden': title ? undefined : true,
    role: title ? 'img' : 'presentation',
  }

  if (kind === 'wind') {
    return (
      <svg {...iconProps}>
        {title ? <title>{title}</title> : null}
        <path
          d="M11 24H39C43 24 46 21 46 18C46 15 44 13 41 13C38 13 36 15 35 18"
          stroke="#EAF6FF"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M7 33H49C54 33 58 36 58 40C58 44 55 47 51 47C47 47 44 44 44 40"
          stroke="#EAF6FF"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M14 42H33"
          stroke="#EAF6FF"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    )
  }

  if (kind === 'humidity') {
    return (
      <svg {...iconProps}>
        {title ? <title>{title}</title> : null}
        <path
          d="M32 8C26 17 19 25 19 34C19 42 24.8 49 32 49C39.2 49 45 42 45 34C45 25 38 17 32 8Z"
          fill="#EAF6FF"
          opacity="0.95"
        />
        <path
          d="M26 35C27 38 29 40 32 41"
          stroke="#3A7BD5"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    )
  }

  if (kind === 'sunny') {
    return (
      <svg {...iconProps}>
        {title ? <title>{title}</title> : null}
        <circle cx="32" cy="32" r="12" fill="#FACC15" />
        <g stroke="#FDE68A" strokeWidth="4" strokeLinecap="round">
          <path d="M32 8V16" />
          <path d="M32 48V56" />
          <path d="M8 32H16" />
          <path d="M48 32H56" />
          <path d="M15 15L21 21" />
          <path d="M43 43L49 49" />
          <path d="M15 49L21 43" />
          <path d="M43 21L49 15" />
        </g>
      </svg>
    )
  }

  if (kind === 'rain') {
    return (
      <svg {...iconProps}>
        {title ? <title>{title}</title> : null}
        <path
          d="M19 39C12 39 8 34 8 28C8 22 13 17 20 17C23 11 29 8 35 8C45 8 53 16 53 25V26C58 27 61 31 61 36C61 42 56 46 49 46H19V39Z"
          fill="#E7F1FB"
        />
        <g stroke="#7DD3FC" strokeWidth="4" strokeLinecap="round">
          <path d="M22 49L19 56" />
          <path d="M33 49L30 58" />
          <path d="M44 49L41 56" />
        </g>
      </svg>
    )
  }

  if (kind === 'snow') {
    return (
      <svg {...iconProps}>
        {title ? <title>{title}</title> : null}
        <path
          d="M19 39C12 39 8 34 8 28C8 22 13 17 20 17C23 11 29 8 35 8C45 8 53 16 53 25V26C58 27 61 31 61 36C61 42 56 46 49 46H19V39Z"
          fill="#EEF6FF"
        />
        <g fill="#EAF6FF">
          <circle cx="23" cy="53" r="3" />
          <circle cx="33" cy="56" r="3" />
          <circle cx="43" cy="53" r="3" />
        </g>
      </svg>
    )
  }

  if (kind === 'thunder') {
    return (
      <svg {...iconProps}>
        {title ? <title>{title}</title> : null}
        <path
          d="M19 39C12 39 8 34 8 28C8 22 13 17 20 17C23 11 29 8 35 8C45 8 53 16 53 25V26C58 27 61 31 61 36C61 42 56 46 49 46H19V39Z"
          fill="#E7EDF8"
        />
        <path d="M34 33L27 45H34L30 56L43 40H36L40 33H34Z" fill="#FACC15" />
      </svg>
    )
  }

  return (
    <svg {...iconProps}>
      {title ? <title>{title}</title> : null}
      <path
        d="M19 39C12 39 8 34 8 28C8 22 13 17 20 17C23 11 29 8 35 8C45 8 53 16 53 25V26C58 27 61 31 61 36C61 42 56 46 49 46H19V39Z"
        fill="#EEF6FF"
      />
    </svg>
  )
}

function WeatherIconCard({ weather }) {
  const [displayTemp, setDisplayTemp] = useState(Number(weather?.temperature) || 0)

  useEffect(() => {
    setDisplayTemp(Number(weather?.temperature) || 0)
  }, [weather?.temperature])

  const condition = getWeatherCondition(weather?.weatherCode)
  const hourly = Array.isArray(weather?.hourlyPreview)
    ? weather.hourlyPreview.slice(0, 3)
    : []
  const daily = Array.isArray(weather?.daily?.time)
    ? weather.daily.time.slice(0, 3).map((date, index) => ({
        day: weatherDayLabels[index] || date,
        weatherCode: weather?.daily?.weatherCode?.[index],
        max: weather?.daily?.tempMax?.[index],
        min: weather?.daily?.tempMin?.[index],
      }))
    : []

  return (
    <div
      style={{
        background: 'linear-gradient(180deg, #3a7bd5 0%, #00d2ff 100%)',
        borderRadius: 28,
        padding: 24,
        maxWidth: 320,
        color: '#fff',
        boxShadow: '0 8px 32px 0 rgba(60,60,100,0.18)',
        fontFamily: 'inherit',
        position: 'relative',
        overflow: 'visible',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: 8,
        }}
      >
        <div>
          <div style={{ fontSize: 18, opacity: 0.85, fontWeight: 500 }}>
            {weather?.city || 'Gjilan'}
          </div>
          <div style={{ fontSize: 48, fontWeight: 700, marginTop: 2 }}>
            {displayTemp}°
          </div>
          <div style={{ fontSize: 18, fontWeight: 500, marginTop: 2 }}>
            {weatherDescriptions[weather?.weatherCode] || 'Perditesim'}
          </div>
          <div style={{ fontSize: 12, opacity: 0.75, marginTop: 6 }}>
            Perditesuar: {formatWeatherTimestamp(weather?.time)}
          </div>
        </div>
        <div style={{ marginTop: 2 }}>
          <WeatherGlyph
            kind={condition}
            size={46}
            title={weatherDescriptions[weather?.weatherCode] || 'Moti'}
          />
        </div>
      </div>
      <div style={{ display: 'flex', gap: 18, marginTop: 8, alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 15 }}>
          <WeatherGlyph kind="wind" size={18} title="Era" />{' '}
          {weather?.windSpeed != null ? `${Math.round(weather.windSpeed)} km/h` : 'N/A'}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 15 }}>
          <WeatherGlyph kind="humidity" size={18} title="Lageshtia" />{' '}
          {weather?.humidity != null ? `${Math.round(weather.humidity)}%` : 'N/A'}
        </div>
      </div>
      <div style={{ display: 'flex', gap: 18, marginTop: 18, justifyContent: 'space-between' }}>
        {hourly.map((entry) => (
          <div key={entry.time} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 13, opacity: 0.9 }}>
              {formatHourLabel(entry.time)}
            </div>
            <div style={{ margin: '6px auto', width: 28, height: 28 }}>
              <WeatherGlyph
                kind={getWeatherCondition(entry.weatherCode)}
                size={28}
                title={weatherDescriptions[entry.weatherCode] || 'Moti'}
              />
            </div>
            <div style={{ fontWeight: 600 }}>
              {entry.temperature != null ? `${Math.round(entry.temperature)}°` : 'N/A'}
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          background: 'rgba(255,255,255,0.85)',
          borderRadius: 18,
          marginTop: 24,
          padding: '12px 0 8px 0',
          color: '#222',
        }}
      >
        {daily.map((entry) => (
          <div
            key={entry.day}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '8px 18px',
              fontWeight: 500,
              fontSize: 16,
            }}
          >
            <div style={{ minWidth: 90, textAlign: 'left' }}>
              <div style={{ fontSize: 13, opacity: 0.7 }}>{entry.day}</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', flex: 1, gap: 8 }}>
              <WeatherGlyph
                kind={getWeatherCondition(entry.weatherCode)}
                size={28}
                title={weatherDescriptions[entry.weatherCode] || 'Moti'}
              />
              <span style={{ fontWeight: 600 }}>
                {entry.max != null ? `${Math.round(entry.max)}°` : 'N/A'}
              </span>
            </div>
            <div
              style={{
                display: 'flex',
                gap: 8,
                fontWeight: 700,
                minWidth: 60,
                justifyContent: 'flex-end',
              }}
            >
              <span>{entry.max != null ? `${Math.round(entry.max)}°` : 'N/A'}</span>
              <span style={{ opacity: 0.6 }}>
                {entry.min != null ? `${Math.round(entry.min)}°` : 'N/A'}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div style={{ position: 'absolute', top: 0, right: -18, height: 60, width: 18, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ width: 18, height: 18, borderRadius: 6, background: 'rgba(255,255,255,0.7)' }} />
        <div style={{ width: 18, height: 18, borderRadius: 6, background: 'rgba(255,255,255,0.5)' }} />
        <div style={{ width: 18, height: 18, borderRadius: 6, background: 'rgba(255,255,255,0.3)' }} />
      </div>
    </div>
  );
}

function Home() {
  const ITEMS_PER_PAGE = 9
  const prefersReducedMotion = useReducedMotion()
  const [activeCategory, setActiveCategory] = useState('')
  const [focusMode, setFocusMode] = useState(false)
  const [isSpotlightOpen, setIsSpotlightOpen] = useState(false)
  const [user, setUser] = useState(null)
  const [posts, setPosts] = useState([])
  const [selectedPost, setSelectedPost] = useState(null)
  const [galleryImages, setGalleryImages] = useState([])
  const [galleryIndex, setGalleryIndex] = useState(0)
  const [galleryDirection, setGalleryDirection] = useState(0)
  const [savedPostIds, setSavedPostIds] = useState([])
  const [eventActionMessage, setEventActionMessage] = useState('')
  const [eventInterests, setEventInterests] = useState(() => getStoredEventInterests())
  const [adsData, setAdsData] = useState([])
  const [factIndex, setFactIndex] = useState(0)
  const [searchCategory, setSearchCategory] = useState('')
  const [searchLocation, setSearchLocation] = useState('Gjilan')
  const [searchKeyword, setSearchKeyword] = useState('')
  const [categoryFilters, setCategoryFilters] = useState(defaultCategoryFilters)
  const [draftCategoryFilters, setDraftCategoryFilters] = useState(defaultCategoryFilters)
  const [isAdvancedFiltersOpen, setIsAdvancedFiltersOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [helpMapQuery, setHelpMapQuery] = useState('')
  const [content, setContent] = useState({
    loading: true,
    data: {
      aboutText: defaultAboutText,
      sponsorAds,
      customNews: [],
    },
    error: null,
  })
  const [weather, setWeather] = useState({
    loading: true,
    data: null,
    error: null,
  })
  const [news, setNews] = useState({
    loading: true,
    items: [],
    error: null,
  })
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const userMenuRef = useRef(null)
  const resultsSectionRef = useRef(null)
  const gjilanFacts = useMemo(
    () => parseAboutEntries(content.data.aboutText, fallbackGjilanFacts),
    [content.data.aboutText],
  )
  const activeMeta = useMemo(
    () => topCategories.find((item) => item.id === activeCategory),
    [activeCategory],
  )
  const displayPosts = useMemo(
    () => [...demoMarketplacePosts, ...demoRequestPosts, ...demoAnnouncementPosts, ...demoEventPosts, ...posts],
    [posts],
  )
  const announcementCount = useMemo(
    () => displayPosts.filter((post) => normalizeUiText(post.category) === 'shpallje').length,
    [displayPosts],
  )
  const eventCount = useMemo(
    () => displayPosts.filter((post) => normalizeUiText(post.category) === 'evente').length,
    [displayPosts],
  )
  const activeUserCity = searchLocation.trim() || 'Gjilan'
  const activeCategoryLocations = useMemo(() => {
    const label = activeMeta?.label
    return Array.from(
      new Set(
        displayPosts
          .filter((post) => (!label ? true : post.category === label))
          .map((post) => String(post.location || '').trim())
          .filter(Boolean),
      ),
    ).slice(0, 6)
  }, [activeMeta?.label, displayPosts])
  const activeRequestSkills = useMemo(() => {
    if (activeMeta?.id !== 'kerkoj') return []
    return Array.from(
      new Set(
        displayPosts
          .filter((post) => post.category === 'Kerkoj')
          .flatMap((post) => splitProfileList(parseRequestProfile(post).skills, 12))
          .map((skill) => skill.trim())
          .filter(Boolean),
      ),
    ).slice(0, 8)
  }, [activeMeta?.id, displayPosts])
  const requestCityOptions = useMemo(() => ['Gjilan'], [])
  const announcementSectors = useMemo(
    () => ['Gastronomi', 'Ndertim', 'Transport', 'IT'],
    [],
  )
  const toggleEventInterest = (postId) => {
    setEventInterests((prev) => {
      const exists = prev.includes(postId)
      const next = exists ? prev.filter((id) => id !== postId) : [...prev, postId]
      storeEventInterests(next)
      setEventActionMessage(
        exists
          ? 'Eventi u hoq nga lista jote.'
          : 'Eventi u ruajt te lista "Do te shkoj".',
      )
      return next
    })
  }
  const handleEventShare = async ({ channel, post, eventProfile, url }) => {
    const shareText = `${post.title} • ${eventProfile?.time || '19:00'} • ${
      eventProfile?.location || post.location || 'Gjilan'
    }`
    const encodedText = encodeURIComponent(
      `${shareText}\n${eventProfile?.about || post.content || ''}`.trim(),
    )
    if (channel === 'facebook') {
      window.open(
        `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodedText}`,
        '_blank',
        'noopener,noreferrer',
      )
      return
    }
    if (channel === 'whatsapp') {
      window.open(`https://wa.me/?text=${encodedText}%20${encodeURIComponent(url)}`, '_blank', 'noopener,noreferrer')
      return
    }
    const copyPayload = `${shareText}\n${url}`
    try {
      await navigator.clipboard.writeText(copyPayload)
      setEventActionMessage('Detajet e eventit u kopjuan per share.')
    } catch {
      setEventActionMessage('Nuk u arrit te kopjohet linku i eventit.')
    }
  }
  const filteredPosts = useMemo(
    () =>
      filterPostsForCategory({
        posts: displayPosts,
        activeMeta,
        filters: categoryFilters,
        searchCategory,
        searchLocation,
        searchKeyword,
      }),
    [activeMeta, categoryFilters, displayPosts, searchCategory, searchLocation, searchKeyword],
  )
  const previewFilteredPosts = useMemo(
    () =>
      filterPostsForCategory({
        posts: displayPosts,
        activeMeta,
        filters: draftCategoryFilters,
        searchCategory,
        searchLocation,
        searchKeyword,
      }),
    [activeMeta, displayPosts, draftCategoryFilters, searchCategory, searchLocation, searchKeyword],
  )
  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(filteredPosts.length / ITEMS_PER_PAGE)),
    [ITEMS_PER_PAGE, filteredPosts.length],
  )
  const visiblePosts = useMemo(
    () => filteredPosts.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE),
    [ITEMS_PER_PAGE, currentPage, filteredPosts],
  )
  const spotlightCategoryOptions = useMemo(
    () => [
      { value: '', label: 'Te gjitha' },
      ...searchCategoryOptions.filter((option) => option.value),
    ],
    [],
  )

  useEffect(() => {
    setCurrentPage(1)
  }, [activeCategory, searchCategory, searchLocation, searchKeyword, categoryFilters])

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages)
    }
  }, [currentPage, totalPages])

  useEffect(() => {
    setEventActionMessage('')
  }, [selectedPost?._id])

  useEffect(() => {
    setGalleryIndex(0)
    setGalleryDirection(0)
  }, [selectedPost?._id, galleryImages.length])

  useEffect(() => {
    const syncUser = () => {
      setUser(getStoredUser())
    }

    syncUser()
    window.addEventListener('gh-auth-changed', syncUser)

    const loadWeather = async () => {
      try {
        const response = await fetch('/api/weather')
        if (!response.ok) throw new Error('weather_failed')
        const payload = await response.json()
        setWeather({ loading: false, data: payload, error: null })
      } catch (error) {
        setWeather({ loading: false, data: null, error: 'weather_failed' })
      }
    }

    const loadContent = async () => {
      try {
        const response = await fetch('/api/content')
        if (!response.ok) throw new Error('content_failed')
        const payload = await response.json()
        setContent({ loading: false, data: payload, error: null })
      } catch (error) {
        setContent((prev) => ({ ...prev, loading: false, error: 'content_failed' }))
      }
    }

    const loadNews = async () => {
      try {
        const response = await fetch('/api/news')
        if (!response.ok) throw new Error('news_failed')
        const payload = await response.json()
        setNews({ loading: false, items: payload, error: null })
      } catch (error) {
        setNews({ loading: false, items: [], error: 'news_failed' })
      }
    }

    loadContent()
    loadWeather()
    loadNews()
    fetch('/api/posts')
      .then((response) => response.json())
      .then((payload) =>
        setPosts(
          Array.isArray(payload)
            ? payload.filter((post) => !isLegacyDemoPost(post)).map(normalizePostMedia)
            : [],
        ),
      )
      .catch(() => setPosts([]))
    fetch('/api/ads')
      .then((response) => response.json())
      .then((payload) => setAdsData(payload))
      .catch(() => setAdsData([]))
    return () => window.removeEventListener('gh-auth-changed', syncUser)
  }, [])

  useEffect(() => {
    if (!isUserMenuOpen) return undefined
    const handleClickOutside = (event) => {
      if (!userMenuRef.current?.contains(event.target)) {
        setIsUserMenuOpen(false)
      }
    }
    window.addEventListener('mousedown', handleClickOutside)
    return () => window.removeEventListener('mousedown', handleClickOutside)
  }, [isUserMenuOpen])

  useEffect(() => {
    if (!gjilanFacts.length) return undefined
    setFactIndex((prev) => (prev >= gjilanFacts.length ? 0 : prev))
    return undefined
  }, [gjilanFacts.length])

  useEffect(() => {
    if (gjilanFacts.length <= 1) return undefined
    const timeout = setTimeout(() => {
      setFactIndex((prev) => (prev + 1) % gjilanFacts.length)
    }, 6000)
    return () => clearTimeout(timeout)
  }, [factIndex, gjilanFacts.length])

  useEffect(() => {
    const interval = setInterval(() => {
      fetch('/api/content')
        .then((response) => response.json())
        .then((payload) =>
          setContent({ loading: false, data: payload, error: null }),
        )
        .catch(() => null)
      fetch('/api/posts')
        .then((response) => response.json())
        .then((payload) =>
          setPosts(
            Array.isArray(payload)
              ? payload.filter((post) => !isLegacyDemoPost(post)).map(normalizePostMedia)
              : [],
          ),
        )
        .catch(() => null)
      fetch('/api/ads')
        .then((response) => response.json())
        .then((payload) => setAdsData(payload))
        .catch(() => null)
    }, 15000)
    return () => clearInterval(interval)
  }, [])

  const filteredHelpMapLocations = useMemo(() => {
    const normalizedQuery = helpMapQuery.trim().toLowerCase()
    if (!normalizedQuery) return defaultHelpMapLocations

    return helpMapLocations
      .map((place) => {
        const haystack = `${place.name} ${place.query}`.toLowerCase()
        const name = place.name.toLowerCase()
        let score = Number.POSITIVE_INFINITY

        if (name === normalizedQuery) score = 0
        else if (name.startsWith(normalizedQuery)) score = 1
        else if (name.includes(normalizedQuery)) score = 2
        else if (haystack.includes(normalizedQuery)) score = 3

        return { place, score, length: place.name.length }
      })
      .filter((entry) => Number.isFinite(entry.score))
      .sort((left, right) => {
        if (left.score !== right.score) return left.score - right.score
        if (left.length !== right.length) return left.length - right.length
        return left.place.name.localeCompare(right.place.name)
      })
      .slice(0, 3)
      .map((entry) => entry.place)
  }, [helpMapQuery])

  const recentPosts = useMemo(
    () => (posts.length ? posts.slice(0, 3) : fallbackRecentPosts),
    [posts],
  )

  const featuredAds = useMemo(() => buildWeightedFeaturedAds(adsData), [adsData])
  const marqueeAds = useMemo(
    () => [...featuredAds, ...featuredAds].map((ad, index) => ({ ...ad, marqueeKey: `${ad.rotationKey}-${index}` })),
    [featuredAds],
  )

  const navigate = useNavigate()

  const applyCategoryFilters = () => {
    setCategoryFilters(draftCategoryFilters)
    setIsAdvancedFiltersOpen(false)
    requestAnimationFrame(() => {
      resultsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  const resetCategoryFilters = () => {
    setCategoryFilters(defaultCategoryFilters)
    setDraftCategoryFilters(defaultCategoryFilters)
  }

  const updateDraftCategoryFilters = (updater) => {
    setDraftCategoryFilters((prev) => (typeof updater === 'function' ? updater(prev) : updater))
  }

  const applyShortcutFilters = (updater) => {
    setDraftCategoryFilters((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater
      setCategoryFilters(next)
      return next
    })
  }

  const hasPendingFilterChanges =
    JSON.stringify(draftCategoryFilters) !== JSON.stringify(categoryFilters)
  const hasAppliedFilters = hasActiveCategoryFilters(categoryFilters)

  useEffect(() => {
    setDraftCategoryFilters(categoryFilters)
  }, [categoryFilters])

  useEffect(() => {
    setIsAdvancedFiltersOpen(false)
  }, [activeCategory])

  useEffect(() => {
    if (!focusMode) {
      setIsAdvancedFiltersOpen(false)
    }
  }, [focusMode])

  useEffect(() => {
    if (!isAdvancedFiltersOpen) return undefined

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsAdvancedFiltersOpen(false)
        setDraftCategoryFilters(categoryFilters)
      }
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [categoryFilters, isAdvancedFiltersOpen])

  useEffect(() => {
    document.body.style.overflow =
      isAdvancedFiltersOpen || selectedPost || galleryImages.length ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [galleryImages.length, isAdvancedFiltersOpen, selectedPost])

  const currentFilters = isAdvancedFiltersOpen ? draftCategoryFilters : categoryFilters

  const marketplaceQuickFilters = [
    {
      key: 'low',
      label: 'Me te lirat',
      active: currentFilters.marketplaceSort === 'low',
      onClick: () =>
        applyShortcutFilters((prev) => ({
          ...prev,
          marketplaceSort: prev.marketplaceSort === 'low' ? 'recent' : 'low',
        })),
    },
    {
      key: 'today',
      label: 'Te rejat sot',
      active: currentFilters.marketplaceFreshness === 'today',
      onClick: () =>
        applyShortcutFilters((prev) => ({
          ...prev,
          marketplaceFreshness: prev.marketplaceFreshness === 'today' ? 'all' : 'today',
      })),
    },
  ]

  return (
    <div className="relative overflow-hidden bg-slate-50 text-slate-950 dark:bg-[#030712] dark:text-white">
      <div className="absolute inset-0 grid-sheen opacity-60" />
      <div className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-sky-400/20 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-leaf-500/15 blur-3xl" />

      <div className="landing-shell relative mx-auto flex min-h-screen max-w-6xl flex-col px-4 pb-12 pt-6 antialiased sm:px-6 sm:pb-16 sm:pt-8">
        <header className="landing-header sticky top-4 z-40 flex flex-col gap-3 rounded-[2.5rem] border border-white/60 bg-transparent px-4 py-3 backdrop-blur-xl sm:px-5 dark:border-white/10 lg:flex-row lg:items-center lg:justify-between">
          <button
            type="button"
            onClick={() => {
              setFocusMode(false)
              setActiveCategory('')
              navigate('/')
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="landing-brand flex min-w-0 items-center gap-3 text-left"
          >
            <span className="landing-brand__mark flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white text-lg font-bold tracking-[0.18em] text-slate-950 shadow-sm dark:border-white/10 dark:bg-white/[0.03] dark:text-white dark:shadow-none">
              GH
            </span>
            <div className="min-w-0">
              <p className="landing-brand__title truncate font-display text-lg font-black tracking-tight text-slate-950 dark:text-white">
                GjilanHub
              </p>
              <p className="landing-brand__tag truncate text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Zemra digjitale e qytetit
              </p>
            </div>
          </button>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between lg:flex-1 lg:justify-end">
            <div className="flex justify-start sm:flex-1 sm:justify-center lg:justify-center">
              <ThemeToggle />
            </div>
            <nav className="landing-nav flex flex-wrap items-center gap-3 text-sm text-slate-700 dark:text-slate-300 sm:justify-end sm:gap-4">
            {user ? (
              <>
                {user.role === 'admin' ? (
                  <Link
                    className="admin-entry-link rounded-full border border-sky-400/25 bg-white/70 px-4 py-2.5 font-semibold hover:bg-sky-50"
                    to="/admin"
                  >
                    Paneli Adminit
                  </Link>
                ) : null}
                {user.role !== 'admin' ? (
                  <>
                    <Link
                      className="landing-nav__ghost rounded-full px-2 py-2 font-medium text-slate-600 transition hover:text-indigo-600 dark:text-slate-300"
                      to="/user?tab=posts"
                    >
                      Postimet e mia
                    </Link>
                    <Link
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:scale-105 hover:bg-black dark:border-white/10 dark:bg-slate-950 dark:text-white dark:hover:bg-black"
                      to="/user?tab=new"
                    >
                      <Plus className="h-4 w-4" />
                      Krijo Postim
                    </Link>
                  </>
                ) : null}
                <div className="relative" ref={userMenuRef}>
                  <button
                    type="button"
                    onClick={() => setIsUserMenuOpen((prev) => !prev)}
                    className="landing-profile flex items-center gap-3 rounded-full border border-slate-200 bg-white/90 px-2.5 py-2 pr-4 text-left text-slate-950 shadow-sm transition hover:bg-white dark:border-white/10 dark:bg-white/[0.03] dark:text-white dark:shadow-none"
                  >
                    <div className="relative shrink-0">
                      <UserAvatar user={user} size="sm" />
                      <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-indigo-600 dark:border-[#020617]" aria-hidden="true" />
                    </div>
                    <div className="hidden sm:block">
                      <p className="text-sm font-medium leading-none">
                        {user.firstName}
                      </p>
                      <p className="mt-1 text-[11px] leading-none text-slate-500">
                        {user.role === 'admin'
                          ? 'Admin'
                          : user.emailVerified
                            ? 'Aktiv'
                            : 'Ne pritje'}
                      </p>
                    </div>
                  </button>
                  {isUserMenuOpen ? (
                    <div className="absolute right-0 top-[calc(100%+0.75rem)] z-30 min-w-[220px] overflow-hidden rounded-3xl border border-ink-800/10 bg-white shadow-card">
                      <div className="flex items-center gap-3 border-b border-ink-800/10 px-4 py-4">
                        <UserAvatar user={user} size="md" />
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-ink-900">
                            {user.firstName} {user.lastName}
                          </p>
                          <p className="truncate text-xs text-ink-700">{user.email}</p>
                        </div>
                      </div>
                      <div className="grid p-2 text-sm text-ink-900">
                        {user.role === 'admin' ? (
                          <Link
                            to="/admin"
                            className="rounded-2xl px-3 py-2 font-semibold text-sky-600 hover:bg-sky-50"
                            onClick={() => setIsUserMenuOpen(false)}
                          >
                            Paneli Adminit
                          </Link>
                        ) : null}
                        <Link
                          to="/user?tab=profile"
                          className="rounded-2xl px-3 py-2 hover:bg-mist-50"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          Profili im
                        </Link>
                        {user.role !== 'admin' ? (
                          <>
                            <Link
                              to="/user?tab=posts"
                              className="rounded-2xl px-3 py-2 hover:bg-mist-50"
                              onClick={() => setIsUserMenuOpen(false)}
                            >
                              Postimet e mia
                            </Link>
                            <Link
                              to="/user?tab=new"
                              className="rounded-2xl px-3 py-2 hover:bg-mist-50"
                              onClick={() => setIsUserMenuOpen(false)}
                            >
                              Krijo nje postim
                            </Link>
                          </>
                        ) : null}
                        <button
                          type="button"
                          className="rounded-2xl px-3 py-2 text-left text-red-600 hover:bg-red-50"
                          onClick={() => {
                            clearStoredAuth()
                            setUser(null)
                            setIsUserMenuOpen(false)
                          }}
                        >
                          Dil
                        </button>
                      </div>
                    </div>
                  ) : null}
                </div>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-full px-2 py-2 font-medium text-slate-600 transition hover:text-indigo-600"
                >
                  Kycu
                </Link>
                <Link
                  to="/signup"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(15,23,42,0.18)] transition hover:scale-105 hover:bg-black dark:border-white/10 dark:bg-slate-950 dark:text-white dark:hover:bg-black"
                >
                  <Plus className="h-4 w-4" />
                  Krijo Postim
                </Link>
              </>
            )}
            </nav>
          </div>
        </header>

        <div className="mt-12">
          <PartnerLogoMarquee />
        </div>

        <section className="mt-12">
          <div className="category-shell">
            <div className="category-shell__label">
              <span className="category-shell__eyebrow">City Hub</span>
              <p className="category-shell__title">Eksploro ritmin e qytetit ne nje rrjedhe te vetme</p>
            </div>
            <div className="category-shell__actions overflow-x-auto scrollbar-hide">
              <div className="category-shell__chips flex min-w-max flex-nowrap gap-3">
                {topCategories.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    data-force-dark-button={category.id === activeCategory ? 'true' : undefined}
                    onClick={() => {
                      setActiveCategory(category.id)
                      setFocusMode(true)
                    }}
                    style={
                      category.id === activeCategory
                        ? {
                            background: 'linear-gradient(135deg, #2563eb, #4f46e5)',
                            color: '#ffffff',
                            borderColor: 'rgba(96,165,250,0.55)',
                            boxShadow: '0 0 0 1px rgba(147,197,253,0.18), 0 16px 32px rgba(37,99,235,0.32)',
                          }
                        : undefined
                    }
                    className={`inline-flex shrink-0 items-center gap-2.5 rounded-full border px-3 py-1.5 text-sm font-semibold tracking-tight transition ${
                      category.id === activeCategory
                        ? '!text-white hover:brightness-110 dark:!text-white'
                        : 'border-slate-200 bg-white text-slate-600 shadow-sm hover:border-slate-300 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:shadow-none'
                    }`}
                  >
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full border ${
                        category.id === activeCategory
                          ? 'border-white/20 bg-white/14 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]'
                          : 'border-current/10 bg-slate-50 text-indigo-600 dark:bg-white/5'
                      }`}
                      aria-hidden="true"
                    >
                      <CategoryIcon name={category.icon} />
                    </span>
                    <span>{category.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {!focusMode && (
          <section className="city-pulse-section mt-6">
            <div className="city-pulse-shell rounded-[2.5rem] border border-slate-100 bg-white p-10 shadow-sm dark:border-white/10 dark:bg-[#020617] dark:shadow-none">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                Pulsi i qytetit
              </p>
            <h3 className="mt-2 font-display text-2xl font-black text-slate-950 dark:text-white">
              Cfare po ndodh ne Gjilan sot
            </h3>
              <div className="news-hero-grid mt-4 grid items-start gap-4 lg:grid-cols-[360px_minmax(0,1fr)]">
                <div className="city-pulse-weather rounded-2xl border border-ink-800/10 bg-mist-50 p-4 lg:sticky lg:top-6">
                  {weather.loading ? (
                    <p className="mt-3 text-sm text-ink-700">
                      Duke u perditesuar...
                    </p>
                  ) : weather.error ? (
                    <p className="mt-3 text-sm text-ink-700">
                      Moti nuk u gjet.
                    </p>
                  ) : (
                    <WeatherIconCard weather={weather.data} />
                  )}
                </div>
                <div className="city-pulse-news rounded-2xl border border-ink-800/10 bg-mist-50 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-ink-700">
                    Lajme ditore
                  </p>
                  {news.loading ? (
                    <p className="mt-3 text-sm text-ink-700">
                      Duke ngarkuar lajmet...
                    </p>
                  ) : news.error ? (
                    <p className="mt-3 text-sm text-ink-700">
                      Lajmet nuk u gjeten.
                    </p>
                  ) : (
                    <div className="daily-news-list mt-4">
                      {news.items.map((item, index) => {
                        const NewsItemTag = item.url ? 'a' : 'div'

                        return (
                          <NewsItemTag
                            key={`${item.title}-${item.date}`}
                            {...(item.url
                              ? {
                                  href: item.url,
                                  target: '_blank',
                                  rel: 'noreferrer',
                                }
                              : {})}
                            className="daily-news-item group"
                            style={{ animationDelay: `${index * 120}ms` }}
                          >
                            <span className="daily-news-dot" aria-hidden="true" />
                            <div className="min-w-0 flex-1">
                              <p className="daily-news-title">{item.title}</p>
                              <p className="daily-news-date">{item.date}</p>
                            </div>
                            <span className="daily-news-arrow" aria-hidden="true">
                              →
                            </span>
                          </NewsItemTag>
                        )
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {focusMode ? (
          <section ref={resultsSectionRef} className="mt-8">
            <div className="category-filter-shell">
              <div className="category-filter-toolbar">
                <div>
                  <p className="category-filter-panel__eyebrow">
                    Quick filters per {activeMeta?.label || 'kategorine'}
                  </p>
                  <h3 className="category-filter-panel__title">
                    Zgjidh shpejt ate qe te intereson
                  </h3>
                </div>
                <div className="category-filter-toolbar__actions">
                  {hasAppliedFilters ? (
                    <button
                      type="button"
                      className="category-filter-panel__reset"
                      onClick={resetCategoryFilters}
                    >
                      Pastro filtrat
                    </button>
                  ) : null}
                  <button
                    type="button"
                    data-force-dark-button="true"
                    style={{
                      backgroundColor: '#0f172a',
                      color: '#ffffff',
                      borderColor: 'rgba(255,255,255,0.1)',
                    }}
                    className="rounded-full !border-slate-950 !bg-slate-950 px-6 py-3 text-sm font-semibold !text-white shadow-sm transition hover:!bg-black dark:!border-white/10 dark:!bg-slate-950 dark:!text-white"
                    onClick={() => setIsAdvancedFiltersOpen(true)}
                  >
                    Filtra te avancuar
                  </button>
                </div>
              </div>

              {(activeMeta?.id === 'blej' || activeMeta?.id === 'shes') && (
                <div className="category-quick-filters" aria-label="Quick filters marketplace">
                  {marketplaceQuickFilters.map((filter) => (
                    <button
                      key={filter.key}
                      type="button"
                      className={`filter-chip filter-chip--quick ${
                        filter.active ? 'filter-chip--active' : ''
                      }`}
                      onClick={filter.onClick}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              )}

              {(activeMeta?.id === 'komunale' || activeMeta?.id === 'ankesa') && (
                <div className="category-quick-filters" aria-label="Quick filters ankesa">
                  {[
                    {
                      key: 'pending',
                      label: 'Ne pritje',
                      active: currentFilters.civicStatus === 'E hapur',
                      onClick: () =>
                        applyShortcutFilters((prev) => ({
                          ...prev,
                          civicStatus: prev.civicStatus === 'E hapur' ? 'all' : 'E hapur',
                        })),
                    },
                    {
                      key: 'progress',
                      label: 'Ne proces',
                      active: currentFilters.civicStatus === 'Ne proces',
                      onClick: () =>
                        applyShortcutFilters((prev) => ({
                          ...prev,
                          civicStatus: prev.civicStatus === 'Ne proces' ? 'all' : 'Ne proces',
                        })),
                    },
                    {
                      key: 'nearby',
                      label: 'Lagjja ime',
                      active: currentFilters.civicLocation === activeUserCity,
                      onClick: () =>
                        applyShortcutFilters((prev) => ({
                          ...prev,
                          civicLocation: prev.civicLocation === activeUserCity ? '' : activeUserCity,
                        })),
                    },
                  ].map((filter) => (
                    <button
                      key={filter.key}
                      type="button"
                      className={`filter-chip filter-chip--quick ${
                        filter.active ? 'filter-chip--active' : ''
                      }`}
                      onClick={filter.onClick}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              )}

              {activeMeta?.id === 'evente' && (
                <div className="category-quick-filters" aria-label="Quick filters evente">
                  {[
                    {
                      key: 'today',
                      label: 'Sot',
                      active: currentFilters.eventDate === 'today',
                      onClick: () =>
                        applyShortcutFilters((prev) => ({
                          ...prev,
                          eventDate: prev.eventDate === 'today' ? 'all' : 'today',
                        })),
                    },
                    {
                      key: 'weekend',
                      label: 'Kete fundjave',
                      active: currentFilters.eventDate === 'weekend',
                      onClick: () =>
                        applyShortcutFilters((prev) => ({
                          ...prev,
                          eventDate: prev.eventDate === 'weekend' ? 'all' : 'weekend',
                        })),
                    },
                    {
                      key: 'music',
                      label: 'Muzike',
                      active: currentFilters.eventType === 'Muzike',
                      onClick: () =>
                        applyShortcutFilters((prev) => ({
                          ...prev,
                          eventType: prev.eventType === 'Muzike' ? 'all' : 'Muzike',
                        })),
                    },
                  ].map((filter) => (
                    <button
                      key={filter.key}
                      type="button"
                      className={`filter-chip filter-chip--quick ${
                        filter.active ? 'filter-chip--active' : ''
                      }`}
                      onClick={filter.onClick}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              )}

              {activeMeta?.id === 'humanitare' && (
                <div className="category-quick-filters" aria-label="Quick filters humanitare">
                  {[
                    {
                      key: 'urgent',
                      label: 'Urgjente',
                      active: currentFilters.charityUrgency === 'High',
                      onClick: () =>
                        applyShortcutFilters((prev) => ({
                          ...prev,
                          charityUrgency: prev.charityUrgency === 'High' ? 'all' : 'High',
                        })),
                    },
                    {
                      key: 'food',
                      label: 'Ushqim',
                      active: currentFilters.charityAidType === 'Ushqim',
                      onClick: () =>
                        applyShortcutFilters((prev) => ({
                          ...prev,
                          charityAidType: prev.charityAidType === 'Ushqim' ? 'all' : 'Ushqim',
                        })),
                    },
                    {
                      key: 'money',
                      label: 'Para',
                      active: currentFilters.charityAidType === 'Para',
                      onClick: () =>
                        applyShortcutFilters((prev) => ({
                          ...prev,
                          charityAidType: prev.charityAidType === 'Para' ? 'all' : 'Para',
                        })),
                    },
                  ].map((filter) => (
                    <button
                      key={filter.key}
                      type="button"
                      className={`filter-chip filter-chip--quick ${
                        filter.active ? 'filter-chip--active' : ''
                      }`}
                      onClick={filter.onClick}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              )}

              {activeMeta?.id === 'shpallje' && (
                <div className="category-quick-filters" aria-label="Quick filters shpallje">
                  {announcementSectors.map((sector) => {
                    const isActive = currentFilters.announcementSector === sector
                    return (
                      <button
                        key={sector}
                        type="button"
                        className={`filter-chip filter-chip--quick ${
                          isActive ? 'filter-chip--active' : ''
                        }`}
                        onClick={() =>
                          applyShortcutFilters((prev) => ({
                            ...prev,
                            announcementSector:
                              prev.announcementSector === sector ? 'all' : sector,
                          }))
                        }
                      >
                        {sector}
                      </button>
                    )
                  })}
                </div>
              )}

              <div className="category-filter-panel__footer">
                <span className="category-filter-panel__results">
                  {filteredPosts.length} rezultate
                </span>
                <button
                  type="button"
                  className="category-filter-panel__mobile-button"
                  onClick={() => setIsAdvancedFiltersOpen(true)}
                >
                  Hap filtrat
                </button>
              </div>
            </div>

            <div
              className={`category-filter-drawer ${
                isAdvancedFiltersOpen ? 'category-filter-drawer--open' : ''
              }`}
              aria-hidden={!isAdvancedFiltersOpen}
            >
              <button
                type="button"
                className="category-filter-drawer__backdrop"
                aria-label="Mbyll filtrat"
                onClick={() => {
                  setIsAdvancedFiltersOpen(false)
                  setDraftCategoryFilters(categoryFilters)
                }}
              />
              <div className="category-filter-panel category-filter-drawer__panel">
                <div className="category-filter-panel__header">
                  <div>
                    <p className="category-filter-panel__eyebrow">
                      Filtra te avancuar per {activeMeta?.label || 'kategorine'}
                    </p>
                    <h3 className="category-filter-panel__title">
                      Qartesi maksimale per cdo perdorues
                    </h3>
                  </div>
                  <button
                    type="button"
                    className="category-filter-panel__reset"
                    onClick={resetCategoryFilters}
                  >
                    Pastro
                  </button>
                </div>

              {(activeMeta?.id === 'blej' || activeMeta?.id === 'shes') && (
                <>
                  <div className="category-filter-panel__groups">
                    <div className="filter-group">
                      <span className="filter-group__label">Cmimi</span>
                      <div className="filter-group__chips">
                        {[
                          ['all', 'Te gjitha'],
                          ['under-10', '<10€'],
                          ['10-50', '10-50€'],
                          ['50-plus', '50€+'],
                          ['high', 'Me te shtrenjtat'],
                        ].map(([value, label]) => (
                          <button
                            key={value}
                            type="button"
                            className={`filter-chip ${
                              (value === 'high'
                                ? draftCategoryFilters.marketplaceSort === 'high'
                                : draftCategoryFilters.marketplacePriceRange === value)
                                ? 'filter-chip--active'
                                : ''
                            }`}
                            onClick={() =>
                              updateDraftCategoryFilters((prev) =>
                                value === 'high'
                                  ? {
                                      ...prev,
                                      marketplaceSort:
                                        prev.marketplaceSort === 'high' ? 'recent' : 'high',
                                    }
                                  : {
                                      ...prev,
                                      marketplacePriceRange:
                                        prev.marketplacePriceRange === value ? 'all' : value,
                                    },
                              )
                            }
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="filter-group">
                      <span className="filter-group__label">Nen-kategoria</span>
                      <div className="filter-group__chips">
                        {['all', 'Makina', 'Teknologji', 'Shtepi', 'Te tjera'].map((value) => (
                          <button
                            key={value}
                            type="button"
                            className={`filter-chip ${
                              draftCategoryFilters.marketplaceSubcategory === value
                                ? 'filter-chip--active'
                                : ''
                            }`}
                            onClick={() =>
                              updateDraftCategoryFilters((prev) => ({
                                ...prev,
                                marketplaceSubcategory:
                                  prev.marketplaceSubcategory === value ? 'all' : value,
                              }))
                            }
                          >
                            {value === 'all' ? 'Te gjitha' : value}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="filter-group">
                      <span className="filter-group__label">Qyteti</span>
                      <div className="filter-group__chips">
                        {['all', ...requestCityOptions].map((value) => (
                          <button
                            key={value}
                            type="button"
                            className={`filter-chip ${
                              (value === 'all'
                                ? !draftCategoryFilters.marketplaceCity
                                : draftCategoryFilters.marketplaceCity === value)
                                ? 'filter-chip--active'
                                : ''
                            }`}
                            onClick={() =>
                              updateDraftCategoryFilters((prev) => ({
                                ...prev,
                                marketplaceCity: value === 'all' ? '' : value,
                              }))
                            }
                          >
                            {value === 'all' ? 'Te gjitha qytetet' : value}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}

              {activeMeta?.id === 'kerkoj' && (
                <>
                  <div className="category-filter-panel__groups">
                    <div className="filter-group">
                      <span className="filter-group__label">Mosha</span>
                      <div className="filter-group__chips">
                        {[
                          ['all', 'Te gjitha'],
                          ['18-24', '18-24'],
                          ['25-34', '25-34'],
                          ['35-plus', '35+'],
                        ].map(([value, label]) => (
                          <button
                            key={value}
                            type="button"
                            className={`filter-chip ${
                              draftCategoryFilters.requestAgeRange === value
                                ? 'filter-chip--active'
                                : ''
                            }`}
                            onClick={() =>
                              updateDraftCategoryFilters((prev) => ({
                                ...prev,
                                requestAgeRange:
                                  prev.requestAgeRange === value ? 'all' : value,
                              }))
                            }
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="filter-group">
                      <span className="filter-group__label">Eksperienca</span>
                      <div className="filter-group__chips">
                        {[
                          ['all', 'Te gjitha'],
                          ['0-1', '0-1 vite'],
                          ['2-4', '2-4 vite'],
                          ['5-plus', '5+ vite'],
                        ].map(([value, label]) => (
                          <button
                            key={value}
                            type="button"
                            className={`filter-chip ${
                              draftCategoryFilters.requestExperienceRange === value
                                ? 'filter-chip--active'
                                : ''
                            }`}
                            onClick={() =>
                              updateDraftCategoryFilters((prev) => ({
                                ...prev,
                                requestExperienceRange:
                                  prev.requestExperienceRange === value ? 'all' : value,
                              }))
                            }
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="filter-group">
                      <span className="filter-group__label">Disponueshmeria</span>
                      <div className="filter-group__chips">
                        {[
                          ['all', 'Te gjitha'],
                          ['Full-time', 'Full-time'],
                          ['Part-time', 'Part-time'],
                          ['Night', 'Night shift'],
                        ].map(([value, label]) => (
                          <button
                            key={value}
                            type="button"
                            className={`filter-chip ${
                              draftCategoryFilters.requestAvailability === value
                                ? 'filter-chip--active'
                                : ''
                            }`}
                            onClick={() =>
                              updateDraftCategoryFilters((prev) => ({
                                ...prev,
                                requestAvailability:
                                  prev.requestAvailability === value ? 'all' : value,
                              }))
                            }
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="filter-group">
                      <span className="filter-group__label">Aftesite</span>
                      <div className="filter-group__chips">
                        {['all', ...activeRequestSkills].map((value) => (
                          <button
                            key={value}
                            type="button"
                            className={`filter-chip ${
                              draftCategoryFilters.requestSkill === value
                                ? 'filter-chip--active'
                                : ''
                            }`}
                            onClick={() =>
                              updateDraftCategoryFilters((prev) => ({
                                ...prev,
                                requestSkill: prev.requestSkill === value ? 'all' : value,
                              }))
                            }
                          >
                            {value === 'all' ? 'Te gjitha aftesite' : value}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="filter-group">
                      <span className="filter-group__label">Qyteti</span>
                      <div className="filter-group__chips">
                        {['all', ...requestCityOptions].map((value) => (
                          <button
                            key={value}
                            type="button"
                            className={`filter-chip ${
                              (value === 'all'
                                ? !draftCategoryFilters.requestCity
                                : draftCategoryFilters.requestCity === value)
                                ? 'filter-chip--active'
                                : ''
                            }`}
                            onClick={() =>
                              updateDraftCategoryFilters((prev) => ({
                                ...prev,
                                requestCity: value === 'all' ? '' : value,
                              }))
                            }
                          >
                            {value === 'all' ? 'Te gjitha qytetet' : value}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}

              {(activeMeta?.id === 'komunale' || activeMeta?.id === 'ankesa') && (
                <>
                  <div className="category-filter-panel__groups">
                    <div className="filter-group">
                      <span className="filter-group__label">Statusi</span>
                      <div className="filter-group__chips">
                        {['all', 'E hapur', 'Ne proces', 'E zgjidhur'].map((status) => (
                          <button
                            key={status}
                            type="button"
                            className={`filter-chip ${
                              draftCategoryFilters.civicStatus === status ? 'filter-chip--active' : ''
                            }`}
                            onClick={() =>
                              updateDraftCategoryFilters((prev) => ({
                                ...prev,
                                civicStatus: prev.civicStatus === status ? 'all' : status,
                              }))
                            }
                          >
                            {status === 'all'
                              ? 'Te gjitha'
                              : status}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="filter-group">
                      <span className="filter-group__label">Urgjenca</span>
                      <div className="filter-group__chips">
                        {['all', 'High', 'Medium', 'Low'].map((value) => (
                          <button
                            key={value}
                            type="button"
                            className={`filter-chip ${
                              draftCategoryFilters.civicUrgency === value ? 'filter-chip--active' : ''
                            }`}
                            onClick={() =>
                              updateDraftCategoryFilters((prev) => ({
                                ...prev,
                                civicUrgency: prev.civicUrgency === value ? 'all' : value,
                              }))
                            }
                          >
                            {value === 'all' ? 'Te gjitha' : value}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="filter-group">
                      <span className="filter-group__label">Lagjja / Lokacioni</span>
                      <div className="filter-group__chips">
                        {['all', ...activeCategoryLocations].map((value) => (
                          <button
                            key={value}
                            type="button"
                            className={`filter-chip ${
                              (value === 'all'
                                ? !draftCategoryFilters.civicLocation
                                : draftCategoryFilters.civicLocation === value)
                                ? 'filter-chip--active'
                                : ''
                            }`}
                            onClick={() =>
                              updateDraftCategoryFilters((prev) => ({
                                ...prev,
                                civicLocation: value === 'all' ? '' : value,
                              }))
                            }
                          >
                            {value === 'all' ? 'Te gjitha zonat' : value}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}

              {activeMeta?.id === 'evente' && (
                <>
                  <div className="category-filter-panel__groups">
                    <div className="filter-group">
                      <span className="filter-group__label">Data</span>
                      <div className="filter-group__chips">
                        {[
                          ['all', 'Te gjitha datat'],
                          ['today', 'Sot'],
                          ['weekend', 'Kete fundjave'],
                          ['next-7', '7 ditet'],
                          ['next-month', 'Muajin tjeter'],
                        ].map(([value, label]) => (
                          <button
                            key={value}
                            type="button"
                            className={`filter-chip ${
                              draftCategoryFilters.eventDate === value ? 'filter-chip--active' : ''
                            }`}
                            onClick={() =>
                              updateDraftCategoryFilters((prev) => ({
                                ...prev,
                                eventDate: prev.eventDate === value ? 'all' : value,
                              }))
                            }
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="filter-group">
                      <span className="filter-group__label">Lloji i eventit</span>
                      <div className="filter-group__chips">
                        {['all', 'Kulture', 'Sport', 'Muzike'].map((value) => (
                          <button
                            key={value}
                            type="button"
                            className={`filter-chip ${
                              draftCategoryFilters.eventType === value ? 'filter-chip--active' : ''
                            }`}
                            onClick={() =>
                              updateDraftCategoryFilters((prev) => ({
                                ...prev,
                                eventType: prev.eventType === value ? 'all' : value,
                              }))
                            }
                          >
                            {value === 'all' ? 'Te gjitha llojet' : value}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}

              {activeMeta?.id === 'humanitare' && (
                <>
                  <div className="category-filter-panel__groups">
                    <div className="filter-group">
                      <span className="filter-group__label">Lloji i ndihmes</span>
                      <div className="filter-group__chips">
                        {['all', 'Para', 'Ushqim', 'Veshmbathje'].map((value) => (
                          <button
                            key={value}
                            type="button"
                            className={`filter-chip ${
                              draftCategoryFilters.charityAidType === value ? 'filter-chip--active' : ''
                            }`}
                            onClick={() =>
                              updateDraftCategoryFilters((prev) => ({
                                ...prev,
                                charityAidType: prev.charityAidType === value ? 'all' : value,
                              }))
                            }
                          >
                            {value === 'all' ? 'Te gjitha' : value}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="filter-group">
                      <span className="filter-group__label">Urgjenca</span>
                      <div className="filter-group__chips">
                        {['all', 'High', 'Medium', 'Low'].map((value) => (
                          <button
                            key={value}
                            type="button"
                            className={`filter-chip ${
                              draftCategoryFilters.charityUrgency === value ? 'filter-chip--active' : ''
                            }`}
                            onClick={() =>
                              updateDraftCategoryFilters((prev) => ({
                                ...prev,
                                charityUrgency: prev.charityUrgency === value ? 'all' : value,
                              }))
                            }
                          >
                            {value === 'all' ? 'Te gjitha' : value}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}

              {activeMeta?.id === 'shpallje' && (
                <>
                  <div className="category-filter-panel__groups">
                    <div className="filter-group">
                      <span className="filter-group__label">Sektori</span>
                      <div className="filter-group__chips">
                        {['all', ...announcementSectors].map((value) => (
                          <button
                            key={value}
                            type="button"
                            className={`filter-chip ${
                              draftCategoryFilters.announcementSector === value
                                ? 'filter-chip--active'
                                : ''
                            }`}
                            onClick={() =>
                              updateDraftCategoryFilters((prev) => ({
                                ...prev,
                                announcementSector:
                                  prev.announcementSector === value ? 'all' : value,
                              }))
                            }
                          >
                            {value === 'all' ? 'Te gjithe sektoret' : value}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="filter-group">
                      <span className="filter-group__label">Lloji i punes</span>
                      <div className="filter-group__chips">
                        {['all', 'Full-time', 'Part-time', 'Night'].map((value) => (
                          <button
                            key={value}
                            type="button"
                            className={`filter-chip ${
                              draftCategoryFilters.announcementWorkType === value
                                ? 'filter-chip--active'
                                : ''
                            }`}
                            onClick={() =>
                              updateDraftCategoryFilters((prev) => ({
                                ...prev,
                                announcementWorkType:
                                  prev.announcementWorkType === value ? 'all' : value,
                              }))
                            }
                          >
                            {value === 'all'
                              ? 'Te gjitha oraret'
                              : value === 'Night'
                                ? 'Night shift'
                                : value}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}

              <div className="category-filter-panel__footer">
                <span className="category-filter-panel__results">
                  {isAdvancedFiltersOpen
                    ? `${previewFilteredPosts.length} rezultate ne preview`
                    : hasPendingFilterChanges
                      ? 'Ke ndryshime te pa-aplikuara'
                      : `${filteredPosts.length} rezultate`}
                </span>
                <div className="category-filter-panel__actions">
                  <button
                    type="button"
                    className="category-filter-panel__secondary"
                    onClick={() => {
                      setIsAdvancedFiltersOpen(false)
                      setDraftCategoryFilters(categoryFilters)
                    }}
                  >
                    Mbyll
                  </button>
                  <button
                    type="button"
                    className="category-filter-panel__apply"
                    onClick={applyCategoryFilters}
                  >
                    Apliko filtrat
                  </button>
                </div>
              </div>
            </div>
            </div>

            {filteredPosts.length ? (
              <>
                <div
                  className={`category-results category-results--${
                    categoryDesignMap[activeMeta?.id] || 'marketplace'
                  }`}
                >
                  {visiblePosts.map((post) => (
                    <CategoryDrivenCard
                      key={post._id || post.title}
                      post={post}
                      activeMeta={activeMeta}
                      onOpen={setSelectedPost}
                    />
                  ))}
                </div>
                <Pagination
                  currentPage={currentPage}
                  totalItems={filteredPosts.length}
                  itemsPerPage={ITEMS_PER_PAGE}
                  onPageChange={(page) => {
                    setCurrentPage(page)
                    requestAnimationFrame(() => {
                      resultsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                    })
                  }}
                />
              </>
            ) : (
              <div className="rounded-2xl border border-ink-800/10 bg-white/80 p-6 text-sm text-ink-700">
                Nuk ka postime per kete kategori ende.
              </div>
            )}
          </section>
        ) : null}

        {selectedPost ? (
          <div className="post-modal-overlay fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-3 sm:items-center sm:p-6">
            <div className="post-modal max-h-[90vh] w-full max-w-6xl overflow-auto rounded-[2.5rem] bg-white p-4 shadow-2xl sm:p-6">
              {(() => {
                const isMarketplacePost = ['blej', 'shes'].includes(
                  normalizeUiText(selectedPost.category),
                )
                const isRequestPost = normalizeUiText(selectedPost.category) === 'kerkoj'
                const isAnnouncementPost = normalizeUiText(selectedPost.category) === 'shpallje'
                const isEventPost = normalizeUiText(selectedPost.category) === 'evente'
                const effectivePost = isAnnouncementPost
                  ? enrichAnnouncementPost(selectedPost)
                  : selectedPost
                const socialLinks = getMarketplaceSocialLinks(effectivePost)
                const channelLinks = getMarketplaceChannelLinks(effectivePost)
                const phoneLink = String(effectivePost.contactPhone || '').trim()
                const requestProfile = isRequestPost ? parseRequestProfile(selectedPost) : null
                const eventProfile = isEventPost ? parseEventProfile(selectedPost) : null
                const eventType = isEventPost ? getEventTypeMeta(eventProfile?.type) : null
                const eventDate = isEventPost ? getEventDateValue(selectedPost) : null
                const eventCalendarHref = isEventPost
                  ? buildGoogleCalendarUrl(selectedPost, eventProfile)
                  : ''
                const eventShareUrl = isEventPost
                  ? `${window.location.origin}/?category=evente&post=${encodeURIComponent(
                      String(selectedPost._id || selectedPost.title || 'event'),
                    )}`
                  : ''
                const isInterestedInEvent = isEventPost
                  ? eventInterests.includes(String(selectedPost._id || selectedPost.title || ''))
                  : false
                const eventOrganizerInitials = isEventPost
                  ? String(eventProfile?.organizer || 'EV')
                      .split(' ')
                      .slice(0, 2)
                      .map((part) => part.charAt(0))
                      .join('')
                      .toUpperCase()
                  : ''
                const eventHeroImage = isEventPost
                  ? String(
                      selectedPost?.image ||
                        selectedPost?.coverImage ||
                        selectedPost?.heroImage ||
                        'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1600&q=80',
                    ).trim()
                  : ''
                const eventLogistics = isEventPost
                  ? [
                      {
                        key: 'date',
                        label: 'Date',
                        value: eventDate
                          ? `${new Intl.DateTimeFormat('en-GB', {
                              day: '2-digit',
                              month: 'short',
                            }).format(eventDate)} • ${eventProfile?.time || '19:00'}`
                          : `09 May • ${eventProfile?.time || '19:00'}`,
                        icon: Calendar,
                        toneClass: 'text-slate-900',
                      },
                      {
                        key: 'entry',
                        label: 'Hyrja',
                        value: eventProfile?.entry || 'Falas',
                        icon: Ticket,
                        toneClass: 'text-emerald-600',
                      },
                      {
                        key: 'location',
                        label: 'Lokacioni',
                        value: eventProfile?.location || effectivePost.location || 'Gjilan',
                        icon: MapPin,
                        toneClass: 'text-slate-900',
                      },
                      {
                        key: 'audience',
                        label: 'Audience',
                        value: eventProfile?.audience || 'Te gjithe',
                        icon: Users,
                        toneClass: 'text-slate-900',
                      },
                    ]
                  : []
                const announcementProfile = isAnnouncementPost
                  ? parseAnnouncementProfile(effectivePost)
                  : null
                const announcementSector = isAnnouncementPost
                  ? getAnnouncementSectorMeta(announcementProfile?.sector)
                  : null
                const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `${effectivePost.location || 'Gjilan'}, Kosovo`,
                )}`
                const announcementLinkedIn = socialLinks.find(
                  (link) => link.id === 'website' && link.href.includes('linkedin.com'),
                )
                const announcementSocialIcons = socialLinks.filter(
                  (link) =>
                    link.id === 'facebook' ||
                    link.id === 'instagram' ||
                    (link.id === 'website' && !link.href.includes('linkedin.com')),
                )
                const requestSkills = requestProfile
                  ? splitProfileList(requestProfile.skills)
                  : []
                const requestSoftSkills = requestProfile
                  ? splitProfileList(requestProfile.strengths)
                  : []
                const requestLanguages = requestProfile
                  ? splitProfileList(requestProfile.languages)
                  : []
                const requestAvailabilityItems = splitProfileList(
                  requestProfile?.availability || 'Full-time, Part-time',
                )
                const requestAvailabilityText = requestAvailabilityItems.length
                  ? requestAvailabilityItems.join(', ')
                  : 'Full-time, Part-time'
                const requestCvHref = String(
                  selectedPost?.cvUrl || selectedPost?.resumeUrl || selectedPost?.documentUrl || '',
                ).trim()
                const requestAvatar = String(
                  requestProfile?.lookingFor || selectedPost.title || 'KP',
                )
                  .split(' ')
                  .slice(0, 2)
                  .map((part) => part.charAt(0))
                  .join('')
                  .toUpperCase()
                const marketplaceImages = Array.isArray(selectedPost.images)
                  ? selectedPost.images.filter(Boolean)
                  : []
                const safeGalleryIndex = marketplaceImages.length
                  ? Math.min(galleryIndex, marketplaceImages.length - 1)
                  : 0
                const detailViewCount =
                  Number(selectedPost.views) ||
                  120 +
                    String(selectedPost._id || selectedPost.title || '').replace(/\D/g, '').length * 7 +
                    String(selectedPost.title || '').trim().length
                const detailCategory =
                  String(selectedPost.marketplaceCategory || '').trim() ||
                  detectMarketplaceSubcategory(selectedPost)
                const detailCondition =
                  String(selectedPost.itemCondition || '').trim() ||
                  getMarketplaceCondition(selectedPost)
                const isSavedPost = savedPostIds.includes(
                  String(selectedPost._id || selectedPost.title || ''),
                )
                return (
                  <>
              {isMarketplacePost || isRequestPost ? null : !isAnnouncementPost && !isEventPost ? (
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-ink-700">
                      {selectedPost.category}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-ink-900">
                      {selectedPost.title}
                    </h3>
                    <p className="text-sm text-ink-700">
                      {selectedPost.location}
                    </p>
                  </div>
                  <button
                    className="rounded-full border border-ink-800/20 px-3 py-1 text-xs text-ink-700"
                    onClick={() => setSelectedPost(null)}
                  >
                    Mbyll
                  </button>
                </div>
              ) : !isMarketplacePost && !isRequestPost ? (
                <div className="flex justify-end">
                  <button
                    className="rounded-full border border-ink-800/20 px-3 py-1 text-xs text-ink-700"
                    onClick={() => setSelectedPost(null)}
                  >
                    Mbyll
                  </button>
                </div>
              ) : null}
              {!isMarketplacePost && !isRequestPost && !isAnnouncementPost && !isEventPost && selectedPost.price ? (
                <p className="mt-3 text-lg font-semibold text-ink-900">
                  {selectedPost.price} €
                </p>
              ) : null}
              {isRequestPost ? (
                <div className="candidate-detail-modal group relative mt-3 rounded-[3rem] bg-white p-6 [font-family:Inter,sans-serif] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:p-12">
                  <button
                    type="button"
                    onClick={() => setSelectedPost(null)}
                    className="absolute right-6 top-6 inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400 opacity-0 transition duration-200 hover:bg-slate-50 hover:text-slate-700 group-hover:opacity-100 focus:opacity-100"
                    aria-label="Mbyll"
                  >
                    <X className="h-4.5 w-4.5" strokeWidth={2.2} />
                  </button>

                  <div className="grid gap-10 lg:grid-cols-[0.3fr_0.7fr]">
                    <aside className="candidate-detail-sidebar border-b border-slate-100 bg-slate-50/50 pb-8 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-10">
                      <div className="flex items-center gap-5">
                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-2xl font-extrabold text-slate-950">
                          {requestAvatar || 'KP'}
                        </div>
                        <div className="min-w-0">
                        <div className="flex items-center gap-2">
                            <p className="candidate-detail-sidebar-title text-[1.3rem] font-extrabold text-slate-950">
                              {requestAvatar || 'KP'}
                            </p>
                            <ShieldCheck className="candidate-detail-sidebar-accent h-4.5 w-4.5 text-indigo-600" strokeWidth={2.1} />
                          </div>
                          <p className="candidate-detail-sidebar-copy mt-2 text-sm font-medium text-slate-500">
                            Kandidat i verifikuar
                          </p>
                        </div>
                      </div>

                      <div className="mt-10">
                        <h3 className="candidate-detail-kicker border-b border-slate-100 pb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-600">
                          Detajet teknike
                        </h3>
                        <div className="mt-5 space-y-4">
                          <div className="candidate-detail-copy flex items-start gap-3 text-sm font-light text-slate-500">
                            <GraduationCap className="candidate-detail-icon mt-0.5 h-4 w-4 text-slate-400" strokeWidth={1.8} />
                            <p className="leading-6">
                              <span className="font-medium text-slate-700">Shkollimi:</span>{' '}
                              {requestProfile?.education || 'Nuk eshte specifikuar'}
                            </p>
                          </div>
                          <div className="candidate-detail-copy flex items-start gap-3 text-sm font-light text-slate-500">
                            <Briefcase className="candidate-detail-icon mt-0.5 h-4 w-4 text-slate-400" strokeWidth={1.8} />
                            <p className="leading-6">
                              <span className="font-medium text-slate-700">Patenta:</span>{' '}
                              {requestProfile?.drivingLicense || 'Nuk eshte specifikuar'}
                            </p>
                          </div>
                          <div className="candidate-detail-copy flex items-start gap-3 text-sm font-light text-slate-500">
                            <Globe className="candidate-detail-icon mt-0.5 h-4 w-4 text-slate-400" strokeWidth={1.8} />
                            <p className="leading-6">
                              <span className="font-medium text-slate-700">Gjuhët:</span>{' '}
                              {requestLanguages.length
                                ? requestLanguages.join(', ')
                                : 'Nuk jane specifikuar'}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-10 border-t border-slate-100 pt-8">
                        <h3 className="candidate-detail-kicker border-b border-slate-100 pb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-600">
                          Dokumentet
                        </h3>
                        {requestCvHref ? (
                          <a
                            href={requestCvHref}
                            target="_blank"
                            rel="noreferrer"
                            className="candidate-detail-document mt-4 inline-flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 transition hover:border-slate-300 hover:bg-slate-50 hover:shadow-sm"
                          >
                            <span className="inline-flex items-center gap-2">
                              <FileText className="h-4 w-4 text-slate-500" strokeWidth={1.9} />
                              Shkarko CV (PDF)
                            </span>
                            <Download className="h-4 w-4 text-slate-500" strokeWidth={1.9} />
                          </a>
                        ) : (
                          <p className="candidate-detail-copy mt-4 text-sm text-slate-500">
                            Nuk ka dokument të bashkëngjitur
                          </p>
                        )}
                      </div>
                    </aside>

                    <div className="min-w-0">
                      <div className="border-b border-slate-100 pb-8">
                        <div className="flex flex-wrap items-center gap-3">
                          <h2 className="candidate-detail-title text-4xl font-black leading-tight tracking-[-0.05em] text-slate-950">
                            {requestProfile?.lookingFor || selectedPost.title}
                          </h2>
                          <ShieldCheck className="candidate-detail-sidebar-accent h-5 w-5 text-indigo-600" strokeWidth={2.1} />
                        </div>
                        <div className="candidate-detail-copy mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-500">
                          {requestProfile?.age ? <span>{requestProfile.age} vjeç</span> : null}
                          {requestProfile?.age && requestProfile?.experienceYears ? (
                            <span className="h-1 w-1 rounded-full bg-slate-300" />
                          ) : null}
                          {requestProfile?.experienceYears ? (
                            <span>{requestProfile.experienceYears} përvojë</span>
                          ) : null}
                          {(requestProfile?.age || requestProfile?.experienceYears) && selectedPost.location ? (
                            <span className="h-1 w-1 rounded-full bg-slate-300" />
                          ) : null}
                          <span>{selectedPost.location || 'Gjilan'}</span>
                          {selectedPost.location && requestProfile?.education ? (
                            <span className="h-1 w-1 rounded-full bg-slate-300" />
                          ) : null}
                          {requestProfile?.education ? <span>{requestProfile.education}</span> : null}
                        </div>
                      </div>

                      <div className="space-y-10 pt-8">
                        <section>
                          <div className="border-b border-slate-100 pb-3">
                            <h3 className="candidate-detail-kicker text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-600">
                              Gatshëm për
                            </h3>
                          </div>
                          <div className="mt-4 flex items-center gap-3 text-sm text-slate-600">
                            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                            <span>
                              Gatshëm për:{' '}
                              <span className="font-medium text-slate-900">{requestAvailabilityText}</span>
                            </span>
                          </div>
                        </section>

                        <section>
                          <div className="border-b border-slate-100 pb-3">
                            <h3 className="candidate-detail-kicker text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-600">
                              Rreth meje
                            </h3>
                          </div>
                          <p className="candidate-detail-body mt-4 max-w-3xl text-[1rem] leading-8 text-slate-900">
                            {requestProfile?.details || 'Nuk ka pershkrim shtese.'}
                          </p>
                        </section>

                        <section>
                          <div className="border-b border-slate-100 pb-3">
                            <h3 className="candidate-detail-kicker text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-600">
                              Aftësitë
                            </h3>
                          </div>
                          <div className="mt-4 flex flex-wrap gap-2.5">
                            {requestSkills.length ? (
                              requestSkills.map((skill) => (
                                <span
                                  key={skill}
                                  className="candidate-detail-skill inline-flex items-center rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700"
                                >
                                  {skill}
                                </span>
                              ))
                            ) : (
                              <span className="text-sm text-slate-500">Nuk ka aftesi te listuara.</span>
                            )}
                            {requestSoftSkills.length
                              ? requestSoftSkills.map((skill) => (
                                  <span
                                    key={skill}
                                  className="candidate-detail-skill inline-flex items-center rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700"
                                  >
                                    {skill}
                                  </span>
                                ))
                              : null}
                          </div>
                        </section>

                        <section className="grid gap-8 border-t border-slate-100 pt-8 md:grid-cols-2">
                          <div>
                            <h3 className="candidate-detail-kicker flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-600">
                              <GraduationCap className="candidate-detail-icon h-4 w-4 text-slate-400" strokeWidth={1.9} />
                              Shkollimi
                            </h3>
                            <p className="candidate-detail-body mt-4 text-[1rem] leading-8 text-slate-900">
                              {requestProfile?.education || 'Nuk eshte specifikuar'}
                            </p>
                          </div>
                          <div>
                            <h3 className="candidate-detail-kicker flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-600">
                              <Globe className="candidate-detail-icon h-4 w-4 text-slate-400" strokeWidth={1.9} />
                              Gjuhet
                            </h3>
                            <p className="candidate-detail-body mt-4 text-[1rem] leading-8 text-slate-900">
                              {requestLanguages.length
                                ? requestLanguages.join(', ')
                                : 'Nuk jane specifikuar'}
                            </p>
                          </div>
                        </section>
                      </div>
                    </div>
                  </div>

                  <div className="mt-10 border-t border-slate-100 py-6">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-3">
                        {phoneLink ? (
                          <a
                            href={`tel:${phoneLink}`}
                            className="candidate-detail-call inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-2.5 text-sm font-semibold text-white transition duration-200 hover:scale-[1.02] hover:opacity-90"
                          >
                            <Phone size={18} strokeWidth={2} />
                            Thirr
                          </a>
                        ) : null}
                        {channelLinks.find((entry) => entry.id === 'whatsapp') ? (
                          <a
                            href={channelLinks.find((entry) => entry.id === 'whatsapp')?.href}
                            target="_blank"
                            rel="noreferrer"
                            className="candidate-detail-action-icon candidate-detail-action-icon--whatsapp inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition duration-200 hover:scale-105 hover:border-emerald-200 hover:text-emerald-700"
                            aria-label="WhatsApp"
                          >
                            <MessageCircle size={18} strokeWidth={2} />
                          </a>
                        ) : null}
                        {channelLinks.find((entry) => entry.id === 'viber') ? (
                          <a
                            href={channelLinks.find((entry) => entry.id === 'viber')?.href}
                            target="_blank"
                            rel="noreferrer"
                            className="candidate-detail-action-icon candidate-detail-action-icon--viber inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition duration-200 hover:scale-105 hover:border-violet-200 hover:text-violet-700"
                            aria-label="Viber"
                          >
                            <MessageSquare size={18} strokeWidth={2} />
                          </a>
                        ) : null}
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
                        {socialLinks.map((link) => (
                          <a
                            key={link.id}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className="candidate-detail-social inline-flex h-9 w-9 items-center justify-center text-slate-400 transition duration-200 hover:scale-105 hover:opacity-80 hover:text-slate-700"
                            aria-label={link.label}
                            title={link.label}
                          >
                            <SocialGlyph
                              kind={
                                link.id === 'facebook'
                                  ? 'facebook'
                                  : link.id === 'instagram'
                                    ? 'instagram'
                                  : link.id === 'website'
                                    ? 'website'
                                    : 'linkedin'
                              }
                            />
                          </a>
                        ))}
                        <button
                          type="button"
                          onClick={() => {
                            fetch('/api/reports', {
                              method: 'POST',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({
                                postId: selectedPost._id,
                                reason: 'Raportim nga useri',
                              }),
                            })
                          }}
                          className="candidate-detail-report inline-flex items-center gap-1.5 whitespace-nowrap text-[11px] font-medium text-slate-400 transition duration-200 hover:scale-[1.02] hover:text-slate-600"
                        >
                          <Flag size={18} strokeWidth={2} />
                          Raporto
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : isAnnouncementPost ? (
                <div className="mt-4">
                  <div className="rounded-[3rem] border border-slate-200/80 bg-white p-10 shadow-[0_30px_80px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-[#030712] dark:shadow-[0_40px_120px_rgba(2,6,23,0.45)]">
                    <div className="flex flex-wrap items-start justify-between gap-5">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex items-center rounded-full border border-indigo-200 bg-transparent px-3.5 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-indigo-600 dark:border-indigo-400/30 dark:text-indigo-400">
                            {announcementSector?.label || 'Biznes'}
                          </span>
                          <span className="inline-flex items-center rounded-full border border-indigo-200 bg-transparent px-3.5 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-indigo-600 dark:border-indigo-400/30 dark:text-indigo-400">
                            {announcementProfile?.status || 'Active'}
                          </span>
                        </div>
                        <h2 className="mt-5 text-3xl font-black tracking-tighter text-slate-950 dark:text-white">
                          {selectedPost.title}
                        </h2>
                        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-indigo-600">
                          <span className="inline-flex items-center gap-2">
                            <MapPin className="h-4 w-4" strokeWidth={1.9} />
                            {effectivePost.location || 'Qendra, Gjilan'}
                          </span>
                          <a
                            href={mapHref}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 transition hover:text-indigo-700"
                          >
                            <MapPinned className="h-4 w-4" strokeWidth={1.9} />
                            Shiko në hartë
                          </a>
                        </div>
                        <p className="mt-4 text-base font-semibold text-slate-700 dark:text-slate-300">
                          {announcementProfile?.employer || 'Biznes lokal'}
                        </p>
                      </div>
                    </div>

                    <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,0.7fr)_minmax(320px,0.3fr)]">
                      <div className="space-y-8">
                        <section>
                          <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
                            Rreth Punës
                          </h3>
                          <p className="mt-4 max-w-4xl text-[1.03rem] leading-relaxed text-slate-700 dark:text-slate-300">
                            {announcementProfile?.about || selectedPost.content}
                          </p>
                        </section>

                        <section>
                          <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
                            Kërkesat
                          </h3>
                          <div className="mt-5 space-y-4">
                            {(announcementProfile?.requirements?.length
                              ? announcementProfile.requirements
                              : ['Përvojë sipas pozitës', 'Komunikim i mirë', 'Gatishmëri për punë']
                            ).map((item) => (
                              <div key={item} className="flex items-start gap-3.5 text-[0.98rem] text-slate-700 dark:text-slate-300">
                                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-600 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300">
                                  <Check className="h-4 w-4" strokeWidth={2.4} />
                                </span>
                                <span className="leading-relaxed">{item}</span>
                              </div>
                            ))}
                          </div>
                        </section>
                      </div>

                      <aside className="rounded-3xl bg-slate-50 p-10 dark:bg-white/5">
                        <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
                          Info të Shpejta
                        </h3>
                        <div className="mt-6 space-y-4">
                          {[
                            {
                              key: 'age',
                              label: 'Mosha',
                              value: announcementProfile?.agePreferred || '18+',
                              icon: User,
                            },
                            {
                              key: 'education',
                              label: 'Shkollimi',
                              value: announcementProfile?.education || 'I mesëm',
                              icon: GraduationCap,
                            },
                            {
                              key: 'languages',
                              label: 'Gjuhët',
                              value: announcementProfile?.languages?.length
                                ? announcementProfile.languages.join(', ')
                                : 'Shqip',
                              icon: Globe,
                            },
                            {
                              key: 'salary',
                              label: 'Paga',
                              value: announcementProfile?.salary || 'Me marrëveshje',
                              icon: Banknote,
                            },
                            {
                              key: 'schedule',
                              label: 'Orari',
                              value: announcementProfile?.workType || 'Full-time',
                              icon: Clock3,
                            },
                          ].map(({ key, label, value, icon: Icon }) => (
                            <div
                              key={key}
                              className="flex items-start gap-3.5"
                            >
                              <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                                <Icon className="h-4 w-4" strokeWidth={1.9} />
                              </div>
                              <div className="min-w-0">
                                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
                                  {label}
                                </p>
                                <p className="mt-1.5 text-[1rem] font-semibold text-slate-900 dark:text-white">{value}</p>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="mt-8">
                          <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
                            Kontakti
                          </h3>
                          <div className="mt-4 space-y-3">
                            {phoneLink ? (
                              <a
                                href={`tel:${phoneLink}`}
                                className="inline-flex min-h-[3.6rem] w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-black dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
                              >
                                <Phone className="h-4.5 w-4.5" strokeWidth={2.1} />
                                Telefono Tani
                              </a>
                            ) : null}
                            {channelLinks.find((entry) => entry.id === 'whatsapp') ? (
                              <a
                                href={channelLinks.find((entry) => entry.id === 'whatsapp')?.href}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex min-h-[3.6rem] w-full items-center justify-center gap-2 rounded-full bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-600 transition hover:bg-emerald-100"
                              >
                                <MessageCircle className="h-4.5 w-4.5" strokeWidth={2.1} />
                                WhatsApp
                              </a>
                            ) : null}
                            {phoneLink ? <p className="pt-1 text-sm font-medium text-slate-700 dark:text-slate-300">{phoneLink}</p> : null}
                          </div>
                        </div>

                        {announcementSocialIcons.length || announcementLinkedIn ? (
                          <div className="mt-8">
                            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
                              Rrjete Sociale
                            </h3>
                            <div className="mt-4 flex flex-wrap gap-3">
                              {[...(announcementLinkedIn ? [announcementLinkedIn] : []), ...announcementSocialIcons].map((link) => (
                                <a
                                  key={`${link.id}-${link.href}`}
                                  href={link.href}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:border-slate-300 hover:text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                                  aria-label={link.label}
                                  title={link.label}
                                >
                                  <SocialGlyph
                                    kind={
                                      link.id === 'facebook'
                                        ? 'facebook'
                                        : link.id === 'instagram'
                                          ? 'instagram'
                                          : link.id === 'website'
                                            ? 'website'
                                            : 'linkedin'
                                    }
                                  />
                                </a>
                              ))}
                            </div>
                          </div>
                        ) : null}
                      </aside>
                    </div>
                  </div>
                </div>
              ) : isEventPost ? (
                <div className="mt-4">
                  <div className="[font-family:Inter,sans-serif] overflow-hidden rounded-[2.5rem] border border-slate-100 bg-white shadow-2xl dark:border-white/10 dark:bg-[#030712] dark:shadow-[0_40px_120px_rgba(2,6,23,0.5)]">
                    <div className="relative min-h-[350px] overflow-hidden">
                      <img
                        src={eventHeroImage}
                        alt={selectedPost.title}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.06)_0%,rgba(255,255,255,0.16)_22%,rgba(255,255,255,0.82)_100%)] dark:bg-[linear-gradient(180deg,rgba(2,6,23,0.24)_0%,rgba(2,6,23,0.56)_36%,rgba(2,6,23,0.96)_100%)]" />
                      <div className="absolute inset-x-0 bottom-0 p-10 pt-24">
                        <div className="max-w-4xl">
                          <div className="mt-2 flex min-h-[88px] items-center gap-3 pl-[8.5rem]">
                            <span className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/60 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-900 backdrop-blur-md dark:border-white/20 dark:bg-black/25 dark:text-white/88">
                              <span>{eventType?.icon || '✦'}</span>
                              #{eventType?.label || 'Event'}
                            </span>
                            <span className="inline-flex rounded-full border border-white/50 bg-white/60 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-900 backdrop-blur-md dark:border-white/20 dark:bg-black/25 dark:text-white/88">
                              {eventProfile?.entry || 'Falas'}
                            </span>
                          </div>
                          <h2 className="mt-8 max-w-3xl text-4xl font-black leading-tight tracking-tighter text-slate-950 dark:text-white [text-shadow:0_10px_30px_rgba(2,6,23,0.18)] dark:[text-shadow:0_14px_34px_rgba(2,6,23,0.55)] sm:text-[2.9rem] sm:leading-[1.02]">
                            {selectedPost.title}
                          </h2>
                          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-slate-700 dark:text-white">
                            <span className="inline-flex items-center gap-2 rounded-full border border-white/55 bg-white/70 px-4 py-2 text-slate-900 backdrop-blur-md dark:border-white/15 dark:bg-black/35 dark:text-white">
                              <Clock3 className="h-4 w-4" strokeWidth={1.7} />
                              {eventProfile?.time || '19:00'}
                            </span>
                            <span className="inline-flex items-center gap-2 rounded-full border border-white/55 bg-white/70 px-4 py-2 text-slate-900 backdrop-blur-md dark:border-white/15 dark:bg-black/35 dark:text-white">
                              <MapPin className="h-4 w-4" strokeWidth={1.7} />
                              {eventProfile?.location || effectivePost.location || 'Gjilan'}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="absolute left-6 top-6 rounded-[1.9rem] border border-white/20 bg-white/10 px-6 py-5 text-center text-slate-950 shadow-[0_24px_60px_rgba(15,23,42,0.18)] backdrop-blur-md dark:text-white dark:shadow-[0_24px_60px_rgba(2,6,23,0.38)]">
                        <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-rose-500">
                          {eventDate
                            ? new Intl.DateTimeFormat('en-GB', { month: 'short' })
                                .format(eventDate)
                                .toUpperCase()
                            : 'MAY'}
                        </p>
                        <p className="mt-2 text-[3rem] font-black leading-none tracking-tighter text-slate-950 dark:text-white">
                          {eventDate
                            ? new Intl.DateTimeFormat('en-GB', { day: '2-digit' }).format(eventDate)
                            : '09'}
                        </p>
                      </div>
                    </div>

                    <div className="grid gap-8 p-10 lg:grid-cols-[minmax(0,1.18fr)_minmax(320px,0.82fr)]">
                      <motion.div
                        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -44, y: 14 }}
                        animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0, y: 0 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
                        className="rounded-[2.5rem] border border-slate-200/80 bg-slate-50/90 p-10 backdrop-blur-md dark:border-white/10 dark:bg-white/5"
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex h-14 w-14 items-center justify-center rounded-[1.35rem] border border-slate-200 bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(241,245,249,0.9))] text-base font-black text-slate-950 shadow-[0_12px_32px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] dark:text-white dark:shadow-[0_12px_32px_rgba(2,6,23,0.24)]">
                            {eventOrganizerInitials || 'EV'}
                          </div>
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-[0.34em] text-indigo-600 dark:text-indigo-400">
                              Organizuar nga
                            </p>
                            <p className="mt-2 text-lg font-semibold tracking-tight text-slate-950 dark:text-white">
                              {eventProfile?.organizer || 'Komuna e Gjilanit'}
                            </p>
                          </div>
                        </div>

                        <div className="mt-8 border-t border-slate-200/80 pt-8 dark:border-white/5">
                          <p className="text-[11px] font-bold uppercase tracking-[0.34em] text-indigo-600 dark:text-indigo-400">
                            Rreth Eventit
                          </p>
                          <p className="mt-4 max-w-3xl text-[1rem] leading-8 text-slate-700 dark:text-slate-300">
                            {eventProfile?.about || selectedPost.content}
                          </p>
                        </div>

                        <div className="mt-8 border-t border-slate-200/80 pt-8 dark:border-white/5">
                          <p className="text-[11px] font-bold uppercase tracking-[0.34em] text-indigo-600 dark:text-indigo-400">
                            Audience
                          </p>
                          <p className="mt-4 max-w-3xl text-[1rem] leading-8 text-slate-700 dark:text-slate-300">
                            {eventProfile?.whoShouldAttend ||
                              'Event i hapur per qytetaret, familjaret dhe pjesemarresit e interesuar.'}
                          </p>
                        </div>
                      </motion.div>

                      <motion.aside
                        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 44, y: -10 }}
                        animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0, y: 0 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.62, ease: [0.16, 1, 0.3, 1] }}
                        className="rounded-[2.5rem] bg-white p-10 text-slate-900 shadow-2xl dark:bg-[#06101f] dark:text-slate-200"
                      >
                        <p className="text-[11px] font-bold uppercase tracking-[0.34em] text-indigo-600 dark:text-indigo-400">
                          Event Logistics
                        </p>

                        <div className="mt-6 grid gap-4 sm:grid-cols-2">
                          {eventLogistics.map((item) => {
                            const Icon = item.icon

                            return (
                              <div
                                key={item.key}
                                className="rounded-[1.75rem] bg-slate-50 p-6 dark:border dark:border-white/10 dark:bg-white/5"
                              >
                                <div className="flex items-start gap-4">
                                  <div className="mt-0.5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-500 shadow-sm dark:bg-white/5 dark:text-slate-300 dark:shadow-none">
                                    <Icon className="h-4.5 w-4.5" strokeWidth={1.65} />
                                  </div>
                                  <div className="min-w-0">
                                    <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-slate-400 dark:text-slate-500">
                                      {item.label}
                                    </p>
                                    <p className={`mt-2 text-[1.05rem] font-bold leading-7 ${item.toneClass} dark:text-white`}>
                                      {item.value}
                                    </p>
                                    {item.key === 'location' ? (
                                      <a
                                        href={mapHref}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 transition hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
                                      >
                                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                                        Me trego rrugen
                                      </a>
                                    ) : null}
                                  </div>
                                </div>
                              </div>
                            )
                          })}
                        </div>

                        <div className="mt-6 grid gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              toggleEventInterest(String(selectedPost._id || selectedPost.title || ''))
                            }
                            className="inline-flex items-center justify-center gap-2 rounded-[1.35rem] bg-slate-950 px-5 py-4 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(15,23,42,0.22)] transition duration-200 hover:-translate-y-0.5 hover:bg-black dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
                          >
                            <Check className="h-4.5 w-4.5" strokeWidth={2.1} />
                            {isInterestedInEvent ? 'Rezervuar / Do te shkoj' : 'Rezervo / Do te shkoj'}
                          </button>
                          <a
                            href={eventCalendarHref}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-transparent px-6 py-3 text-sm font-semibold text-indigo-600 transition duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-indigo-50 dark:border-white/10 dark:text-white dark:hover:border-white/20 dark:hover:bg-white/5"
                          >
                            <Plus className="h-4.5 w-4.5" strokeWidth={2.1} />
                            Me kujto
                          </a>
                        </div>

                        {eventActionMessage ? (
                          <p className="mt-4 text-sm font-medium text-slate-600 dark:text-slate-400">{eventActionMessage}</p>
                        ) : null}

                        <div className="mt-8 border-t border-slate-200 pt-6 dark:border-white/10">
                          <div className="flex items-center gap-3">
                            {[
                              { id: 'facebook', channel: 'facebook', icon: <SocialGlyph kind="facebook" className="h-[15px] w-[15px]" /> },
                              { id: 'instagram', channel: 'copy', icon: <SocialGlyph kind="instagram" className="h-[15px] w-[15px]" /> },
                              { id: 'whatsapp', channel: 'whatsapp', icon: <MessageCircle className="h-[15px] w-[15px]" strokeWidth={1.9} /> },
                            ].map((item) => (
                              <button
                                key={item.id}
                                type="button"
                                aria-label={item.id}
                                onClick={() =>
                                  handleEventShare({
                                    channel: item.channel,
                                    post: selectedPost,
                                    eventProfile,
                                    url: eventShareUrl,
                                  })
                                }
                                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition duration-200 hover:-translate-y-0.5 hover:bg-slate-200 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10"
                              >
                                {item.icon}
                              </button>
                            ))}
                          </div>
                        </div>
                      </motion.aside>
                    </div>
                  </div>
                </div>
              ) : null}
              {isMarketplacePost ? (
                <div className="mt-2">
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => setSelectedPost(null)}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:bg-slate-50 hover:text-slate-700"
                      aria-label="Mbyll"
                    >
                      <X className="h-4.5 w-4.5" strokeWidth={2.2} />
                    </button>
                  </div>

                  <div className="mt-2 grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(320px,0.6fr)]">
                    <div className="space-y-6">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="min-w-0">
                          <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.34em] text-slate-600">
                            {String(selectedPost.category || 'Blej').toUpperCase()}
                          </span>
                          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-slate-900 dark:!text-white">
                            {selectedPost.title}
                          </h2>
                          <p className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-slate-500">
                            <MapPin className="h-4 w-4 text-slate-400" strokeWidth={2.1} />
                            {selectedPost.location || 'Gjilan'}
                          </p>
                        </div>
                        {selectedPost.price ? (
                          <div className="shrink-0 text-right">
                            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-indigo-500">
                              Buxheti
                            </p>
                            <p className="mt-2 text-3xl font-extrabold tracking-tight text-indigo-600">
                              {selectedPost.price} €
                            </p>
                          </div>
                        ) : null}
                      </div>

                      {marketplaceImages.length ? (
                        <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-sm">
                          <div className="relative overflow-hidden rounded-[1.75rem] bg-slate-100">
                            <AnimatePresence initial={false} custom={galleryDirection} mode="wait">
                              <motion.button
                                key={marketplaceImages[safeGalleryIndex]}
                                type="button"
                                custom={galleryDirection}
                                onClick={() => {
                                  setGalleryImages(marketplaceImages)
                                  setGalleryIndex(safeGalleryIndex)
                                }}
                                className="block w-full"
                                initial={
                                  prefersReducedMotion
                                    ? { opacity: 1 }
                                    : {
                                        opacity: 0,
                                        x: galleryDirection > 0 ? 36 : -36,
                                      }
                                }
                                animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
                                exit={
                                  prefersReducedMotion
                                    ? { opacity: 0 }
                                    : {
                                        opacity: 0,
                                        x: galleryDirection > 0 ? -36 : 36,
                                      }
                                }
                                transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                              >
                                <img
                                  src={marketplaceImages[safeGalleryIndex]}
                                  alt=""
                                  className="h-[360px] w-full object-cover"
                                />
                              </motion.button>
                            </AnimatePresence>

                            {marketplaceImages.length > 1 ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setGalleryDirection(-1)
                                    setGalleryIndex((prev) =>
                                      prev === 0 ? marketplaceImages.length - 1 : prev - 1,
                                    )
                                  }}
                                  className="absolute left-4 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/88 text-slate-700 shadow-lg backdrop-blur transition hover:bg-white"
                                  aria-label="Foto paraprake"
                                >
                                  <ChevronLeft className="h-5 w-5" strokeWidth={2.2} />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setGalleryDirection(1)
                                    setGalleryIndex((prev) =>
                                      prev === marketplaceImages.length - 1 ? 0 : prev + 1,
                                    )
                                  }}
                                  className="absolute right-4 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/88 text-slate-700 shadow-lg backdrop-blur transition hover:bg-white"
                                  aria-label="Foto tjeter"
                                >
                                  <ChevronRight className="h-5 w-5" strokeWidth={2.2} />
                                </button>
                              </>
                            ) : null}

                            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/16 via-black/4 to-transparent" />
                          </div>

                          {marketplaceImages.length > 1 ? (
                            <div className="mt-4 flex items-center justify-center gap-2">
                              {marketplaceImages.map((img, index) => (
                                <button
                                  key={`${img}-${index}`}
                                  type="button"
                                  onClick={() => {
                                    setGalleryDirection(index > safeGalleryIndex ? 1 : -1)
                                    setGalleryIndex(index)
                                  }}
                                  className={`h-2.5 rounded-full transition ${
                                    index === safeGalleryIndex
                                      ? 'w-8 bg-indigo-600'
                                      : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                                  }`}
                                  aria-label={`Foto ${index + 1}`}
                                />
                              ))}
                            </div>
                          ) : null}
                        </div>
                      ) : (
                        <div className="flex h-[360px] items-center justify-center rounded-[2rem] border border-slate-200 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.95),transparent_30%),linear-gradient(135deg,#f8fafc,#eef2ff)]">
                          <div className="text-center">
                            <CameraOff className="mx-auto h-14 w-14 text-slate-300" strokeWidth={1.8} />
                            <p className="mt-4 text-sm font-semibold text-slate-500">
                              Ky postim nuk permban foto
                            </p>
                          </div>
                        </div>
                      )}

                      <section className="rounded-[2rem] bg-slate-50 p-6">
                        <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                          Pershkrimi i detajuar
                        </h3>
                        <p className="mt-4 text-[1rem] leading-relaxed text-slate-600">
                          {selectedPost.content}
                        </p>
                      </section>
                    </div>

                    <aside className="marketplace-detail-sidebar flex h-full flex-col justify-between rounded-[2rem] border border-white/30 bg-white/5 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl">
                      <div>
                        {selectedPost.price ? (
                          <div className="mb-6">
                            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-slate-400">
                              Cmimi
                            </p>
                            <p className="mt-2 text-4xl font-extrabold tracking-tight text-indigo-500">
                              {selectedPost.price} €
                            </p>
                          </div>
                        ) : null}

                        <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                          Kontaktet
                        </h3>
                        <div className="mt-5 flex flex-wrap gap-3">
                          {phoneLink ? (
                            <a
                              href={`tel:${phoneLink}`}
                              className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                            >
                              <Phone className="h-4 w-4" strokeWidth={2.1} />
                              Thirr
                            </a>
                          ) : null}
                          {channelLinks.find((entry) => entry.id === 'whatsapp') ? (
                            <a
                              href={channelLinks.find((entry) => entry.id === 'whatsapp')?.href}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-2 rounded-2xl bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100"
                            >
                              <MessageCircle className="h-4 w-4" strokeWidth={2.1} />
                              WhatsApp
                            </a>
                          ) : null}
                          {channelLinks.find((entry) => entry.id === 'viber') ? (
                            <a
                              href={channelLinks.find((entry) => entry.id === 'viber')?.href}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-2 rounded-2xl bg-violet-50 px-4 py-2.5 text-sm font-semibold text-violet-700 transition hover:bg-violet-100"
                            >
                              <MessageSquare className="h-4 w-4" strokeWidth={2.1} />
                              Viber
                            </a>
                          ) : null}
                        </div>

                        {!phoneLink && !channelLinks.length ? (
                          <p className="mt-5 text-sm leading-relaxed text-slate-500">
                            Nuk ka lene ende numer ose kanal direkt per kontakt.
                          </p>
                        ) : null}

                        <section className="marketplace-detail-meta-card mt-8 rounded-[1.75rem] bg-white/50 p-4">
                          <h4 className="marketplace-detail-meta-title text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                            Detajet e postimit
                          </h4>
                          <div className="marketplace-detail-meta-list mt-4 space-y-3">
                            <div className="flex items-center gap-3 text-sm text-slate-600">
                              <Clock3 className="marketplace-detail-meta-icon h-4 w-4 text-slate-400" strokeWidth={2.1} />
                              <span>Para {formatRelativePostTime(selectedPost.createdAt)}</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-slate-600">
                              <Eye className="marketplace-detail-meta-icon h-4 w-4 text-slate-400" strokeWidth={2.1} />
                              <span>{detailViewCount} shikime</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-slate-600">
                              <Tag className="marketplace-detail-meta-icon h-4 w-4 text-slate-400" strokeWidth={2.1} />
                              <span>{detailCategory}</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-slate-600">
                              <Check className="marketplace-detail-meta-icon h-4 w-4 text-slate-400" strokeWidth={2.1} />
                              <span>{detailCondition}</span>
                            </div>
                          </div>
                        </section>
                      </div>

                      <div className="mt-8 border-t border-white/40 pt-5">
                        <div className="marketplace-detail-actions mb-5 flex flex-wrap gap-3">
                          <button
                            type="button"
                            onClick={async () => {
                              const shareUrl = `${window.location.origin}/?category=${encodeURIComponent(
                                String(selectedPost.category || ''),
                              )}&post=${encodeURIComponent(String(selectedPost._id || selectedPost.title || 'post'))}`
                              try {
                                if (navigator.share) {
                                  await navigator.share({
                                    title: selectedPost.title,
                                    text: selectedPost.content,
                                    url: shareUrl,
                                  })
                                  return
                                }
                                await navigator.clipboard.writeText(shareUrl)
                              } catch {
                                return null
                              }
                              return null
                            }}
                            className="marketplace-detail-action inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                          >
                            <Share2 className="h-4 w-4" strokeWidth={2.1} />
                            Shperndaj
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setSavedPostIds((prev) => {
                                const id = String(selectedPost._id || selectedPost.title || '')
                                return prev.includes(id)
                                  ? prev.filter((entry) => entry !== id)
                                  : [...prev, id]
                              })
                            }
                            className={`inline-flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-sm font-semibold transition ${
                              isSavedPost
                                ? 'marketplace-detail-action marketplace-detail-action--saved border-rose-200 bg-rose-50 text-rose-600'
                                : 'marketplace-detail-action border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            <Heart
                              className={`h-4 w-4 ${isSavedPost ? 'fill-current' : ''}`}
                              strokeWidth={2.1}
                            />
                            {isSavedPost ? 'Ruajtur' : 'Ruaj'}
                          </button>
                        </div>

                        {socialLinks.length ? (
                          <div className="marketplace-detail-socials flex flex-wrap items-center gap-3">
                            {socialLinks.map((link) => {
                              return (
                                <a
                                  key={link.id}
                                  href={link.href}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="marketplace-detail-social inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-500 transition hover:border-slate-300 hover:bg-white hover:text-slate-700"
                                  aria-label={link.label}
                                  title={link.label}
                                >
                                  <SocialGlyph
                                    kind={
                                      link.id === 'facebook'
                                        ? 'facebook'
                                        : link.id === 'instagram'
                                          ? 'instagram'
                                          : 'website'
                                    }
                                  />
                                </a>
                              )
                            })}
                          </div>
                        ) : (
                          <p className="text-sm text-slate-400">
                            Nuk ka lene rrjete sociale ose website.
                          </p>
                        )}
                      </div>
                    </aside>
                  </div>

                </div>
              ) : (
                <>
                  <div className="mt-4 grid gap-3 md:grid-cols-2">
                    {!isRequestPost && !isAnnouncementPost && !isEventPost && selectedPost.images?.length ? (
                      selectedPost.images.slice(0, 2).map((img, index) => {
                        const remainingCount = selectedPost.images.length - 2
                        const showMoreOverlay = index === 1 && remainingCount > 0
                        return (
                          <button
                            key={img}
                            type="button"
                            onClick={() => setGalleryImages(selectedPost.images || [])}
                            className="relative overflow-hidden rounded-2xl"
                          >
                            <img
                              src={img}
                              alt=""
                              className="h-44 w-full rounded-2xl object-cover transition duration-200 hover:scale-[1.02]"
                            />
                            {showMoreOverlay ? (
                              <div className="absolute inset-0 flex items-center justify-center bg-black/45">
                                <span className="rounded-full bg-white/90 px-5 py-2 text-lg font-semibold text-ink-900">
                                  +{remainingCount}
                                </span>
                              </div>
                            ) : null}
                          </button>
                        )
                      })
                    ) : !isRequestPost && !isAnnouncementPost && !isEventPost ? (
                      <div className="rounded-2xl border border-ink-800/10 bg-mist-50 p-4 text-sm text-ink-700">
                        Pa foto
                      </div>
                    ) : null}
                  </div>
                  {!isRequestPost && !isAnnouncementPost && !isEventPost ? (
                    <p className="mt-4 text-sm text-ink-700">
                      {selectedPost.content}
                    </p>
                  ) : null}
                </>
              )}
                  </>
                )
              })()}
            </div>
          </div>
        ) : null}

        {galleryImages.length ? (
          <div className="gallery-modal-overlay fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-black/70 p-3 backdrop-blur-md sm:items-center sm:p-6">
            <div className="gallery-modal w-full max-w-6xl rounded-[2rem] bg-black/50 p-4 shadow-2xl backdrop-blur-xl sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                    Galeria e fotove
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                    Foto {Math.min(galleryIndex + 1, galleryImages.length)} / {galleryImages.length}
                  </h3>
                </div>
                <button
                  type="button"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/15"
                  onClick={() => {
                    setGalleryImages([])
                    setGalleryIndex(0)
                    setGalleryDirection(0)
                  }}
                  aria-label="Mbyll galerinë"
                >
                  <X className="h-4.5 w-4.5" strokeWidth={2.2} />
                </button>
              </div>

              <div className="mt-5">
                <div className="relative overflow-hidden rounded-[1.75rem] bg-black/40">
                  <AnimatePresence initial={false} custom={galleryDirection} mode="wait">
                    <motion.img
                      key={galleryImages[galleryIndex] || 'gallery-image'}
                      custom={galleryDirection}
                      src={galleryImages[galleryIndex]}
                      alt=""
                      className="max-h-[72vh] w-full object-contain"
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, x: galleryDirection > 0 ? 40 : -40 }
                      }
                      animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, x: galleryDirection > 0 ? -40 : 40 }
                      }
                      transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </AnimatePresence>

                  {galleryImages.length > 1 ? (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setGalleryDirection(-1)
                          setGalleryIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1))
                        }}
                        className="absolute left-4 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/12 text-white backdrop-blur transition hover:bg-white/18"
                        aria-label="Foto paraprake"
                      >
                        <ChevronLeft className="h-5 w-5" strokeWidth={2.2} />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setGalleryDirection(1)
                          setGalleryIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1))
                        }}
                        className="absolute right-4 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/12 text-white backdrop-blur transition hover:bg-white/18"
                        aria-label="Foto tjeter"
                      >
                        <ChevronRight className="h-5 w-5" strokeWidth={2.2} />
                      </button>
                    </>
                  ) : null}
                </div>

                {galleryImages.length > 1 ? (
                  <div className="mt-4 flex items-center justify-center gap-2">
                    {galleryImages.map((img, index) => (
                      <button
                        key={`${img}-${index}`}
                        type="button"
                        onClick={() => {
                          setGalleryDirection(index > galleryIndex ? 1 : -1)
                          setGalleryIndex(index)
                        }}
                        className={`h-2.5 rounded-full transition ${
                          index === galleryIndex
                            ? 'w-8 bg-white'
                            : 'w-2.5 bg-white/35 hover:bg-white/60'
                        }`}
                        aria-label={`Foto ${index + 1}`}
                      />
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        ) : null}

        {!focusMode && (
        <>
        <section className="weekly-weather-section mt-12 overflow-hidden rounded-[2rem] border border-slate-200 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(239,246,255,0.78))] p-6 shadow-sm">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-ink-700">
            Parashikim 7 dite
              </p>
              <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink-900">
            Moti per javen e ardhshme
              </h3>
            </div>
            <div className="weekly-weather-location inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-ink-700 shadow-sm">
              <MapPin className="h-3.5 w-3.5 text-sky-500" strokeWidth={2.2} />
              Gjilan
            </div>
          </div>
          {weather.loading ? (
            <p className="mt-3 text-sm text-ink-700">Duke u perditesuar...</p>
          ) : weather.error ? (
            <p className="mt-3 text-sm text-ink-700">Moti nuk u gjet.</p>
          ) : (
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
              {weather.data.daily.time.map((date, index) => {
                const condition = getWeatherCondition(weather.data.daily.weatherCode[index])
                const { Icon, className } = getWeeklyWeatherIcon(condition)
                const isToday = index === 0

                return (
                  <div
                    key={date}
                    className={`weekly-weather-card rounded-[1.6rem] border px-4 py-4 ${
                      isToday
                        ? 'border-sky-200 bg-sky-50/80 shadow-sm'
                        : 'border-slate-100 bg-white/88'
                    }`}
                  >
                    <div>
                      <p className="text-[0.92rem] font-bold leading-tight text-ink-900">
                        {(() => {
                          const d = new Date(date)
                          const daysSq = [
                            'E Diel',
                            'E Hënë',
                            'E Martë',
                            'E Mërkurë',
                            'E Enjte',
                            'E Premte',
                            'E Shtunë',
                          ]
                          return daysSq[d.getDay()]
                        })()}
                      </p>
                      <p className="mt-1 text-[0.78rem] font-medium text-slate-400">
                        {new Date(date).toLocaleDateString('sq-AL', {
                          day: '2-digit',
                          month: '2-digit',
                        })}
                      </p>
                    </div>

                    <div className="mt-5">
                      <Icon className={`h-8 w-8 ${className}`} strokeWidth={1.9} />
                    </div>

                    <p className="mt-3 min-h-[44px] text-[0.86rem] font-medium leading-5 text-ink-800">
                      {weatherDescriptions[weather.data.daily.weatherCode[index]] || 'Perditesim'}
                    </p>

                    <div className="mt-5 flex items-end justify-between gap-2">
                      <div>
                        <p className="text-[0.64rem] uppercase tracking-[0.14em] text-slate-400">
                          Max
                        </p>
                        <p className="mt-1 text-[1.7rem] font-bold leading-none text-ink-900">
                          {Math.round(weather.data.daily.tempMax[index])}°
                        </p>
                      </div>
                      <p className="text-[0.82rem] font-semibold text-slate-400">
                        Min {Math.round(weather.data.daily.tempMin[index])}°
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </section>

        <section className="mt-8">
          <GjilanInfoSlider
            facts={gjilanFacts}
            activeIndex={factIndex}
            onSelect={setFactIndex}
          />
        </section>

        <section id="features" className="trust-features-section relative mt-24 overflow-hidden rounded-[2.5rem] border border-slate-100 bg-white px-8 py-10 shadow-sm dark:border-white/10 dark:bg-[#020617] dark:shadow-none lg:px-10">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.04)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(circle_at_center,black,transparent_86%)]" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.12),transparent_60%)]" />

          <div className="relative flex flex-wrap items-start justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.34em] text-indigo-600">
                Infrastruktura e besimit
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
                Si hyn ne rrjetin premium te qytetit
              </h2>
            </div>
            <div className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-600 shadow-sm dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:shadow-none">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inset-0 rounded-full bg-indigo-400/20" />
                <span className="relative rounded-full bg-indigo-600 p-[5px]" />
              </span>
              Verifikim, reputacion dhe qartesi ne kohe reale
            </div>
          </div>

          <div className="relative mt-10 grid gap-8 lg:grid-cols-3">
            {steps.map((step) => {
              const Icon = getFeatureStepIcon(step.icon)

              return (
                  <div
                    key={step.index}
                    className="trust-feature-card group relative overflow-hidden rounded-[2.5rem] border border-slate-100 bg-slate-50 p-10 shadow-sm dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none"
                  >
                  <div className="pointer-events-none absolute -right-3 top-0 text-[6.5rem] font-black leading-none tracking-[-0.06em] text-slate-900/[0.06]">
                    {step.index}
                  </div>
                  <div className="relative flex items-start justify-between gap-4">
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-white/90 text-indigo-600 shadow-[0_14px_30px_rgba(99,102,241,0.10)]">
                      <Icon className="h-6 w-6" strokeWidth={2.1} />
                    </div>
                    <span className="rounded-full border border-slate-200 bg-white/90 px-3 py-1 text-xs font-semibold tracking-[0.24em] text-slate-500">
                      {step.index}
                    </span>
                  </div>
                  <div className="relative mt-8">
                    <h3 className="font-display text-[1.9rem] font-bold tracking-tight text-ink-900">
                      {step.title}
                    </h3>
                    <p className="mt-4 max-w-sm text-base leading-8 text-slate-600">
                      {step.detail}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <section className="verified-users-section relative mt-20 h-auto overflow-hidden rounded-[2.5rem] border border-slate-200 bg-slate-50 p-8 dark:border-white/10 dark:bg-[#020617] sm:p-10">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.035)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(circle_at_center,black,transparent_84%)]" />

          <div className="relative flex h-auto flex-col gap-8">
            <div className="verified-users-main rounded-[2.5rem] border border-slate-200 bg-white p-8 dark:border-white/10 dark:bg-[#020617] sm:p-10">
              <p className="text-xs font-medium uppercase tracking-[0.32em] text-slate-600 dark:text-slate-400">
                Verified Users
              </p>
              <h3 className="mt-4 font-display text-4xl font-black tracking-tighter text-ink-900 dark:text-white sm:leading-[1.02]">
                Besimi fillon me profile reale
              </h3>
              <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-[1.05rem]">
                GjilanHub eshte menduar si nje hub urban ku postimet nuk duken te
                shkeputura nga njerezit. Kur nje perdorues verifikohet, komunikimi
                behet me i qarte, bashkepunimi me i lehte dhe vendimmarrja me e
                sigurt.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {[
                [
                  Shield,
                  'Identiteti i konfirmuar',
                  'Shenjat e verifikimit dallojne qarte qytetaret dhe bizneset reale.',
                ],
                [
                  VolumeX,
                  'Pa zhurme',
                  'Postimet me besueshmeri te larte marrin me shume vemendje dhe shume me pak dyshim.',
                ],
                [
                  MousePointerClick,
                  'Kontakt me qellim',
                  'Numrat, linket dhe profili hapen vetem kur perdoruesi vendos te veproje.',
                ],
              ].map(([Icon, title, detail]) => (
                  <div
                    key={title}
                    className="verified-users-mini h-auto rounded-[2.5rem] border border-slate-200 bg-white p-8 dark:border-white/10 dark:bg-white/[0.03]"
                  >
                  <div className="verified-users-mini__icon relative inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-indigo-600 dark:border-white/10 dark:bg-white/[0.06]">
                    <span className="pointer-events-none absolute inset-0 rounded-2xl bg-indigo-500/10 blur-xl" />
                    <Icon className="relative h-5 w-5" strokeWidth={2.1} />
                  </div>
                  <p className="mt-5 font-display text-[1.2rem] font-bold tracking-tight text-ink-900 dark:text-white">
                    {title}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{detail}</p>
                </div>
              ))}
            </div>

            <div className="verified-users-signals relative h-auto overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-b from-slate-900 via-[#050b1c] to-black p-8 dark:from-slate-900 dark:via-[#050b1c] dark:to-black sm:p-10">
              <div className="relative flex h-auto flex-col">
                <div className="flex items-center justify-center gap-4">
                  <span className="h-px flex-1 bg-white/10" />
                  <p className="text-center text-xs uppercase tracking-[0.32em] text-white/55">
                    Trust Signals
                  </p>
                  <span className="h-px flex-1 bg-white/10" />
                </div>

                <div className="mt-5 grid grid-cols-1 gap-6 xl:grid-cols-3">
                  {[
                    [
                      Check,
                      'text-emerald-400',
                      'Verified badge',
                      'Tregon se profili ka kaluar nje hap baze verifikimi te kontrolluar.',
                    ],
                    [
                      Check,
                      'text-emerald-400',
                      'Raportim i sigurt',
                      'Komuniteti mund te sinjalizoje postimet problematike pa friction dhe pa presion.',
                    ],
                    [
                      Star,
                      'text-emerald-400',
                      'Reputacion lokal',
                      'Veprimet e mira ndertojne nje emer qe shihet qarte ne kohe.',
                    ],
                  ].map(([Icon, iconColor, title, detail]) => (
                    <div
                      key={title}
                      className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6"
                    >
                      <div className="flex items-start gap-4">
                        <div className={`relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] ${iconColor}`}>
                          <span className="pointer-events-none absolute inset-0 rounded-2xl bg-current opacity-10 blur-xl" />
                          <Icon className="relative h-5 w-5" strokeWidth={2.1} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-base font-semibold tracking-tight text-white">
                            {title}
                          </p>
                          <p className="mt-2 text-sm leading-7 text-white/72">{detail}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="human"
          className="help-map-section relative mt-16 overflow-hidden rounded-[2.5rem] border border-slate-100 bg-white px-6 py-6 shadow-sm dark:border-white/10 dark:bg-[#020617] dark:shadow-none sm:px-7 sm:py-7"
        >
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.035)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(circle_at_center,black,transparent_84%)]" />

          <div className="relative grid gap-6 lg:grid-cols-[0.92fr_1.08fr] lg:items-stretch">
            <div className="space-y-5 [font-family:Inter,sans-serif]">
              <p className="text-xs uppercase tracking-[0.28em] text-ink-700">
                Kujdesi qytetar
              </p>
              <h2 className="font-display text-[2.6rem] font-bold tracking-tight text-ink-900 sm:text-[3rem] sm:leading-[1.02]">
                Ndihma qe leviz me dignitet dhe transparence
              </h2>
              <p className="max-w-2xl text-[0.98rem] leading-7 text-slate-600">
                Nga ndihmat emergjente te koordinimi vullnetar, platforma e trajton
                humanitaren si infrastrukture qytetare. Harta offline mban pikat kyce te
                ndihmes te gatshme per perdorim edhe kur lidhja me internetin mungon.
              </p>

              <div className="grid gap-3 md:grid-cols-2">
                {[
                  ['Dhurime falas', 'Rroba, ushqim dhe pajisje per familjet ne nevoje.'],
                  ['Trajtime urgjente', 'Mbledhje fondesh dhe koordinim i shpejte per raste mjekesore.'],
                  ['Vullnetare lokale', 'Pika aktive per organizim dhe shperndarje ne terren.'],
                  ['Njoftime emergjente', 'Sinjale te qarta per ndihme, strehim ose furnizim.'],
                ].map(([title, detail]) => (
                  <div
                    key={title}
                    className="help-map-mini rounded-3xl border border-slate-200 bg-white/88 p-3.5 shadow-sm"
                  >
                    <div className="inline-flex items-center gap-3">
                      <div className="help-map-mini__icon inline-flex h-8 w-8 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-indigo-600">
                        <Shield className="h-4 w-4" strokeWidth={2.1} />
                      </div>
                      <p className="font-display text-[1rem] font-bold tracking-tight text-ink-900">
                        {title}
                      </p>
                    </div>
                    <p className="mt-2 text-[0.95rem] leading-[1.65] text-slate-600">{detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <HelpMapOfflineCard />
          </div>
        </section>


        <section className="hero-premium-section mt-16 grid gap-8 antialiased lg:grid-cols-[1.15fr_0.95fr] lg:items-start">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white/90 px-5 py-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.34em] text-ink-900 shadow-sm">
              Modern Premium City Hub
            </div>
            <div className="space-y-4">
              <h2 className="max-w-4xl font-display text-[3.35rem] font-bold tracking-tight leading-[0.93] text-ink-900 sm:text-[4rem] lg:text-[4.55rem]">
                GjilanHub eshte zemra digjitale e qytetit.
              </h2>
              <p className="max-w-2xl text-[1rem] leading-8 text-ink-700">
                Nje platforme e qete, e qarte dhe e besueshme ku qytetaret,
                bizneset dhe organizatoret lokal publikojne, zbulojne dhe
                lidhen pa zhurme.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/user?tab=new"
                className="inline-flex items-center gap-3 rounded-full bg-ink-950 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(15,23,42,0.16)] transition duration-200 hover:scale-105 hover:bg-black"
              >
                <Plus className="h-4.5 w-4.5" strokeWidth={2.4} />
                Krijo Postim
              </Link>
            </div>
            <div className="grid gap-4 md:grid-cols-3 md:auto-rows-fr">
              {highlights.map((item) => {
                const Icon = getHeroHighlightIcon(item.icon)

                return (
                  <div
                    key={`footer-highlight-${item.title}`}
                    className="hero-highlight-card flex h-full flex-col rounded-[2rem] border border-slate-200 bg-slate-50 p-5 shadow-sm"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-white text-indigo-600 shadow-sm">
                      <Icon className="h-4.5 w-4.5" strokeWidth={2.1} />
                    </div>
                    <p className="mt-4 font-display text-[1.2rem] font-bold tracking-tight leading-[1.08] text-ink-900">
                      {item.title}
                    </p>
                    <p className="mt-3 text-[0.92rem] leading-6.5 text-ink-700">
                      {item.detail}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="hero-feed-shell overflow-hidden rounded-[2.5rem] border border-slate-100 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-[#020617] dark:shadow-none">
            <div className="rounded-[1.75rem] bg-[radial-gradient(circle_at_top_right,_rgba(251,191,36,0.22),_transparent_38%)]">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.26em] text-ink-700">
                    City Feed
                  </p>
                  <p className="mt-2 font-display text-[1.8rem] font-bold tracking-tight text-ink-900">
                    Levizjet e fundit ne qytet
                  </p>
                </div>
                <span className="rounded-full bg-ink-950 px-4 py-2 text-sm font-semibold text-white shadow-sm">
                  Aktiv
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {recentPosts.map((post) => {
                  const FeedIcon = getHeroFeedIcon(post.category)

                  return (
                    <button
                      key={post._id || post.title}
                      type="button"
                      onClick={() => {
                        if (!post.isFallback) setSelectedPost(post)
                      }}
                      className="hero-feed-item flex w-full items-start justify-between gap-4 rounded-[1.6rem] border border-slate-200 bg-white/92 px-4 py-4 text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <div className="flex min-w-0 items-start gap-4">
                        <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-indigo-600">
                          <FeedIcon className="h-4.5 w-4.5" strokeWidth={2.1} />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-display text-[1.08rem] font-bold tracking-tight text-ink-900">
                            {post.title || 'Postim i ri'}
                          </p>
                          <p className="mt-1 text-[0.92rem] text-ink-700">
                            Kategori {post.category || 'Te ndryshme'}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 text-[0.95rem] font-semibold text-ink-900">
                        {post.isFallback ? '3 min' : formatRelativePostTime(post.createdAt)}
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="hero-action-card mt-5 rounded-[1.75rem] bg-slate-950 p-5 text-white shadow-sm">
                <p className="text-xs uppercase tracking-[0.24em] text-white/65">
                  Hyr ne veprim
                </p>
                <p className="mt-3 font-display text-[1.7rem] font-bold tracking-tight">
                  Nje qytet me i lidhur fillon ketu
                </p>
                <p className="mt-2.5 text-sm leading-6 text-white/72">
                  Hape nje postim, rikthehu te aktiviteti yt ose ndiq ritmin e
                  dites pa humbur kohe.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link
                    to="/user?tab=new"
                    className="hero-action-primary rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-sm transition hover:scale-[1.02] hover:bg-indigo-50"
                  >
                    Posto
                  </Link>
                  <Link
                    to="/user?tab=posts"
                    className="hero-action-secondary rounded-full border border-white/20 bg-transparent px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Postimet e mija
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="partnership-section mt-20 rounded-[2.5rem] border border-slate-100 bg-white p-10 shadow-sm dark:border-white/10 dark:bg-[#020617] dark:shadow-none">
          <p className="text-[0.68rem] uppercase tracking-[0.34em] text-slate-500">
            Partneritetete
          </p>
          <h3 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink-900">
            Hapesire premium per prezence lokale
          </h3>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-ink-700">
            Nje zone e kuruar per biznese dhe organizata qe duan te jene te
            dukshme ne menyre serioze, pa e prishur eksperiencen e platformes.
          </p>

          <div className="partnership-slot relative mt-6 overflow-hidden rounded-[2.5rem] border border-slate-100 bg-slate-50 p-10 shadow-sm dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
            <div className="pointer-events-none absolute right-8 top-6 inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-slate-500 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.7)]" />
              Limited Slots
            </div>

            <div className="flex min-h-[220px] flex-col items-center justify-center text-center">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-[1.75rem] border border-slate-200 bg-white/90 text-indigo-600 shadow-sm">
                <LayoutDashboard className="h-7 w-7" strokeWidth={2.1} />
              </div>
              <a
                href="/advertise"
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center rounded-full border border-white/10 bg-slate-800 px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:scale-[1.02] hover:bg-slate-700 dark:border-white/10 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
              >
                Reklamo këtu!
              </a>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                {['Mujore', '6 Mujorshe', 'Vjetore'].map((plan) => (
                  <span
                    key={plan}
                    className="rounded-full border border-slate-200 bg-white px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-slate-700 shadow-sm"
                  >
                    {plan}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="emergency-grid-section mt-20 h-auto rounded-[2rem] border border-slate-200 bg-slate-50 p-6 text-slate-950 dark:border-white/10 dark:bg-[#020617] dark:text-white">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {quickEmergencyContacts.map((contact) => {
              const Icon = getEmergencyIcon(contact.icon)
              const tone = getEmergencyToneClasses(contact.tone)

              return (
                <a
                  key={`${contact.label}-${contact.number}`}
                  href={`tel:${contact.number}`}
                  className={`emergency-grid-card group relative h-auto overflow-hidden rounded-3xl border border-slate-100 bg-white p-5 text-slate-950 shadow-sm outline-none transition duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:outline-none focus-visible:ring-0 active:outline-none dark:border-white/10 dark:bg-slate-900/40 dark:text-white dark:shadow-none ${tone.glow}`}
                >
                  <div className={`pointer-events-none absolute left-5 top-1/2 h-14 w-14 -translate-y-1/2 rounded-full blur-2xl ${tone.orb}`} />
                  <div className="relative flex items-center gap-4">
                    <div className={`relative inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/[0.03] ${tone.icon}`}>
                      <span className="pointer-events-none absolute inset-0 rounded-full bg-current opacity-10 blur-xl" />
                      <Icon className="h-6 w-6" strokeWidth={2.1} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-slate-600 dark:text-slate-400">
                        {contact.label}
                      </p>
                      <p className="mt-2 font-display text-3xl font-black leading-none tracking-tight text-slate-950 dark:text-white">
                        {contact.displayNumber || contact.number}
                      </p>
                    </div>

                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-950 text-white transition group-hover:bg-black dark:bg-white dark:text-slate-950 dark:group-hover:bg-slate-100">
                      <Phone className="h-4.5 w-4.5" strokeWidth={2.1} />
                    </span>
                  </div>
                </a>
              )
            })}
          </div>
        </section>

        <footer className="site-footer mt-20 rounded-[2.5rem] border border-slate-100 bg-white px-8 py-12 text-sm text-slate-600 shadow-sm dark:border-white/10 dark:bg-[#020617] dark:text-slate-300 dark:shadow-none sm:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            <div>
              <p className="font-display text-[1.7rem] font-black tracking-tight text-slate-950 dark:text-white">
                GjilanHub
              </p>
              <p className="mt-4 max-w-sm font-light leading-8 text-slate-500 dark:text-slate-400">
                Platforma premium e qytetit per postime lokale, evente, besim dhe
                levizje reale.
              </p>
              <div className="mt-6 flex items-center gap-3">
                {[
                  ['Facebook', Users, '#'],
                  ['Instagram', Sparkles, '#'],
                  ['Twitter', Send, '#'],
                ].map(([label, Icon, href]) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:border-indigo-200 hover:text-indigo-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300"
                  >
                    <Icon className="h-4.5 w-4.5" strokeWidth={2} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-950 dark:text-white">
                Shtyllat e platformes
              </p>
              <div className="mt-4 space-y-3">
                {[
                  ['Marketplace lokal dhe shpallje te pastra', '#'],
                  ['Evente, humanitare dhe sinjale qytetare', '#'],
                  ['Verifikim, reputacion dhe discovery lokal', '#'],
                ].map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    className="block leading-7 text-slate-600 transition hover:text-indigo-600 dark:text-slate-400"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-950 dark:text-white">
                Kontakt
              </p>
              <div className="mt-4 space-y-4">
                <a
                  href="mailto:gjilanihub@gmail.com"
                  className="flex items-center gap-3 leading-7 text-slate-600 transition hover:text-indigo-600 dark:text-slate-400"
                >
                  <Mail className="h-4.5 w-4.5 text-slate-400" strokeWidth={2} />
                  <span>gjilanihub@gmail.com</span>
                </a>
                <a
                  href="tel:+38344123456"
                  className="flex items-center gap-3 leading-7 text-slate-600 transition hover:text-indigo-600 dark:text-slate-400"
                >
                  <Phone className="h-4.5 w-4.5 text-slate-400" strokeWidth={2} />
                  <span>+383 44 123 456</span>
                </a>
                <div className="flex items-center gap-3 leading-7 text-slate-600 dark:text-slate-400">
                  <MapPin className="h-4.5 w-4.5 text-slate-400" strokeWidth={2} />
                  <span>Gjilan, Kosove</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-slate-100 pt-5">
            <div className="flex flex-col gap-3 text-[0.92rem] text-slate-500 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
              <p>© 2026 GjilanHub. Te gjitha te drejtat e rezervuara.</p>
              <a href="#" className="transition hover:text-indigo-600">
                Privacy Policy
              </a>
            </div>
          </div>
        </footer>
        </>
        )}

      </div>
    </div>
  )
}
