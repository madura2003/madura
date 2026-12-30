export interface NavLink {
  label: string;
  href: string;
}

export interface ClassItem {
  id: string;
  name: string;
  subtitle?: string;
  batch: '2027' | '2028' | '2029';
  type: string;
  day: string;
  time: string;
  period: string;
  note?: string;
  whatsappMessage: string;
}

export interface LocationItem {
  id: string;
  name: string;
  region: string;
  mode: 'physical' | 'online';
  modeLabel: string;
  description: string;
}

export interface BankAccount {
  id: string;
  bankNameSi: string;
  bankNameEn: string;
  bankShort: string;
  accountNumber: string;
  accountHolder: string;
  branchSi: string;
  branchEn: string;
  accent: 'boc' | 'peoples';
}

export interface ClassFeeItem {
  id: string;
  title: string;
  batchLabel: string;
  price: string;
  periodLabel: string;
  subtitle: string;
  highlight: boolean;
  whatsappMessage: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  width: number;
  height: number;
  title: string;
  caption: string;
  category?: 'notes' | 'study-space';
}

export const TEACHER_INFO = {
  nameSi: 'මධුර කෝකිල',
  nameEn: 'Madura Kokila',
  slogan: 'හීන අස්වද්දන GEO පන්තිය',
  subject: 'අ.පො.ස. උසස් පෙළ භූගෝල විද්‍යාව – සිංහල මාධ්‍යය',
  subjectShort: 'A/L Geography • Sinhala Medium',
  qualification: 'BSc (Hons) in Geographical Information Science (GIS)',
  university: 'University of Peradeniya',
  achievementShort: '2022 A/L මාතර දිස්ත්‍රික්කයේ 12 වන ස්ථානය',
  achievementFull:
    '2022 වසරේ අ.පො.ස. උසස් පෙළ කලා අංශයෙන් මාතර දිස්ත්‍රික්කයේ 12 වන ස්ථානය.',
  bioParagraph1:
    'පේරාදෙණිය විශ්වවිද්‍යාලයේ භූගෝලීය තොරතුරු විද්‍යාව (GIS) පිළිබඳ ගෞරව උපාධිධාරියෙකු වන මධුර කෝකිල, 2022 වසරේ අ.පො.ස. උසස් පෙළ කලා අංශයෙන් මාතර දිස්ත්‍රික්කයේ 12 වන ස්ථානය හිමිකරගත් අයෙකි.',
  bioParagraph2:
    'භූගෝල විද්‍යාව සරලව, පැහැදිලිව සහ මතකයේ රැඳෙන අයුරින් ඉගෙනීමට සිසුන්ට මඟ පෙන්වීම මෙම පන්තියේ අරමුණයි.',
} as const;

export const CONTACT = {
  phoneDisplay: '077 083 8650',
  phoneHref: 'tel:+94770838650',
  whatsappNumber: '94770838650',
  defaultMessage:
    'ආයුබෝවන් සර්, ඔබගේ භූගෝල විද්‍යා පන්තියට සම්බන්ධ වීම සඳහා වැඩි විස්තර දැනගැනීමට කැමතියි.',
  youtubeUrl: 'https://www.youtube.com/@MaduraKokila-i7e',
  youtubeHandle: '@MaduraKokila-i7e',
  tiktokUrl: 'https://www.tiktok.com/@madura.kokila?_r=1&_t=ZS-9CVmLtWCnsw',
  tiktokHandle: '@madura.kokila',
  facebookPromoUrl: 'https://www.facebook.com/share/r/1RAUoDEEcQ/',
} as const;

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '/madura';

export function withBasePath(path: string): string {
  if (!path.startsWith('/')) return path;
  if (!BASE_PATH || path === BASE_PATH || path.startsWith(`${BASE_PATH}/`)) {
    return path;
  }
  return `${BASE_PATH}${path}`;
}

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? CONTACT.defaultMessage;
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS: NavLink[] = [
  { label: 'මුල් පිටුව', href: '#home' },
  { label: 'ගුරුවරයා', href: '#about' },
  { label: 'පළමු පාඩම', href: '#videos' },
  { label: 'කාලසටහන', href: '#schedule' },
  { label: 'ගාස්තු හා ගෙවීම්', href: '#payment' },
  { label: 'ළමයින්ගේ වැඩ', href: '#student-work' },
  { label: 'සිසු අදහස්', href: '#reviews' },
  { label: 'සම්බන්ධ වන්න', href: '#contact' },
];

