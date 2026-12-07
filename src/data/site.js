// All the site's content lives here, so you can update text without touching page layouts.

export const company = {
  name: 'Dereje Mamo Hora Consultancy',
  short: 'DMHC',
  motto: 'Evidence. Partnership. Impact.',
  slogan: 'Building a healthier, stronger and more resilient community',
  founded: 'May 2019',
  summary:
    'Dereje Mamo Hora Consultancy (DMHC) is a registered Ethiopian consultancy established in May 2019. The firm provides technical consulting, research, monitoring, evaluation, third-party monitoring, capacity building, and advisory services to humanitarian and development organizations.',
  vision:
    'To become a leading consultancy firm in Ethiopia and the Horn of Africa delivering innovative and evidence-based solutions.',
  mission:
    'To support organizations with high-quality technical services that improve program effectiveness, accountability, and impact.',
};

// Contact details. Leave a value as '' (or a list empty) to hide it on the site.
export const contact = {
  email: 'derejemamohora@gmail.com',
  phone: '+251 93 298 8530',
  whatsapp: '+251 93 298 8530',
  linkedin: 'https://www.linkedin.com/in/dereje-mamo-hora-208a0014b/',
  offices: [
    { label: 'Holeta office', address: 'Holeta Administration Town, Oromia Region' },
    { label: 'Gelan office', address: 'Gelan Sub-city, Gelan Town, Biftu Gelan, Addis Ababa, Ethiopia' },
  ],
};

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
];

export const values = [
  'Professionalism',
  'Integrity',
  'Accountability',
  'Excellence',
  'Innovation',
  'Client Focus',
  'Inclusiveness',
  'Evidence-Based Decision Making',
];

export const technicalAreas = [
  'Nutrition',
  'Public Health',
  'Food Security',
  'Livelihoods',
  'WASH',
  'Gender',
  'Protection',
  'Research',
  'Monitoring & Evaluation',
  'Third-Party Monitoring (TPM)',
  'Surveys',
  'Capacity Building',
];

// `icon` names match the icons in src/components/Icon.astro
export const services = [
  {
    title: 'Nutrition Assessments & SMART Surveys',
    text: 'Standardized anthropometric and mortality surveys that give reliable, comparable nutrition data.',
    icon: 'wheat',
  },
  {
    title: 'CMAM & IYCF Evaluations',
    text: 'Evaluations of community-based management of acute malnutrition and infant and young child feeding programs.',
    icon: 'checklist',
  },
  {
    title: 'Food Security & Livelihood Assessments',
    text: 'Household and community-level analysis of food access, availability, utilization and livelihoods.',
    icon: 'bowl',
  },
  {
    title: 'Health Facility Assessments',
    text: 'Readiness, service availability and quality-of-care assessments of health facilities.',
    icon: 'heart',
  },
  {
    title: 'WASH Assessments & KAP Surveys',
    text: 'Water, sanitation and hygiene assessments and knowledge, attitude and practice surveys.',
    icon: 'drop',
  },
  {
    title: 'Baseline, Midline & Endline Studies',
    text: 'Rigorous studies that set benchmarks and track program progress and outcomes over time.',
    icon: 'chart',
  },
  {
    title: 'Data Quality Assessments',
    text: 'Verification of data accuracy, completeness and reliability across reporting systems.',
    icon: 'database',
  },
  {
    title: 'Third-Party Monitoring & Verification',
    text: 'Independent, on-the-ground monitoring and verification of program delivery and results.',
    icon: 'shield',
  },
  {
    title: 'Quantitative & Qualitative Research',
    text: 'Mixed-methods research, from household surveys to focus group discussions and key informant interviews.',
    icon: 'search',
  },
  {
    title: 'Capacity Building & Training',
    text: 'Practical training for program teams, enumerators and partners to strengthen local capacity.',
    icon: 'cap',
  },
];

export const founder = {
  name: 'Dereje Mamo',
  initials: 'DM',
  role: 'Founder & Lead Consultant',
  credentials: 'BSc, MPH · Certified in Project DPro · Results-Based Management',
  bio: 'Experienced Public Health and Nutrition Specialist with extensive experience supporting humanitarian and development programs.',
  expertise: [
    'Nutrition Programming',
    'Third-Party Monitoring',
    'MEAL',
    'Research',
    'Food Security',
    'Public Health',
    'Refugee Operations',
    'Stakeholder Coordination',
  ],
  // To show a photo, put it in public/images/ and set e.g. photo: '/images/dereje.jpg'
  photo: '',
};

export const clients = [
  { name: 'UNICEF' },
  { name: 'WFP', note: 'World Food Programme' },
  { name: 'ACF', note: 'Action Against Hunger' },
  { name: 'SAK Consulting' },
  { name: 'AXIOM ME Ltd' },
  { name: 'ABH Partners' },
  { name: 'One Nutrition' },
  { name: 'Government Institutions' },
  { name: 'INGOs & NGOs' },
];

export const regions = [
  'Oromia',
  'Somali',
  'Afar',
  'Benishangul Gumuz',
  'Gambella',
  'Southern Ethiopia',
  'Sidama',
  'Central Ethiopia',
  'Refugee Operations',
];

export const whyUs = [
  'Proven Track Record',
  'Strong Technical Expertise',
  'National Coverage',
  'Timely Delivery',
  'Cost-Effective Solutions',
  'High Quality Assurance Standards',
  'Extensive Humanitarian Experience',
];
