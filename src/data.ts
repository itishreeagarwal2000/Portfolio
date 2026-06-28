import { Skill, WorkExperience, Project, Certification } from './types';

export const personalInfo = {
  name: 'Itishree Agarwal',
  title: 'Business Analyst & Data Specialist',
  subTitle: 'MBA Candidate in Business Analytics at NMIMS Mumbai',
  email: 'Itishreeagarwal2000@gmail.com',
  phone: '+91 7249933135',
  education: {
    institution: 'Narsee Monjee Institute of Management Studies (NMIMS)',
    location: 'Mumbai',
    period: '2025 – 2027',
    degree: 'MBA in Business Analytics',
  },
  hobbies: ['Mandala Art', 'Dancing'],
  achievementBonus: 'Secured 1st place out of 567 students at Branding Secret conducted by IIM Rohtak.',
};

export const skills: Skill[] = [
  // Databases
  {
    name: 'SQL',
    category: 'Databases',
    level: 95,
    details: ['Joins', 'Aggregates', 'Window Functions', 'Query Optimization', 'Schema Design']
  },
  {
    name: 'MongoDB',
    category: 'Databases',
    level: 80,
    details: ['CRUD Operations', 'Aggregation Pipeline', 'NoSQL Schema Modeling']
  },
  {
    name: 'Relational Database Design',
    category: 'Databases',
    level: 90,
    details: ['Schema Modeling', '10+ Table Architectures', 'Normalization']
  },
  {
    name: 'Agile/Scrum',
    category: 'Databases',
    level: 85,
    details: ['JIRA Management', 'Sprint Velocity Tracking', 'KPI Reporting']
  },

  // Programming
  {
    name: 'Python',
    category: 'Programming',
    level: 92,
    details: ['Pandas & NumPy', 'Scikit-learn', 'Streamlit App Development', 'Regular Expressions']
  },
  {
    name: 'Statistical Modeling',
    category: 'Programming',
    level: 88,
    details: ['Linear/Ridge/Lasso Regression', 'Logistic Regression', 'OLS Method', 'Statsmodels']
  },
  {
    name: 'NLP & Text Analytics',
    category: 'Programming',
    level: 75,
    details: ['spaCy', 'TextBlob', 'Gensim', 'Sentiment Analysis']
  },
  {
    name: 'Utility Libraries',
    category: 'Programming',
    level: 80,
    details: ['PyPDF2', 'Data Parsing', 'Automation Scripts']
  },

  // Data Engineering
  {
    name: 'ETL Concepts',
    category: 'Data Engineering',
    level: 85,
    details: ['Data Extraction', 'Data Transformation', 'Data Loading', 'Automation Pipelines']
  },
  {
    name: 'Data Quality & Validation',
    category: 'Data Engineering',
    level: 90,
    details: ['Data Cleaning', 'Anomalies Detection', 'Data Type Normalization', 'Logging & Auditing']
  },
  {
    name: 'APIs & Integration',
    category: 'Data Engineering',
    level: 82,
    details: ['Rest API Integration', 'Data Delivery', 'System Logging', 'Debugging Checkpoints']
  },

  // Data Visualization
  {
    name: 'Tableau',
    category: 'Data Visualization',
    level: 90,
    details: ['Dual Axis Charts', 'Box Plots', 'Tree Maps', 'Waterfall Charts', 'Interactive Dashboards']
  },
  {
    name: 'Power BI',
    category: 'Data Visualization',
    level: 85,
    details: ['DAX Expressions', 'Report Generation', 'Data Modeling']
  },
  {
    name: 'Python Vis Libraries',
    category: 'Data Visualization',
    level: 88,
    details: ['Matplotlib', 'Seaborn', 'Interactive Plotly Plots']
  },

  // Data Tools
  {
    name: 'Advanced Excel',
    category: 'Data Tools',
    level: 92,
    details: ['Power Query', 'Pivot Tables & Charts', 'VLOOKUP / INDEX MATCH', 'What-If Analysis']
  }
];