export const SCHEDULE_ANNOUNCEMENT = {
  badge: '2027 දෙවන කණ්ඩායම • නව ඇරඹුම',
  title: '2027 දෙවන කණ්ඩායම මුල සිට ආරම්භ වේ',
  subtitle: '2027 Geography Theory & Revision – ජනවාරි',
  topics: 'භූ රූපික ක්‍රියාවලිය හා ලෝක ජන සංඛ්‍යාව',
  whatsappMessage:
    'ආයුබෝවන් සර්, ජනවාරි මස මුල සිට ආරම්භ වන 2027 දෙවන කණ්ඩායම (භූ රූපික ක්‍රියාවලිය හා ලෝක ජන සංඛ්‍යාව) සඳහා සම්බන්ධ වීමට විස්තර දැනගැනීමට කැමතියි.',
} as const;

export const CLASS_SCHEDULE: ClassItem[] = [
  {
    id: '2027-theory-physical',
    name: '2027 Theory',
    subtitle: 'භෞතික භූගෝල විද්‍යාව',
    batch: '2027',
    type: 'Theory',
    day: 'සෑම බදාදා දිනකම',
    time: '6:00 – 8:00',
    period: 'ප.ව.',
    note: '2028 Theory පන්තියද මෙම 2027 Theory පන්තිය සමඟම පැවැත්වේ',
    whatsappMessage:
      'ආයුබෝවන් සර්, 2027 Theory – භෞතික භූගෝල විද්‍යාව (බදාදා ප.ව. 6:00 – 8:00) පන්තියට සම්බන්ධ වීම සඳහා වැඩි විස්තර දැනගැනීමට කැමතියි.',
  },
  {
    id: '2027-theory-human',
    name: '2027 Theory',
    subtitle: 'මානුෂ භූගෝල විද්‍යාව',
    batch: '2027',
    type: 'Theory',
    day: 'සෑම බදාදා දිනකම',
    time: '8:15 – 10:15',
    period: 'රාත්‍රී',
    whatsappMessage:
      'ආයුබෝවන් සර්, 2027 Theory – මානුෂ භූගෝල විද්‍යාව (බදාදා රාත්‍රී 8:15 – 10:15) පන්තියට සම්බන්ධ වීම සඳහා වැඩි විස්තර දැනගැනීමට කැමතියි.',
  },
  {
    id: '2027-revision-paper',
    name: '2027 Revision & Paper Class',
    subtitle: 'පුනරීක්ෂණ සහ ප්‍රශ්න පත්‍ර පන්තිය',
    batch: '2027',
    type: 'Revision & Paper',
    day: 'සෑම සෙනසුරාදා දිනකම',
    time: '6:00 – 10:00',
    period: 'ප.ව.',
    whatsappMessage:
      'ආයුබෝවන් සර්, 2027 Revision & Paper Class (සෙනසුරාදා ප.ව. 6:00 – 10:00) පන්තියට සම්බන්ධ වීම සඳහා වැඩි විස්තර දැනගැනීමට කැමතියි.',
  },
  {
    id: '2028-theory',
    name: '2028 Theory',
    subtitle: 'භෞතික භූගෝල විද්‍යාව',
    batch: '2028',
    type: 'Theory',
    day: 'සෑම බදාදා දිනකම',
    time: '6:00 – 8:00',
    period: 'ප.ව.',
    note: '2027 Theory පන්තිය සමඟම පැවැත්වේ',
    whatsappMessage:
      'ආයුබෝවන් සර්, 2028 Theory (බදාදා ප.ව. 6:00 – 8:00) භූගෝල විද්‍යා පන්තියට සම්බන්ධ වීම සඳහා වැඩි විස්තර දැනගැනීමට කැමතියි.',
  },
  {
    id: '2029-theory',
    name: '2029 Theory',
    subtitle: 'අ.පො.ස. උසස් පෙළ භූගෝල විද්‍යාව – Theory',
    batch: '2029',
    type: 'Theory',
    day: 'සෑම ඉරිදා දිනකම',
    time: '6:00 – 8:00',
    period: 'ප.ව.',
    whatsappMessage:
      'ආයුබෝවන් සර්, 2029 Theory (ඉරිදා ප.ව. 6:00 – 8:00) භූගෝල විද්‍යා පන්තියට සම්බන්ධ වීම සඳහා වැඩි විස්තර දැනගැනීමට කැමතියි.',
  },
];

