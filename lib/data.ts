import {
  BarChart3,
  Database,
  FileSpreadsheet,
  Brain,
  LineChart,
  LayoutDashboard,
  Code2,
} from "lucide-react";

export const STATS = [
  { label: "Projects Delivered", value: 42, suffix: "+" },
  { label: "Years of Experience", value: 2, suffix: "+" },
  { label: "Dashboards Built", value: 60, suffix: "+" },
  { label: "Datasets Analyzed", value: 120, suffix: "+" },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: "Analytical Thinking",
    description:
      "I break ambiguous business questions into measurable, testable hypotheses before touching a single chart.",
  },
  {
    title: "Business Acumen",
    description:
      "Every dashboard I ship is tied to a decision someone needs to make — not just a metric someone might like.",
  },
  {
    title: "Technical Craft",
    description:
      "From raw SQL to a polished Power BI report, I own the full pipeline: extract, clean, model, visualize, automate.",
  },
];

export const EXPERTISE = [
  {
    icon: LayoutDashboard,
    title: "Power BI",
    description:
      "End-to-end report design — data modeling, DAX measures, row-level security, and executive-ready dashboards.",
  },
  {
    icon: Database,
    title: "SQL",
    description:
      "Complex joins, window functions, and query optimization across large relational datasets.",
  },
  {
    icon: Code2,
    title: "Python",
    description:
      "Pandas & NumPy for data wrangling, automation scripts, and lightweight ML pipelines.",
  },
  {
    icon: FileSpreadsheet,
    title: "Excel",
    description:
      "Advanced formulas, Power Query, Power Pivot, and financial modeling for stakeholders who live in spreadsheets.",
  },
  {
    icon: LineChart,
    title: "Dashboard Development",
    description:
      "Designing interactive, decision-first dashboards that survive contact with real stakeholders.",
  },
  {
    icon: BarChart3,
    title: "Data Visualization",
    description:
      "Choosing the right chart for the right question — clarity over decoration, every time.",
  },
  {
    icon: Brain,
    title: "Machine Learning ",
    description:
      "Regression, classification, and clustering fundamentals applied to real business datasets.",
  },
];

export const SKILLS = [
  
    { name: "Power BI", value: 92 },
    { name: "SQL", value: 90 },
    { name: "Python", value: 85 },
    { name: "Excel", value: 88 },
    { name: "Pandas", value: 82 },
    { name: "NumPy", value: 78 },
    { name: "Power Query", value: 86 },
    { name: "DAX", value: 84 },
    { name: "Azure Data Factory", value: 84 },
    { name: "Cloud", value: 85 },
    { name: "PySpark", value: 84 }
  
];

export const SKILL_RADAR = [
  { category: "Modeling", value: 88 },
  { category: "Visualization", value: 92 },
  { category: "Automation", value: 80 },
  { category: "Statistics", value: 76 },
  { category: "Storytelling", value: 90 },
  { category: "Data Cleaning", value: 85 },
];

export const TIMELINE = [
  
    {
      role: "Data Analyst",
      company: "Udayan Care",
      period: "Feb 2026 — Present",
      description:
        "Working as a Data Analyst, developing MIS reports, interactive dashboards, and automated reporting solutions to support business operations and strategic decision-making.",
      bullets: [
        "Developed and maintained MIS reports and interactive dashboards using Power BI and Advanced Excel.",
        "Wrote SQL queries to extract, transform, and analyze large datasets.",
        "Performed data cleaning, validation, and transformation to ensure data accuracy and consistency.",
        "Automated recurring reports using Power Query, Pivot Tables, VLOOKUP, and IF functions.",
        "Designed KPI dashboards to monitor business performance and operational metrics.",
        "Delivered data-driven insights to support strategic decision-making.",
        "Collaborated with cross-functional teams to improve reporting efficiency and data quality."
      ],
    },
    {
      role: "Associate Data Analyst",
      company: "Highspring India LLP",
      period: "Sep 2025 — Feb 2026",
      description:
        "Supported business reporting and analytics by extracting, validating, and analyzing operational data using SQL, Python, Excel, and internal reporting tools.",
      bullets: [
        "Worked on EWQL and SQL-based tools to extract, analyze, and validate business data.",
        "Performed data cleaning, processing, and reporting using Excel and internal systems.",
        "Created dashboards and reports to monitor business performance and identify trends.",
        "Provided accurate data insights to support business and technical teams.",
        "Investigated data discrepancies and performed root cause analysis.",
        "Collaborated with stakeholders to improve reporting processes and data accuracy."
      ],
    },
    {
      role: "Junior Data Analyst",
      company: "Arbre Creations Pvt. Ltd.",
      period: "Oct 2024 — Sep 2025",
      description:
        "Worked on the Kellogg's Production & Manufacturing Analytics project, delivering enterprise reporting and operational intelligence solutions using Power BI, SQL, Python, and Advanced Excel.",
      bullets: [
        "Led production and manufacturing data analysis covering plant operations, production lines, silo levels, inventory movement, and warehouse efficiency.",
        "Developed automated daily, weekly, and monthly production reports with 100% on-time delivery.",
        "Analyzed manufacturing KPIs including OEE, Throughput, Yield, MTBF, and MTTR to identify production bottlenecks.",
        "Built interactive Power BI dashboards using SQL, Power Query, and Advanced Excel for plant managers and supply chain teams.",
        "Improved reporting accuracy by validating and reconciling ERP, batch log, and production data.",
        "Designed ETL workflows to transform raw manufacturing data into actionable business insights.",
        "Collaborated with production, warehouse, and business teams to improve operational performance."
      ],
    
  
  },

];

