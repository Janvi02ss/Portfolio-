import React, { useEffect, useState } from 'react';
import { X, ArrowUpRight, ArrowDown, FileText, Home, Briefcase, IndianRupee, User, CheckCircle2, Lightbulb } from 'lucide-react';

interface VyaapaarSaathiModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BEHANCE_URL = 'https://www.behance.net/janvigupta4';
const PDF_URL = '/assets/aistudio/User_flow_58dded29.pdf';

const FIVE_W = [
  { label: 'What', text: 'Challenges related to government financial support, digital financial services, and independent financial management.' },
  { label: 'Who', text: 'Women entrepreneurs aged approximately 40–50 running micro-enterprises, small businesses, and cottage industries in Gujarat.' },
  { label: 'Where', text: 'Selected urban, semi-urban, and rural locations in Gujarat.' },
  { label: 'When', text: 'While starting, running, or growing a business.' },
  { label: 'Why', text: 'To understand barriers to accessing financial support and managing business finances and identify opportunities.' },
];

const SECTOR_21_VENDORS = [
  { name: 'Hina Patni', business: 'Shoes Seller', bg: 'bg-[#FFF3DE] dark:bg-[#352C1D]' },
  { name: 'Poonam Bhen', business: 'Seasonal Seller', bg: 'bg-[#FCE8EF] dark:bg-[#362028]' },
  { name: 'Varsha', business: 'Belt Business', bg: 'bg-[#E5F6E8] dark:bg-[#1F3122]' },
  { name: 'Monika Bhen', business: 'Festive Seller', bg: 'bg-[#E3F5F8] dark:bg-[#1D2E33]' },
  { name: 'Sarda Bhen', business: 'Karwachauth Item Seller', bg: 'bg-[#FCE8F2] dark:bg-[#34202C]' },
  { name: 'Dhantari Ankita Dilit Bhai', business: 'Fruit Seller', bg: 'bg-[#EFF1EA] dark:bg-[#272A24]' },
  { name: 'Pulwa', business: 'Table Cover Seller', bg: 'bg-[#ECEAFB] dark:bg-[#252236]' },
];

const KEY_INSIGHTS = [
  {
    text: "Financial inclusion isn't just about access — it's about confidence, control, and convenience for every entrepreneur.",
    bg: 'bg-[#F3EEFF] dark:bg-[#292238] border-[#DFD4F8] dark:border-[#423659]',
    tilt: '-rotate-[1.2deg]',
  },
  {
    text: 'Government financial support may exist, but accessing it can be complicated.',
    bg: 'bg-[#FFF2C6] dark:bg-[#38301B] border-[#EFE0A2] dark:border-[#5C4E27]',
    tilt: 'rotate-[1.4deg]',
  },
  {
    text: 'Having access to a bank account does not necessarily mean being financially independent.',
    bg: 'bg-[#DCF7FA] dark:bg-[#1B3136] border-[#B6E6EC] dark:border-[#2C515A]',
    tilt: '-rotate-[0.8deg]',
  },
  {
    text: 'Digital financial services can simplify business management, but usability matters.',
    bg: 'bg-[#FFE4E6] dark:bg-[#382125] border-[#F6C8CD] dark:border-[#5C343A]',
    tilt: 'rotate-[1.1deg]',
  },
  {
    text: 'Access to formal credit may be affected by documentation, eligibility, and financial history.',
    bg: 'bg-[#FCE4EC] dark:bg-[#361E28] border-[#F3C3D4] dark:border-[#593040]',
    tilt: '-rotate-[1deg]',
  },
];

const CHALLENGES = [
  {
    num: '01',
    title: 'Lack of collateral',
    text: 'Limited ownership of property and assets can restrict access to secured business loans.',
  },
  {
    num: '02',
    title: 'Limited credit history',
    text: 'Informal business operations and inadequate financial documentation can make credit assessment difficult.',
  },
  {
    num: '03',
    title: 'Restricted business growth',
    text: 'Limited access to finance affects investment, expansion, employment, and business sustainability.',
  },
  {
    num: '04',
    title: 'Need for inclusive credit systems',
    text: 'Accessible loan schemes, simplified procedures, and financial awareness can help bridge the credit gap.',
  },
];

const BUSINESS_MAPPING = [
  {
    group: 'Retail & Trading',
    items: ['Fruit & Vegetable sellers', 'Grocery & Kirana shop owners', 'Flower Sellers'],
  },
  {
    group: 'Manufacturing',
    items: ['Garment stitching', 'Jewellery', 'Handicraft'],
  },
  {
    group: 'Home-based Businesses',
    items: ['Cakery', 'Tiffin & Catering', 'Handmade crafts'],
  },
];

const STAKEHOLDERS = [
  { quad: 'Keep Satisfied', axis: 'High Influence · Low Impact', items: ['Senior Policymakers', 'Internet Providers'], tone: 'bg-[#F1ECFA] dark:bg-[#282235]' },
  { quad: 'Manage Closely', axis: 'High Influence · High Impact', items: ['Women entrepreneurs', 'Banks', 'Agencies'], tone: 'bg-[#E7F6E9] dark:bg-[#1E2E21]' },
  { quad: 'Monitor', axis: 'Low Influence · Low Impact', items: ['Wider public & community services', 'Indirect participants'], tone: 'bg-[#FDEEE2] dark:bg-[#35261D]' },
  { quad: 'Keep Informed', axis: 'Low Influence · High Impact', items: ['Home-based, informal business owners', 'SHGs / financial literacy trainers'], tone: 'bg-[#E6F1FC] dark:bg-[#1D2936]' },
];