export const CLASS_LOCATIONS: LocationItem[] = [
  {
    id: 'sarasavi-akuressa',
    name: 'සරසවි – අකුරැස්ස',
    region: 'අකුරැස්ස',
    mode: 'physical',
    modeLabel: 'භෞතික පන්ති',
    description:
      'අකුරැස්ස ප්‍රදේශයේ සිසුන් සඳහා සරසවි ආයතනයේදී පැවැත්වෙන භෞතික පන්ති. වැඩි විස්තර WhatsApp හරහා ලබාගන්න.',
  },
  {
    id: 'the-best-kotapola',
    name: 'The Best – කොටපොල',
    region: 'කොටපොල',
    mode: 'physical',
    modeLabel: 'භෞතික පන්ති',
    description:
      'කොටපොල ප්‍රදේශයේ සිසුන් සඳහා The Best ආයතනයේදී පැවැත්වෙන භෞතික පන්ති. වැඩි විස්තර WhatsApp හරහා ලබාගන්න.',
  },
  {
    id: 'online-islandwide',
    name: 'Online – දිවයින පුරා',
    region: 'ශ්‍රී ලංකාව පුරා',
    mode: 'online',
    modeLabel: 'මාර්ගගත පන්ති',
    description:
      'ශ්‍රී ලංකාවේ ඕනෑම ප්‍රදේශයක සිට සජීවීව සහ පහසුවෙන් සම්බන්ධ විය හැකි මාර්ගගත භූගෝල විද්‍යා පන්ති.',
  },
];

export const CLASS_FEES: ClassFeeItem[] = [
  {
    id: '2027-full',
    title: '2027 Theory & Revision & Paper Class',
    batchLabel: '2027 A/L',
    price: 'රු. 3,000/=',
    periodLabel: 'මාසික පන්ති ගාස්තුව',
    subtitle: 'Theory, Revision සහ Paper Class සියල්ලම ඇතුළත්',
    highlight: false,
    whatsappMessage:
      'ආයුබෝවන් සර්, 2027 Theory & Revision & Paper Class (රු. 3,000/=) සඳහා ලියාපදිංචි වීමට වැඩි විස්තර දැනගැනීමට කැමතියි.',
  },
  {
    id: '2028-theory-fee',
    title: '2028 Theory',
    batchLabel: '2028 A/L',
    price: 'රු. 2,500/=',
    periodLabel: 'මාසික පන්ති ගාස්තුව',
    subtitle: 'අ.පො.ස. උසස් පෙළ භූගෝල විද්‍යාව – Theory',
    highlight: false,
    whatsappMessage:
      'ආයුබෝවන් සර්, 2028 Theory (රු. 2,500/=) පන්තිය සඳහා ලියාපදිංචි වීමට වැඩි විස්තර දැනගැනීමට කැමතියි.',
  },
  {
    id: '2029-theory-fee',
    title: '2029 Theory',
    batchLabel: '2029 A/L',
    price: 'රු. 2,500/=',
    periodLabel: 'මාසික පන්ති ගාස්තුව',
    subtitle: 'අ.පො.ස. උසස් පෙළ භූගෝල විද්‍යාව – Theory',
    highlight: false,
    whatsappMessage:
      'ආයුබෝවන් සර්, 2029 Theory (රු. 2,500/=) පන්තිය සඳහා ලියාපදිංචි වීමට වැඩි විස්තර දැනගැනීමට කැමතියි.',
  },
  {
    id: 'past-recordings-package',
    title: 'පසුගිය පාඩම් Recording සහ නිබන්ධන පැකේජය',
    batchLabel: 'Special Package',
    price: 'රු. 5,000/=',
    periodLabel: 'සම්පූර්ණ පැකේජ ගාස්තුව',
    subtitle: 'පසුගිය සියලුම පාඩම් Recordings සහ නිබන්ධන ඇතුළත්',
    highlight: true,
    whatsappMessage:
      'ආයුබෝවන් සර්, පසුගිය පාඩම් Recording සහ නිබන්ධන පැකේජය (රු. 5,000/=) ලබා ගැනීමට වැඩි විස්තර දැනගැනීමට කැමතියි.',
  },
];

