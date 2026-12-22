/**
 * Temidire Group of Schools — public site content.
 *
 * Only confirmed school information lives here. Details supplied by the school
 * are marked "confirmed". Anything the school still has to supply is kept
 * unpublished (empty arrays or removed) instead of invented — see
 * docs/CONTENT-AUDIT.md for the full list.
 */

/** False: the site no longer runs on demo/placeholder data. */
export const PLACEHOLDER = false;

export const school = {
  // confirmed: official identity and motto
  name: "Temidire Group of Schools",
  short: "Temidire",
  college: "Temidire International College",
  motto: "Let Your Light Shine",
  crestMotto: "Let Your Light Shine",
  tagline: "Nurturing Future Leaders with Academic & Moral Excellence",
  // confirmed: from the school's admission flyer (2026/2027 session)
  values: ["Discipline", "Hardwork", "Excellence"],
  // confirmed by management: full official address
  address: "No. 6, Ola-Oluwa Street, Indico Junction, Oka, Ondo, Ondo State, Nigeria",
  city: "Ondo",
  state: "Ondo State",
  phones: ["0806 497 3564", "0803 369 4235"],
  phone: "0806 497 3564",
  // confirmed by management: official WhatsApp line (international format, no +)
  whatsapp: "2348025697501",
  email: "info@temidiregroupofschool.com.ng",
  emails: {
    info: "info@temidiregroupofschool.com.ng",
    admin: "admin@temidiregroupofschool.com.ng",
  },
  session: "2026/2027",
  // confirmed by management: working hours only, no opening days yet
  hours: "7:00 AM–5:00 PM",
  // Management confirms the school has no official social-media accounts yet.
  // The administrator's Facebook profile is not linked publicly until she approves it.
  socials: {} as Record<string, string>,
  // Google Maps links supplied by the school. Checked before use: the first
  // supplied link is Independence Grammar School, not the school itself. The
  // unnamed pin is the only supplied point that is neither the grammar school
  // nor the junction, so it is used for directions until the school confirms
  // a named pin for Temidire.
  maps: {
    schoolPin: "https://maps.app.goo.gl/61A9sxd9u2r91oRH9",
    schoolCoords: { lat: 7.0603914, lng: 4.8408803 },
    independenceGrammarSchool: "https://maps.app.goo.gl/CPwqAihvy9khB5NV9",
    junctionSignboard: "https://maps.app.goo.gl/VeYCZR7XckHp4Wat8",
  },
};

/**
 * Verified counters only. Sources: management (Primary School established in
 * 1980; new ownership in 2016) and the school's admission flyer (three
 * programmes: Nursery, Primary, College). Student, teacher, graduate and
 * result figures are NOT confirmed, so they are not shown.
 */
export const stats: Array<{ label: string; value: number; suffix: string; plain?: boolean }> = [
  { label: "Primary School established", value: 1980, suffix: "", plain: true },
  { label: "New ownership", value: 2016, suffix: "", plain: true },
  { label: "Programmes offered", value: 3, suffix: "" },
];

/** Programmes confirmed on the school's admission flyer: Nursery, Primary, College. */
export const schools = [
  {
    id: "nursery",
    name: "Nursery",
    ages: "Early years",
    line: "A caring start to school life, with early literacy, numeracy and play.",
    image: "/images/school-emblem.png",
  },
  {
    id: "primary",
    name: "Primary",
    ages: "Primary 1 – 6",
    line: "Strong foundations in reading, writing, mathematics and science.",
    image: "/images/school-emblem.png",
  },
  {
    id: "secondary",
    name: "College",
    ages: "JSS 1 – SSS 3",
    line: "Temidire International College: junior and senior secondary education.",
    image: "/images/school-emblem.png",
  },
];

/** Fee amounts are NOT confirmed yet. The fee table stays unpublished. */
export const fees: Array<{ level: string; tuition: number; levies: number; transport: number }> = [];