export type Project = {
  slug: string;
  title: string;
  description: string;
  category: "Dashboards" | "Automation" | "Machine Learning";
  tech: string[];
  github: string;
  demo: string;
  accent: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "sales-dashboard",
    title: "Sales Dashboard",
    description:
      "Interactive Power BI dashboard tracking regional sales performance, targets, and product mix in real time.",
    category: "Dashboards",
    tech: ["Power BI", "DAX", "SQL"],
    github: "https://github.com/yourhandle/sales-dashboard",
    demo: "#",
    accent: "from-signal-blue to-signal-cyan",
  },
  {
    slug: "hr-analytics",
    title: "HR Analytics",
    description:
      "Workforce analytics suite covering attrition risk, headcount trends, and diversity metrics for leadership.",
    category: "Dashboards",
    tech: ["Power BI", "Python", "Excel"],
    github: "https://github.com/yourhandle/hr-analytics",
    demo: "#",
    accent: "from-signal-violet to-signal-blue",
  },
  {
    slug: "finance-dashboard",
    title: "Finance Dashboard",
    description:
      "Consolidated P&L, cash flow, and budget-vs-actual reporting with drill-down to transaction level.",
    category: "Dashboards",
    tech: ["Power BI", "DAX", "Power Query"],
    github: "https://github.com/yourhandle/finance-dashboard",
    demo: "#",
    accent: "from-signal-cyan to-signal-violet",
  },
  {
    slug: "retail-dashboard",
    title: "Retail Dashboard",
    description:
      "Store-level performance tracking with inventory turnover, footfall correlation, and basket analysis.",
    category: "Dashboards",
    tech: ["Power BI", "SQL", "Excel"],
    github: "https://github.com/yourhandle/retail-dashboard",
    demo: "#",
    accent: "from-signal-blue to-signal-violet",
  },
  {
    slug: "face-recognition-attendance",
    title: "Face Recognition Attendance System",
    description:
      "Python application using OpenCV and a lightweight ML model to automate attendance capture and reporting.",
    category: "Machine Learning",
    tech: ["Python", "OpenCV", "Pandas"],
    github: "https://github.com/yourhandle/face-recognition-attendance",
    demo: "#",
    accent: "from-signal-violet to-signal-cyan",
  },
  {
    slug: "python-automation",
    title: "Python Automation Suite",
    description:
      "Collection of scripts automating recurring reporting, file cleanup, and email delivery for a finance team.",
    category: "Automation",
    tech: ["Python", "Pandas", "NumPy"],
    github: "https://github.com/yourhandle/python-automation",
    demo: "#",
    accent: "from-signal-cyan to-signal-blue",
  },
];

export const CERTIFICATIONS = [
  {
    title: "Microsoft Certified: Power BI Data Analyst Associate",
    issuer: "Microsoft",
    date: "2024",
    credentialUrl: "#",
  },
  {
    title: "Pyhton For Data Analytics with Power BI",
    issuer: "ConsoleFlare",
    date: "2024",
    credentialUrl: "#",
  },
  {
    title: "Data Science with Big Data Engineering",
    issuer: "ConsoleFlare",
    date: "2026",
    credentialUrl: "#",
  },
  {
    title: "Java Backend Developer",
    issuer: "Ducat The IT Training School",
    date: "2023",
    credentialUrl: "#",
  },
  
];
