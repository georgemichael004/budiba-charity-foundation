const BASE = import.meta.env.BASE_URL;

export const SITE_IMAGES = {
  logo: `${BASE}images/official_logo.png`,
  hero: `${BASE}images/gallery/inclusive-education/education-38.jpg`,
  about: `${BASE}images/about-story.png`,
  fiveFingers: `${BASE}images/five-fingers.png`,
  officialFiveFingers: `${BASE}images/official_five_fingers.jpeg`,
};

export const ORGANIZATION = {
  name: "Budiba Charity Foundation",
  shortName: "BCF",
  registrationNumber: "INDP0006167NB",
  location: "Iganga District, Busoga Sub-region, Uganda",
  shortLocation: "Iganga District, Uganda",
  officeAddress:
    "Nambale sub county headquarters, Iganga-kaliro road, Iganga district, Uganda",
  tagline:
    "Indigenous community-rooted organization walking alongside rural households across Busoga.",
  email: "Budibafoundation23@gmail.com",
  phones: [
    { display: "+256 776032924", href: "tel:+256776032924" },
    { display: "0765062962", href: "tel:+256765062962" },
  ],
};

export const PRIMARY_NAV_ITEMS = [
  { label: "About Us", href: "#about", id: "about" },
  { label: "Five Fingers", href: "#five-fingers", id: "five-fingers" },
  { label: "What We Do", href: "#what-we-do", id: "what-we-do" },
  { label: "Where We Operate", href: "#where-we-operate", id: "where-we-operate" },
  { label: "Get Involved", href: "#get-involved", id: "get-involved" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export const PRIMARY_CTA = {
  label: "Support Today",
  href: "#donate",
  id: "donate",
};

export const HERO_IMPACT_ITEMS = [
  {
    headline: "347 Children Supported",
    detail: "Education & inclusive learning",
  },
  {
    headline: "10 Families Empowered",
    detail: "Livestock & climate agriculture",
  },
  {
    headline: "50 Trees Planted",
    detail: "Environmental restoration",
  },
  {
    headline: "Iganga District, Uganda",
    detail: "Our local operational home",
  },
];

export const FIVE_FINGERS_PILLARS = [
  {
    number: "01",
    title: "Inclusive Education",
    summary:
      "Supporting rural learners, scholastic access, and safe community learning pathways so every child can thrive.",
  },
  {
    number: "02",
    title: "Sustainable Agriculture",
    summary:
      "Climate-resilient smallholder farming, seed stewardship, and soil restoration rooted in Busoga's farming households.",
  },
  {
    number: "03",
    title: "Livelihoods & Enterprise",
    summary:
      "Household savings groups, vocational skills, and dignified micro-enterprise opportunities led by women and youth.",
  },
  {
    number: "04",
    title: "WASH",
    summary:
      "Clean water access, community sanitation, and practical household hygiene partnerships across rural parishes.",
  },
  {
    number: "05",
    title: "Environmental Stewardship",
    summary:
      "Native tree nurseries, watershed care, and community agroforestry protecting land for future generations.",
  },
];