export const leadership: Array<{
  name: string;
  role: string;
  institution: string;
  photo: string | null;
  bio: string | null;
}> = [
  {
    // confirmed by management
    name: "Pastor Dayo Babatunde",
    role: "Proprietor",
    institution: "Temidire Group of Schools",
    photo: null,
    bio: null,
  },
  {
    // confirmed by management
    name: "Mr Femi Oluyemi",
    role: "Principal",
    institution: "Temidire Group of Schools",
    photo: null,
    bio: null,
  },
  {
    // confirmed by management: school administrator, not proprietor or principal
    name: "Dr. (Mrs.) Yetunde Dada",
    role: "School Administrator",
    institution: "Temidire Group of Schools",
    // Official photograph supplied by the website owner (file in public/images/).
    photo: "/images/administrator-yetunde-dada.jpg",
    // Management-provided biography, used with the administrator's approval.
    bio: "Dada Yetunde Olusola is an accomplished educationist, school administrator, and PhD holder in Curriculum Studies (Science Education) from Obafemi Awolowo University, Ile-Ife.\n\nShe is the School Administrator of Temidire Group of Schools, where she provides strategic leadership, promotes academic excellence, and supports effective teaching and learning.\n\nWith extensive experience in educational administration, curriculum development, and science education, she is passionate about improving educational standards, empowering teachers, and creating learning environments where students can thrive.\n\nShe holds a B.Ed. in Biology Education and an M.Sc. in Education (Zoology), alongside professional teaching qualifications, including TRCN and Qualified Teacher Status (QTS) in England.\n\nShe is committed to lifelong learning, educational innovation, and the development of future generations.",
  },
];

/**
 * Confirmed school history. Only these two facts are supplied by management.
 * The Primary School was established in 1980; do not call 1980 the founding year
 * of the whole group.
 */
export const history: Array<{ year: string; title: string; text: string }> = [
  {
    year: "1980",
    title: "Primary School established",
    text: "The Primary School was established in 1980.",
  },
  {
    year: "2016",
    title: "New ownership",
    text: "In 2016, the school was bought by Pastor Dayo and Sike Babatunde.",
  },
];

/**
 * Confirmed school transport coverage. Individual routes, stops, fares and
 * timetables are not supplied yet and stay unpublished.
 */
export const transport = {
  coverage: "School buses operate throughout Ondo town, extending to Igunsin–Bagbe.",
};

/** Staff directory comes from the admin CMS (/admin/staff). No invented fallback. */
export const staff: Array<{ name: string; role: string }> = [];

/** School bus routes are NOT confirmed yet. */
export const routes: Array<{ id: string; name: string; stops: string[]; pickup: string; termFee: number }> = [];

/** News comes from the admin CMS. No invented fallback posts. */
export const news: Array<{ id: number; slug: string; date: string; title: string; excerpt: string; body: string }> = [];

/** Events come from the admin CMS. No invented dates. */
export const events: Array<{ date: string; title: string; where: string }> = [];

export const testimonials: Array<{ quote: string; name: string; role: string }> = [];

export const timeline: Array<{ year: string; title: string; text: string }> = history;

export const alumni: Array<{ name: string; set: string; now: string }> = [];

/** Based on the school's stated values and tagline. */
export const whyTemidire = [
  { statement: "Discipline", body: "We encourage self-control, respect and good conduct in every part of school life." },
  { statement: "Hardwork", body: "We teach pupils to work steadily and take pride in doing their best." },
  { statement: "Excellence", body: "We aim for academic and moral excellence, and support every child to reach it." },
];

export const admissionSteps = [
  { title: "Enquire or apply", when: "Any time", text: "Fill the online application form or contact the school office." },
  { title: "Visit", when: "By appointment", text: "Tour the campus and meet the school administrator. Call the office to book a time." },
  { title: "Assessment", when: "Date from the school office", text: "Your child may be invited for an entrance assessment. The office will give you the date." },
  { title: "Offer", when: "After assessment", text: "The school will contact you about the outcome and the next steps." },
  { title: "Enrol", when: "Before term starts", text: "Complete your registration and documents at the school office." },
];

