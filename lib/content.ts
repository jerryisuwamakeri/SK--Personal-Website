// Central content for the Steven Kefas site.
// Text sourced from the original stevenkefas.com.

export const site = {
  name: "Steven Kefas",
  firstName: "Steven",
  lastName: "Kefas",
  role: "Investigative Journalist • Human Rights Defender",
  motto: "Truth • Accountability • Courage",
  email: "hello@stevenkefas.com",
  description:
    "Independent investigative journalist reporting on security, governance, and human rights in Nigeria's Middle Belt.",
  middleBeltTimesUrl: "https://middlebelttimes.com",
};

export const socials = [
  { label: "Instagram", short: "IG", href: "https://www.instagram.com/skefason/" },
  { label: "X", short: "X", href: "https://x.com/skefason" },
  { label: "Facebook", short: "FB", href: "https://web.facebook.com/kefas.s.solomon/about/" },
];

export const heroImages = [
  "/images/hero-new-1.jpg",
  "/images/hero-new-2.jpg",
  "/images/hero-new-3.jpg",
  "/images/hero-new-4.jpg",
];

export const heroTaglines = [
  "Exposing Power When Institutions Look Away.",
  "Accountability Begins With Evidence.",
  "Journalism Where Silence Is Enforced.",
];

export const heroIntro =
  "Investigative journalist, human rights defender, and founder of Middle Belt Times. Committed to evidence-based accountability journalism.";

export const stats = [
  { value: "162", label: "Days in Arbitrary Detention", sub: "Recognized as a prisoner of conscience" },
  { value: "2017", label: "Middle Belt Times Founded", sub: "Independent civic newsroom" },
  { value: "ORFA", label: "Senior Analyst", sub: "Observatory for Religious Freedom in Africa" },
  { value: "U.S. State Dept.", label: "Documented Case", sub: "Cited by international observers" },
];

export const focusAreas = [
  {
    title: "Security & Conflict",
    text: "Reporting insecurity, human rights abuses, and state failure under extraordinary risk.",
  },
  {
    title: "Extractive Industries",
    text: "From illegal mining networks to environmental destruction and forced displacement.",
  },
  {
    title: "Police Accountability",
    text: "Documenting extortion and rights violations, and holding divisions accountable.",
  },
  {
    title: "Press Freedom",
    text: "Defending journalism where silence is enforced and witnesses are intimidated.",
  },
];

export type Investigation = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  impact?: string;
};

export const investigations: Investigation[] = [
  {
    slug: "prison-feeding-scandal",
    title: "Prison Feeding Scandal: Inside the Crisis",
    category: "Institutional Accountability",
    summary:
      "A daring investigation into the dehumanizing feeding conditions in Nigerian correctional centers, exposing systemic neglect.",
    impact: "Prompted Ministry of Interior inspection & feeding allowance review",
  },
  {
    slug: "blood-minerals",
    title: "Blood Minerals: Nigeria's Illegal Mining Networks",
    category: "Extractive Industries",
    summary:
      "Exposing connections between illegal mining operations, environmental destruction, and displacement in Southern Kaduna.",
    impact: "Amplified stories from marginalized communities ignored by mainstream media",
  },
  {
    slug: "kafanchan-division",
    title: "Kafanchan Division: A Pattern of Misconduct",
    category: "Police Accountability",
    summary:
      "Documented evidence of extortion and rights violations by leadership at the Kafanchan Police Division.",
    impact: "Led to the immediate transfer of the Divisional Police Officer (DPO)",
  },
  {
    slug: "the-hidden-war",
    title: "The Hidden War: Unreported Violence",
    category: "Security & Conflict",
    summary:
      "Systematic documentation of attacks and displacement in the Middle Belt that mainstream media ignored.",
    impact: "Provided critical context for researchers, journalists, and civil society",
  },
  {
    slug: "arbitrary-detention",
    title: "Arbitrary Detention: A Documented Case",
    category: "Press Freedom",
    summary:
      "A documented case of arbitrary detention recognized by international observers.",
    impact: "Human Rights Report documentation of arbitrary detention case",
  },
];

export type TimelineItem = {
  year?: string;
  title: string;
  text: string;
};

export const timeline: TimelineItem[] = [
  {
    title: "Witness to Injustice",
    text:
      "Born and raised in Southern Kaduna, Nigeria — a region marked by cycles of violence, displacement, and systemic neglect. These formative experiences shaped an unwavering commitment to truth-telling.",
  },
  {
    title: "Transition to Activism",
    text:
      "Began documenting human rights abuses and civic challenges in the Middle Belt region. Emerged as a voice for communities often silenced by fear and institutional indifference.",
  },
  {
    year: "2017",
    title: "Founding Middle Belt Times",
    text:
      "Established Middle Belt Times as an independent civic newsroom dedicated to investigative reporting on security, governance, and human rights across Nigeria's volatile center.",
  },
  {
    year: "2019",
    title: "Arbitrary Detention",
    text:
      "Following investigative reporting that exposed powerful interests, Steven Kefas was arrested and held in arbitrary detention for 162 days. The charges, widely regarded as politically motivated, were eventually dismissed.",
  },
  {
    title: "International Recognition",
    text:
      "The case drew international attention, with documentation by the U.S. State Department in its annual Human Rights Report, and support from the Committee to Protect Journalists and Amnesty International, who recognized him as a prisoner of conscience.",
  },
  {
    title: "Senior Analyst at ORFA",
    text:
      "Appointed as Senior Analyst for the Observatory for Religious Freedom in Africa (ORFA), leading data-driven research on religious freedom and security challenges.",
  },
  {
    title: "Continued Accountability Work",
    text:
      "Continues to lead investigations into illegal mining, prison conditions, security sector failures, and governance challenges — despite ongoing risks.",
  },
];

export const recognitions = [
  "Cited by U.S. State Department & International Observers",
  "Recognized as a prisoner of conscience by Amnesty International",
  "Documented by the Committee to Protect Journalists",
  "Nominated for Human Rights Writers Association (HURIWA) Award",
  "Goodwill Ambassador (HURIWA)",
];

export const middleBeltTimes = {
  title: "Middle Belt Times",
  lede:
    "Founded in 2017, Middle Belt Times operates as an independent civic intelligence platform dedicated to investigative journalism in one of Africa's most complex regions. We combine field reporting with rigorous analysis to provide essential context on security, governance, and human rights.",
  cited:
    "Our work has been cited by international organizations, featured in policy discussions, and serves as a critical resource for researchers, journalists, and civil society actors working on Nigeria.",
};

export const contactChannels = [
  {
    title: "Media Inquiries",
    text: "For interview requests, quotes, and media collaborations.",
    email: "media@stevenkefas.com",
  },
  {
    title: "Institutional Partnerships",
    text: "For NGOs, civil society, and organizational collaboration.",
    email: "partnerships@stevenkefas.com",
  },
  {
    title: "Research & Academia",
    text: "For research partnerships and academic inquiries.",
    email: "research@stevenkefas.com",
  },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/investigations", label: "Investigations" },
  { href: "/contact", label: "Contact" },
];