export const FIRST_RECORDING = {
  youtubeId: '9eMIWYj_ygc',
  youtubeUrl: 'https://youtu.be/9eMIWYj_ygc?si=KXLtYfLKu14Ety7i',
  title: 'පද්ධති සංකල්පය – DAY 01',
  badge: 'පළවෙනි Recording එක • නොමිලේ නරඹන්න',
  teacherNote:
    'පුතා පළවෙනි Recording එක බලලා පුතාට තේරෙනවානම් පුතාට පුළුවන් පන්තියට සම්බන්ධ වන්න.',
  whatsappMessage:
    'ආයුබෝවන් සර්, පළවෙනි Recording එක බැලුවා. භූගෝල විද්‍යා පන්තියට සම්බන්ධ වීම සඳහා වැඩි විස්තර දැනගැනීමට කැමතියි.',
} as const;

export const PROMO_VIDEO = {
  url: 'https://www.facebook.com/share/r/1RAUoDEEcQ/',
  platform: 'Facebook Reel',
  title: 'හීන අස්වද්දන GEO පන්තිය – ප්‍රවර්ධන වීඩියෝව',
  description:
    'අපේ භූගෝල විද්‍යා පන්තියේ විශේෂත්වය, ඉගැන්වීම් රටාව සහ සිසුන් වෙනුවෙන් ලැබෙන වැඩපිළිවෙළ කෙටියෙන් නරඹන්න.',
  posterSrc: withBasePath('/images/teacher/madura-portrait.jpg'),
} as const;

export const PAYMENT_ACCOUNTS: BankAccount[] = [
  {
    id: 'boc-akuressa',
    bankNameSi: 'ලංකා බැංකුව',
    bankNameEn: 'Bank of Ceylon',
    bankShort: 'BOC',
    accountNumber: '93167183',
    accountHolder: 'E.N.MADURA KOKILA',
    branchSi: 'අකුරැස්ස ශාඛාව',
    branchEn: 'Akuressa Branch',
    accent: 'boc',
  },
  {
    id: 'peoples-akuressa',
    bankNameSi: 'මහජන බැංකුව',
    bankNameEn: "People's Bank",
    bankShort: "PEOPLE'S BANK",
    accountNumber: '117200140074869',
    accountHolder: 'E.N.MADURA KOKILA',
    branchSi: 'අකුරැස්ස ශාඛාව',
    branchEn: 'Akuressa Branch',
    accent: 'peoples',
  },
];

export const PAYMENT_DELIVERY_NOTE =
  'මුදල් ගෙවීමෙන් පසු ඔබගේ නිබන්ධන නිවසටම එවනු ලැබේ.';

export const PAYMENT_SLIP_WHATSAPP_MESSAGE =
  'ආයුබෝවන් සර්, පන්ති ගාස්තු ගෙවීම සිදු කළා. මගේ ගෙවීම් රිසිට්පත (Payment Slip) සහ නිබන්ධන එවිය යුතු ලිපිනය මෙහි එවමි.';

export const TUTE_MATERIALS: GalleryImage[] = [
  {
    id: 'tute-intro',
    src: withBasePath('/images/tutes/tute-intro-geography.jpg'),
    width: 1600,
    height: 1142,
    title: 'භූගෝල විද්‍යාව හඳුන්වා දීම',
    caption: 'අ.පො.ස. උසස් පෙළ භූගෝල විද්‍යාව මූලික හැඳින්වීමේ නිබන්ධනය',
  },
  {
    id: 'tute-01',
    src: withBasePath('/images/tutes/tute-01-systems.jpg'),
    width: 1600,
    height: 1142,
    title: 'Tute 01 – පද්ධති සංකල්පය',
    caption: 'පද්ධති සංකල්පය සහ පෘථිවි උප පද්ධති සම්බන්ධ නිබන්ධනය',
  },
  {
    id: 'tute-02',
    src: withBasePath('/images/tutes/tute-02-earth-structure.jpg'),
    width: 1600,
    height: 1142,
    title: 'Tute 02 – පෘථිවි ව්‍යුහය හා සංයුතිය',
    caption: 'භෞතික භූගෝල විද්‍යාව – පෘථිවි ව්‍යුහය හා සංයුතිය',
  },
  {
    id: 'tute-03',
    src: withBasePath('/images/tutes/tute-03-data-statistics.jpg'),
    width: 1600,
    height: 1142,
    title: 'Tute 03 – දත්ත හා තොරතුරු විශ්ලේෂණය',
    caption: 'ප්‍රායෝගික භූගෝල විද්‍යාව – දත්ත, තොරතුරු විශ්ලේෂණය හා සංඛ්‍යානය',
  },
  {
    id: 'tute-04',
    src: withBasePath('/images/tutes/tute-04-geomorphic.jpg'),
    width: 1280,
    height: 914,
    title: 'Tute 04 – භූ රූපික ක්‍රියාවලිය',
    caption: 'භෞතික භූගෝල විද්‍යාව – අන්තර්ජන්‍ය හා බහිර්ජන්‍ය බලවේග',
  },
];

