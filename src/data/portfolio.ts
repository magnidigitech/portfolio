export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface HeroAchievement {
  target: number;
  decimals?: number;
  suffix?: string;
  label: string;
  sublabel: string;
}

export interface TimelineMilestone {
  period: string;
  milestone: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  summary?: string;
  highlights?: string[];
  website?: string;
}

export interface CaseStudy {
  title: string;
  category: string;
  background: string;
  challenge: string;
  strategy: string;
  contribution: string;
  tools: string[];
  results: string;
  metrics: { label: string; value: string }[];
  takeaway: string;
  note?: string;
  href?: string;
}

export interface ProjectItem {
  name: string;
  subtitle: string;
  kind: "application" | "website";
  categoryTag: "Digital Products" | "Websites" | "E-commerce" | "Education";
  problem: string;
  contribution: string;
  outcome?: string;
  stack?: string[];
  website?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  grade: string;
}

export interface NoteTopic {
  title: string;
  tag: string;
  status: string;
}

export const navigationItems: NavItem[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Case Studies", href: "#case-studies", id: "case-studies" },
  { label: "About", href: "#about", id: "about" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Notes", href: "#notes", id: "notes" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export const heroData = {
  brandMark: "VVG.",
  headline: "I grow brands and build digital products.",
  summary:
    "I'm Venkata Vivek Ghanta, a digital marketer and co-founder of Magni Digitech. I combine performance marketing, creative strategy and technology to help businesses attract customers and grow.",
  locationBadge: "Relocating to Edinburgh, UK · Open to UK-wide opportunities",
  primaryCta: { label: "Explore My Work", href: "#case-studies" },
  secondaryCta: { label: "Let's Connect", href: "#contact" },
  focusPillars: [
    { area: "Marketing & Growth", share: "60%", detail: "Paid media, creative strategy & organic reach" },
    { area: "Digital Products & Tech", share: "25%", detail: "React, Next.js, APIs & cloud systems" },
    { area: "Entrepreneurship", share: "15%", detail: "Client leadership & 7-person team delivery" },
  ],
};

export const heroAchievements: HeroAchievement[] = [
  {
    target: 6.17,
    decimals: 2,
    suffix: "M",
    label: "Organic Views",
    sublabel: "In 90 days (account-wide)",
  },
  {
    target: 523,
    decimals: 0,
    suffix: "",
    label: "Campaign Leads",
    sublabel: "From ₹7,000 ad spend",
  },
  {
    target: 30,
    decimals: 0,
    suffix: "+",
    label: "Clients Served",
    sublabel: "Across 15 brand accounts",
  },
  {
    target: 7,
    decimals: 0,
    suffix: "",
    label: "Team Members",
    sublabel: "Multidisciplinary delivery",
  },
];

export const aboutData = {
  heading: "From technology to marketing to entrepreneurship.",
  paragraphs: [
    "My journey started with technology. After completing my Master's in Information Technology at the University of Cincinnati, I began freelancing and working directly with businesses on their digital presence.",
    "In 2024, I co-founded Magni Digitech, where I've worked with more than 30 clients and led a seven-member team across marketing, creative production and web development.",
    "What interests me most is understanding how businesses grow. Sometimes that means launching a performance marketing campaign. Sometimes it means creating better content, rebuilding a website or developing a product that solves an operational problem.",
    "I'm now preparing for my next chapter in Edinburgh, bringing together my experience in marketing, technology and entrepreneurship.",
  ],
  timeline: [
    { period: "2017–2021", milestone: "Engineering & Entrepreneurship Cell leadership" },
    { period: "2021–2023", milestone: "MSc Information Technology, University of Cincinnati, USA" },
    { period: "2023", milestone: "Independent freelance marketing & web projects" },
    { period: "2024", milestone: "Co-founded Magni Digitech Private Limited" },
    { period: "2025–2026", milestone: "Expanded marketing & digital product delivery across 15 brands" },
    { period: "Dec 2026", milestone: "Edinburgh, UK — Next chapter" },
  ] satisfies TimelineMilestone[],
};

export const marketingCaseStudies: CaseStudy[] = [
  {
    title: "How we scaled Bridges to $800K+ annual sales via digital marketing & online ordering",
    category: "Digital Marketing & Online Ordering",
    background:
      "Restaurant business with modest pre-intervention gross sales ($34,140 in 2018; $39,468 in 2020; $212,190 in 2021).",
    challenge:
      "Unlock scalable revenue beyond in-person dining by expanding customer acquisition and increasing average ticket size.",
    strategy:
      "Dual-pronged approach launched January 2022: targeted digital marketing for customer acquisition and retention, paired with a dedicated Wix online ordering platform.",
    contribution:
      "Led digital marketing execution, conversion-focused customer journey optimisation, and online ordering integration.",
    tools: ["Digital Marketing", "Wix Restaurant Orders", "Square POS Analytics", "Conversion Optimisation"],
    results:
      "Gross sales surged +186% to $606,293 in 2022, +30% to $785,490 in 2023, and $800,026 in 2024; online ordering reached $195.4K across 4,959 orders in 2024.",
    metrics: [
      { label: "2024 Gross Sales", value: "$800,026" },
      { label: "2022 YoY Growth", value: "+186%" },
      { label: "2024 Online Orders", value: "$195.4K" },
      { label: "2024 Customer Tips", value: "$94,197" },
    ],
    takeaway:
      "Combining targeted digital acquisition with friction-free online ordering multiplied both customer volume and average order value.",
    note: "Verified from Square Dashboard Sales Summaries (2018–2024) and Wix Restaurant Sales Overviews (2021–2025 YTD).",
    href: "/case-studies/bridges",
  },
  {
    title: "How we generated 6.17 million organic views in 90 days",
    category: "Creative & Social Strategy",
    background:
      "Public figure communications account requiring consistent, high-engagement short-form video and organic content delivery.",
    challenge:
      "Build sustained audience reach and profile engagement organically over a 90-day window without relying on paid advertising spend.",
    strategy:
      "Structured a repeatable short-form reel and content calendar tailored to audience interests and platform distribution dynamics.",
    contribution:
      "Led social content delivery, creative direction, copywriting and short-form video coordination.",
    tools: ["Short-form Video", "Content Strategy", "Copywriting", "Adobe Premiere Pro"],
    results:
      "6,172,623 views, ~290,000 interactions and ~60,000 profile visits over 90 days (~50,000 views per reel; 25,059 account followers).",
    metrics: [
      { label: "Total Views", value: "6,172,623" },
      { label: "Interactions", value: "~290,000" },
      { label: "Profile Visits", value: "~60,000" },
      { label: "Avg. Reel Views", value: "~50,000" },
      { label: "Account Followers", value: "25,059" },
    ],
    takeaway:
      "Consistent short-form editorial cadence and clear messaging drove compound organic reach without paid media boost.",
    note: "Account-wide organic metrics over 90 days (not paid advertising results or follower growth figures).",
  },
  {
    title: "How I generated 523 leads with a ₹7,000 advertising budget",
    category: "Performance Marketing",
    background:
      "Education-sector recruitment event targeting prospective study-abroad attendees.",
    challenge:
      "Generate prospective attendee leads within a strict ₹7,000 advertising budget.",
    strategy:
      "Focused paid campaign targeting high-intent prospective students with clear event value propositions and streamlined lead capture.",
    contribution:
      "Planned, launched and optimised the paid digital campaign end-to-end.",
    tools: ["Meta Ads Manager", "Google Ads", "Lead Generation", "Campaign Reporting"],
    results:
      "523 leads generated from ₹7,000 advertising spend (~₹13.38 per lead).",
    metrics: [
      { label: "Advertising Spend", value: "₹7,000" },
      { label: "Leads Generated", value: "523" },
      { label: "Cost Per Lead", value: "~₹13.38" },
    ],
    takeaway:
      "Tight audience segmentation and disciplined budget pacing kept cost-per-lead low under a constrained budget.",
    note: "Metrics reflect captured campaign leads; attendance and downstream customer conversion are not implied.",
  },
];

export const cloudCaseStudy = {
  title: "University of Cincinnati — Azure Cloud Resource Optimisation",
  category: "Technology & Business Analysis",
  contribution:
    "Developed REST API automation script templates, load balancing, resource monitoring and requirements analysis.",
  results: [
    { label: "SQL Pool Cost Reduction", value: "60%" },
    { label: "Excess Usage Cut", value: "50%" },
    { label: "Utilisation Improvement", value: "40%" },
  ],
  tools: ["Microsoft Azure", "REST APIs", "PowerShell", "SQL"],
};

export const experienceItems: ExperienceItem[] = [
  {
    role: "Co-founder & Digital Solutions Lead",
    company: "Magni Digitech Private Limited",
    period: "October 2024 – Present",
    location: "India",
    website: "https://magnidigitech.com",
    highlights: [
      "Plan, launch and optimise Google Ads and Meta Ads campaigns for lead generation, awareness and customer acquisition.",
      "Agree objectives and budgets with clients, analyse campaign results and recommend next steps.",
      "Lead marketing delivery across 15 brand accounts, coordinating content calendars, ad creative, copywriting, short-form video and website updates.",
      "Manage client onboarding, requirements gathering, stakeholder communication, business development and project priorities across a seven-person team.",
      "Build and maintain WordPress, WooCommerce and custom React/Next.js solutions, integrating forms, APIs and database-backed workflows.",
    ],
  },
  {
    role: "Freelance Digital Marketing & Web Development",
    company: "Self-employed",
    period: "June 2023 – September 2024",
    location: "India",
    summary:
      "Delivered client projects spanning digital marketing, social content, websites and online brand development. Managed briefs, feedback and ongoing support.",
  },
  {
    role: "Azure Administrator",
    company: "University of Cincinnati, School of IT",
    period: "April 2022 – April 2023",
    location: "Cincinnati, USA",
    highlights: [
      "Developed REST API automation script templates and load-balancing solutions, contributing to a 60% reduction in SQL pool usage costs.",
      "Monitored Azure virtual machines, storage, networking and security; analysed requirements to reduce excessive resource consumption by 50%.",
      "Managed multi-user cloud environments, improving resource utilisation efficiency by 40%.",
    ],
  },
  {
    role: "Cybersecurity Analyst Intern",
    company: "Supraja Technologies",
    period: "May 2019 – May 2021",
    location: "Vijayawada, India",
    summary:
      "Conducted penetration testing to identify website vulnerabilities and supported security monitoring across 10 websites.",
  },
];

export const allProjects: ProjectItem[] = [
  {
    name: "EaseLand",
    subtitle: "Property search & lead management",
    kind: "application",
    categoryTag: "Digital Products",
    problem: "Property discovery and enquiry follow-up required unified map search and CRM tracking.",
    contribution:
      "Built property listing filters, interactive clustered maps, and CRM enquiry workflows with tests.",
    stack: ["React", "JavaScript", "Vite", "Leaflet", "Express", "Firebase", "PostgreSQL"],
    website: "https://easeland.in",
  },
  {
    name: "RestoBird",
    subtitle: "Restaurant operations SaaS",
    kind: "application",
    categoryTag: "Digital Products",
    problem: "Multi-outlet restaurants needed consolidated stock, recipe costing, and staff scheduling.",
    contribution:
      "Built multi-tenant dashboards, purchase order workflows, attendance tracking, and database migrations.",
    stack: ["Next.js", "React", "TypeScript", "Prisma", "PostgreSQL", "Docker Compose"],
    website: "https://restobird.com",
  },
  {
    name: "Plot Mapper",
    subtitle: "Interactive property availability",
    kind: "application",
    categoryTag: "Digital Products",
    problem: "Buyers needed an intuitive visual way to inspect plot dimensions, pricing, and live availability.",
    contribution:
      "Built an interactive SVG plot selection interface with area/price filters and API-backed status.",
    stack: ["React", "Next.js", "TypeScript", "SVG", "Prisma", "PostgreSQL"],
  },
  {
    name: "Walkie Talkie",
    subtitle: "Real-time push-to-talk app",
    kind: "application",
    categoryTag: "Digital Products",
    problem: "Teams needed low-latency voice channels accessible from both web and Android.",
    contribution:
      "Built live channel updates and WebRTC audio; packaged the web client for Android with Capacitor.",
    stack: ["React", "TypeScript", "Vite", "Express", "WebSockets", "LiveKit", "Capacitor"],
  },
  {
    name: "Education fair",
    subtitle: "Event check-in tool",
    kind: "application",
    categoryTag: "Education",
    problem: "High-volume education fairs needed fast attendee check-in and real-time status tracking.",
    contribution: "Built event check-in and status-tracking workflows.",
    stack: ["Next.js", "Supabase"],
  },
  {
    name: "St. Ann’s College for Women",
    subtitle: "Higher Education",
    kind: "website",
    categoryTag: "Education",
    problem: "College needed an editable public portal with structured student enquiry handling.",
    contribution: "Built the college website with an editable CMS and database-backed enquiry workflow.",
    stack: ["Next.js", "Sanity", "PostgreSQL"],
    website: "https://stannscollegeforwomen.ac.in/",
  },
  {
    name: "Chalapathi Institute of Pharmaceutical Sciences",
    subtitle: "Higher Education",
    kind: "website",
    categoryTag: "Education",
    problem: "Academic institution required a clear, accessible web presence for students and faculty.",
    contribution: "Delivered the institutional website project.",
    stack: ["Web Delivery"],
    website: "https://chalapathipharmacy.ac.in/",
  },
  {
    name: "My Kirana Store",
    subtitle: "Canadian Grocery E-Commerce",
    kind: "website",
    categoryTag: "E-commerce",
    problem: "Specialty grocery retailer needed an online storefront for Canadian customers.",
    contribution: "Built and delivered the Canadian grocery e-commerce platform.",
    stack: ["E-Commerce", "Web Delivery"],
    website: "https://mykiranastore.ca/",
  },
  {
    name: "Bahubali Indian Cuisine",
    subtitle: "Hospitality (Canada)",
    kind: "website",
    categoryTag: "Websites",
    problem: "Restaurant brand needed a modern digital presence and local customer discovery.",
    contribution: "Delivered restaurant website and digital solutions.",
    stack: ["Web Delivery", "Digital Solutions"],
    website: "https://bahubali.ca/",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Performance marketing",
    items: [
      "Google Ads",
      "Meta Ads Manager",
      "GA4",
      "PPC planning and optimisation",
      "Lead generation",
      "Campaign reporting",
      "SEO fundamentals",
    ],
  },
  {
    category: "Creative and social",
    items: [
      "Content strategy",
      "Social media management",
      "Copywriting",
      "Short-form video",
      "Adobe Premiere Pro",
      "Adobe Photoshop",
      "Graphic design",
    ],
  },
  {
    category: "Business and delivery",
    items: [
      "Requirements gathering",
      "Stakeholder management",
      "Business process improvement",
      "Client onboarding",
      "Account management",
      "Team leadership",
      "Project coordination",
      "Business development",
    ],
  },
  {
    category: "Web development",
    items: [
      "React",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Vite",
      "Leaflet",
      "WordPress",
      "WooCommerce",
    ],
  },
  {
    category: "APIs and data",
    items: [
      "Node.js",
      "Express",
      "REST APIs",
      "WebSockets",
      "PostgreSQL",
      "MySQL",
      "Supabase",
      "Prisma",
      "Firebase",
      "SQL",
    ],
  },
  {
    category: "Cloud and deployment",
    items: [
      "Microsoft Azure",
      "Git/GitHub",
      "VPS hosting",
      "Docker Compose",
      "phpMyAdmin",
      "PowerShell",
    ],
  },
];

export const educationItems: EducationItem[] = [
  {
    degree: "MSc Information Technology",
    institution: "University of Cincinnati, USA",
    period: "Completed April 2023",
    grade: "GPA: 4.0/4.0",
  },
  {
    degree: "BTech Electronics & Communication Engineering",
    institution: "KKR & KSR Institute of Technology & Sciences, India",
    period: "2017–2021",
    grade: "CGPA: 7.45/10",
  },
];

export const certifications: string[] = [
  "Microsoft Certified: Azure Data Fundamentals (DP-900)",
  "IBM Cybersecurity Analyst",
  "Indian School of Business — Technology Entrepreneurship Program (2019–2020)",
  "Advanced Branding",
  "Azure Administration Essential Training",
];

export const leadershipData = {
  role: "President, Entrepreneurship Cell",
  organisation: "KKR & KSR Institute",
  period: "August 2018 – March 2021",
  description:
    "Led 15 volunteers, coordinated entrepreneurship workshops, competitions and startup/fundraising events, and engaged mentors and industry stakeholders. Received two best presentation awards for technical studies and project proposals.",
};

export const vvgNotes: NoteTopic[] = [
  {
    title: "How I generated 523 leads with ₹7,000",
    tag: "Paid Media",
    status: "Upcoming note",
  },
  {
    title: "Behind a 6 million-view social media campaign",
    tag: "Content Strategy",
    status: "Upcoming note",
  },
  {
    title: "What managing 15 brand accounts taught me",
    tag: "Agency Delivery",
    status: "Upcoming note",
  },
  {
    title: "Why I started building digital products as a marketer",
    tag: "Product & Growth",
    status: "Upcoming note",
  },
  {
    title: "Building a restaurant management platform from scratch",
    tag: "SaaS Engineering",
    status: "Upcoming note",
  },
  {
    title: "My journey from the USA to India to the UK",
    tag: "Personal",
    status: "Upcoming note",
  },
];

export const contactData = {
  heading: "Let's work together.",
  intro:
    "I'm exploring opportunities in digital marketing, paid media and growth marketing with ambitious teams across the UK.",
  email: "ghantavenkatavivek@gmail.com",
  linkedin: "https://www.linkedin.com/in/ghantavenkatavivek/",
  github: "https://github.com/magnidigitech",
  company: "https://magnidigitech.com",
  ukDetails: [
    { label: "Location", value: "Relocating to Edinburgh, Scotland." },
    { label: "Availability", value: "From 20 December 2026." },
    { label: "UK work permission", value: "Valid 20 December 2026 – 20 December 2028." },
    { label: "Work preference", value: "Full-time, hybrid or remote." },
    { label: "Mobility", value: "Open to relocation across the UK." },
  ],
};
