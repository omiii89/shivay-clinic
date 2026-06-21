export const clinic = {
  name: 'Shivay Acupuncture & Physio Spine Rehab',
  shortName: 'Shivay Spine Rehab',
  rating: '5.0',
  reviewCount: '50+',
  category: 'Acupuncture Clinic & Physiotherapy Center',
  address:
    'Sneh Apartment, Beside Dhule-Bhadgaon Link Road, Behind Zamboi Gift House, Hanuman Wadi, Chalisgaon, Maharashtra 424101',
  addressShort: 'Hanuman Wadi, Chalisgaon, Maharashtra 424101',
  phone: '+91 77799 95654',
  phoneRaw: '+917779995654',
  whatsapp: '917779995654',
  timing: 'Monday to Saturday, 9:30 AM onwards',
  mapsQuery:
    'Shivay+Acupuncture+%26+Physio+Spine+Rehab+Hanuman+Wadi+Chalisgaon+Maharashtra+424101',
} as const

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/reviews', label: 'Reviews' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
] as const

export const services = [
  {
    slug: 'acupuncture-therapy',
    title: 'Acupuncture Therapy',
    icon: 'Sparkles',
    description:
      'Time-tested needle therapy that stimulates the body\u2019s natural healing, easing pain and restoring balance.',
  },
  {
    slug: 'physiotherapy-treatment',
    title: 'Physiotherapy Treatment',
    icon: 'Activity',
    description:
      'Evidence-based exercises and manual therapy to restore movement, strength and function.',
  },
  {
    slug: 'spine-rehabilitation',
    title: 'Spine Rehabilitation',
    icon: 'Bone',
    description:
      'Targeted programs to rehabilitate spinal conditions and rebuild a strong, stable back.',
  },
  {
    slug: 'neck-pain-treatment',
    title: 'Neck Pain Treatment',
    icon: 'PersonStanding',
    description:
      'Relief from stiff, painful necks using gentle, effective techniques tailored to you.',
  },
  {
    slug: 'cervical-pain-treatment',
    title: 'Cervical Pain Treatment',
    icon: 'Stethoscope',
    description:
      'Specialised care for cervical spondylosis and related discomfort with lasting results.',
  },
  {
    slug: 'back-pain-treatment',
    title: 'Back Pain Treatment',
    icon: 'ShieldCheck',
    description:
      'Comprehensive treatment for acute and chronic lower and upper back pain.',
  },
  {
    slug: 'joint-pain-therapy',
    title: 'Joint Pain Therapy',
    icon: 'Hand',
    description:
      'Reduce inflammation and improve mobility in knees, shoulders, hips and more.',
  },
  {
    slug: 'sports-injury-rehabilitation',
    title: 'Sports Injury Rehabilitation',
    icon: 'Dumbbell',
    description:
      'Get back to peak performance with focused recovery and strengthening plans.',
  },
  {
    slug: 'posture-correction',
    title: 'Posture Correction',
    icon: 'AlignVerticalJustifyCenter',
    description:
      'Correct alignment issues to prevent pain and improve everyday comfort.',
  },
  {
    slug: 'arthritis-management',
    title: 'Arthritis Management',
    icon: 'HeartPulse',
    description:
      'Gentle, ongoing care to manage arthritis pain and protect your joints.',
  },
  {
    slug: 'sciatica-treatment',
    title: 'Sciatica Treatment',
    icon: 'Zap',
    description:
      'Relieve radiating leg pain caused by sciatic nerve compression.',
  },
  {
    slug: 'muscle-pain-relief',
    title: 'Muscle Pain Relief',
    icon: 'Waves',
    description:
      'Soothe muscle spasms, knots and chronic tension for fast, natural relief.',
  },
] as const

export const reviews = [
  {
    name: 'Sunita P.',
    location: 'Chalisgaon',
    text: 'I got relief from cervical pain within one week. Excellent treatment and care.',
  },
  {
    name: 'Rajesh M.',
    location: 'Chalisgaon',
    text: 'The acupuncture treatment reduced my pain and improved my sleep and digestion.',
  },
  {
    name: 'Anita D.',
    location: 'Chalisgaon',
    text: 'Best physiotherapy clinic in Chalisgaon with affordable pricing and great service.',
  },
  {
    name: 'Vijay S.',
    location: 'Bhadgaon',
    text: 'After months of back pain, I am finally pain-free. The spine rehab program truly works.',
  },
  {
    name: 'Meena K.',
    location: 'Chalisgaon',
    text: 'Very caring staff and clean clinic. My knee joint pain has improved a lot.',
  },
  {
    name: 'Prakash J.',
    location: 'Dhule',
    text: 'Highly recommended for sciatica. Professional, patient and genuinely helpful.',
  },
] as const

export const faqs = [
  {
    q: 'What is acupuncture?',
    a: 'Acupuncture is a safe, time-tested therapy in which very fine, sterile needles are placed at specific points on the body. It stimulates your body\u2019s natural healing response, helping to relieve pain, reduce inflammation and improve overall wellbeing.',
  },
  {
    q: 'Is acupuncture safe?',
    a: 'Yes. When performed by a trained practitioner using sterile, single-use needles, acupuncture is very safe. Most patients feel only a tiny sensation and find the sessions deeply relaxing.',
  },
  {
    q: 'How many sessions are required?',
    a: 'It depends on your condition and how your body responds. Many patients feel relief within a few sessions, while chronic conditions may need a longer, personalised treatment plan. We assess and advise you at your first visit.',
  },
  {
    q: 'Do you treat cervical pain?',
    a: 'Yes. Cervical and neck pain are among our most commonly treated conditions. We combine acupuncture, physiotherapy and posture correction for lasting relief.',
  },
  {
    q: 'Do you treat back pain?',
    a: 'Absolutely. We treat acute and chronic back pain, sciatica, disc-related issues and more through our dedicated spine rehabilitation programs.',
  },
  {
    q: 'How can I book an appointment?',
    a: 'You can book online through our appointment page, call us at +91 77799 95654, or message us on WhatsApp. We\u2019ll confirm your preferred date and time.',
  },
] as const

export const galleryImages = [
  {
    src: '/images/about-clinic.png',
    alt: 'Reception and treatment area of the clinic',
    caption: 'Welcoming Clinic Environment',
  },
  {
    src: '/images/gallery-treatment-room.png',
    alt: 'A clean, private physiotherapy treatment room',
    caption: 'Private Treatment Rooms',
  },
  {
    src: '/images/gallery-equipment.png',
    alt: 'Modern physiotherapy rehabilitation equipment',
    caption: 'Modern Equipment',
  },
  {
    src: '/images/gallery-acupuncture.png',
    alt: 'Acupuncture treatment in progress',
    caption: 'Expert Acupuncture Care',
  },
  {
    src: '/images/gallery-patient-care.png',
    alt: 'Therapist guiding a patient through an exercise',
    caption: 'Personalised Patient Care',
  },
  {
    src: '/images/hero-treatment.png',
    alt: 'Acupuncture therapy session',
    caption: 'Natural Healing Therapies',
  },
] as const