export const STUDENT_WORKS: GalleryImage[] = [
  {
    id: 'weda-01',
    src: withBasePath('/images/weda/weda-01-mindmap-systems.jpg'),
    width: 929,
    height: 1258,
    title: 'පද්ධති සංකල්පය – Mind Map',
    caption: 'සිසුන් විසින්ම සකස් කළ වර්ණවත් Mind Map කෙටි සටහනක්',
    category: 'notes',
  },
  {
    id: 'weda-02',
    src: withBasePath('/images/weda/weda-02-yellow-mindmap.jpg'),
    width: 1036,
    height: 1279,
    title: 'භෞතික භූගෝල විද්‍යාව – සටහන',
    caption: 'පද්ධති සංකල්පය, ජල ගෝලය, වායු ගෝලය සහ ශිලා ගෝලය ඇතුළත් සම්පූර්ණ Mind Map සටහන',
    category: 'notes',
  },
  {
    id: 'weda-03',
    src: withBasePath('/images/weda/weda-03-dual-mindmap-closeup.jpg'),
    width: 1438,
    height: 1006,
    title: 'පද්ධති හා ගෝල – ද්විත්ව Mind Map',
    caption: 'පැහැදිලි රූප සටහන් සහ සාරාංශගත කරුණු සමඟ නිර්මාණය කළ Mind Map යුගලය',
    category: 'notes',
  },
  {
    id: 'weda-04',
    src: withBasePath('/images/weda/weda-04-wallchart-biosphere.jpg'),
    width: 1030,
    height: 1280,
    title: 'පද්ධති සංකල්පය – බිත්ති ප්‍රස්තාරය (01)',
    caption: 'ජෛව ගෝලීය පද්ධතිය සහ සංවිධාන මට්ටම් ශ්‍රේණි දැක්වෙන නිර්මාණශීලී සටහන',
    category: 'notes',
  },
  {
    id: 'weda-05',
    src: withBasePath('/images/weda/weda-05-wallchart-spheres.jpg'),
    width: 979,
    height: 1280,
    title: 'පද්ධති සංකල්පය – බිත්ති ප්‍රස්තාරය (02)',
    caption: 'ජල ගෝලය, වායු ගෝලය සහ ශිලා ගෝලය පිළිබඳ විස්තරාත්මක සටහන',
    category: 'notes',
  },
  {
    id: 'weda-06',
    src: withBasePath('/images/weda/weda-06-wallchart-full.jpg'),
    width: 960,
    height: 1280,
    title: 'සම්පූර්ණ බිත්ති සටහන',
    caption: 'පාඩම පහසුවෙන් මතක තබා ගැනීමට බිත්තියේ ප්‍රදර්ශනය කර ඇති සම්පූර්ණ චාට් සටහන',
    category: 'notes',
  },
  {
    id: 'weda-07',
    src: withBasePath('/images/weda/weda-07-desk-mindmap.jpg'),
    width: 1600,
    height: 1028,
    title: 'පාඩම් මේසය මත Mind Map නිර්මාණ',
    caption: 'රාත්‍රී පාඩම් අතරතුර සිසුවෙකු සකස් කළ කෙටි සටහන්',
    category: 'notes',
  },
  {
    id: 'weda-08',
    src: withBasePath('/images/weda/weda-08-study-desk.jpg'),
    width: 1280,
    height: 960,
    title: 'ඉලක්කය වෙත යන පාඩම් මේසය',
    caption: 'සැලසුම්සහගතව පාඩම් වැඩ කරන සිසුවෙකුගේ පාඩම් පරිසරය',
    category: 'study-space',
  },
  {
    id: 'weda-09',
    src: withBasePath('/images/weda/weda-09-peradeniya-dream.jpg'),
    width: 1280,
    height: 960,
    title: 'සරසවි සිහිනය සහ අධිෂ්ඨානය',
    caption: 'පේරාදෙණිය විශ්වවිද්‍යාලය ඉලක්ක කරගත් සිසුවෙකුගේ පෙළඹවීමේ සටහන්',
    category: 'study-space',
  },
  {
    id: 'weda-10',
    src: withBasePath('/images/weda/weda-10-study-corner.jpg'),
    width: 960,
    height: 1280,
    title: 'ආලෝකමත් පාඩම් කලාපය',
    caption: 'තමන්ගේම අධ්‍යයන අරමුණු සමඟ සකස් කළ සිසු අධ්‍යයන කලාපය',
    category: 'study-space',
  },
  {
    id: 'weda-11',
    src: withBasePath('/images/weda/weda-11-study-timetable.jpg'),
    width: 960,
    height: 1280,
    title: 'සතිපතා පාඩම් කාලසටහන',
    caption: 'විෂයන් සමබරව අධ්‍යයනය කිරීමට සිසුවෙකු සැකසූ දෛනික කාලසටහන',
    category: 'study-space',
  },
];

