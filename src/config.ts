export const siteConfig = {
  name: "Zenish Borad",
  title: "Backend & Blockchain Engineer",
  tagline:
    "I build trading and on-chain systems whose results anyone can check for themselves. Every project below is deployed and live.",
  availability: "Boston, MA · MS in Information Systems, Northeastern University",
  description:
    "Zenish Borad, backend and blockchain engineer. MS in Information Systems at Northeastern University. Projects in on-chain verification, trading systems and blockchain data.",
  accentColor: "#1e3a8a",
  resume: "/Zenish_Borad_Resume.pdf",

  social: {
    email: "borad.z@northeastern.edu",
    linkedin: "https://www.linkedin.com/in/zenish-borad",
    github: "https://github.com/Zenish2001",
  },

  aboutMe:
    "I'm a backend and blockchain engineer doing an MS in Information Systems at Northeastern University. I like systems you don't have to take on trust: my recent work records a trading bot's decisions on Ethereum so anyone can verify them, and turns plain-English questions into SQL over Bitcoin data from my own full node. Before that I was a backend intern at Sigzen Technologies, building data pipelines and dashboards.",

  // Shown grouped in the About section
  skillGroups: [
    { label: "Blockchain", items: ["Solidity", "Foundry", "Hardhat", "ERC-20 / 721 / 8004", "Ethers.js", "Web3.py", "Bitcoin Core RPC"] },
    { label: "Backend", items: ["Python", "Flask", "SQL", "REST APIs", "JavaScript", "React"] },
    { label: "Data & AI", items: ["pandas", "NumPy", "SQLite", "PostgreSQL", "Backtesting", "LLM Text-to-SQL"] },
    { label: "DevOps", items: ["Docker", "AWS EC2", "GitHub Actions", "Vercel", "Linux"] },
  ],
  // Fallback if skillGroups is removed
  skills: ["Python", "Solidity", "SQL", "JavaScript", "Docker", "AWS"],

  projects: [
    {
      name: "ChainProof",
      description:
        "A trading bot whose every decision is recorded on Ethereum, so anyone can verify it without trusting me.",
      highlights: [
        "30 decisions hashed (keccak256), signed (ECDSA) and stored on Sepolia; the dashboard re-verifies all 30 in your browser",
        "Registered as an ERC-8004 agent, with a Validation Registry I wrote because the official deployments have none",
        "33 tests in CI, including Foundry fuzz tests against forked Sepolia",
      ],
      image: "/projects/chainproof.png",
      link: "https://chainproof.zenishborad.me",
      code: "https://github.com/Zenish2001/ChainProof",
      skills: ["Solidity", "Foundry", "Python", "Web3.py", "ethers.js", "ERC-8004"],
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
        "Gemini writes the SQL: 9 of 12 correct on my benchmark, run read-only with time and row limits",
        "Includes a block and transaction explorer",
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
        "Merged inventory and sales data from three business systems into one dataset with Python (pandas), replacing a manual spreadsheet process",
        "Containerized the pipeline with Docker so it ran the same in development and production",
        "Built SQL dashboards that gave product and finance teams direct access to trend data",
      ],
    },
  ],

  education: [
    {
      school: "Northeastern University",
      degree: "Master of Science in Information Systems",
      dateRange: "Sep 2025 - May 2027",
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