/** General document guide — the school office confirms the current list for each level. */
export const admissionRequirements: Record<string, string[]> = {
  Nursery: ["Child's birth certificate", "2 passport photographs", "Immunisation card", "Parent or guardian's ID"],
  Primary: ["Child's birth certificate", "2 passport photographs", "Last school report", "Parent or guardian's ID"],
  Secondary: [
    "Child's birth certificate",
    "2 passport photographs",
    "Last school report",
    "Primary School Leaving Certificate",
    "Parent or guardian's ID",
  ],
};

export const departments = [
  { name: "Sciences", subjects: "Mathematics · Further Maths · Physics · Chemistry · Biology · Agricultural Science" },
  { name: "Arts & Humanities", subjects: "English · Literature · Government · CRS/IRS · History · Yoruba" },
  { name: "Commercial", subjects: "Economics · Accounting · Commerce · Office Practice" },
];

export const gradingSystem = [
  { grade: "A1", range: "75–100", remark: "Excellent" },
  { grade: "B2", range: "70–74", remark: "Very good" },
  { grade: "B3", range: "65–69", remark: "Good" },
  { grade: "C4", range: "60–64", remark: "Credit" },
  { grade: "C5", range: "55–59", remark: "Credit" },
  { grade: "C6", range: "50–54", remark: "Credit" },
  { grade: "D7", range: "45–49", remark: "Pass" },
  { grade: "E8", range: "40–44", remark: "Pass" },
  { grade: "F9", range: "0–39", remark: "Fail" },
];

/**
 * Genuine photographs of the school supplied by the management.
 * `album` drives the filter chips on /gallery.
 */
export const galleryImages = [
  { id: "assembly", src: "/images/assembly.webp", alt: "Pupils at morning assembly in the school courtyard", album: "Campus", caption: "Morning assembly in the school courtyard" },
  { id: "school-bus", src: "/images/school-bus.webp", alt: "Yellow school buses parked in front of the school building", album: "Campus", caption: "The school buses at the campus" },
  { id: "library", src: "/images/library.webp", alt: "School library with bookshelves and reading desks", album: "Facilities", caption: "The school library" },
  { id: "computer-lab", src: "/images/computer-lab.webp", alt: "Computer laboratory with desktop computers", album: "Facilities", caption: "The computer laboratory" },
  { id: "science-lab", src: "/images/science-lab.webp", alt: "Chemistry laboratory with laboratory benches and apparatus", album: "Laboratories", caption: "Chemistry laboratory" },
  { id: "physics-lab", src: "/images/physics-lab.webp", alt: "Physics laboratory with laboratory benches and equipment", album: "Laboratories", caption: "Physics laboratory" },
];

export const naira = (n: number) => "₦" + n.toLocaleString("en-NG");

