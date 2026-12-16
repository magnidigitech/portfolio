export interface BridgesYearRecord {
  year: string;
  squareGrossSales: number;
  squareTips: number;
  squareGiftCardSales: number;
  squareTotalCollected: number;
  yoyGrowth?: string;
  wixOnlineSales?: number;
  wixOrders?: number;
  wixYoY?: string;
  phase?: string;
}

export const bridgesCaseStudyData = {
  slug: "/case-studies/bridges",
  title: "How a dual digital marketing & online ordering strategy scaled Bridges to $800K+ annual sales",
  shortTitle: "Bridges — Scaling Annual Gross Sales from $212K to $800K+",
  category: "Digital Marketing & Online Ordering",
  period: "January 2022 – 2024 (2018–2024 Financial Analysis)",
  executiveSummary:
    "This case study examines the transformative impact of a dual-pronged approach implemented for Bridges: digital marketing initiatives (launched January 2022) coupled with an online ordering system. Financial data analysis from 2018 to 2024 demonstrates exceptional growth following these strategic interventions, with annual sales increasing nearly 3x in the first year alone and sustained growth thereafter.",
  background:
    "Prior to our intervention, Bridges maintained modest annual gross sales ($34,140 in 2018; $39,468 in 2020; $212,190 in 2021). While 2021 showed natural growth, the business had not yet realized its full market potential or optimized its revenue streams.",
  interventions: [
    {
      title: "1. Digital Marketing Strategy (Launched January 2022)",
      points: [
        "Enhanced brand visibility across digital channels.",
        "Implemented customer engagement and retention programs.",
        "Utilized data-driven targeting to reach ideal customer segments.",
        "Optimized the customer journey for conversions.",
      ],
    },
    {
      title: "2. Online Ordering System (Wix Restaurant Orders)",
      points: [
        "Established a convenient to-go ordering platform.",
        "Streamlined the ordering process for customers.",
        "Implemented strategic upselling opportunities.",
        "Created a new revenue stream independent of in-person dining.",
      ],
    },
  ],
  growthPhases: [
    {
      phase: "Explosive Growth",
      period: "2021 – 2022",
      detail:
        "Initial implementation of both digital marketing and online ordering drove a 186% surge in annual gross sales ($212,190 to $606,293) and a 111% increase in Wix online ordering ($51,914 to $109.7K).",
    },
    {
      phase: "Sustained Growth",
      period: "2022 – 2023",
      detail:
        "Refinement and optimization of both channels lifted gross sales by 30% to $785,490, while online ordering grew 46% to $159.8K across 4,537 orders.",
    },
    {
      phase: "Stabilization",
      period: "2023 – 2024",
      detail:
        "Market maturity with sustainable revenue levels at $800,026 in gross sales (+2%), $195.4K in online ordering (+22% across 4,959 orders), and $94,197 in customer tips.",
    },
  ],
  successFactors: [
    {
      title: "Expanded Customer Base",
      description:
        "The digital marketing campaign attracted new customers to both the physical location and the online ordering platform.",
    },
    {
      title: "Increased Ticket Sizes",
      description:
        "The online ordering system encouraged higher average order values through an intuitive interface highlighting premium options, cross-selling and upselling, and reduced ordering friction.",
    },
    {
      title: "Revenue Stream Diversification",
      description:
        "The to-go ordering system created a parallel revenue stream capturing takeout demand, supporting sales during slower in-person periods, and diversifying payment methods (Card, Cash, Gift Card, Cash App, Afterpay).",
    },
  ],
  conclusion:
    "The implementation of our dual-pronged approach—digital marketing and an online ordering system—transformed Bridges from a business generating modest revenue into an enterprise with over $800,000 in annual gross sales. Convenience-focused online ordering alongside targeted digital marketing attracted more customers and encouraged higher individual spending across both in-person and digital channels.",
  annualLedger: [
    {
      year: "2018",
      squareGrossSales: 34140.35,
      squareTips: 2513.32,
      squareGiftCardSales: 0,
      squareTotalCollected: 38246.2,
      phase: "Pre-intervention baseline",
    },
    {
      year: "2020",
      squareGrossSales: 39468.31,
      squareTips: 4404.24,
      squareGiftCardSales: 0,
      squareTotalCollected: 43872.55,
      phase: "Pre-intervention baseline",
    },
    {
      year: "2021",
      squareGrossSales: 212189.5,
      squareTips: 25011.08,
      squareGiftCardSales: 938.05,
      squareTotalCollected: 243398.24,
      wixOnlineSales: 51914,
      wixOrders: 3431,
      wixYoY: "Baseline",
      phase: "Natural growth pre-launch",
    },
    {
      year: "2022",
      squareGrossSales: 606292.58,
      squareTips: 77220.98,
      squareGiftCardSales: 1788.53,
      squareTotalCollected: 707843.02,
      yoyGrowth: "+186%",
      wixOnlineSales: 109700,
      wixOrders: 2983,
      wixYoY: "+111%",
      phase: "Explosive Growth (Jan 2022 Launch)",
    },
    {
      year: "2023",
      squareGrossSales: 785489.77,
      squareTips: 92074.72,
      squareGiftCardSales: 2402.25,
      squareTotalCollected: 908852.04,
      yoyGrowth: "+30%",
      wixOnlineSales: 159800,
      wixOrders: 4537,
      wixYoY: "+46%",
      phase: "Sustained Growth",
    },
    {
      year: "2024",
      squareGrossSales: 800026.46,
      squareTips: 94196.97,
      squareGiftCardSales: 5204.34,
      squareTotalCollected: 928989.99,
      yoyGrowth: "+2%",
      wixOnlineSales: 195400,
      wixOrders: 4959,
      wixYoY: "+22%",
      phase: "Stabilization",
    },
  ] satisfies BridgesYearRecord[],
  wix2025Ytd: {
    period: "Jan 1 – Mar 13, 2025 (YTD)",
    sales: "$39,602 (+4%)",
    orders: "1,042 (+5%)",
  },
};
