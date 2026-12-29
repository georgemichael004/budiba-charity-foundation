const BASE = import.meta.env.BASE_URL;

/**
 * Helper for building GitHub Pages-safe gallery image URLs.
 * To add or replace photos, drop files into public/images/gallery/<folder>/
 * and add an entry to GALLERY_IMAGES below.
 */
function galleryPath(folder, filename) {
  return `${BASE}images/gallery/${folder}/${filename}`;
}

export const GALLERY_CATEGORIES = [
  "All",
  "Inclusive Education",
  "Sustainable Agriculture",
  "Livelihoods",
  "WASH",
  "Environment",
];

/**
 * Curated documentary field photos from Iganga District, Uganda.
 * The first 12 entries intentionally represent all five BCF programs so
 * visitors immediately see the full Five Fingers model in the initial view.
 */
export const GALLERY_IMAGES = [
  // --- Featured Opening 12 (All 5 Programs Represented) ---
  {
    id: "edu-37",
    src: galleryPath("inclusive-education", "education-37.jpg"),
    category: "Inclusive Education",
    alt: "School children in Iganga District holding newly distributed exercise books in front of the Budiba Charity Foundation banner",
    caption:
      "Pupils celebrating new scholastic materials beneath the Budiba Charity Foundation banner in Iganga District.",
  },
  {
    id: "agr-01",
    src: galleryPath("sustainable-agriculture", "agriculture-01.jpg"),
    category: "Sustainable Agriculture",
    alt: "Rural women and youth standing outdoors with goats distributed by Budiba Charity Foundation",
    caption:
      "Families and women farmers receiving goats as living assets to strengthen household nutrition and income.",
  },
  {
    id: "env-01",
    src: galleryPath("environment", "environment-01.jpg"),
    category: "Environment",
    alt: "Students, teachers, and community members gathered together planting a tree sapling in Iganga",
    caption:
      "Community members and students planting a young tree together through our Green Siblings Initiative.",
  },
  {
    id: "liv-01",
    src: galleryPath("livelihoods", "livelihoods-01.jpg"),
    category: "Livelihoods",
    alt: "Instructor guiding young learners on a sewing machine during outdoor vocational tailoring training",
    caption:
      "Practical vocational tailoring skills training equipping youth with hands-on income-generating trades.",
  },
  {
    id: "wash-07",
    src: galleryPath("wash", "wash-07.jpg"),
    category: "WASH",
    alt: "Adolescent schoolgirls holding reusable sanitary pad packs under a shade tree with a BCF coordinator",
    caption:
      "Teenage schoolgirls receiving sanitary pads through our PadHer initiative to keep girls in school with dignity.",
  },
  {
    id: "edu-48",
    src: galleryPath("inclusive-education", "education-48.jpg"),
    category: "Inclusive Education",
    alt: "Young school pupils seated outdoors enjoying hot nutritious meals on plates",
    caption:
      "Sponsored pupils sharing a warm, nutritious meal through our Shame on Hunger school feeding initiative.",
  },
  {
    id: "agr-02",
    src: galleryPath("sustainable-agriculture", "agriculture-02.jpg"),
    category: "Sustainable Agriculture",
    alt: "BCF field coordinator handing a chicken to a rural mother as part of poultry livelihood support",
    caption:
      "Delivering poultry starter support to help rural households build climate-resilient food security.",
  },
  {
    id: "env-02",
    src: galleryPath("environment", "environment-02.jpg"),
    category: "Environment",
    alt: "Students and local leaders standing in a circle tending a newly planted sapling",
    caption:
      "Nurturing young trees with school learners to restore local canopy and build climate resilience.",
  },
  {
    id: "liv-03",
    src: galleryPath("livelihoods", "livelihoods-03.jpg"),
    category: "Livelihoods",
    alt: "Local tailoring trainer demonstrating sewing machine stitching to rural youth",
    caption:
      "Mentoring youth in tailoring and practical craftsmanship for long-term financial independence.",
  },
  {
    id: "wash-02",
    src: galleryPath("wash", "wash-02.jpg"),
    category: "WASH",
    alt: "Group of uniformed schoolgirls holding purple sanitary pad packs smiling outdoors",
    caption:
      "PadHer menstrual hygiene distribution supporting uninterrupted school attendance for adolescent girls.",
  },
  {
    id: "edu-11",
    src: galleryPath("inclusive-education", "education-11.jpg"),
    category: "Inclusive Education",
    alt: "Smiling rural pupils holding up new exercise books alongside a BCF educator",
    caption:
      "Pupils and coordinators celebrating termly scholastic materials across partner primary schools.",
  },
  {
    id: "wash-05",
    src: galleryPath("wash", "wash-05.jpg"),
    category: "WASH",
    alt: "Young boy filling a yellow jerrycan from an unprotected natural water hole surrounded by vegetation",
    caption:
      "Daily reality at unprotected rural water sources—showing why borehole repairs and shallow wells save lives.",
  },

  // --- Remaining Field Photos Across All Categories ---
  {
    id: "liv-02",
    src: galleryPath("livelihoods", "livelihoods-02.jpg"),
    category: "Livelihoods",
    alt: "Students practicing garment sewing on a treadle sewing machine beside a brick school wall",
    caption:
      "Building practical tailoring skills that open pathways to youth-led micro-enterprises.",
  },
  {
    id: "wash-01",
    src: galleryPath("wash", "wash-01.jpg"),
    category: "WASH",
    alt: "BCF team member handing bundled sanitary pad packs to a mother and schoolgirls",
    caption:
      "Partnering with mothers and schoolgirls during community PadHer dignity kit distribution.",
  },
  {
    id: "wash-03",
    src: galleryPath("wash", "wash-03.jpg"),
    category: "WASH",
    alt: "Adolescent girls seated together outdoors holding sanitary pads during a menstrual hygiene session",
    caption:
      "Open menstrual hygiene management conversations helping girls stay confident in class.",
  },
  {
    id: "wash-04",
    src: galleryPath("wash", "wash-04.jpg"),
    category: "WASH",
    alt: "Row of primary schoolgirls holding sanitary pad packs outdoors at their school",
    caption:
      "Equipping adolescent learners with sanitary supplies through our PadHer initiative.",
  },
  {
    id: "wash-06",
    src: galleryPath("wash", "wash-06.jpg"),
    category: "WASH",
    alt: "Young children standing beside a makeshift reed and thatch school latrine enclosure",
    caption:
      "Makeshift rural school sanitation structures underscoring the need for safe, gender-responsive latrines.",
  },
  {
    id: "wash-08",
    src: galleryPath("wash", "wash-08.jpg"),
    category: "WASH",
    alt: "Large group of schoolgirls holding sanitary pad packs beneath a large shade tree with BCF staff",
    caption:
      "School-wide menstrual hygiene outreach reducing period-related absenteeism across Iganga.",
  },
  {
    id: "wash-09",
    src: galleryPath("wash", "wash-09.jpg"),
    category: "WASH",
    alt: "Two boys carrying yellow jerrycans to fetch water from an open muddy pond in rural Busoga",
    caption:
      "Children walking to unsafe open waterholes—motivating BCF's community clean water initiatives.",
  },
  {
    id: "edu-46",
    src: galleryPath("inclusive-education", "education-46.jpg"),
    category: "Inclusive Education",
    alt: "School children seated on wooden benches eating hot meals together during Shame on Hunger outreach",
    caption:
      "Shame on Hunger school meal distribution helping vulnerable learners focus and stay in class.",
  },
  {
    id: "edu-47",
    src: galleryPath("inclusive-education", "education-47.jpg"),
    category: "Inclusive Education",
    alt: "Teachers and caregivers serving warm food plates to young pupils seated outdoors",
    caption:
      "Caregivers and BCF volunteers serving nutritious lunches to rural school children.",
  },
  {
    id: "edu-49",
    src: galleryPath("inclusive-education", "education-49.jpg"),
    category: "Inclusive Education",
    alt: "Two women preparing large pots of hot food over an outdoor hearth for sponsored school children",
    caption:
      "Local community cooks preparing hot meals for our Shame on Hunger feeding outreach.",
  },
  {
    id: "edu-50",
    src: galleryPath("inclusive-education", "education-50.jpg"),
    category: "Inclusive Education",
    alt: "Close-up of a young child supported through BCF's inclusive disability care outreach in Iganga",
    caption:
      "Walking alongside children with disabilities and their families to break stigma and expand inclusive care.",
  },
  {
    id: "edu-39",
    src: galleryPath("inclusive-education", "education-39.jpg"),
    category: "Inclusive Education",
    alt: "Rural pupils holding notebooks in front of a thatched classroom with the Budiba Charity Foundation banner",
    caption:
      "Community scholastic distribution at a rural learning center in Iganga District.",
  },
  {
    id: "edu-01",
    src: galleryPath("inclusive-education", "education-01.jpg"),
    category: "Inclusive Education",
    alt: "Young children gathered outside a rustic wooden rural classroom in Iganga",
    caption: "Rural school learners gathering outside their community classroom.",
  },
  {
    id: "edu-02",
    src: galleryPath("inclusive-education", "education-02.jpg"),
    category: "Inclusive Education",
    alt: "Pupils studying on simple wooden benches outdoors beside a temporary classroom",
    caption: "Learners writing at shared wooden desks beneath shade trees.",
  },
  {
    id: "edu-03",
    src: galleryPath("inclusive-education", "education-03.jpg"),
    category: "Inclusive Education",
    alt: "Group of young pupils standing together holding new exercise books",
    caption: "Children proudly displaying their termly exercise books and pens.",
  },
  {
    id: "edu-04",
    src: galleryPath("inclusive-education", "education-04.jpg"),
    category: "Inclusive Education",
    alt: "Young girl smiling while holding a fresh stack of colorful exercise books",
    caption: "A young learner holding her newly received scholastic pack.",
  },
  {
    id: "edu-05",
    src: galleryPath("inclusive-education", "education-05.jpg"),
    category: "Inclusive Education",
    alt: "Young boy looking happily at his new exercise books and pencils",
    caption: "Scholastic essentials bringing excitement to a new school term.",
  },
  {
    id: "edu-06",
    src: galleryPath("inclusive-education", "education-06.jpg"),
    category: "Inclusive Education",
    alt: "BCF volunteer handing stacked notebooks across a wooden table to waiting pupils",
    caption: "Coordinating termly book distribution directly with local teachers and pupils.",
  },
  {
    id: "edu-07",
    src: galleryPath("inclusive-education", "education-07.jpg"),
    category: "Inclusive Education",
    alt: "Class of primary pupils in school uniforms holding up their new notebooks outdoors",
    caption: "Uniformed learners celebrating new school supplies in Iganga.",
  },
  {
    id: "edu-08",
    src: galleryPath("inclusive-education", "education-08.jpg"),
    category: "Inclusive Education",
    alt: "Pupils seated outdoors learning from a chalkboard under trees",
    caption: "Open-air chalkboard lesson demonstrating rural learners' determination.",
  },
  {
    id: "edu-09",
    src: galleryPath("inclusive-education", "education-09.jpg"),
    category: "Inclusive Education",
    alt: "Primary school boy holding fresh notebooks and pencils in class",
    caption: "Basic books and pencils keeping vulnerable children engaged in learning.",
  },
  {
    id: "edu-10",
    src: galleryPath("inclusive-education", "education-10.jpg"),
    category: "Inclusive Education",
    alt: "Young pupils focused on writing in notebooks at wooden school desks",
    caption: "Students practicing writing at classroom desks during morning lessons.",
  },
  {
    id: "edu-12",
    src: galleryPath("inclusive-education", "education-12.jpg"),
    category: "Inclusive Education",
    alt: "Pupils lined up behind a long wooden table stacked with new exercise books",
    caption: "Organized book distribution ensuring every enrolled child receives supplies.",
  },
  {
    id: "edu-13",
    src: galleryPath("inclusive-education", "education-13.jpg"),
    category: "Inclusive Education",
    alt: "Students seated under a large shade tree reading together in green school uniforms",
    caption: "Pupils reading and studying together under a village shade tree.",
  },
  {
    id: "edu-14",
    src: galleryPath("inclusive-education", "education-14.jpg"),
    category: "Inclusive Education",
    alt: "BCF educator smiling as she hands scholastic books to a student in green uniform",
    caption: "One-on-one encouragement and mentorship during school follow-up visits.",
  },
  {
    id: "edu-15",
    src: galleryPath("inclusive-education", "education-15.jpg"),
    category: "Inclusive Education",
    alt: "BCF coordinators presenting a bundle of notebooks to a primary schoolgirl",
    caption: "Delivering essential scholastic materials directly to rural pupils.",
  },
  {
    id: "edu-16",
    src: galleryPath("inclusive-education", "education-16.jpg"),
    category: "Inclusive Education",
    alt: "Pupils raising their new exercise books happily above their heads outdoors",
    caption: "Joyful learners celebrating the start of term with fresh books.",
  },
  {
    id: "edu-17",
    src: galleryPath("inclusive-education", "education-17.jpg"),
    category: "Inclusive Education",
    alt: "Large group of rural students standing in front of a brick school holding notebooks",
    caption: "Partner school pupils equipped with learning materials for the term.",
  },
  {
    id: "edu-18",
    src: galleryPath("inclusive-education", "education-18.jpg"),
    category: "Inclusive Education",
    alt: "Young children holding exercise books and color pencils outdoors",
    caption: "Early-grade learners receiving notebooks, pencils, and learning supplies.",
  },
  {
    id: "edu-19",
    src: galleryPath("inclusive-education", "education-19.jpg"),
    category: "Inclusive Education",
    alt: "Neat stacks of exercise books prepared on a floor ahead of rural school distribution",
    caption: "Hundreds of exercise books sorted and packed for Iganga partner schools.",
  },
  {
    id: "edu-20",
    src: galleryPath("inclusive-education", "education-20.jpg"),
    category: "Inclusive Education",
    alt: "Full school assembly of pupils and teachers holding up scholastic books outdoors",
    caption: "Whole-school scholastic support strengthening retention across rural parishes.",
  },
  {
    id: "edu-21",
    src: galleryPath("inclusive-education", "education-21.jpg"),
    category: "Inclusive Education",
    alt: "Group of smiling pupils holding notebooks and rulers outdoors",
    caption: "Equipping every child with the supplies needed to stay in school.",
  },
  {
    id: "edu-22",
    src: galleryPath("inclusive-education", "education-22.jpg"),
    category: "Inclusive Education",
    alt: "Large collection of exercise books, pens, and chalk boxes ready for school delivery",
    caption: "Scholastic stock including books, pens, and classroom chalk ready for field delivery.",
  },
  {
    id: "edu-23",
    src: galleryPath("inclusive-education", "education-23.jpg"),
    category: "Inclusive Education",
    alt: "Teacher leading an attentive class of seated children in a thatched open-air shelter",
    caption: "Dedicated rural teachers guiding eager learners in an open-sided thatched classroom.",
  },
  {
    id: "edu-24",
    src: galleryPath("inclusive-education", "education-24.jpg"),
    category: "Inclusive Education",
    alt: "Dozens of primary students lined up in neat rows holding newly distributed schoolbooks",
    caption: "Students across grade levels supported through BCF's Inclusive Education program.",
  },
  {
    id: "edu-25",
    src: galleryPath("inclusive-education", "education-25.jpg"),
    category: "Inclusive Education",
    alt: "Children, parents, and community leaders gathered outside a rural building with school packs",
    caption: "Parents and local leaders joining BCF during household education outreach.",
  },
  {
    id: "edu-26",
    src: galleryPath("inclusive-education", "education-26.jpg"),
    category: "Inclusive Education",
    alt: "Wide view of a small grass-thatched community school shelter surrounded by trees",
    caption: "A grass-thatched rural learning structure where community-driven school support begins.",
  },
  {
    id: "edu-27",
    src: galleryPath("inclusive-education", "education-27.jpg"),
    category: "Inclusive Education",
    alt: "Pupils seated on benches learning beneath shade trees beside a wooden chalkboard",
    caption: "Outdoor classroom instruction highlighting the need for desks and permanent rooms.",
  },
  {
    id: "edu-28",
    src: galleryPath("inclusive-education", "education-28.jpg"),
    category: "Inclusive Education",
    alt: "BCF coordinators distributing books to children and parents inside a village home",
    caption: "Household follow-up visits delivering school supplies directly to vulnerable families.",
  },
  {
    id: "edu-29",
    src: galleryPath("inclusive-education", "education-29.jpg"),
    category: "Inclusive Education",
    alt: "Pupils holding up new exercise books in front of a grass-thatched rural school",
    caption: "Celebrating termly scholastic support with students and teachers.",
  },
  {
    id: "edu-30",
    src: galleryPath("inclusive-education", "education-30.jpg"),
    category: "Inclusive Education",
    alt: "Class group photo of students holding notebooks beside their teacher outdoors",
    caption: "Community-owned education outreach keeping rural learners motivated.",
  },
  {
    id: "edu-31",
    src: galleryPath("inclusive-education", "education-31.jpg"),
    category: "Inclusive Education",
    alt: "BCF coordinator organizing stacks of notebooks inside a rural school office",
    caption: "Preparing termly scholastic packs with school leadership in Iganga.",
  },
  {
    id: "edu-32",
    src: galleryPath("inclusive-education", "education-32.jpg"),
    category: "Inclusive Education",
    alt: "Pupils in pink uniforms raising newly received exercise books outside brick classrooms",
    caption: "Smiles after termly scholastic material distribution at a partner primary school.",
  },
  {
    id: "edu-33",
    src: galleryPath("inclusive-education", "education-33.jpg"),
    category: "Inclusive Education",
    alt: "BCF team registering students and handing out notebooks at an outdoor school desk",
    caption: "Transparent student registration and book tracking during field distribution.",
  },
  {
    id: "edu-34",
    src: galleryPath("inclusive-education", "education-34.jpg"),
    category: "Inclusive Education",
    alt: "BCF coordinator speaking warmly with young primary pupils seated on classroom benches",
    caption: "Mentorship and child follow-ups building trust with students and teachers.",
  },
  {
    id: "edu-35",
    src: galleryPath("inclusive-education", "education-35.jpg"),
    category: "Inclusive Education",
    alt: "BCF team member wearing a Budiba shirt engaging with a crowd of rural pupils and teachers",
    caption: "Local Budiba coordinators connecting directly with rural school communities.",
  },
  {
    id: "edu-36",
    src: galleryPath("inclusive-education", "education-36.jpg"),
    category: "Inclusive Education",
    alt: "Students seated on wooden desks outdoors receiving scholastic materials from BCF staff",
    caption: "Distributing learning essentials to rural pupils across Iganga sub-counties.",
  },
  {
    id: "edu-38",
    src: galleryPath("inclusive-education", "education-38.jpg"),
    category: "Inclusive Education",
    alt: "Crowd of joyful Ugandan school children waving enthusiastically toward the camera",
    caption: "The energy and hope of young learners across Iganga District.",
  },
  {
    id: "edu-40",
    src: galleryPath("inclusive-education", "education-40.jpg"),
    category: "Inclusive Education",
    alt: "Students seated closely together on benches inside a timber-framed rural classroom",
    caption: "Inside a community classroom where additional desks make a lasting difference.",
  },
  {
    id: "edu-41",
    src: galleryPath("inclusive-education", "education-41.jpg"),
    category: "Inclusive Education",
    alt: "Pupils and teachers gathered in front of a school building with the BCF banner",
    caption: "Partnering with local schools for sustained child mentorship and follow-up.",
  },
  {
    id: "edu-42",
    src: galleryPath("inclusive-education", "education-42.jpg"),
    category: "Inclusive Education",
    alt: "Exterior view of a grass-thatched community school building with wooden walls",
    caption: "Rural learning structures serving dozens of eager children in Busoga.",
  },
  {
    id: "edu-43",
    src: galleryPath("inclusive-education", "education-43.jpg"),
    category: "Inclusive Education",
    alt: "Older pupils standing inside a rustic wooden classroom during a BCF school visit",
    caption: "Listening directly to upper-primary learners during school visits.",
  },
  {
    id: "edu-44",
    src: galleryPath("inclusive-education", "education-44.jpg"),
    category: "Inclusive Education",
    alt: "BCF team member in a Budiba shirt addressing uniformed students seated outdoors",
    caption: "Community outreach assembly encouraging school retention and mutual care.",
  },
  {
    id: "edu-45",
    src: galleryPath("inclusive-education", "education-45.jpg"),
    category: "Inclusive Education",
    alt: "Large outdoor gathering of uniformed pupils seated in rows during a BCF school event",
    caption: "Hundreds of learners gathered during a Budiba Charity Foundation school outreach day.",
  },
  {
    id: "edu-51",
    src: galleryPath("inclusive-education", "education-51.jpg"),
    category: "Inclusive Education",
    alt: "Long view of a rural timber and iron-sheet school structure on red Ugandan earth",
    caption: "Local community school grounds in rural Iganga District.",
  },
  {
    id: "edu-52",
    src: galleryPath("inclusive-education", "education-52.jpg"),
    category: "Inclusive Education",
    alt: "Wide community group photo of children, teachers, and BCF staff seated outside a school shelter",
    caption: "Whole-community gathering celebrating partnership between families, teachers, and BCF.",
  },
];