const IA_ONBOARDING = [
  { label: 'Splash Screen', tone: 'bg-[#FDF0F4] border-[#F0D5DF] text-[#1E1A1B] dark:bg-[#2B1D22] dark:border-[#4A3039] dark:text-[#F6EFF1]' },
  { label: 'App Opening', tone: 'bg-[#F4F1FA] border-[#E0D9EE] text-[#1E1A1B] dark:bg-[#242031] dark:border-[#3E3752] dark:text-[#F6EFF1]' },
  { label: 'Change language', tone: 'bg-[#FDF6DE] border-[#ECE0B6] text-[#1E1A1B] dark:bg-[#2A2416] dark:border-[#4A3F23] dark:text-[#F6EFF1]' },
  { label: 'Name', tone: 'bg-[#FCEEF2] border-[#EBD2DA] text-[#1E1A1B] dark:bg-[#291C20] dark:border-[#473138] dark:text-[#F6EFF1]' },
  { label: 'Mobile Number', tone: 'bg-[#FBF0EC] border-[#EBD5CC] text-[#1E1A1B] dark:bg-[#2A1F1B] dark:border-[#4A3730] dark:text-[#F6EFF1]' },
];

const IA_BRANCHES = [
  {
    title: 'Home',
    headerClass: 'bg-[#F5E8EE] dark:bg-[#332129] text-[#8B1E41] dark:text-[#E88FA6]',
    items: [
      'Language change option',
      'My business',
      'Loan Guide',
      'Support',
      'Learn',
      'Community & Updates',
    ],
  },
  {
    title: 'My Business',
    headerClass: 'bg-[#FDEEE2] dark:bg-[#34261B] text-[#9A4E1C] dark:text-[#F2C199]',
    items: [
      'Account profile option',
      'Add sale',
      'Add expense',
      'Find schemes',
      'Details of money spent & profit',
      'Recent Activity',
      'Loan guidance',
      'Application checklist',
    ],
  },
  {
    title: 'My Money',
    headerClass: 'bg-[#F3EEFF] dark:bg-[#292238] text-[#5B358D] dark:text-[#D1B8F5]',
    items: [
      'Money received',
      'Money spent',
      'Sale Value',
      'Date & Time',
      'Item Category',
      'Customer Details',
      'Payment Modes (Cash · Online · UPI)',
    ],
  },
  {
    title: 'My Account',
    headerClass: 'bg-[#E7F6E9] dark:bg-[#1E2E21] text-[#22642B] dark:text-[#9BE2A5]',
    items: [
      'Personal Details',
      'Preferences',
      'Help & Safety',
      'App Locks',
      'Help & support',
      'Privacy & Security',
    ],
  },
];

const DESIGN_COLORS = [
  {
    name: 'Dark Pink',
    hex: '#BE1E5A',
    note: 'Empowerment, confidence, strength, and welcoming identity.',
  },
  {
    name: 'Purple',
    hex: '#9344BF',
    note: 'Dignity, creativity, ambition, growth, and independence.',
  },
  {
    name: 'Yellow',
    hex: '#FBC248',
    note: 'Optimism, positivity, notifications, and key actions.',
  },
  {
    name: 'Dark Green',
    hex: '#28860B',
    note: 'Trust, financial security, stability, and prosperity.',
  },
];

interface ScreenHighlight {
  lead: string;
  detail: string;
}

interface ScreenStory {
  step: string;
  title: string;
  description: string;
  highlights: ScreenHighlight[];
  frames: { src: string; alt: string }[];
}

const SCREEN_STORIES: ScreenStory[] = [
  {
    step: '01',
    title: 'Splash & Onboarding Screen',
    description:
      'A calm, welcoming entry where women entrepreneurs begin in the language they feel most comfortable reading and speaking — Gujarati, Hindi, or English — with audio support right on the screen.',
    highlights: [
      {
        lead: 'Zero-clutter entry',
        detail: 'with a clear, high-contrast "Tap to begin" button in English and Gujarati.',
      },
      {
        lead: 'Language-first onboarding',
        detail: 'supporting Gujarati, Hindi, and English right before account setup.',
      },
      {
        lead: 'Built-in voice assistance',
        detail: '("Hear these options") for effortless accessibility.',
      },
    ],
    frames: [
      { src: '/assets/aistudio/1st_page_25bee78f.jpg', alt: 'Vyaapaar Saathi Splash Screen' },
      { src: '/assets/aistudio/2nd_page_95380577.jpg', alt: 'Choose your language screen in Gujarati, Hindi, and English' },
    ],
  },
  {
    step: '02',
    title: 'Simple Name & Mobile Verification',
    description:
      'Instead of long registration forms, onboarding asks for only two familiar details — a preferred name and a mobile number with quick OTP verification — paired with reassuring safety messaging.',
    highlights: [
      {
        lead: 'One question per screen',
        detail: 'to keep cognitive load low for first-time digital users.',
      },
      {
        lead: 'Multilingual prompts',
        detail: 'combining English, Gujarati, and Hindi side by side.',
      },
      {
        lead: 'Visible privacy reassurance',
        detail: 'confirming "Your details are safe" before continuing.',
      },
    ],
    frames: [
      { src: '/assets/aistudio/3rd_page_4a304225.jpg', alt: 'How can we call you name entry screen' },
      { src: '/assets/aistudio/4th_page_ea0b2489.jpg', alt: 'Mobile number and OTP verification screen' },
    ],
  },
  {
    step: '03',
    title: 'Home & Core Business Dashboard',
    description:
      'The Home section acts as a gentle launchpad where users can jump straight into My Business, learn through short stories, or ask for help in their language. Inside the dashboard, sales, profit, recent activity, and MUDRA loan guidance stay readable at a glance.',
    highlights: [
      {
        lead: 'Quick Access shortcuts',
        detail: 'for Add a sale, Add expense, and Find schemes.',
      },
      {
        lead: 'Instant monthly snapshot',
        detail: 'showing Money received (Rs 24,500), Profit (Rs 9,800), and income goal progress (72%).',
      },
      {
        lead: 'Step-by-step loan tracker',
        detail: 'guiding MUDRA applications with DigiLocker and Aadhaar status.',
      },
    ],
    frames: [
      { src: '/assets/aistudio/5th_page__scroll__6cfa0a53.jpg', alt: 'Vyaapaar Saathi Home hub screen' },
      { src: '/assets/aistudio/6th_page__scroll__4b0d8805.jpg', alt: 'My Business dashboard with profit and loan guidance' },
    ],
  },
  {
    step: '04',
    title: 'Account Safety & My Money Tracker',
    description:
      'Personal preferences give women full control over language, voice assistance, SMS reminders, and an app lock to keep financial data private. My Money turns everyday cash and UPI entries into clear weekly visuals.',
    highlights: [
      {
        lead: 'Privacy & accessibility controls',
        detail: 'with one-tap toggles for Voice assistance, SMS reminders, and App Lock.',
      },
      {
        lead: 'One-tap transaction logging',
        detail: 'via the prominent "Record a transaction" button inside My Money.',
      },
      {
        lead: 'Simple payment breakdowns',
        detail: 'comparing weekly spending plus Cash vs. Online / UPI totals.',
      },
    ],
    frames: [
      { src: '/assets/aistudio/7th_page_b896641e.jpg', alt: 'My Account preferences and safety settings screen' },
      { src: '/assets/aistudio/8th_page_6e910760.jpg', alt: 'My Money financial tracker and payment breakdown screen' },
    ],
  },
];

