import type { Subject, FileItem } from "./types";

export const SUBJECTS: Subject[] = [
  {
    name: "History",
    color: "#5B7FA6",
    topics: [
      {
        name: "Ancient India",
        resources: [
          { type: "book", title: "NCERT 6, 7, 11 (Old) — Ancient India", desc: "RS Sharma chapters. Start here.", link: "https://ncert.nic.in/textbook.php" },
          { type: "video", title: "Pratik Nayak — Ancient India Playlist", desc: "Unacademy. Best for quick concept building.", link: "https://www.youtube.com/" },
          { type: "notes", title: "My Ancient India Notes", desc: "Add your Google Doc link here", link: "" },
          { type: "website", title: "CCRT — Cultural resources", desc: "Ministry of Culture site", link: "https://www.ccrtindia.gov.in" },
        ],
      },
      {
        name: "Medieval India",
        resources: [
          { type: "book", title: "NCERT 7, 12 + Satish Chandra", desc: "Satish Chandra Vol 1 & 2 for Mains depth", link: "" },
          { type: "video", title: "Medieval India — UPSC Playlist", desc: "Search: 'Medieval India UPSC playlist'", link: "https://www.youtube.com/" },
          { type: "notes", title: "My Medieval Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
      {
        name: "Modern India",
        resources: [
          { type: "book", title: "Spectrum — Modern India (Rajiv Ahir)", desc: "Most important book for Prelims + GS1 Mains", link: "" },
          { type: "book", title: "Bipin Chandra — India's Struggle for Independence", desc: "Essential for Mains answer depth", link: "" },
          { type: "video", title: "Mrunal Patel — Modern History", desc: "Best structured playlist, free on YouTube", link: "https://www.youtube.com/@mrunalpatel" },
          { type: "notes", title: "My Modern India Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
      {
        name: "Art & Culture",
        resources: [
          { type: "book", title: "Art & Culture — Nitin Singhania", desc: "Gold standard. Very Prelims-heavy questions from here.", link: "" },
          { type: "website", title: "ASI — Archaeological Survey of India", desc: "For monuments, inscriptions", link: "https://www.asi.nic.in" },
          { type: "notes", title: "My Art & Culture Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
      {
        name: "Post-Independence India",
        resources: [
          { type: "book", title: "Bipin Chandra — India Since Independence", desc: "Detailed coverage of 1947 onwards", link: "" },
          { type: "notes", title: "My Post-Independence Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
    ],
  },
  {
    name: "Geography",
    color: "#4A8C72",
    topics: [
      {
        name: "Physical Geography",
        resources: [
          { type: "book", title: "G.C. Leong — Certificate Physical & Human Geography", desc: "Most popular for physical geography concepts", link: "" },
          { type: "book", title: "NCERT 11 — Fundamentals of Physical Geography", desc: "Atmosphere, lithosphere, hydrosphere", link: "" },
          { type: "video", title: "Mrunal — Physical Geography", desc: "Free YouTube, structured and clear", link: "https://www.youtube.com/@mrunalpatel" },
          { type: "notes", title: "My Physical Geography Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
      {
        name: "Indian Geography",
        resources: [
          { type: "book", title: "Indian Geography — Majid Husain", desc: "Very comprehensive. Standard reference.", link: "" },
          { type: "book", title: "NCERT 12 — India People and Economy", desc: "Demographics, resources, economic geography", link: "" },
          { type: "notes", title: "My Indian Geography Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
      {
        name: "World Geography",
        resources: [
          { type: "book", title: "G.C. Leong — World Geography chapters", desc: "Covers world physical + human geography", link: "" },
          { type: "book", title: "Orient Black Swan Atlas", desc: "Daily atlas practice — maps are crucial", link: "" },
          { type: "notes", title: "My World Geography Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
      {
        name: "Climatology & Oceanography",
        resources: [
          { type: "book", title: "NCERT 11 Ch 10–16 — Atmosphere + Climate", desc: "Winds, precipitation, climate types", link: "" },
          { type: "notes", title: "My Climatology Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
    ],
  },
  {
    name: "Polity",
    color: "#7B6FA8",
    topics: [
      {
        name: "Constitution — basics & features",
        resources: [
          { type: "book", title: "M. Laxmikanth — Indian Polity (Ch 1–5)", desc: "Preamble, making of constitution, salient features", link: "" },
          { type: "video", title: "Mrunal — Polity Lectures (Laxmikanth)", desc: "Chapter-by-chapter. Best free resource.", link: "https://www.youtube.com/@mrunalpatel" },
          { type: "notes", title: "My Constitution Basics Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
      {
        name: "Parliament & Legislature",
        resources: [
          { type: "book", title: "Laxmikanth Ch 22–25 — Parliament", desc: "Bills, sessions, committees, budget process", link: "" },
          { type: "website", title: "PRS Legislative Research", desc: "Track bills, parliament sessions", link: "https://prsindia.org" },
          { type: "notes", title: "My Parliament Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
      {
        name: "Fundamental Rights & DPSP",
        resources: [
          { type: "book", title: "Laxmikanth Ch 6–8 — FR, DPSP, FD", desc: "Very Prelims + Mains heavy. Know every article.", link: "" },
          { type: "notes", title: "My FR & DPSP Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
      {
        name: "President, PM & Cabinet",
        resources: [
          { type: "book", title: "Laxmikanth Ch 17–19 — Executive", desc: "Powers, election, removal of President, PM role", link: "" },
          { type: "notes", title: "My Executive Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
      {
        name: "Judiciary",
        resources: [
          { type: "book", title: "Laxmikanth Ch 26–30 — Judiciary", desc: "Supreme Court, High Courts, tribunals", link: "" },
          { type: "website", title: "Supreme Court of India", desc: "Track judgments, PILs", link: "https://www.sci.gov.in" },
          { type: "notes", title: "My Judiciary Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
      {
        name: "Federalism & Local Governance",
        resources: [
          { type: "book", title: "Laxmikanth Ch 14–16 — Centre-State + 73rd/74th Amdt", desc: "Panchayats, municipalities, finance commission", link: "" },
          { type: "notes", title: "My Federalism Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
      {
        name: "Constitutional Bodies",
        resources: [
          { type: "book", title: "Laxmikanth Ch 50–70 — Constitutional Bodies", desc: "CAG, UPSC, EC, Finance Commission etc.", link: "" },
          { type: "notes", title: "My Constitutional Bodies Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
    ],
  },
  {
    name: "Economy",
    color: "#A07840",
    topics: [
      {
        name: "Basic concepts — macro & micro",
        resources: [
          { type: "book", title: "NCERT 11–12 Economics", desc: "Macro: national income, inflation. Micro: demand-supply.", link: "" },
          { type: "video", title: "Mrunal — Economy Lectures (Core)", desc: "Best UPSC economy resource. Free YouTube.", link: "https://www.youtube.com/@mrunalpatel" },
          { type: "notes", title: "My Macro-Micro Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
      {
        name: "Indian economy overview",
        resources: [
          { type: "book", title: "Indian Economy — Ramesh Singh", desc: "Most comprehensive single book for UPSC economy", link: "" },
          { type: "notes", title: "My Indian Economy Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
      {
        name: "Budget & fiscal policy",
        resources: [
          { type: "website", title: "Indiabudget.gov.in", desc: "Official budget documents", link: "https://www.indiabudget.gov.in" },
          { type: "video", title: "Budget analysis — Mrunal", desc: "Post-budget video every year. Essential.", link: "https://www.youtube.com/@mrunalpatel" },
          { type: "notes", title: "My Budget Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
      {
        name: "Banking & monetary policy",
        resources: [
          { type: "website", title: "RBI Publications & Reports", desc: "Monetary Policy Reports, Annual Report", link: "https://www.rbi.org.in" },
          { type: "notes", title: "My Banking Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
      {
        name: "Economic Survey",
        resources: [
          { type: "website", title: "MoF — Economic Survey", desc: "Free PDF on Finance Ministry website", link: "https://www.indiabudget.gov.in/economicsurvey/" },
          { type: "video", title: "Economic Survey analysis — Mrunal", desc: "Post-survey breakdown. Must watch.", link: "https://www.youtube.com/@mrunalpatel" },
          { type: "notes", title: "My Economic Survey Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
    ],
  },
  {
    name: "Environment",
    color: "#6B8F4A",
    topics: [
      {
        name: "Ecology & ecosystems",
        resources: [
          { type: "book", title: "Shankar IAS — Environment (Ch 1–3)", desc: "Ecology basics. Very UPSC-focused.", link: "" },
          { type: "book", title: "NCERT Biology 12 — Ch 14, 15", desc: "Ecosystems, succession, energy flow", link: "" },
          { type: "notes", title: "My Ecology Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
      {
        name: "Biodiversity & conservation",
        resources: [
          { type: "book", title: "Shankar IAS — Biodiversity chapters", desc: "Hotspots, IUCN categories, protected areas", link: "" },
          { type: "website", title: "IUCN Red List", desc: "Species status, conservation categories", link: "https://www.iucnredlist.org" },
          { type: "notes", title: "My Biodiversity Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
      {
        name: "Climate change & conventions",
        resources: [
          { type: "book", title: "Shankar IAS — Climate Change section", desc: "Paris Agreement, UNFCCC, NDCs, carbon markets", link: "" },
          { type: "website", title: "UNFCCC official site", desc: "Track COPs, agreements, NDC registry", link: "https://unfccc.int" },
          { type: "notes", title: "My Climate Change Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
      {
        name: "Current environment affairs",
        resources: [
          { type: "website", title: "Down To Earth Magazine", desc: "Best for current environment stories", link: "https://www.downtoearth.org.in" },
          { type: "website", title: "PIB — Environment Press Releases", desc: "Government schemes, policies", link: "https://pib.gov.in" },
          { type: "notes", title: "Monthly Environment Current Affairs", desc: "Add your Google Doc link here", link: "" },
        ],
      },
    ],
  },
  {
    name: "Science & Technology",
    color: "#A06040",
    topics: [
      {
        name: "Basic science (Prelims)",
        resources: [
          { type: "book", title: "NCERT 6–10 — Science (Physics, Chem, Bio)", desc: "Prelims questions directly from these. Cover fully.", link: "" },
          { type: "notes", title: "My Science Basics Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
      {
        name: "Space & ISRO",
        resources: [
          { type: "website", title: "ISRO official site", desc: "Missions, satellites, launch vehicles", link: "https://www.isro.gov.in" },
          { type: "website", title: "PIB — Space news", desc: "Government announcements on ISRO programs", link: "https://pib.gov.in" },
          { type: "notes", title: "My Space & ISRO Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
      {
        name: "AI, IT & Cyber",
        resources: [
          { type: "website", title: "MeitY (Ministry of Electronics & IT)", desc: "Digital India, AI policy, cyber laws", link: "https://www.meity.gov.in" },
          { type: "notes", title: "My AI & Cyber Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
      {
        name: "Biotechnology & health",
        resources: [
          { type: "book", title: "NCERT Biology 12 — Biotech chapters", desc: "Recombinant DNA, GMOs, cloning basics", link: "" },
          { type: "website", title: "DBT — Dept of Biotechnology", desc: "Government biotech policy, schemes", link: "https://www.dbtindia.gov.in" },
          { type: "notes", title: "My Biotech Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
    ],
  },
  {
    name: "Ethics (GS 4)",
    color: "#A05070",
    topics: [
      {
        name: "Theory — thinkers & concepts",
        resources: [
          { type: "book", title: "Ethics, Integrity & Aptitude — G. Subba Rao", desc: "Most recommended. Chapter-by-chapter theory.", link: "" },
          { type: "book", title: "Lexicon for Ethics — Chronicle IAS", desc: "Definitions, thinkers, terminology in one place", link: "" },
          { type: "notes", title: "My Ethics Theory Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
      {
        name: "Case studies",
        resources: [
          { type: "book", title: "Case studies — G. Subba Rao (Part 2)", desc: "Practice 50+ case studies before Mains", link: "" },
          { type: "notes", title: "My Case Study Practice Log", desc: "Add your Google Doc link here", link: "" },
        ],
      },
      {
        name: "Governance & integrity",
        resources: [
          { type: "book", title: "2nd ARC Report — Ethics in Governance", desc: "Select chapters on public service values", link: "" },
          { type: "website", title: "CVC — Central Vigilance Commission", desc: "Integrity reports, conduct rules", link: "https://www.cvc.gov.in" },
          { type: "notes", title: "My Governance Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
    ],
  },
  {
    name: "Current Affairs",
    color: "#717171",
    topics: [
      {
        name: "Daily newspaper",
        resources: [
          { type: "website", title: "The Hindu — epaper", desc: "Read daily. Editorial + National pages minimum.", link: "https://www.thehindu.com" },
          { type: "website", title: "Indian Express", desc: "Good for Editorial & Politics coverage", link: "https://indianexpress.com" },
          { type: "notes", title: "My Daily News Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
      {
        name: "Monthly consolidation",
        resources: [
          { type: "website", title: "Vision IAS Monthly Current Affairs", desc: "Best monthly magazine. Mapped to UPSC syllabus.", link: "https://www.visionias.in" },
          { type: "website", title: "IASbaba Monthly Compilation", desc: "Free PDF. Good alternative.", link: "https://www.iasbaba.com" },
          { type: "notes", title: "My Monthly CA Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
      {
        name: "Government schemes",
        resources: [
          { type: "website", title: "PIB — Press Information Bureau", desc: "All government schemes and launches here", link: "https://pib.gov.in" },
          { type: "website", title: "MyScheme portal", desc: "Official scheme directory", link: "https://www.myscheme.gov.in" },
          { type: "notes", title: "Schemes Master List", desc: "Add your Google Doc link here", link: "" },
        ],
      },
      {
        name: "International relations",
        resources: [
          { type: "website", title: "MEA — Ministry of External Affairs", desc: "Bilateral relations, treaties, press releases", link: "https://www.mea.gov.in" },
          { type: "notes", title: "My IR Notes", desc: "Add your Google Doc link here", link: "" },
        ],
      },
    ],
  },
];

export const FILES: FileItem[] = [
  { subj: "History", color: "#5B7FA6", title: "Ancient History PYQs", desc: "Previous year Prelims questions on Ancient India.", file: "/pdfs/Ancient_History_Previous_Year_Questions_UPSC.pdf", badge: "PYQ" },
  { subj: "History", color: "#5B7FA6", title: "Medieval History PYQs", desc: "Previous year Prelims questions on Medieval India.", file: "/pdfs/medieval_history_questions_00ce7a7764.pdf", badge: "PYQ" },
  { subj: "History", color: "#5B7FA6", title: "Modern History PYQs", desc: "PYQs on Modern India & Freedom Struggle.", file: "/pdfs/Modern_History_PYQ_PDF_e476b1546c.pdf", badge: "PYQ" },
  { subj: "Polity", color: "#7B6FA8", title: "Polity Prelims PYQs", desc: "All Polity questions from UPSC Prelims.", file: "/pdfs/polity_prelims_questions_a5ffe5d551.pdf", badge: "PYQ" },
  { subj: "Economy", color: "#A07840", title: "Economy PYQs", desc: "Economy questions from UPSC Prelims across years.", file: "/pdfs/Economy_questions_c64ad6834a.pdf", badge: "PYQ" },
  { subj: "Geography", color: "#4A8C72", title: "Geography PYQs", desc: "Geography questions from UPSC Prelims across years.", file: "/pdfs/geography_questions_in_UPSC_Prelims_05c936a1aa.pdf", badge: "PYQ" },
  { subj: "Environment", color: "#6B8F4A", title: "Environment PYQs", desc: "Environment & Ecology questions from Prelims.", file: "/pdfs/UPSC_Prelims_Environment_Questions_0266ef64c8.pdf", badge: "PYQ" },
  { subj: "Science & Tech", color: "#A06040", title: "Science & Technology PYQs", desc: "S&T Prelims questions — basic science + current topics.", file: "/pdfs/Science_and_Technology_Questions_3388ce76bf.pdf", badge: "PYQ" },
  { subj: "Polity", color: "#7B6FA8", title: "Indian Polity — M. Laxmikanth (8th Ed)", desc: "The definitive UPSC Polity reference. Constitution, governance, bodies, amendments.", file: "/pdfs/8th Edition Laxmikanth.pdf", badge: "Book" },
  { subj: "Economy", color: "#A07840", title: "Indian Economy — Vivek Singh (7th Ed)", desc: "Comprehensive economy coverage for UPSC Prelims and Mains.", file: "/pdfs/INDIAN ECONOMY by VIVEK SINGH 7th EDITION.pdf", badge: "Book" },
];

export const SUBJECTS_LIST = ["History", "Geography", "Polity", "Economy", "Environment", "Science & Tech", "Ethics (GS4)", "Current Affairs", "Essay", "Optional"];

export const SUBJECT_COLORS: Record<string, string> = {
  History: "#5B7FA6",
  Geography: "#4A8C72",
  Polity: "#7B6FA8",
  Economy: "#A07840",
  Environment: "#6B8F4A",
  "Science & Tech": "#A06040",
  "Ethics (GS4)": "#A05070",
  "Current Affairs": "#717171",
  Essay: "#717171",
  Optional: "#717171",
};
