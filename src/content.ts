// ─────────────────────────────────────────────────────────────
// ASA MEDICAL AESTHETICS: SITE CONTENT (SQ / EN)
// Facts come from the public Google Maps listing (researched Dec 2026).
// Treatments and highlights are PROPOSED from what guests mention in
// reviews. The owner must confirm them before publication.
// ─────────────────────────────────────────────────────────────

export type Lang = 'sq' | 'en'

const q = (s: string) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s)

export const BUSINESS: {
  name: string; wordmark: string; subtitle: string; storageKey: string; address: string
  phoneDisplay?: string; phoneHref?: string; rating: string; reviews: string
  mapsReviews: string; mapsDirections: string; social?: { label: string; href: string }
} = {
  name: 'Asa Medical Aesthetics',
  wordmark: 'ASA',
  subtitle: 'Medical Aesthetics',
  storageKey: 'asa-lang',
  address: 'Rruga B, Prishtinë 10000, Kosovo',
  phoneDisplay: '+383 49 293 747',
  phoneHref: 'tel:+38349293747', // Not confirmed as WhatsApp.
  rating: '4.6', // Snapshot. Re-check before launch.
  reviews: '94',
  mapsReviews: q('Asa Medical Aesthetics Prishtinë'),
  mapsDirections: q('Asa Medical Aesthetics, Rruga B, Prishtinë'),
}