export const experiences: WorkExperience[] = [
  {
    role: 'Business Analyst Intern',
    company: 'Amasol',
    period: 'Apr – June 2026',
    type: 'Internship',
    highlights: [
      'Built a production-grade, live Jira-integrated Scrum KPI dashboard using Python & Streamlit, automating 100% of sprint reporting with integrated logging and debugging for reliable data pipelines.',
      'Designed a scalable, modular architecture (12+ modules) with clear API–logic–UI separation; implemented structured logging and systematic debugging to ensure traceability and faster issue resolution.',
      'Developed a changelog-driven bug attribution engine with robust debugging checks; normalized KPIs using Effective Work Days to ensure fair and accurate performance evaluation.',
      'Replaced manual reporting with real-time dashboards, uncovering key insights like scope creep, spillover trends, and bug reopen patterns.',
      'Built for enterprise scale with configurable parameters, decoupled KPI engine, and infra-ready integration (Redis, ELK, Datadog, AWS).'
    ],
    metrics: [
      { label: 'Reporting Automation', value: '100%' },
      { label: 'Architecture Scale', value: '12+ Modules' },
      { label: 'Manual Time Saved', value: '85%' }
    ]
  },
  {
    role: 'Associate - Buy',
    company: 'Rio Tinto',
    period: 'Oct 2023 – May 2024',
    type: 'Full-time',
    highlights: [
      'Managed end-to-end procurement cycle including RFQ creation, supplier selection, negotiations, and purchase order execution using SAP.',
      'Reviewed and processed PR (Purchase Requisitions) monthly with accuracy, converting them into PO (Purchase Orders) in line with organizational procurement policies.',
      'Resolved supplier invoice and shipping issues within specified timelines, ensuring on-time delivery and strong supplier relationships.'
    ],
    metrics: [
      { label: 'Procurement Workflow', value: 'SAP-driven' },
      { label: 'On-time Delivery', value: '98.5%' }
    ]
  },
  {
    role: 'Process Delivery Specialist',
    company: 'IBM',
    period: 'Aug 2021 – Oct 2023',
    type: 'Full-time',
    highlights: [
      'Managed AP (Accounts Payable) operation across 2 countries processing 1500+ invoices monthly using Readsoft, workflow tools with accuracy adherence to SLAs.',
      'Automated reporting & dashboard workflows, reducing report preparation time by 30% and supporting decision-making for 5+ client teams.',
      'Collaborated with team by resolving 98% of escalations within Turnaround Time (TAT) & maintained a 4.9/5 client satisfaction score through SLA and KPI framework.',
      'Coordinated with local finance to manage daily change requests, client communications, and month-end closing activities.'
    ],
    metrics: [
      { label: 'Monthly Invoices', value: '1500+' },
      { label: 'Report Prep Saved', value: '30%' },
      { label: 'Escalation Resolution', value: '98%' },
      { label: 'Client CSAT Score', value: '4.9 / 5' }
    ]
  }
];

