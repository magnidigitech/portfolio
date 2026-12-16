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
  title:
    "Scaling Bridges from $212K to $800K+ annual sales via digital acquisition & online ordering",
  category: "Digital Marketing & Online Ordering",
  period: "Jan 2022 – Dec 2024 · Verified 2018–2025 POS & Web Data",
  executiveSummary:
    "In January 2022, I paired targeted digital marketing with a dedicated online ordering channel for Bridges. Within 12 months, annual gross sales nearly tripled (+186% to $606,293), scaling to $800,026 by 2024—backed by $195.4K in direct online orders and a 455% lift in gift card revenue.",
  background:
    "Between 2018 and 2020, Bridges operated at a modest baseline ($34,140 in 2018; $39,468 in 2020) before reaching $212,190 in 2021. While dine-in demand was rising, the business lacked a structured digital acquisition funnel and a high-converting takeout channel to capture off-premise demand.",
  interventions: [
    {
      title: "1. Digital Acquisition & Retention (Jan 2022)",
      points: [
        "Expanded brand visibility across high-intent local digital channels.",
        "Targeted core customer segments using performance data to refine reach.",
        "Optimised landing and ordering journeys to reduce drop-off and lift conversion.",
        "Built repeat-visit momentum through retention and gift card campaigns.",
      ],
    },
    {
      title: "2. Direct Online Ordering (Wix Restaurant Orders)",
      points: [
        "Launched a fast, mobile-friendly to-go ordering storefront.",
        "Highlighted high-margin and premium menu options to lift average ticket size.",
        "Built natural cross-sell and upsell prompts into the checkout flow.",
        "Created an off-premise revenue stream independent of dining-room capacity.",
      ],
    },
  ],
  growthPhases: [
    {
      phase: "Breakout Growth",
      period: "2021 – 2022",
      detail:
        "Launching digital campaigns alongside direct online ordering drove a +186% surge in annual gross sales ($212,190 to $606,293) and +111% growth in Wix online revenue ($51,914 to $109.7K).",
    },
    {
      phase: "Channel Scaling",
      period: "2022 – 2023",
      detail:
        "Ongoing campaign optimisation and repeat ordering lifted gross sales another +30% to $785,490, while online ordering grew +46% to $159.8K across 4,537 orders.",
    },
    {
      phase: "Maturity & Retention",
      period: "2023 – 2024",
      detail:
        "Revenue consolidated at $800,026 (+2%), with online ordering reaching $195.4K (+22% across 4,959 orders), customer tips hitting $94,197, and gift cards climbing to $5,204.",
    },
  ],
  successFactors: [
    {
      title: "Demand Generation Across Channels",
      description:
        "Digital campaigns brought new local customers into both the physical dining room and the online storefront, compounding reach year over year.",
    },
    {
      title: "Higher Average Order Value",
      description:
        "Removing in-person ordering friction and surfacing curated add-ons and premium dishes directly in the checkout flow lifted ticket sizes.",
    },
    {
      title: "Revenue & Payment Resilience",
      description:
        "A parallel takeout channel smoothed quieter dine-in periods, while diversified payments (Card, Cash, Gift Card, Cash App, Afterpay) broadened customer reach.",
    },
  ],
  conclusion:
    "Aligning digital demand generation with frictionless online ordering turned a $212K single-channel business into an $800K+ multi-channel operation. When acquisition campaigns feed directly into a conversion-optimised product experience, both customer volume and order value scale together.",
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
      phase: "Pre-launch baseline",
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
      phase: "Breakout Growth (Jan 2022 Launch)",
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
      phase: "Channel Scaling",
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
      phase: "Maturity & Retention",
    },
  ] satisfies BridgesYearRecord[],
  wix2025Ytd: {
    period: "Jan 1 – Mar 13, 2025 (YTD)",
    sales: "$39,602 (+4%)",
    orders: "1,042 (+5%)",
  },
};