const PhoneFrame: React.FC<{
  src: string;
  alt: string;
  onZoom: () => void;
}> = ({ src, alt, onZoom }) => (
  <button
    type="button"
    onClick={onZoom}
    className="group block rounded-[26px] border-[3px] border-[#E5D8DC] dark:border-[#3A2E32] bg-white shadow-[0_14px_34px_-16px_rgba(30,26,27,0.22)] dark:shadow-[0_16px_36px_-14px_rgba(0,0,0,0.65)] overflow-hidden cursor-zoom-in transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E41]"
    aria-label={`Inspect ${alt}`}
  >
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      className="w-full h-auto block"
    />
  </button>
);

export const VyaapaarSaathiModal: React.FC<VyaapaarSaathiModalProps> = ({ isOpen, onClose }) => {
  const [zoomImg, setZoomImg] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomImg) {
          setZoomImg(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose, zoomImg]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="vs-case-study-title"
      className="fixed inset-0 z-50 bg-[#131011]/75 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-5xl mx-auto my-4 sm:my-10 bg-[#FAF7F4] dark:bg-[#151113] border border-[#E4D5DA] dark:border-[#34282C] rounded-2xl shadow-2xl overflow-hidden"
      >
        {/* Sticky Top Bar */}
        <div className="sticky top-0 z-30 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-[#FAF7F4]/95 dark:bg-[#151113]/95 backdrop-blur-sm border-b border-[#E8DCE0] dark:border-[#2E2528]">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/assets/case-study/vs-logo.png"
              alt="Vyaapaar Saathi app icon"
              className="w-8 h-8 rounded-lg object-cover shrink-0"
              referrerPolicy="no-referrer"
            />
            <div className="min-w-0">
              <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#9F475C] dark:text-[#E3A2B1] truncate">
                UI/UX Case Study
              </p>
              <h2
                id="vs-case-study-title"
                className="font-poppins font-bold text-base sm:text-lg text-[#8B1E41] dark:text-[#E88FA6] leading-tight truncate"
              >
                Vyaapaar Saathi
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#D8C5CB] dark:border-[#3D3035] hover:border-[#8B1E41] text-xs font-medium text-[#1E1A1B] dark:text-[#F6EFF1] transition-colors whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>View PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg text-[#5A4F52] dark:text-[#CFC3C7] hover:bg-[#F4E3E7] dark:hover:bg-[#2A2023] hover:text-[#1E1A1B] dark:hover:text-[#F6EFF1] transition-colors cursor-pointer"
              aria-label="Close case study"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Clean Editorial Case Study Body */}
        <div className="px-5 sm:px-10 lg:px-12 py-12 sm:py-16 space-y-20 sm:space-y-24">
          {/* 01. Overview */}
          <section>
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9F475C] dark:text-[#E3A2B1] mb-3">
              01 · Overview
            </p>
            <h3 className="font-poppins font-bold text-2xl sm:text-4xl text-[#1E1A1B] dark:text-[#F6EFF1] leading-[1.2] tracking-tight text-balance max-w-3xl">
              Inclusive Digital Finance for Women Entrepreneurs — MSMEs
            </h3>
            <p className="mt-4 text-[15px] sm:text-base text-[#5A4F52] dark:text-[#CFC3C7] leading-[1.8] max-w-3xl">
              Vyaapaar Saathi is a digital finance companion for women entrepreneurs, simplifying everyday financial record-keeping while connecting them with relevant government loan schemes and financial opportunities.
            </p>

            {/* Clean 3-column Metadata Strip (No Role) */}
            <dl className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 py-5 border-y border-[#E8DCE0] dark:border-[#2E2528] text-sm">
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-[#7A6B70] dark:text-[#A39499] mb-1">Region</dt>
                <dd className="font-medium text-[#1E1A1B] dark:text-[#F6EFF1]">Gujarat, India</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-[#7A6B70] dark:text-[#A39499] mb-1">Focus</dt>
                <dd className="font-medium text-[#1E1A1B] dark:text-[#F6EFF1]">Financial Inclusion &amp; MSMEs</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-[#7A6B70] dark:text-[#A39499] mb-1">Typeface</dt>
                <dd className="font-medium text-[#1E1A1B] dark:text-[#F6EFF1]">Urbanist</dd>
              </div>
            </dl>

            <div className="mt-8 rounded-2xl overflow-hidden border border-[#E8DCE0] dark:border-[#2E2528]">
              <img
                src="/assets/case-study/vs-hero.jpg"
                alt="Woman entrepreneur smiling while working at her sewing machine"
                referrerPolicy="no-referrer"
                className="w-full h-auto block object-cover"
              />
            </div>
          </section>

          {/* 02. Problem Statement */}
          <section className="pt-14 border-t border-[#E8DCE0] dark:border-[#2E2528]">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9F475C] dark:text-[#E3A2B1] mb-3">
              02 · Problem Statement
            </p>
            <div className="rounded-2xl bg-[#8B1E41] text-white p-7 sm:p-10">
              <p className="font-playfair italic text-xl sm:text-2xl leading-[1.6]">
                “Women entrepreneurs and street vendors in Gujarat face challenges accessing financial support due to limited scheme awareness, complex procedures, documentation and registration barriers, restricting their business growth and empowerment.”
              </p>
            </div>
          </section>

          {/* 03. Research & Discovery */}
          <section className="pt-14 border-t border-[#E8DCE0] dark:border-[#2E2528] space-y-14">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9F475C] dark:text-[#E3A2B1] mb-2">
                03 · Research &amp; Discovery
              </p>
              <h3 className="font-poppins font-bold text-2xl sm:text-3xl text-[#1E1A1B] dark:text-[#F6EFF1] tracking-tight">
                Understanding the ground reality
              </h3>
              <p className="mt-3 text-[15px] text-[#5A4F52] dark:text-[#CFC3C7] leading-[1.8] max-w-2xl">
                Affinity mapping helped frame the core research theme, followed by primary field visits and secondary research across relevant MSME sectors in Gujarat.
              </p>
            </div>

            {/* 5W Framework */}
            <div>
              <h4 className="font-poppins text-sm font-semibold text-[#1E1A1B] dark:text-[#F6EFF1] mb-5">
                5W Framework
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {FIVE_W.map((item) => (
                  <div
                    key={item.label}
                    className="p-4 rounded-xl bg-white dark:bg-[#1E181A] border border-[#E8DCE0] dark:border-[#2E2528]"
                  >
                    <span className="font-poppins text-base font-bold text-[#8B1E41] dark:text-[#E88FA6] block mb-1.5">
                      {item.label}
                    </span>
                    <p className="text-xs text-[#5A4F52] dark:text-[#CFC3C7] leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Affinity Mapping */}
            <div>
              <h4 className="font-poppins text-sm font-semibold text-[#1E1A1B] dark:text-[#F6EFF1] mb-4">
                Affinity Mapping
              </h4>
              <button
                type="button"
                onClick={() => setZoomImg({ src: '/assets/case-study/vs-affinity.jpg', alt: 'Hand-drawn affinity mapping diagram for Inclusive Digital Finance for Women Entrepreneurs' })}
                className="block w-full rounded-2xl overflow-hidden border border-[#E8DCE0] dark:border-[#2E2528] bg-white cursor-zoom-in transition-transform duration-300 hover:scale-[1.005]"
              >
                <img
                  src="/assets/case-study/vs-affinity.jpg"
                  alt="Affinity mapping diagram centered on Inclusive Digital Finance for Women Entrepreneurs"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block"
                />
              </button>
              <p className="text-xs text-[#6F6266] dark:text-[#A39499] mt-2">
                Click image to inspect affinity map up close.
              </p>
            </div>

            {/* Sector 21 Market Interviews */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7">
                <h4 className="font-poppins text-sm font-semibold text-[#1E1A1B] dark:text-[#F6EFF1] mb-1">
                  Field Interviews — Sector 21 Market
                </h4>
                <p className="text-xs text-[#6F6266] dark:text-[#A39499] mb-4">
                  7 women street vendors &amp; small sellers interviewed on site
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {SECTOR_21_VENDORS.map((vendor) => (
                    <div
                      key={vendor.name}
                      className={`${vendor.bg} p-3.5 rounded-xl border border-black/5 dark:border-white/5`}
                    >
                      <p className="text-xs font-semibold text-[#1E1A1B] dark:text-[#F6EFF1] leading-snug">
                        {vendor.name}
                      </p>
                      <p className="text-[11px] text-[#5A4F52] dark:text-[#CFC3C7] mt-1">
                        {vendor.business}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
                <button
                  type="button"
                  onClick={() => setZoomImg({ src: '/assets/case-study/vs-slip.jpg', alt: 'Handwritten paper slip used by vendors to track borrowed money and interest' })}
                  className="block rounded-xl overflow-hidden border border-[#E8DCE0] dark:border-[#2E2528] bg-white max-w-[260px] w-full cursor-zoom-in transition-transform duration-300 hover:scale-[1.02]"
                >
                  <img
                    src="/assets/case-study/vs-slip.jpg"
                    alt="Handwritten paper slip used by vendors for taking and returning money with interest"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto block"
                  />
                </button>
                <p className="text-xs text-[#6F6266] dark:text-[#A39499] text-center lg:text-right mt-2.5 max-w-[260px]">
                  Paper slip used for taking &amp; returning money with interest
                </p>
              </div>
            </div>

            {/* Ecosystem & Stakeholder Mapping */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-6">
                <h4 className="font-poppins text-sm font-semibold text-[#1E1A1B] dark:text-[#F6EFF1] mb-4">
                  Ecosystem Mapping (Gujarat)
                </h4>
                <div className="space-y-3">
                  {BUSINESS_MAPPING.map((cat) => (
                    <div
                      key={cat.group}
                      className="p-4 rounded-xl bg-white dark:bg-[#1E181A] border border-[#E8DCE0] dark:border-[#2E2528]"
                    >
                      <p className="text-xs font-semibold text-[#8B1E41] dark:text-[#E88FA6] mb-1.5">
                        {cat.group}
                      </p>
                      <p className="text-sm text-[#5A4F52] dark:text-[#CFC3C7]">
                        {cat.items.join(' · ')}
                      </p>
                    </div>
                  ))}
                  <p className="text-xs text-[#6F6266] dark:text-[#A39499] pt-1">
                    Business scale covered: Micro · Small · Medium
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6">
                <h4 className="font-poppins text-sm font-semibold text-[#1E1A1B] dark:text-[#F6EFF1] mb-4">
                  Stakeholder Mapping (Influence × Impact)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {STAKEHOLDERS.map((s) => (
                    <div
                      key={s.quad}
                      className={`${s.tone} p-4 rounded-xl border border-black/5 dark:border-white/5`}
                    >
                      <p className="text-xs font-semibold text-[#1E1A1B] dark:text-[#F6EFF1]">
                        {s.quad}
                      </p>
                      <p className="text-[10px] text-[#6F6266] dark:text-[#A39499] mt-0.5 mb-2">
                        {s.axis}
                      </p>
                      <ul className="space-y-1 text-xs text-[#4E4447] dark:text-[#CFC3C7]">
                        {s.items.map((i) => (
                          <li key={i}>· {i}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 04. Key Insights & Challenges */}
          <section className="pt-14 border-t border-[#E8DCE0] dark:border-[#2E2528] space-y-12">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9F475C] dark:text-[#E3A2B1] mb-2">
                04 · Key Insights &amp; Challenges
              </p>
              <h3 className="font-poppins font-bold text-2xl sm:text-3xl text-[#1E1A1B] dark:text-[#F6EFF1] tracking-tight">
                What emerged from the field
              </h3>
            </div>

            {/* Text-Only Pinned Sticky Notes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
              {KEY_INSIGHTS.map((insight, idx) => (
                <div
                  key={idx}
                  className={`relative p-6 pt-7 border rounded-[4px] shadow-sm transition-transform duration-300 hover:rotate-0 ${insight.bg} ${insight.tilt}`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute -top-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#C44560] shadow-sm ring-2 ring-white/50"
                  />
                  <p className="text-sm sm:text-[15px] font-medium text-[#1E1A1B] dark:text-[#F6EFF1] leading-relaxed">
                    “{insight.text}”
                  </p>
                </div>
              ))}
            </div>

            {/* 4 Core Challenges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {CHALLENGES.map((c) => (
                <div
                  key={c.num}
                  className="p-5 rounded-xl bg-white dark:bg-[#1E181A] border border-[#E8DCE0] dark:border-[#2E2528] flex gap-4"
                >
                  <span className="font-poppins font-bold text-lg text-[#8B1E41] dark:text-[#E88FA6] tabular-nums shrink-0">
                    {c.num}
                  </span>
                  <div>
                    <h4 className="font-poppins text-sm font-semibold text-[#1E1A1B] dark:text-[#F6EFF1]">
                      {c.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#5A4F52] dark:text-[#CFC3C7] mt-1 leading-relaxed">
                      {c.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 05. User Persona (Manually Typeset with Clean Woman Portrait) */}
          <section className="pt-14 border-t border-[#E8DCE0] dark:border-[#2E2528] space-y-8">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9F475C] dark:text-[#E3A2B1] mb-2">
                05 · User Persona
              </p>
              <h3 className="font-poppins font-bold text-2xl sm:text-3xl text-[#1E1A1B] dark:text-[#F6EFF1] tracking-tight">
                Who we designed for
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
              {/* Portrait Card — Woman Centered & Balanced */}
              <div className="md:col-span-4 rounded-2xl bg-[#7F2337] text-white overflow-hidden flex flex-col">
                <div className="flex-1 flex items-center justify-center bg-[#7F2337] pt-6 px-3">
                  <img
                    src="/assets/case-study/vs-meena-portrait.png"
                    alt="Illustration of Meena Shah, small business owner"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto max-h-[340px] object-contain object-center block"
                  />
                </div>
                <div className="p-6 text-center bg-gradient-to-t from-[#5F1727] to-[#7F2337]/95">
                  <p className="font-poppins font-bold text-2xl leading-tight">
                    Meena Shah
                  </p>
                  <p className="text-sm text-[#F4D9E2] mt-1">
                    Small Business Owner
                  </p>
                </div>
              </div>

              {/* Structured Manual Persona Cards */}
              <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-white dark:bg-[#1E181A] border border-[#E8DCE0] dark:border-[#2E2528]">
                  <h4 className="font-poppins text-sm font-bold text-[#8B1E41] dark:text-[#E88FA6] mb-2.5">
                    Business Background
                  </h4>
                  <p className="flex items-start gap-2.5 text-sm text-[#5A4F52] dark:text-[#CFC3C7] leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#8B1E41] dark:text-[#E88FA6] shrink-0 mt-0.5" />
                    <span>Runs a small Diwali pataka business from home.</span>
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-white dark:bg-[#1E181A] border border-[#E8DCE0] dark:border-[#2E2528]">
                  <h4 className="font-poppins text-sm font-bold text-[#8B1E41] dark:text-[#E88FA6] mb-2.5">
                    Personal &amp; Family Background
                  </h4>
                  <p className="flex items-start gap-2.5 text-sm text-[#5A4F52] dark:text-[#CFC3C7] leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#8B1E41] dark:text-[#E88FA6] shrink-0 mt-0.5" />
                    <span>A homemaker and mother, managing household responsibilities along with her business.</span>
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-white dark:bg-[#1E181A] border border-[#E8DCE0] dark:border-[#2E2528]">
                  <h4 className="font-poppins text-sm font-bold text-[#8B1E41] dark:text-[#E88FA6] mb-2.5">
                    Challenges
                  </h4>
                  <ul className="space-y-2 text-sm text-[#5A4F52] dark:text-[#CFC3C7] leading-relaxed">
                    {[
                      'Limited registration and formal business knowledge.',
                      'Difficulty in balancing home and business.',
                      'Limited access to financial resources.',
                    ].map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#8B1E41] dark:text-[#E88FA6] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-xl bg-white dark:bg-[#1E181A] border border-[#E8DCE0] dark:border-[#2E2528]">
                  <h4 className="font-poppins text-sm font-bold text-[#8B1E41] dark:text-[#E88FA6] mb-2.5">
                    Government Awareness
                  </h4>
                  <ul className="space-y-2 text-sm text-[#5A4F52] dark:text-[#CFC3C7] leading-relaxed">
                    {[
                      'Aware of government schemes like Mahila Swavalamban Scheme.',
                      'Not fully aware of all available support for small and women-run businesses.',
                    ].map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#8B1E41] dark:text-[#E88FA6] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="sm:col-span-2 p-5 rounded-xl bg-[#FCEEF2] dark:bg-[#281B20] border border-[#ECCFD8] dark:border-[#422D35] flex items-start gap-3">
                  <Lightbulb className="w-5 h-5 text-[#8B1E41] dark:text-[#E88FA6] shrink-0 mt-0.5" />
                  <p className="text-sm text-[#3A282E] dark:text-[#F4E3E8] leading-relaxed">
                    A hardworking woman entrepreneur with big aspirations, seeking easier access to support, financial security, and growth opportunities.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 06. Information Architecture (Native Clean Tree Diagram) */}
          <section className="pt-14 border-t border-[#E8DCE0] dark:border-[#2E2528] space-y-8">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9F475C] dark:text-[#E3A2B1] mb-2">
                06 · Information Architecture
              </p>
              <h3 className="font-poppins font-bold text-2xl sm:text-3xl text-[#1E1A1B] dark:text-[#F6EFF1] tracking-tight">
                Structuring the app experience
              </h3>
              <p className="mt-2.5 text-sm text-[#5A4F52] dark:text-[#CFC3C7] max-w-2xl leading-relaxed">
                Every task stays within four clear primary tabs after a short, language-first onboarding flow.
              </p>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#1C1618] border border-[#E8DCE0] dark:border-[#2E2528] p-6 sm:p-8 lg:p-10">
              {/* Top Onboarding Chain */}
              <div className="flex flex-col items-center">
                {IA_ONBOARDING.map((node) => (
                  <React.Fragment key={node.label}>
                    <div className={`w-full max-w-[260px] py-2.5 px-5 rounded-xl border text-center text-xs sm:text-sm font-poppins font-medium ${node.tone}`}>
                      {node.label}
                    </div>
                    <div className="w-px h-5 bg-[#CFC1C6] dark:bg-[#493A40]" aria-hidden="true" />
                  </React.Fragment>
                ))}

                {/* Central Home Root Node */}
                <div className="w-full max-w-[240px] py-3 px-6 rounded-xl bg-[#8B1E41] text-white text-center font-poppins font-semibold text-sm shadow-sm">
                  Home
                </div>

                {/* Desktop horizontal connector tree stem */}
                <div className="hidden lg:block w-full max-w-[820px] relative h-8" aria-hidden="true">
                  <div className="absolute left-1/2 top-0 -translate-x-1/2 w-px h-4 bg-[#CFC1C6] dark:bg-[#493A40]" />
                  <div className="absolute left-[12.5%] right-[12.5%] top-4 h-px bg-[#CFC1C6] dark:bg-[#493A40]" />
                  <div className="absolute left-[12.5%] top-4 w-px h-4 bg-[#CFC1C6] dark:bg-[#493A40]" />
                  <div className="absolute left-[37.5%] top-4 w-px h-4 bg-[#CFC1C6] dark:bg-[#493A40]" />
                  <div className="absolute left-[62.5%] top-4 w-px h-4 bg-[#CFC1C6] dark:bg-[#493A40]" />
                  <div className="absolute left-[87.5%] top-4 w-px h-4 bg-[#CFC1C6] dark:bg-[#493A40]" />
                </div>

                {/* Mobile spacer */}
                <div className="lg:hidden w-px h-6 bg-[#CFC1C6] dark:bg-[#493A40]" aria-hidden="true" />
              </div>

              {/* 4 Balanced Primary Branches */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
                {IA_BRANCHES.map((branch) => (
                  <div
                    key={branch.title}
                    className="rounded-xl border border-[#EAE0E3] dark:border-[#33272B] bg-[#FAF7F4]/70 dark:bg-[#161213] overflow-hidden flex flex-col"
                  >
                    <div className={`px-4 py-2.5 text-center font-poppins text-xs sm:text-sm font-semibold border-b border-[#EAE0E3] dark:border-[#33272B] ${branch.headerClass}`}>
                      {branch.title}
                    </div>
                    <ul className="p-3.5 space-y-2">
                      {branch.items.map((item) => (
                        <li
                          key={item}
                          className="px-3 py-2 rounded-lg bg-white dark:bg-[#201A1C] border border-[#ECE2E5] dark:border-[#32272B] text-center text-xs text-[#43393C] dark:text-[#DDD2D6] leading-snug"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 07. User Flow (Native Clean Flowchart Diagram) */}
          <section className="pt-14 border-t border-[#E8DCE0] dark:border-[#2E2528] space-y-8">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9F475C] dark:text-[#E3A2B1] mb-2">
                07 · User Flow
              </p>
              <h3 className="font-poppins font-bold text-2xl sm:text-3xl text-[#1E1A1B] dark:text-[#F6EFF1] tracking-tight">
                Recording a transaction
              </h3>
              <p className="mt-2.5 text-sm text-[#5A4F52] dark:text-[#CFC3C7] max-w-2xl leading-relaxed">
                A linear, reassuring flow designed so recording a daily sale or expense takes only a few clear taps.
              </p>
            </div>

            <div className="rounded-2xl bg-[#FDF9E8] dark:bg-[#211D14] border border-[#EAE0B8] dark:border-[#423822] p-6 sm:p-10">
              <div className="flex flex-col items-center">
                {/* Start -> Open App */}
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <span className="px-5 py-2.5 rounded-full bg-white dark:bg-[#2E281B] border border-[#DED2A2] dark:border-[#52462A] font-poppins text-xs sm:text-sm font-semibold text-[#3D311E] dark:text-[#F5E8C4]">
                    Start
                  </span>
                  <span className="text-[#9A7B2C] dark:text-[#E8CE82] text-sm font-medium" aria-hidden="true">→</span>
                  <div className="px-6 py-2.5 rounded-xl bg-[#FCEBC9] dark:bg-[#382F1B] border border-[#E6CE9C] dark:border-[#5A4C2C] text-xs sm:text-sm font-medium text-[#3D311E] dark:text-[#F5E8C4]">
                    Open Vyaapaar Saathi
                  </div>
                </div>

                {/* Main Stem Down */}
                {[
                  'Home dashboard',
                  'Select My Money',
                  'Financial Overview',
                  'Select record transaction',
                  'Transaction type',
                ].map((label) => (
                  <React.Fragment key={label}>
                    <div className="flex flex-col items-center py-0.5" aria-hidden="true">
                      <div className="w-px h-4 bg-[#C4AF78] dark:bg-[#6E5E35]" />
                      <ArrowDown className="w-3.5 h-3.5 -mt-1 text-[#9A7B2C] dark:text-[#D9BD72]" />
                    </div>
                    <div className="w-full max-w-[270px] px-5 py-2.5 rounded-xl bg-[#FCEBC9] dark:bg-[#382F1B] border border-[#E6CE9C] dark:border-[#5A4C2C] text-center text-xs sm:text-sm font-medium text-[#3D311E] dark:text-[#F5E8C4]">
                      {label}
                    </div>
                  </React.Fragment>
                ))}

                {/* Branch Split: Income / Expense */}
                <div className="w-full max-w-[360px] flex flex-col items-center" aria-hidden="true">
                  <div className="w-px h-4 bg-[#C4AF78] dark:bg-[#6E5E35]" />
                  <div className="w-1/2 h-px bg-[#C4AF78] dark:bg-[#6E5E35]" />
                  <div className="w-1/2 flex justify-between">
                    <div className="flex flex-col items-center">
                      <div className="w-px h-3 bg-[#C4AF78] dark:bg-[#6E5E35]" />
                      <ArrowDown className="w-3.5 h-3.5 -mt-1 text-[#9A7B2C] dark:text-[#D9BD72]" />
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="w-px h-3 bg-[#C4AF78] dark:bg-[#6E5E35]" />
                      <ArrowDown className="w-3.5 h-3.5 -mt-1 text-[#9A7B2C] dark:text-[#D9BD72]" />
                    </div>
                  </div>
                </div>

                <div className="w-full max-w-[360px] grid grid-cols-2 gap-4">
                  <div className="px-4 py-2.5 rounded-xl bg-white dark:bg-[#2E281B] border border-[#DED2A2] dark:border-[#52462A] text-center text-xs sm:text-sm font-semibold text-[#2E6B24] dark:text-[#9BE290]">
                    Income
                  </div>
                  <div className="px-4 py-2.5 rounded-xl bg-white dark:bg-[#2E281B] border border-[#DED2A2] dark:border-[#52462A] text-center text-xs sm:text-sm font-semibold text-[#8B1E41] dark:text-[#E88FA6]">
                    Expense
                  </div>
                </div>

                {/* Merge Branches Back */}
                <div className="w-full max-w-[360px] flex flex-col items-center" aria-hidden="true">
                  <div className="w-1/2 flex justify-between">
                    <div className="w-px h-3 bg-[#C4AF78] dark:bg-[#6E5E35]" />
                    <div className="w-px h-3 bg-[#C4AF78] dark:bg-[#6E5E35]" />
                  </div>
                  <div className="w-1/2 h-px bg-[#C4AF78] dark:bg-[#6E5E35]" />
                  <div className="w-px h-3 bg-[#C4AF78] dark:bg-[#6E5E35]" />
                  <ArrowDown className="w-3.5 h-3.5 -mt-1 text-[#9A7B2C] dark:text-[#D9BD72]" />
                </div>

                {/* Final Steps */}
                {[
                  'Enter income / expense details',
                  'Enter amount & description',
                  'Review transaction details',
                  'Submit transaction',
                  'Transaction Successful',
                  'Return to My Money',
                ].map((label, idx) => (
                  <React.Fragment key={label}>
                    <div
                      className={`w-full max-w-[290px] px-5 py-2.5 rounded-xl border text-center text-xs sm:text-sm font-medium ${
                        label === 'Transaction Successful'
                          ? 'bg-[#E7F6E9] dark:bg-[#1E2E21] border-[#B9DFBE] dark:border-[#345439] text-[#1E5C26] dark:text-[#A4E8AD]'
                          : 'bg-[#FCEBC9] dark:bg-[#382F1B] border-[#E6CE9C] dark:border-[#5A4C2C] text-[#3D311E] dark:text-[#F5E8C4]'
                      }`}
                    >
                      {label}
                    </div>
                    {idx < 5 && (
                      <div className="flex flex-col items-center py-0.5" aria-hidden="true">
                        <div className="w-px h-4 bg-[#C4AF78] dark:bg-[#6E5E35]" />
                        <ArrowDown className="w-3.5 h-3.5 -mt-1 text-[#9A7B2C] dark:text-[#D9BD72]" />
                      </div>
                    )}
                  </React.Fragment>
                ))}

                <div className="flex flex-col items-center py-0.5" aria-hidden="true">
                  <div className="w-px h-4 bg-[#C4AF78] dark:bg-[#6E5E35]" />
                  <ArrowDown className="w-3.5 h-3.5 -mt-1 text-[#9A7B2C] dark:text-[#D9BD72]" />
                </div>

                <span className="px-6 py-2 rounded-full bg-white dark:bg-[#2E281B] border border-[#DED2A2] dark:border-[#52462A] font-poppins text-xs sm:text-sm font-semibold text-[#3D311E] dark:text-[#F5E8C4]">
                  End
                </span>
              </div>
            </div>
          </section>

          {/* 08. Design System */}
          <section className="pt-14 border-t border-[#E8DCE0] dark:border-[#2E2528] space-y-8">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9F475C] dark:text-[#E3A2B1] mb-2">
                08 · Design System
              </p>
              <h3 className="font-poppins font-bold text-2xl sm:text-3xl text-[#1E1A1B] dark:text-[#F6EFF1] tracking-tight">
                Color, Typography &amp; Iconography
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {DESIGN_COLORS.map((c) => (
                <div
                  key={c.name}
                  className="p-4 rounded-xl bg-white dark:bg-[#1E181A] border border-[#E8DCE0] dark:border-[#2E2528]"
                >
                  <div
                    className="w-12 h-12 rounded-full mb-3 border border-black/10"
                    style={{ backgroundColor: c.hex }}
                    aria-hidden="true"
                  />
                  <p className="text-sm font-semibold text-[#1E1A1B] dark:text-[#F6EFF1]">{c.name}</p>
                  <p className="text-xs text-[#5A4F52] dark:text-[#CFC3C7] mt-1 leading-relaxed">{c.note}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl bg-white dark:bg-[#1E181A] border border-[#E8DCE0] dark:border-[#2E2528]">
                <p className="text-xs font-semibold text-[#8B1E41] dark:text-[#E88FA6] mb-2">Typography</p>
                <p className="text-2xl font-bold text-[#1E1A1B] dark:text-[#F6EFF1]">Urbanist</p>
                <p className="text-xs text-[#6F6266] dark:text-[#A39499] mt-1">
                  Regular · Medium · Semi-Bold · Bold · Extra-Bold
                </p>
                <p className="text-sm text-[#5A4F52] dark:text-[#CFC3C7] mt-3 leading-relaxed">
                  Chosen for friendly legibility across body copy, subheadings, section titles, and key navigation elements.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-white dark:bg-[#1E181A] border border-[#E8DCE0] dark:border-[#2E2528]">
                <p className="text-xs font-semibold text-[#8B1E41] dark:text-[#E88FA6] mb-3">Core Navigation Icons</p>
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#1E1A1B] dark:text-[#F6EFF1]">
                  <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#BE1E5A] text-white"><Home className="w-3.5 h-3.5" /> Home</span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#F4E3E7] dark:bg-[#2A2023]"><Briefcase className="w-3.5 h-3.5 text-[#BE1E5A]" /> My Business</span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#F4E3E7] dark:bg-[#2A2023]"><IndianRupee className="w-3.5 h-3.5 text-[#BE1E5A]" /> My Money</span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#F4E3E7] dark:bg-[#2A2023]"><User className="w-3.5 h-3.5 text-[#BE1E5A]" /> Account Profile</span>
                </div>
                <p className="text-xs text-[#5A4F52] dark:text-[#CFC3C7] mt-3 leading-relaxed">
                  Designed for easy navigation, quick recognition, visual communication, limited digital literacy friendliness, and consistency.
                </p>
              </div>
            </div>
          </section>

          {/* 09. High-Fidelity Screens — Clean Phone Frames Beside Explanations (Zero Maroon Background) */}
          <section className="pt-14 border-t border-[#E8DCE0] dark:border-[#2E2528] space-y-14">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9F475C] dark:text-[#E3A2B1] mb-2">
                09 · High-Fidelity Screens
              </p>
              <h3 className="font-poppins font-bold text-2xl sm:text-3xl text-[#1E1A1B] dark:text-[#F6EFF1] tracking-tight">
                Final Interface Walkthrough
              </h3>
              <p className="mt-2.5 text-sm text-[#5A4F52] dark:text-[#CFC3C7] max-w-2xl leading-relaxed">
                Tap any phone screen to inspect it up close.
              </p>
            </div>

            <div className="space-y-16">
              {SCREEN_STORIES.map((story, idx) => {
                const reversed = idx % 2 === 1;
                return (
                  <div
                    key={story.step}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pb-14 border-b border-[#EFE5E8] dark:border-[#2A2225] last:border-b-0 last:pb-0"
                  >
                    {/* Phone Frames Column (Native Ratios, Zero Maroon Background) */}
                    <div
                      className={`lg:col-span-7 grid grid-cols-2 gap-4 sm:gap-6 items-start ${
                        reversed ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      {story.frames.map((frame) => (
                        <PhoneFrame
                          key={frame.src}
                          src={frame.src}
                          alt={frame.alt}
                          onZoom={() => setZoomImg(frame)}
                        />
                      ))}
                    </div>

                    {/* Explanation Column Beside the Screens */}
                    <div
                      className={`lg:col-span-5 space-y-4 ${
                        reversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <span className="font-poppins text-xs font-semibold tracking-[0.18em] uppercase text-[#8B1E41] dark:text-[#E88FA6]">
                        Flow {story.step}
                      </span>
                      <h4 className="font-poppins font-bold text-xl sm:text-2xl text-[#1E1A1B] dark:text-[#F6EFF1] leading-snug tracking-tight">
                        {story.title}
                      </h4>
                      <p className="text-sm sm:text-[15px] text-[#5A4F52] dark:text-[#CFC3C7] leading-[1.78]">
                        {story.description}
                      </p>
                      <ul className="pt-2 space-y-2.5 text-xs sm:text-sm text-[#43393C] dark:text-[#DDD2D6]">
                        {story.highlights.map((h) => (
                          <li
                            key={h.lead}
                            className="flex items-start gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#FCEEF2]/80 dark:bg-[#241A1E] border border-[#EED8DF] dark:border-[#3A2B30]"
                          >
                            <span
                              aria-hidden="true"
                              className="w-2 h-2 rounded-full bg-[#8B1E41] dark:bg-[#E88FA6] mt-1.5 shrink-0"
                            />
                            <span className="leading-relaxed">
                              <strong className="font-poppins font-semibold text-[#8B1E41] dark:text-[#E88FA6]">
                                {h.lead}
                              </strong>{' '}
                              <span className="text-[#4E4447] dark:text-[#CFC3C7]">
                                {h.detail}
                              </span>
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Footer Links inside Modal */}
          <div className="pt-8 border-t border-[#E8DCE0] dark:border-[#2E2528] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={BEHANCE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#8B1E41] hover:bg-[#731836] text-white text-sm font-medium transition-colors whitespace-nowrap"
              >
                <span>Explore on Behance</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg border border-[#D8C5CB] dark:border-[#3D3035] hover:border-[#8B1E41] text-[#1E1A1B] dark:text-[#F6EFF1] text-sm font-medium transition-colors whitespace-nowrap"
              >
                <FileText className="w-4 h-4" />
                <span>Open Full PDF</span>
              </a>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-5 py-2.5 rounded-lg text-sm font-medium text-[#5A4F52] dark:text-[#CFC3C7] hover:text-[#1E1A1B] dark:hover:text-[#F6EFF1] transition-colors cursor-pointer"
            >
              Close Case Study
            </button>
          </div>
        </div>
      </div>

      {/* Image Zoom Lightbox */}
      {zoomImg && (
        <div
          onClick={(e) => {
            e.stopPropagation();
            setZoomImg(null);
          }}
          className="fixed inset-0 z-[60] bg-[#131011]/90 flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setZoomImg(null);
            }}
            className="absolute top-4 right-4 min-w-[44px] min-h-[44px] rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
            aria-label="Close zoomed visual"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={zoomImg.src}
            alt={zoomImg.alt}
            onClick={(e) => e.stopPropagation()}
            referrerPolicy="no-referrer"
            className="max-w-full max-h-[88vh] rounded-2xl shadow-2xl object-contain bg-white"
          />
        </div>
      )}
    </div>
  );
};

export default VyaapaarSaathiModal;