// Unsplash stock photos (Unsplash License). NOT the clinic's own photos.
const u = (id: string, w: number, h?: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}${h ? `&h=${h}` : ''}`

export const IMG = {
  hero: (w: number) => u('1552693673-1bf958298935', w),
  heroPos: '70% center',
  about: u('1629198688000-71f23e745b6e', 1200, 1400),
  services: ['1487412947147-5cebf100ffc2', '1596755389378-c31d21fd1273', '1522337360788-8b13dee7a37e', '1571875257727-256c39da42af'].map((id) => u(id, 1000, 1250)),
  gallery: [
    { id: '1570172619644-dfd03ed5d881', tall: true },
    { id: '1620916566398-39f1143ab7be', tall: false },
    { id: '1612817288484-6f916006741a', tall: true },
    { id: '1540555700478-4be289fbecef', tall: false },
    { id: '1598440947619-2c35fc9aa908', tall: false },
    { id: '1616394584738-fc6e612e71b9', tall: true },
  ].map((g) => ({ thumb: u(g.id, 800, g.tall ? 1000 : 560), full: u(g.id, 1800), tall: g.tall })),
}

export const T = {
  sq: {
    meta: { title: 'Asa Medical Aesthetics | Estetikë mjekësore në Prishtinë' },
    nav: { home: 'Ballina', services: 'Trajtimet', gallery: 'Galeria', about: 'Rreth Nesh', contact: 'Kontakti', cta: 'Rezervoni Konsultim' },
    a11y: {
      skip: 'Kalo te përmbajtja', nav: 'Navigimi kryesor', menuOpen: 'Hap menynë', menuClose: 'Mbyll menynë', lang: 'Zgjidhni gjuhën',
      home: 'Asa Medical Aesthetics, kthehu në fillim', scroll: 'Lëviz poshtë', close: 'Mbyll', prev: 'Fotografia e mëparshme', next: 'Fotografia e radhës',
      openImg: 'Hap fotografinë', stars: 'Vlerësim 4.6 nga 5 yje', newTab: '(hapet në skedë të re)',
    },
    hero: {
      loc: 'Prishtinë, Kosovë',
      title: ['Bukuri natyrale,', 'kujdes mjekësor.'],
      sub: 'Estetikë mjekësore në Prishtinë, në një klinikë të pastër e të organizuar, me atmosferë qetësuese.',
      cta1: 'Rezervoni Konsultim', cta2: 'Shihni Trajtimet', cta2Target: 'services',
      imgAlt: 'Specialiste duke kryer një trajtim estetik të fytyrës',
    },
    about: {
      kicker: 'Rreth Nesh',
      title: 'Një klinikë ku ndiheni mirë që nga hyrja.',
      paras: [
        'Asa Medical Aesthetics është një qendër e estetikës mjekësore në Prishtinë.',
        'Vizitorët e përshkruajnë si një klinikë të bukur e të pastër, me staf të sjellshëm, të vëmendshëm dhe profesional.',
      ],
      imgAlt: 'Produkte të kujdesit të lëkurës në një ambient të ndritshëm',
      tags: ['Estetikë mjekësore', 'Prishtinë', 'E hënë – E shtunë'],
    },
    services: {
      kicker: 'Trajtimet',
      title: 'Trajtime estetike me kujdes mjekësor.',
      intro: 'Çdo trajtim fillon me një bisedë. Na kontaktoni për një konsultim.',
      items: [
        { t: 'Botox', d: 'Trajtim estetik për një pamje më të freskët, i kryer në mjedis mjekësor.', alt: 'Fytyrë me grim profesional' },
        { t: 'Trajtime të fytyrës', d: 'Trajtime për kujdesin dhe rifreskimin e lëkurës së fytyrës.', alt: 'Maskë natyrale për fytyrën' },
        { t: 'Konsultim estetik', d: 'Bisedë e personalizuar për qëllimet tuaja dhe trajtimet e përshtatshme.', alt: 'Grua me flokë të gjata para sfondit rozë' },
        { t: 'Kujdesi për lëkurën', d: 'Këshilla dhe produkte për ta mbajtur lëkurën të shëndetshme mes trajtimeve.', alt: 'Produkte kozmetike të rregulluara me lule' },
      ],
      more: 'Pyetni për trajtimin',
      note: 'Trajtimet e propozuara bazuar në vlerësimet publike. Lista përfundimtare dhe çmimet konfirmohen nga klinika.',
    },
    gallery: {
      kicker: 'Galeria',
      title: 'Elegancë në çdo detaj.',
      note: 'Fotografi ilustruese për këtë propozim. Do të zëvendësohen me fotografi të klinikës.',
      alts: ['Trajtim i fytyrës me maskë', 'Krem për trup mbi peshqir', 'Produkte natyrale për lëkurën', 'Produkte kozmetike me lule', 'Produkte për kujdesin e lëkurës', 'Trajtim i fytyrës në klinikë'],
    },
    reviews: {
      kicker: 'Vlerësimet',
      label: 'vlerësime në Google',
      themes: ['Klinikë e bukur', 'Staf profesional', 'Atmosferë qetësuese', 'Klinikë e pastër'],
      note: 'Vlerësimi dhe temat më të përmendura sipas Google Maps, në kohën e hulumtimit.',
      cta: 'Lexoni Vlerësimet në Google',
    },
    contact: {
      kicker: 'Kontakti',
      title: 'Rezervoni konsultimin tuaj.',
      addr: 'Adresa', phone: 'Telefoni', hours: 'Orari',
      hoursRows: [['E hënë – E shtunë', '09:00 – 21:00'], ['E diel', 'Mbyllur']],
      hoursNote: '',
      call: 'Telefononi Tani', dir: 'Merrni Udhëzimet',
    },
    footer: {
      rights: 'Të gjitha të drejtat e rezervuara.',
      demo: 'Koncept uebfaqeje i përgatitur si propozim. Informacionet e biznesit dhe përmbajtja vizuale i nënshtrohen miratimit të pronarit.',
    },
  },
  en: {
    meta: { title: 'Asa Medical Aesthetics | Medical Aesthetics in Prishtina' },
    nav: { home: 'Home', services: 'Treatments', gallery: 'Gallery', about: 'About', contact: 'Contact', cta: 'Book Consultation' },
    a11y: {
      skip: 'Skip to content', nav: 'Main navigation', menuOpen: 'Open menu', menuClose: 'Close menu', lang: 'Choose language',
      home: 'Asa Medical Aesthetics, back to top', scroll: 'Scroll down', close: 'Close', prev: 'Previous photo', next: 'Next photo',
      openImg: 'Open photo', stars: 'Rated 4.6 out of 5 stars', newTab: '(opens in a new tab)',
    },
    hero: {
      loc: 'Prishtina, Kosovo',
      title: ['Natural beauty,', 'medical care.'],
      sub: 'Medical aesthetics in Prishtina, in a clean, organised clinic with a calming atmosphere.',
      cta1: 'Book Consultation', cta2: 'View Treatments', cta2Target: 'services',
      imgAlt: 'Specialist performing a facial aesthetic treatment',
    },
    about: {
      kicker: 'About',
      title: 'A clinic where you feel at ease from the moment you arrive.',
      paras: [
        'Asa Medical Aesthetics is a medical aesthetics centre in Prishtina.',
        'Visitors describe it as a beautiful, clean clinic with kind, attentive and professional staff.',
      ],
      imgAlt: 'Skin care products in a bright setting',
      tags: ['Medical aesthetics', 'Prishtina', 'Monday – Saturday'],
    },
    services: {
      kicker: 'Treatments',
      title: 'Aesthetic treatments with medical care.',
      intro: 'Every treatment starts with a conversation. Get in touch for a consultation.',
      items: [
        { t: 'Botox', d: 'An aesthetic treatment for a fresher look, carried out in a medical setting.', alt: 'Face with professional make-up' },
        { t: 'Facial Treatments', d: 'Treatments to care for and refresh the skin of the face.', alt: 'Natural face mask' },
        { t: 'Aesthetic Consultation', d: 'A personal conversation about your goals and the right treatments for you.', alt: 'Woman with long hair against a pink background' },
        { t: 'Skin Care', d: 'Advice and products to keep your skin healthy between treatments.', alt: 'Cosmetics arranged with flowers' },
      ],
      more: 'Ask about this treatment',
      note: 'Proposed treatments based on public reviews. The final list and prices are confirmed by the clinic.',
    },
    gallery: {
      kicker: 'Gallery',
      title: 'Elegance in every detail.',
      note: "Illustrative photography for this proposal. To be replaced with the clinic's own photos.",
      alts: ['Facial mask treatment', 'Body lotion on a towel', 'Natural skin care products', 'Cosmetics with flowers', 'Skin care products', 'Facial treatment at a clinic'],
    },
    reviews: {
      kicker: 'Reviews',
      label: 'Google reviews',
      themes: ['Beautiful clinic', 'Professional staff', 'Calming atmosphere', 'Clean clinic'],
      note: 'Rating and most-mentioned topics from Google Maps at the time of research.',
      cta: 'Read Google Reviews',
    },
    contact: {
      kicker: 'Contact',
      title: 'Book your consultation.',
      addr: 'Address', phone: 'Phone', hours: 'Hours',
      hoursRows: [['Monday – Saturday', '09:00 – 21:00'], ['Sunday', 'Closed']],
      hoursNote: '',
      call: 'Call Now', dir: 'Get Directions',
    },
    footer: {
      rights: 'All rights reserved.',
      demo: 'Website concept prepared as a proposal. Business information and visual content subject to owner approval.',
    },
  },
}
