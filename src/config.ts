// All site content lives here. Components only lay it out.

export type Metric = { value: string; label: string };
export type Project = {
  slug: string;
  name: string;
  period: string;
  description: string;
  note?: string;
  highlights: string[];
  metrics: Metric[];
  tags: Tag[];
  image: string;
  link?: string;
  code: string;
  ci?: { badge: string; url: string };
  skills: string[];
};
export type Tag = "fintech" | "blockchain" | "ml" | "live";

export const tagLabels: Record<Tag, string> = {
  fintech: "Fintech",
  blockchain: "Blockchain",
  ml: "ML & data",
  live: "Live demo",
};

const gh = "https://github.com/Zenish2001";
const ci = (repo: string, file = "ci.yml") => ({
  badge: `${gh}/${repo}/actions/workflows/${file}/badge.svg`,
  url: `${gh}/${repo}/actions/workflows/${file}`,
});

export const siteConfig = {
  name: "Zenish Borad",
  title: "Backend Software Engineer · Fintech",
  headline: "Software you can check, not just trust.",
  tagline:
    "I build financial systems that show their work: live transaction monitoring that explains every alert, credit-risk models that name their drivers, and a trading bot whose every decision is recorded on Ethereum.",
  location: "Boston, MA",
  study: "MS in Information Systems, Northeastern University",
  description:
    "Zenish Borad, backend software engineer in fintech. MS in Information Systems at Northeastern University. Projects in AML transaction monitoring, credit risk, trading systems and on-chain verification.",
  siteUrl: "https://www.zenishborad.me",
  resume: "/Zenish_Borad_Resume.pdf",

  social: {
    email: "borad.z@northeastern.edu",
    linkedin: "https://www.linkedin.com/in/zenish-borad",
    github: gh,
  },

  // The hero's ledger: every number links to the page that proves it.
  ledger: [
    { value: "150,535", unit: "payments/s", what: "scored live by the AML monitor", source: `${gh}/aml-scheme-detection` },
    { value: "84.5", unit: "%", what: "of top-100 daily AML alerts are real laundering", source: `${gh}/aml-scheme-detection` },
    { value: "30/30", unit: "", what: "trading decisions verified on Ethereum", source: "https://chainproof.zenishborad.me" },
    { value: "147,000", unit: "+ tx", what: "Bitcoin transactions from my own node", source: `${gh}/DeFi-Blockchain-Analytics/tree/main/bitcoin-text-to-sql` },
    { value: "194", unit: "tests", what: "running in CI across four repos", source: `${gh}?tab=repositories` },
  ],

  aboutMe: [
    "I'm a backend engineer focused on reliable, auditable financial software, doing an MS in Information Systems at Northeastern University.",
    "I like systems you don't have to take on trust. My AML monitor gives a reason for every alert, my credit-risk models show which features drive them, and my trading bot puts each decision on a public blockchain so anyone can check it.",
    "Before that I was a backend intern at Sigzen Technologies, building data pipelines and the dashboards that ran on them.",
  ],

  skillGroups: [
    { label: "Languages", items: ["Python", "SQL", "Scala", "Java", "JavaScript", "Solidity", "R"] },
    { label: "Backend", items: ["Akka Streams & HTTP", "REST APIs", "Flask", "PostgreSQL", "SQLite"] },
    { label: "Data & ML", items: ["Apache Spark", "scikit-learn", "XGBoost", "SHAP", "pandas", "Streamlit", "LLM APIs"] },
    { label: "Fintech", items: ["AML monitoring", "Credit risk (PD, LGD)", "Backtesting", "Risk metrics", "Audit trails"] },
    { label: "Blockchain", items: ["Ethereum", "Bitcoin", "Foundry", "Hardhat", "ERC-20 / 721 / 8004", "Web3.py", "Ethers.js"] },
    { label: "Testing & DevOps", items: ["ScalaTest", "pytest", "GitHub Actions", "Docker", "AWS EC2", "Vercel", "Linux"] },
  ],

  projects: [
    {
      slug: "aml",
      name: "AML Scheme Detection",
      period: "Nov 2026 – now",
      description:
        "Live anti-money-laundering monitoring in Scala. It finds laundering schemes in millions of bank payments, explains every alert and groups alerts into SAR-style cases.",
      note: "Two-person team project",
      highlights: [
        "Spark pipeline over 5.08M transactions with 34 behaviour and graph features",
        "Live Akka monitor at 2.8 µs a decision, with features identical to Spark's",
        "Finds as much laundering as hand-written rules with 64–96% fewer analyst hours",
        "Beats the published model on real Bitcoin data (Elliptic, F1 0.825 vs 0.788)",
      ],
      metrics: [
        { value: "150,535", label: "payments a second" },
        { value: "84.5%", label: "top-alert precision" },
        { value: "112", label: "tests in CI" },
      ],
      tags: ["fintech", "ml"],
      image: "/projects/aml.jpg",
      code: `${gh}/aml-scheme-detection`,
      ci: ci("aml-scheme-detection"),
      skills: ["Scala", "Apache Spark", "Akka Streams", "Akka HTTP", "ScalaTest"],
    },
    {
      slug: "chainproof",
      name: "ChainProof",
      period: "Jan – Sep 2026",
      description:
        "A trading bot whose every decision is recorded on Ethereum, so anyone can verify it without trusting me.",
      highlights: [
        "Each decision hashed (keccak256), signed (ECDSA) and stored on Sepolia",
        "The dashboard re-verifies all 30 records in your browser",
        "ERC-8004 agent, with a Validation Registry I wrote because the official deployments have none",
        "Foundry fuzz tests against forked Sepolia; browser and Python hash decisions identically",
      ],
      metrics: [
        { value: "30/30", label: "decisions verified" },
        { value: "37", label: "tests in CI" },
        { value: "#9896", label: "ERC-8004 agent" },
      ],
      tags: ["blockchain", "fintech", "live"],
      image: "/projects/chainproof.jpg",
      link: "https://chainproof.zenishborad.me",
      code: `${gh}/ChainProof`,
      ci: ci("ChainProof"),
      skills: ["Solidity", "Foundry", "Python", "Web3.py", "ethers.js"],
    },
    {
      slug: "creditlens",
      name: "CreditLens",
      period: "Dec 2026",
      description:
        "Credit-risk models that predict a borrower's default probability (PD) and loss given default (LGD), combined into the Expected Loss a lender prices against.",
      highlights: [
        "Bootstrap stability selection cut 200 features to 8 for PD and 5 for LGD, and accuracy improved",
        "Random Forest and XGBoost tuned on both feature sets, with SHAP and a drop-column audit",
        "Streamlit risk calculator prices a single loan live",
      ],
      metrics: [
        { value: "8 of 200", label: "features kept for PD" },
        { value: "0.570", label: "test R² for PD" },
        { value: "17", label: "tests in CI" },
      ],
      tags: ["fintech", "ml"],
      image: "/projects/creditlens.jpg",
      code: `${gh}/CreditLens`,
      ci: ci("CreditLens"),
      skills: ["Python", "scikit-learn", "XGBoost", "SHAP", "Streamlit"],
    },
    {
      slug: "bot",
      name: "Paper-Trading Bot",
      period: "2026",
      description:
        "ChainProof's strategy trading BTC, ETH and SOL live on Coinbase prices with $10,000 of pretend money.",
      highlights: [
        "Four indicators vote on each trade, with stop-loss, take-profit and fees",
        "Live prices, candlestick charts and a log of every decision",
        "Interactive backtest compared against buy-and-hold",
      ],
      metrics: [
        { value: "$10,000", label: "paper capital" },
        { value: "3", label: "coins traded live" },
        { value: "4", label: "indicators voting" },
      ],
      tags: ["fintech", "live"],
      image: "/projects/trading-bot.jpg",
      link: "https://bot.zenishborad.me",
      code: `${gh}/ChainProof/tree/main/trading-bot`,
      ci: ci("ChainProof"),
      skills: ["Python", "pandas", "Flask", "SQLite", "Docker", "AWS EC2"],
    },
    {
      slug: "bitcoin",
      name: "Bitcoin Text-to-SQL",
      period: "May 2026",
      description:
        "Ask questions about real Bitcoin blocks in plain English and get the answer as SQL and data.",
      highlights: [
        "Blocks synced from my own Bitcoin Core node into a normalized SQLite database",
        "Gemini writes the SQL, repairs it when it fails and handles follow-up questions",
        "Read-only by design: SQLite authorizer, time and row limits, rate limiting",
      ],
      metrics: [
        { value: "147,000+", label: "transactions" },
        { value: "9 of 12", label: "benchmark answers right" },
        { value: "28", label: "tests in CI" },
      ],
      tags: ["blockchain", "ml", "live"],
      image: "/projects/bitcoin.jpg",
      link: "https://btc.zenishborad.me",
      code: `${gh}/DeFi-Blockchain-Analytics/tree/main/bitcoin-text-to-sql`,
      ci: ci("DeFi-Blockchain-Analytics", "bitcoin-text-to-sql.yml"),
      skills: ["Python", "Bitcoin Core RPC", "SQLite", "Gemini API", "Flask"],
    },
    {
      slug: "amm",
      name: "SimpleAMM",
      period: "Jun 2026",
      description:
        "A Uniswap v2-style token exchange written from scratch in Solidity, with a web interface.",
      highlights: [
        "Swap fee and ERC-20 LP tokens, every line and branch covered by tests",
        "The interface reads the pool without a wallet and previews trades on the curve",
      ],
      metrics: [
        { value: "100%", label: "test coverage" },
        { value: "0.30%", label: "swap fee" },
        { value: "x·y=k", label: "pricing curve" },
      ],
      tags: ["blockchain", "live"],
      image: "/projects/simpleamm.jpg",
      link: "https://simpleamm-zenish.vercel.app",
      code: `${gh}/DeFi-Blockchain-Analytics`,
      skills: ["Solidity", "Hardhat", "React", "Ethers.js"],
    },
  ] satisfies Project[],

  experience: [
    {
      org: "Sigzen Technologies",
      role: "Backend Engineer Intern",
      place: "Ahmedabad, India",
      dateRange: "Jan 2024 – Aug 2024",
      bullets: [
        "Built a Python (pandas) ETL pipeline merging data from 3 business systems, replacing manual spreadsheets",
        "Containerized the pipeline with Docker and scheduled it to run the same in development and production",
        "Added automated checks for row counts, schema and missing values to catch errors before reporting",
        "Built SQL dashboards that let 2 teams, Product and Finance, explore trend data on their own",
      ],
    },
  ],

  education: [
    {
      org: "Northeastern University",
      role: "Master of Science in Information Systems",
      place: "Boston, MA",
      dateRange: "Sep 2025 – Dec 2027",
      bullets: ["GPA 3.7 / 4.0"],
    },
    {
      org: "Parul University",
      role: "B.Tech in Computer Science and Engineering",
      place: "Vadodara, India",
      dateRange: "2020 – 2024",
      bullets: [],
    },
  ],
};