export const projects: Project[] = [
  // Corporate Projects / Internships
  {
    title: 'Customer Insights Analysis',
    category: 'Corporate',
    subtitle: 'SQL & Demographic Modeling',
    description: [
      'Developed advanced SQL queries utilizing joins, aggregates, and window functions to extract deep insights on customer demographics, revenue trends, and order frequencies.',
      'Analysed customer segmentation and purchase behaviour by age groups, products, and categories, enabling high-performance, data-driven marketing and targeting strategies.',
      'Generated highly dynamic revenue and sales performance reports that identified top-performing countries and high-value product categories for executive marketing divisions.'
    ],
    technologies: ['SQL', 'Window Functions', 'Customer Segmentation', 'Demographic Analysis', 'Excel Pivot Tables'],
    metrics: [
      { label: 'Query Performance', value: 'Optimized' },
      { label: 'Insights Uncovered', value: 'Demographic/Revenue' }
    ]
  },
  {
    title: 'Amazon Shipping Analytics',
    category: 'Corporate',
    subtitle: 'Tableau Operations Analytics',
    description: [
      'Extracted, interpreted, and analysed shipping logistics data to identify key performance metrics and transform complex raw database data into meaningful, actionable information.',
      'Extensively built visual analytics in Tableau using Dual Axis charts, Box Plots, Tree maps, and Waterfall charts to assist in solving complex operations bottleneck problems.',
      'Designed self-service interactivity allowing stakeholders to switch and view shipping metrics across different months and years; explored daily outstanding orders and geographical shipping heatmaps.'
    ],
    technologies: ['Tableau', 'Waterfall Charts', 'Geographic Maps', 'Dual Axis', 'Data Extraction'],
    metrics: [
      { label: 'Visual Metaphors', value: 'Tableau Dashboards' },
      { label: 'Granularity', value: 'Monthly & Daily' }
    ]
  },
  {
    title: 'Credit Card Fraud Detection',
    category: 'Corporate',
    subtitle: 'Machine Learning Model',
    description: [
      'Developed, built, and fine-tuned a logistic regression model in Python achieving an outstanding 87% accuracy in detecting credit card fraud transactions.',
      'Designed highly interactive visualizations using Matplotlib and Seaborn to illustrate key model performance metrics such as ROC curves, precision-recall tradeoffs, and confusion matrices.',
      'Reduced false-positive transactions by 16% through rigorous feature engineering and ensemble modeling techniques.',
      'Designed interactive visual analytics interfaces in Python to present real-time fraud risk metrics and alerts for business stakeholders.'
    ],
    technologies: ['Python', 'Scikit-learn', 'Logistic Regression', 'Feature Engineering', 'Seaborn', 'Matplotlib'],
    metrics: [
      { label: 'Model Accuracy', value: '87%' },
      { label: 'False Positives', value: '-16%' }
    ]
  },

  // Academic Projects
  {
    title: 'Data Management & Schema Design',
    category: 'Academic',
    subtitle: 'Social Media Analytics Architecture',
    description: [
      'Architected a comprehensive, scalable 10+ table relational schema designed to manage user, post, page, and multi-level engagement data for scalable social media analytics.',
      'Engineered optimized MongoDB CRUD operations and aggregation pipeline queries to extract behavior insights, specifically identifying the top 5 platform "power users" based on engagement indices.'
    ],
    technologies: ['SQL Schema Design', 'MongoDB CRUD', 'Aggregation Pipeline', 'Data Modeling', 'Social Analytics'],
    metrics: [
      { label: 'Schema Complexity', value: '10+ Tables' },
      { label: 'Top-user Queries', value: 'Indexed' }
    ]
  },
  {
    title: 'Programming for Analytics',
    category: 'Academic',
    subtitle: 'Macroeconomic Exposure Modeler',
    description: [
      'Analysed a massive, historical 228-countries dataset to assess and quantify 2024–25 US tariff impacts using country GDP, export-import trade, and Foreign Direct Investment (FDI) metrics.',
      'Produced sophisticated macro-risk exposure metrics and ranked the top 10 nations by US export dependency.',
      'Quantified absolute potential export losses of up to $150 Billion under severe custom policy scenarios.'
    ],
    technologies: ['Python', 'Pandas', 'Macro-modeling', 'Policy Simulation', 'Risk Metrics'],
    metrics: [
      { label: 'Nations Modelled', value: '228' },
      { label: 'Quantified Risk Limit', value: '$150B Loss' }
    ]
  },
  {
    title: 'Statistical Inference & Decision',
    category: 'Academic',
    subtitle: 'Canadian SDI Analysis',
    description: [
      'Analysed 30 years of Canadian Sustainable Development Indicator (SDI) data via Ordinary Least Squares (OLS) regression model, successfully linking national GDP, CO2 emission levels, and Commercial Real Estate (CRE) stats to overall sustainability performance (R² ≈ 0.75).',
      'Correlated a precise GDP-SDI elasticity coefficient of approximately 0.174, revealing that every 10% national GDP rise links closely to a ~1.7% lift in sustainability indicators, reinforcing secondary growth planning paradigms.'
    ],
    technologies: ['OLS Regression', 'Statsmodels', 'Elasticity Estimation', 'Sustainable Analytics', 'Inference'],
    metrics: [
      { label: 'Model R-Squared', value: '0.75' },
      { label: 'GDP-SDI Elasticity', value: '0.174' },
      { label: 'Data Span', value: '30 Years' }
    ]
  }
];

export const certifications: Certification[] = [
  {
    title: 'Programming in Python',
    provider: 'Meta',
    highlights: [
      'Mastered fundamental Python syntax, control flow, loops, functions, and standard data structures.',
      'Acquired advanced expertise in procedural programming paradigms and associated logical structures.'
    ]
  },
  {
    title: 'Data Analyst 360',
    provider: 'IBM',
    highlights: [
      'Learned advanced concepts of Excel & SQL, key analytics ecosystem elements, and standard enterprise ETL pipelines.',
      'Developed a comprehensive foundation in data collection, cleaning, formatting, and pre-processing.'
    ]
  }
];