/** Sample week shown in the portal only when no real timetable is published yet. */
export const portalTimetable = {
  Mon: [
    { id: "mon-1", start: "08:00", end: "08:45", subject: "Assembly", room: "Courtyard" },
    { id: "mon-2", start: "08:45", end: "09:30", subject: "Mathematics", room: "Classroom" },
    { id: "mon-3", start: "09:30", end: "10:15", subject: "English Language", room: "Classroom" },
    { id: "mon-4", start: "10:15", end: "10:45", subject: "Break", kind: "break" as const },
    { id: "mon-5", start: "10:45", end: "11:30", subject: "Basic Science", room: "Laboratory" },
    { id: "mon-6", start: "11:30", end: "12:15", subject: "Civic Education", room: "Classroom" },
    { id: "mon-7", start: "12:15", end: "13:00", subject: "Lunch", kind: "break" as const },
    { id: "mon-8", start: "13:00", end: "13:45", subject: "Yoruba", room: "Classroom" },
    { id: "mon-9", start: "13:45", end: "14:30", subject: "Creative Arts", room: "Classroom" },
  ],
  Tue: [
    { id: "tue-1", start: "08:00", end: "08:45", subject: "Morning reading", room: "Classroom" },
    { id: "tue-2", start: "08:45", end: "09:30", subject: "Mathematics", room: "Classroom" },
    { id: "tue-3", start: "09:30", end: "10:15", subject: "Social Studies", room: "Classroom" },
    { id: "tue-4", start: "10:15", end: "10:45", subject: "Break", kind: "break" as const },
    { id: "tue-5", start: "10:45", end: "11:30", subject: "English Language", room: "Classroom" },
    { id: "tue-6", start: "11:30", end: "12:15", subject: "Computer Studies", room: "Computer laboratory" },
    { id: "tue-7", start: "12:15", end: "13:00", subject: "Lunch", kind: "break" as const },
    { id: "tue-8", start: "13:00", end: "13:45", subject: "Physical Education", room: "Field" },
    { id: "tue-9", start: "13:45", end: "14:30", subject: "Library period", room: "Library" },
  ],
  Wed: [
    { id: "wed-1", start: "08:00", end: "08:45", subject: "Devotion", room: "Hall" },
    { id: "wed-2", start: "08:45", end: "09:30", subject: "Basic Science", room: "Laboratory" },
    { id: "wed-3", start: "09:30", end: "10:15", subject: "Mathematics", room: "Classroom" },
    { id: "wed-4", start: "10:15", end: "10:45", subject: "Break", kind: "break" as const },
    { id: "wed-5", start: "10:45", end: "11:30", subject: "Creative Arts", room: "Classroom" },
    { id: "wed-6", start: "11:30", end: "12:15", subject: "English Language", room: "Classroom" },
    { id: "wed-7", start: "12:15", end: "13:00", subject: "Lunch", kind: "break" as const },
    { id: "wed-8", start: "13:00", end: "14:30", subject: "Sports", room: "Field" },
  ],
  Thu: [
    { id: "thu-1", start: "08:00", end: "08:45", subject: "Morning reading", room: "Classroom" },
    { id: "thu-2", start: "08:45", end: "09:30", subject: "English Language", room: "Classroom" },
    { id: "thu-3", start: "09:30", end: "10:15", subject: "Basic Technology", room: "Classroom" },
    { id: "thu-4", start: "10:15", end: "10:45", subject: "Break", kind: "break" as const },
    { id: "thu-5", start: "10:45", end: "11:30", subject: "Mathematics", room: "Classroom" },
    { id: "thu-6", start: "11:30", end: "12:15", subject: "Civic Education", room: "Classroom" },
    { id: "thu-7", start: "12:15", end: "13:00", subject: "Lunch", kind: "break" as const },
    { id: "thu-8", start: "13:00", end: "13:45", subject: "Yoruba", room: "Classroom" },
    { id: "thu-9", start: "13:45", end: "14:30", subject: "Music", room: "Classroom" },
  ],
  Fri: [
    { id: "fri-1", start: "08:00", end: "08:45", subject: "Assembly", room: "Courtyard" },
    { id: "fri-2", start: "08:45", end: "09:30", subject: "Mathematics", room: "Classroom" },
    { id: "fri-3", start: "09:30", end: "10:15", subject: "English Language", room: "Classroom" },
    { id: "fri-4", start: "10:15", end: "10:45", subject: "Break", kind: "break" as const },
    { id: "fri-5", start: "10:45", end: "11:30", subject: "Quiz & club activities", room: "Hall" },
    { id: "fri-6", start: "11:30", end: "12:15", subject: "Close of week", kind: "break" as const },
  ],
};

/** Sample fee position shown only when a pupil has no invoices in the database yet. */
export const portalFees = {
  level: "Sample",
  paid: 0,
  total: 0,
  status: "UNPAID" as const,
};
