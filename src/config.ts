export const siteConfig = {
  name: "Zenish Borad",
  title: "Backend Software Engineer · Fintech",
  tagline:
    "I build financial software you can check for yourself: live transaction monitoring, credit-risk models and trading systems with an on-chain audit trail.",
  availability: "Boston, MA · MS in Information Systems, Northeastern University",
  description:
    "Zenish Borad, backend software engineer in fintech. MS in Information Systems at Northeastern University. Projects in AML transaction monitoring, credit risk, trading systems and on-chain verification.",
  accentColor: "#1e3a8a",
  resume: "/Zenish_Borad_Resume.pdf",

  social: {
    email: "borad.z@northeastern.edu",
    linkedin: "https://www.linkedin.com/in/zenish-borad",
    github: "https://github.com/Zenish2001",
  },

  aboutMe:
    "I'm a backend engineer focused on reliable, auditable financial software, doing an MS in Information Systems at Northeastern University. I like systems you don't have to take on trust: a live anti-money-laundering monitor in Scala that explains every alert, credit-risk models that show exactly which features drive them, and a trading bot whose decisions are recorded on Ethereum so anyone can verify them. Before that I was a backend intern at Sigzen Technologies, building data pipelines and dashboards.",

  // Shown grouped in the About section
  skillGroups: [
    { label: "Languages", items: ["Python", "SQL", "Scala", "Java", "JavaScript", "Solidity", "R"] },
    { label: "Backend", items: ["Akka (Streams, HTTP)", "REST APIs", "Flask", "PostgreSQL", "SQLite"] },
    { label: "Data & ML", items: ["Apache Spark", "scikit-learn", "XGBoost", "SHAP", "pandas", "Streamlit", "LLM APIs"] },
    { label: "Fintech", items: ["AML Monitoring", "Credit Risk (PD, LGD)", "Backtesting", "Risk Metrics", "Audit Trails"] },
    { label: "Blockchain", items: ["Ethereum", "Bitcoin", "Foundry", "Hardhat", "ERC-20 / 721 / 8004", "Web3.py", "Ethers.js"] },
    { label: "Testing & DevOps", items: ["ScalaTest", "pytest", "GitHub Actions", "Docker", "AWS EC2", "Vercel", "Linux"] },
  ],
  // Fallback if skillGroups is removed
  skills: ["Python", "Scala", "SQL", "Spark", "Docker", "AWS"],

  projects: [
    {
      name: "AML Scheme Detection",
      description:
        "Live anti-money-laundering monitoring in Scala: finds laundering schemes in millions of bank payments, explains every alert and groups them into SAR-style cases. A two-person team project.",
      highlights: [
        "Spark pipeline over 5.08M transactions with 34 behaviour and graph features; 84.5% of the top 100 daily alerts are real laundering on unseen days",
        "Live Akka monitor scores 150,000+ payments a second (2.8 µs each), with features identical to Spark's",
        "Finds as much laundering as hand-written rules with 64–96% fewer analyst hours",
        "Beats the published model on real Bitcoin data (Elliptic, F1 0.825 vs 0.788); 112 tests in CI",
      ],
      image: "/projects/aml.png",
      code: "https://github.com/Zenish2001/aml-scheme-detection",
      skills: ["Scala", "Apache Spark", "Akka Streams", "Akka HTTP", "ScalaTest", "GitHub Actions"],
    },
    {
      name: "ChainProof",
      description:
        "A trading bot whose every decision is recorded on Ethereum, so anyone can verify it without trusting me.",
      highlights: [
        "30 decisions hashed (keccak256), signed (ECDSA) and stored on Sepolia; the dashboard re-verifies all 30 in your browser",
        "Registered as an ERC-8004 agent, with a Validation Registry I wrote because the official deployments have none",
        "37 tests in CI, including Foundry fuzz tests against forked Sepolia and a check that the browser and Python hash decisions identically",
      ],
      image: "/projects/chainproof.png",
      link: "https://chainproof.zenishborad.me",
      code: "https://github.com/Zenish2001/ChainProof",
      skills: ["Solidity", "Foundry", "Python", "Web3.py", "ethers.js", "ERC-8004"],
    },
    {
      name: "CreditLens",
      description:
        "Credit-risk models that predict a borrower's default probability (PD) and loss given default (LGD), combined into the Expected Loss a lender prices against.",
      highlights: [
        "Bootstrap stability selection cut 200 features to 8 for PD and 5 for LGD, and accuracy improved",
        "Random Forest and XGBoost tuned and compared on both feature sets, with SHAP explanations and a drop-column audit",
        "Streamlit risk calculator prices a single loan live; 17 tests in CI check each model reproduces its reported score",
      ],
      image: "/projects/creditlens.png",
      code: "https://github.com/Zenish2001/CreditLens",
      skills: ["Python", "scikit-learn", "XGBoost", "SHAP", "Streamlit", "pytest"],
    },
    {
      name: "Paper-Trading Bot",
      description:
        "ChainProof's strategy trading BTC, ETH and SOL live on Coinbase prices with $10,000 of pretend money.",
      highlights: [
        "Four indicators vote on each trade, with stop-loss, take-profit and fees",
        "Live prices, candlestick charts with indicators and a log of every decision",
        "Interactive backtest compared against buy-and-hold",
      ],
      image: "/projects/trading-bot.png",
      link: "https://bot.zenishborad.me",
      code: "https://github.com/Zenish2001/ChainProof/tree/main/trading-bot",
      skills: ["Python", "pandas", "Flask", "SQLite", "Docker", "AWS EC2"],
    },
    {
      name: "Bitcoin Text-to-SQL",
      description:
        "Ask questions about real Bitcoin blocks in plain English and get the answer as SQL and data.",
      highlights: [
        "Blocks synced from my own Bitcoin Core node into a normalized SQLite database",
        "Gemini writes the SQL and repairs it when it fails: 9 of 12 correct on my benchmark, with follow-up questions",
        "Read-only by design (SQLite authorizer, time and row limits, rate limiting); block explorer and 28 tests in CI",
      ],
      image: "/projects/bitcoin.png",
      link: "https://btc.zenishborad.me",
      code: "https://github.com/Zenish2001/DeFi-Blockchain-Analytics/tree/main/bitcoin-text-to-sql",
      skills: ["Python", "Bitcoin Core RPC", "SQLite", "Gemini API", "Flask"],
    },
    {
      name: "SimpleAMM",
      description:
        "A Uniswap v2-style token exchange written from scratch in Solidity, with a web interface.",
      highlights: [
        "0.30% swap fee and ERC-20 LP tokens, with 100% line and branch test coverage",
        "The interface reads the pool without a wallet and previews trades on the x·y=k curve",
      ],
      image: "/projects/simpleamm.png",
      link: "https://simpleamm-zenish.vercel.app",
      code: "https://github.com/Zenish2001/DeFi-Blockchain-Analytics",
      skills: ["Solidity", "Hardhat", "React", "Ethers.js", "Vercel"],
    },
  ],

  experience: [
    {
      company: "Sigzen Technologies",
      title: "Backend Engineer Intern",
      dateRange: "Jan 2024 - Aug 2024",
      bullets: [
        "Built a Python (pandas) ETL pipeline merging data from 3 business systems, replacing manual spreadsheets",
        "Containerized the pipeline with Docker and scheduled it to run consistently in development and production",
        "Added automated checks for row counts, schema and missing values to catch errors before reporting",
        "Built SQL dashboards that let 2 teams, Product and Finance, explore trend data on their own",
      ],
    },
  ],

  education: [
    {
      school: "Northeastern University",
      degree: "Master of Science in Information Systems",
      dateRange: "Sep 2025 - Dec 2027",
      achievements: ["GPA 3.7 / 4.0"],
    },
    {
      school: "Parul University",
      degree: "Bachelor of Technology in Computer Science and Engineering",
      dateRange: "2020 - 2024",
      achievements: [],
    },
  ],
};
