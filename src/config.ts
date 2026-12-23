// All site content lives here. Components only lay it out.

/** A figure on a project card. `note` states the conditions (dataset, split, units)
 *  and is hashed with the card; `proof` opens the exact result, test run or record. */
export type Metric = { value: string; label: string; note?: string; proof?: string };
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
  /** What the screenshot shows, when its numbers differ from the card's */
  imageCaption?: string;
  link?: string;
  /** More live links, e.g. a second app inside the same project */
  extraLinks?: { label: string; url: string }[];
  code: string;
  ci?: { badge: string; url: string };
  skills: string[];
};
export type LedgerRow = {
  value: string;
  unit: string;
  what: string;
  /** Dataset, split, units and conditions, in one line */
  context: string;
  /** One proof link, or several runs (the CI row) */
  source?: string;
  proofLabel?: string;
  runs?: { repo: string; tests: number; url: string }[];
};
export type Tag = "fintech" | "blockchain" | "ml" | "live";

export const tagLabels: Record<Tag, string> = {
  fintech: "Fintech",
  blockchain: "Blockchain",
  ml: "ML & data",
  live: "Live demo",
};

const gh = "https://github.com/Zenish2001";
// Pinned evidence: commits and green CI runs on main, checked 2026-12-23.
const aml = `${gh}/aml-scheme-detection`;
const amlAt = `${aml}/blob/40b1e15b447c4dccf5cc1a0ae9468d05be744d76`;
const medsignal = "https://github.com/snithinbabunaidu/MedSignal";
const medsignalAt = `${medsignal}/blob/1ddbe39ae8e1f12215df0beb0cd1133b41e40b94`;
export const proof = {
  amlResults: `${amlAt}/README.md#headline-results-hi-small-test-days-sep-710-never-seen-in-training`,
  amlMonitor: `${amlAt}/docs/decisions.md#39-the-live-monitor-akka-streams-and-one-actor`,
  amlDaily: `${amlAt}/docs/decisions.md#33-the-stage-1-results-hold-on-every-test-day`,
  chainproofVerify: "https://chainproof.zenishborad.me",
  chainproofReadme: `${gh}/ChainProof/blob/e4643492364f8ee1676756ff5a72aff7180b0399/README.md#check-it-yourself`,
  chainproofAgent: `${gh}/ChainProof/blob/e4643492364f8ee1676756ff5a72aff7180b0399/README.md#erc-8004`,
  btcDataset: "https://btc.zenishborad.me/#dataset",
  btcAccuracy: `${gh}/DeFi-Blockchain-Analytics/blob/490ce810ca1389b44d7cc468a987454f3eab5484/bitcoin-text-to-sql/README.md#accuracy`,
  ammReadme: `${gh}/DeFi-Blockchain-Analytics/blob/490ce810ca1389b44d7cc468a987454f3eab5484/README.md#simpleamm`,
  ammContract: `${gh}/DeFi-Blockchain-Analytics/blob/490ce810ca1389b44d7cc468a987454f3eab5484/simple-amm/contracts/SimpleAMM.sol`,
  creditlensResults: `${gh}/CreditLens/blob/47482cc2564ff779a97072a6246eac90817d89d2/README.md#key-results`,
  medsignalLatency: `${medsignalAt}/docs/results/A5.md`,
  medsignalLabels: `${medsignalAt}/docs/results/I4.md`,
  medsignalTrace: `${medsignalAt}/docs/results/L5.md`,
};
// Green CI runs with their test totals, read from each run's log.
export const testRuns = [
  { repo: "AML", tests: 165, url: `${aml}/actions/runs/51444666445` },
  { repo: "ChainProof", tests: 37, url: `${gh}/ChainProof/actions/runs/48926959047` },
  { repo: "Text-to-SQL", tests: 28, url: `${gh}/DeFi-Blockchain-Analytics/actions/runs/49076459649` },
  { repo: "CreditLens", tests: 17, url: `${gh}/CreditLens/actions/runs/48745018120` },
];
const testTotal = testRuns.reduce((n, r) => n + r.tests, 0);
const run = (repo: string) => testRuns.find((r) => r.repo === repo)!.url;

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
    {
      value: "84.5", unit: "%", what: "of the top 100 AML alerts a day are real laundering",
      context: "IBM HI-Small test days Sep 7–10, unseen in training · 82–87% daily",
      source: proof.amlResults, proofLabel: "README results",
    },
    {
      value: "150,535", unit: "payments/s", what: "scored by the live AML monitor",
      context: "1.83M test-day payments in 12.1 s, file read included",
      source: proof.amlMonitor, proofLabel: "benchmark record",
    },
    {
      value: "30/30", unit: "", what: "trading decisions verified on Ethereum",
      context: "Hash and signature of each, re-checked live against Sepolia",
      source: proof.chainproofVerify, proofLabel: "live verifier",
    },
    {
      value: "147,000", unit: "+ tx", what: "Bitcoin transactions from my own node",
      context: "65 mainnet blocks, synced over RPC into SQLite",
      source: proof.btcDataset, proofLabel: "live dataset",
    },
    {
      value: String(testTotal), unit: "tests", what: "passing in CI across four repos",
      context: "Latest green run on main",
      runs: testRuns,
    },
  ] as LedgerRow[],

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
      note: "Solo project",
      highlights: [
        "Spark pipeline over 5.08M transactions with 34 behaviour and graph features",
        "Live Akka monitor at 2.8 µs a decision, with features identical to Spark's",
        "Fixed a training-sample flaw behind false alarms: top-25 daily precision 9% → 93%, top-100 84.5%",
        "Finds as much laundering as hand-written rules with 64–96% fewer analyst hours; every alert explained with exact TreeSHAP drivers",
        "SAR narratives from a free local LLM, kept only when every fact checks out: 79 of 80 pass on data never used for tuning",
        "Beats the published model on real Bitcoin data (Elliptic, F1 0.825 vs 0.788); a GNN baseline tested on 5 seeds",
      ],
      metrics: [
        { value: "150,535", label: "payments a second, live monitor", note: "1.83M payments in 12.1 s, file read included; 2.8 µs median, 4.2 µs p99", proof: proof.amlMonitor },
        { value: "84.5%", label: "precision, top 100 alerts a day", note: "HI-Small test days Sep 7–10, unseen in training", proof: proof.amlResults },
        { value: "165", label: "tests in CI", proof: run("AML") },
      ],
      tags: ["fintech", "ml"],
      image: "/projects/aml.jpg",
      imageCaption: "Live replay of all four test days at a fixed threshold: 284 alerts, 82.7% labelled laundering",
      code: `${gh}/aml-scheme-detection`,
      ci: ci("aml-scheme-detection"),
      skills: ["Scala", "Apache Spark", "Akka Streams", "Akka HTTP", "ScalaTest", "PyTorch", "Ollama"],
    },
    {
      slug: "chainproof",
      name: "ChainProof",
      period: "Jan – Sep 2026",
      description:
        "A trading bot whose every decision is recorded on Ethereum, so anyone can verify it without trusting me.",
      highlights: [
        "Tamper-evident audit trail: 30 backtest decisions hashed (keccak256), signed (ECDSA) and stored on Sepolia",
        "The dashboard re-verifies all 30 records in your browser, step by step; a tamper test shows a 1¢ edit breaking the hash",
        "ERC-8004 agent, with a Validation Registry I wrote because the official deployments have none",
        "Foundry fuzz tests against forked Sepolia; browser and Python hash decisions identically",
        "Runs live as a BTC/ETH/SOL paper-trading bot on Coinbase prices: four indicators vote, with stop-loss and take-profit",
      ],
      metrics: [
        { value: "30/30", label: "decisions verified", note: "Hash and signature, on Sepolia", proof: proof.chainproofReadme },
        { value: "37", label: "tests in CI", proof: run("ChainProof") },
        { value: "#9896", label: "ERC-8004 agent", proof: proof.chainproofAgent },
      ],
      tags: ["blockchain", "fintech", "live"],
      image: "/projects/chainproof.jpg",
      imageCaption: "All 30 decisions re-checked in the browser against Sepolia, in about a second",
      link: "https://chainproof.zenishborad.me",
      extraLinks: [{ label: "Live bot", url: "https://bot.zenishborad.me" }],
      code: `${gh}/ChainProof`,
      ci: ci("ChainProof"),
      skills: ["Solidity", "Foundry", "Python", "Web3.py", "ethers.js", "Docker", "AWS EC2"],
    },
    {
      slug: "medsignal",
      name: "MedSignal",
      period: "Nov – Dec 2026",
      description:
        "A medication safety monitor over FDA data. It flags adverse events a drug's label doesn't mention, tracks recalls and shows what changed since the last run.",
      highlights: [
        "Built the drug-label pipeline: 11,503 FDA label versions (2.9 GB) downloaded and 11,483 parsed in Scala 3",
        "Built a label reader on a 73,911-entry longest-match trie with negation rules: 2.84M reaction mentions found",
        "Built the http4s API, the first web pages, the recall feed and the change feed",
      ],
      metrics: [
        { value: "100%", label: "of page requests under 1\u00a0s", note: "4,800 requests on the full data, H2 in PostgreSQL mode; p95 70 ms", proof: proof.medsignalLatency },
        { value: "11,503", label: "FDA label versions parsed", note: "2.9 GB of SPL label archives from DailyMed", proof: proof.medsignalLabels },
        { value: "159,788", label: "signals linked to evidence", note: "100% traceable to a label passage or the sections searched", proof: proof.medsignalTrace },
      ],
      tags: ["ml"],
      image: "/projects/medsignal.jpg",
      imageCaption: "The Today page: 152 drugs monitored, 159,788 signals",
      code: medsignal,
      ci: { badge: `${medsignal}/actions/workflows/ci.yml/badge.svg?branch=main`, url: `${medsignal}/actions/workflows/ci.yml` },
      skills: ["Scala 3", "http4s", "doobie", "PostgreSQL", "Apache Spark", "XML parsing"],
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
        { value: "147,000+", label: "transactions", note: "65 mainnet blocks", proof: proof.btcDataset },
        { value: "9 of 12", label: "benchmark answers right", note: "Exact-match grading, measured before self-repair was added", proof: proof.btcAccuracy },
        { value: "28", label: "tests in CI", proof: run("Text-to-SQL") },
      ],
      tags: ["blockchain", "ml", "live"],
      image: "/projects/bitcoin.jpg",
      link: "https://btc.zenishborad.me",
      code: `${gh}/DeFi-Blockchain-Analytics/tree/main/bitcoin-text-to-sql`,
      ci: ci("DeFi-Blockchain-Analytics", "bitcoin-text-to-sql.yml"),
      skills: ["Python", "Bitcoin Core RPC", "SQLite", "Gemini API", "Flask"],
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
        { value: "8 of 200", label: "features kept for PD", proof: proof.creditlensResults },
        { value: "0.570", label: "test R² for PD", proof: proof.creditlensResults },
        { value: "17", label: "tests in CI", proof: run("CreditLens") },
      ],
      tags: ["fintech", "ml"],
      image: "/projects/creditlens.jpg",
      code: `${gh}/CreditLens`,
      ci: ci("CreditLens"),
      skills: ["Python", "scikit-learn", "XGBoost", "SHAP", "Streamlit"],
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
        { value: "100%", label: "test coverage", note: "Lines and branches, Hardhat", proof: proof.ammReadme },
        { value: "0.30%", label: "swap fee", proof: `${proof.ammContract}#L38-L40` },
        { value: "x·y=k", label: "pricing curve", proof: `${proof.ammContract}#L148` },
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