export const FEATURED_REVIEW_QUOTE =
  'කියන්න සතුටුයි සර්, මම මේක හැදුවේ තනියම. පාඩම් කළා මුලින්. ඊට පස්සේ මතකෙන් හැදුවා. පොඩි අඩුපාඩු ටිකක් තිබුණා. ඒ ටිකත් හදාගත්තා. පාඩම් කටපාඩම් වෙන විදියට උගන්නනවට සර්ට පිං. 🙏💚';

export const STUDENT_REVIEWS: GalleryImage[] = [
  {
    id: 'review-01',
    src: withBasePath('/images/reviews/review-01-featured.jpg'),
    width: 903,
    height: 1600,
    title: 'සිසු ප්‍රතිචාරය 01',
    caption:
      'පාඩම තනියම මතකයෙන් Mind Map ලෙස නිර්මාණය කළ සිසුවෙකුගේ සැබෑ ප්‍රතිචාරය',
  },
  {
    id: 'review-02',
    src: withBasePath('/images/reviews/review-02-enthusiasm.jpg'),
    width: 1080,
    height: 1392,
    title: 'සිසු ප්‍රතිචාරය 02',
    caption: 'පන්තියේ ඉගැන්වීමේ ක්‍රමය නිසා ඉගෙනීමට ඇති වූ උනන්දුව පිළිබඳ ප්‍රතිචාරය',
  },
  {
    id: 'review-03',
    src: withBasePath('/images/reviews/review-03-easy-subject.jpg'),
    width: 1080,
    height: 543,
    title: 'සිසු ප්‍රතිචාරය 03',
    caption: 'භූගෝල විද්‍යාව පහසුවෙන් අවබෝධ කරගත් සිසුවෙකුගේ අදහස',
  },
  {
    id: 'review-04',
    src: withBasePath('/images/reviews/review-04-marks.jpg'),
    width: 1080,
    height: 893,
    title: 'සිසු ප්‍රතිචාරය 04',
    caption:
      'පැහැදිලි ඉගැන්වීම හරහා ලකුණු වර්ධනය කරගත් සිසුවෙකුගේ ප්‍රතිචාරය (පෞද්ගලික තොරතුරු ආරක්ෂා කර ඇත)',
  },
  {
    id: 'review-05',
    src: withBasePath('/images/reviews/review-05-recording.jpg'),
    width: 1080,
    height: 1005,
    title: 'සිසු ප්‍රතිචාරය 05',
    caption:
      'පටිගත කළ පාඩම නැරඹීමෙන් පසු පැහැදිලි අවබෝධයක් ලැබූ සිසුවෙකුගේ ප්‍රතිචාරය (පෞද්ගලික තොරතුරු ආරක්ෂා කර ඇත)',
  },
];
