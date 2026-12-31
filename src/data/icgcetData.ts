import committeeSeed from './committee.json';
import contentSeed from './content.json';
import type { CommitteeGroup, Destination, Faq, Keynote, LinkItem, Track } from '../types/conference';

// Single source of truth for the site. Edit content here.

export const conference = {
  short: 'ICGCET®-2027',
  name: '12th International Conference on Green Computing and Engineering Technologies',
  dates: '28–29 April 2027',
  countdownTarget: '2027-04-28T09:00:00+05:45',
  venue: 'Hotel Himalaya',
  address: 'Kupondole Height, Kathmandu, Nepal',
  organizer: 'Gyancity Research Consultancy Pvt Ltd',
  email: 'gyancity@gyancity.com',
  chairEmail: 'dr.pandey@ieee.org',
  phone: '+91-7428640820',
  whatsapp: 'https://wa.me/917428640820',
  mailing: 'Prof Pushpanjali Pandey, Gyancity Research Lab, Gyancity Research Consultancy Pvt Ltd',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel+Himalaya+Kupondole+Kathmandu',
  mapsEmbed: 'https://www.google.com/maps?q=Hotel+Himalaya+Kupondole+Kathmandu&output=embed',
};

export const links = {
  schedulePdf: 'https://icgcet.org/ICGCET_2027.pdf',
  submission: 'https://icgcet.org/submission.html',
  registration: 'https://icgcet.org/registration.html',
};

export const dates = [
  { label: 'Paper submission deadline', value: '15 January 2027', iso: '2027-01-15' },
  { label: 'Notification of acceptance', value: 'After review by 2–3 reviewers', iso: '' },
  { label: 'Early bird registration', value: 'Before 10 February 2027', iso: '2027-02-10' },
  { label: 'Regular registration', value: '15 February 2027', iso: '2027-02-15' },
  { label: 'Conference', value: '28–29 April 2027', iso: '2027-04-28' },
];

export const fees = {
  earlyBirdEnds: '2027-02-10T00:00:00+05:45',
  extraPage: 25,
  pageLimit: 6,
  bestPaper: 500,
  categories: [
    { name: 'Author', who: 'Presents a paper that is published by the journals.', early: 600, regular: 650,
      includes: ['Welcome reception', 'Participation in the programme', 'Lunch, morning and evening coffee with snacks', 'Entry card and conference folder with accessories', 'Certificate and proceedings booklet', 'Publication in ESCI/Scopus indexed journal'] },
    { name: 'Listener', who: 'Attends without presenting or publishing.', early: 200, regular: 250,
      includes: ['Welcome reception', 'Participation in the programme', 'Lunch, morning and evening coffee with snacks', 'Entry card and conference folder with accessories', 'Certificate'] },
  ],
};

export const bank = [
  ['Account name', 'GYANCITY KNOWLEDGE AND INNOVATION PVT LTD'],
  ['Account number', '120042697380'],
  ['BIC / SWIFT / routing code', 'CNRBINBBB'],
  ['Bank', 'Canara Bank'],
  ['Branch', 'Gaur City Gaur Chowk, Sector-4, Greater Noida West, Gautam Buddha Nagar, Uttar Pradesh 201318, India'],
];

export const currencies = 'USD, CAD, GBP, JPY, NPR, NZD, CHF, HKD, SGD, SEK, DKK, PLN, NOK, HUF, CZK, ILS, MXN, BRL, MYR, PHP, TWD, THB, TRY, RUB';

export const tracks: Track[] = [
  {
    "id": "01",
    "title": "Energy-Efficient AI & Low-Carbon Machine Learning",
    "short": "Green AI",
    "cluster": "Green AI & Computing",
    "summary": "Models and training pipelines that reach their accuracy targets with less energy and carbon.",
    "focus": [
      "Model pruning, quantisation and distillation",
      "Carbon-aware training and scheduling",
      "Energy-efficient inference at the edge",
      "Sparse and lightweight neural architectures",
      "Energy and emissions measurement for ML",
      "Green federated and continual learning"
    ]
  },
  {
    "id": "02",
    "title": "Smart Grids, Microgrids & Renewable Integration",
    "short": "Smart Grids",
    "cluster": "Clean Energy & Smart Grids",
    "summary": "Control, forecasting and storage for grids that carry a growing share of renewable power.",
    "focus": [
      "Solar, wind and hydropower forecasting",
      "Microgrid and islanded operation control",
      "Battery and energy storage management",
      "Demand response and load balancing",
      "Power electronics for renewable interfaces",
      "Grid stability and fault detection"
    ]
  },
  {
    "id": "03",
    "title": "Green IoT, Edge Cloud & 6G Eco-Networks",
    "short": "Green IoT & 6G",
    "cluster": "Sustainable IoT & Systems",
    "summary": "Connected devices and networks designed around tight energy budgets.",
    "focus": [
      "Energy harvesting and battery-free sensors",
      "Low-power wireless protocols",
      "Edge-cloud task offloading",
      "Energy-aware 5G and 6G architectures",
      "IoT for agriculture and environmental monitoring",
      "Industrial IoT for smart factories"
    ]
  },
  {
    "id": "04",
    "title": "Low-Power VLSI, Embedded & Photonic Computing",
    "short": "Low-Power VLSI",
    "cluster": "Green AI & Computing",
    "summary": "Circuits, chips and embedded platforms that cut power at the hardware level.",
    "focus": [
      "Low-power digital and analog design",
      "FPGA power optimisation and I/O standards",
      "AI accelerators and near-memory computing",
      "Embedded and real-time system design",
      "Photonic and optical computing",
      "Thermal-aware design and reliability"
    ]
  },
  {
    "id": "05",
    "title": "Climate Informatics & Himalayan Earth Observation",
    "short": "Climate Informatics",
    "cluster": "Sustainable IoT & Systems",
    "summary": "Data science and remote sensing for climate and mountain environments.",
    "focus": [
      "Glacier and snow-cover monitoring",
      "Satellite and UAV remote sensing",
      "Flood, landslide and GLOF early warning",
      "Climate modelling with machine learning",
      "Air quality sensing and analytics",
      "Geospatial data platforms"
    ]
  },
  {
    "id": "06",
    "title": "Sustainable Cloud, FinOps & Green Software Engineering",
    "short": "Green Cloud",
    "cluster": "Green AI & Computing",
    "summary": "Software and cloud operations that treat energy and cost as design requirements.",
    "focus": [
      "Carbon-aware workload placement",
      "Green data centres and virtualisation",
      "FinOps and resource right-sizing",
      "Serverless and containerised architectures",
      "Energy profiling of software",
      "Sustainable DevOps practices"
    ]
  },
  {
    "id": "07",
    "title": "Electric Mobility, Autonomous Transit & Green Logistics",
    "short": "E-Mobility",
    "cluster": "Clean Energy & Smart Grids",
    "summary": "Cleaner movement of people and goods through electrification and intelligent control.",
    "focus": [
      "EV powertrains and battery management",
      "Charging infrastructure planning",
      "Vehicle-to-grid integration",
      "Autonomous navigation and safety",
      "Route and fleet optimisation",
      "Intelligent traffic and urban transit"
    ]
  },
  {
    "id": "08",
    "title": "Lightweight Cryptography & Resilient Critical Infrastructure",
    "short": "Secure Infrastructure",
    "cluster": "Sustainable IoT & Systems",
    "summary": "Security that fits constrained devices and keeps essential services running.",
    "focus": [
      "Lightweight and post-quantum cryptography",
      "Intrusion detection for IoT and ICS",
      "Zero trust architectures",
      "Blockchain for secure transactions",
      "Privacy-preserving data sharing",
      "Cyber-physical resilience and recovery"
    ]
  },
  {
    "id": "09",
    "title": "Industry 5.0, Green Robotics & Circular Manufacturing",
    "short": "Industry 5.0",
    "cluster": "Clean Energy & Smart Grids",
    "summary": "Human-centred automation that reduces waste and keeps materials in use.",
    "focus": [
      "Human-robot collaboration",
      "Energy-efficient robotics",
      "Digital twins for manufacturing",
      "Predictive maintenance",
      "E-waste recovery and recycling",
      "Additive and low-waste manufacturing"
    ]
  },
  {
    "id": "10",
    "title": "Green Tech Governance, Carbon Markets & Sustainable Cities",
    "short": "Governance & Cities",
    "cluster": "Sustainable IoT & Systems",
    "summary": "Policy, markets and urban systems that turn green technology into outcomes.",
    "focus": [
      "Carbon accounting and credit markets",
      "Green IT policy and standards",
      "Smart and sustainable city planning",
      "AI ethics, fairness and explainability",
      "Sustainable Development Goals",
      "Technology adoption in developing regions"
    ]
  }
];

export const cfpTopics = [
  {
    "title": "Artificial Intelligence in Engineering",
    "topics": [
      "AI in Smart Manufacturing",
      "Predictive Maintenance using Machine Learning",
      "AI in Robotics and Automation",
      "Computer Vision for Industrial Inspection",
      "AI in Structural Health Monitoring",
      "Deep Learning for Fault Diagnosis",
      "AI-Enhanced CAD/CAM Design Optimization",
      "AI for Traffic and Urban Infrastructure Management",
      "Autonomous Vehicle Navigation using AI",
      "AI in Biomedical Signal and Image Processing"
    ]
  },
  {
    "title": "Green Computing and Sustainability",
    "topics": [
      "Energy-Efficient AI Algorithms",
      "Green Data Centers and Virtualization",
      "AI for Carbon Footprint Reduction",
      "Sustainable Cloud Computing Practices",
      "Low-Power Edge AI Devices",
      "Recycling and E-waste Management using IoT"
    ]
  },
  {
    "title": "Cybersecurity and Privacy",
    "topics": [
      "AI-Powered Intrusion Detection Systems",
      "Cyber Threat Hunting with Machine Learning",
      "Blockchain for Secure Transactions",
      "Quantum-Resistant Cryptography",
      "Federated Learning for Data Privacy",
      "Cybersecurity in Industrial Control Systems (ICS)",
      "Digital Forensics and Malware Analysis",
      "Zero Trust Architecture in Cloud Security"
    ]
  },
  {
    "title": "Internet of Things (IoT)",
    "topics": [
      "AI-Enabled IoT for Smart Homes",
      "IoT-Based Health Monitoring Systems",
      "Edge Computing for Real-Time IoT Analytics",
      "IoT in Agriculture and Precision Farming",
      "Security Challenges in IoT Networks",
      "Industrial IoT (IIoT) for Smart Factories"
    ]
  },
  {
    "title": "Data Analytics and Big Data",
    "topics": [
      "Big Data Processing with Apache Spark",
      "AI for Big Data Pattern Recognition",
      "Real-Time Data Stream Analytics",
      "Data Visualization Techniques",
      "Predictive Analytics in Business Intelligence",
      "Sentiment Analysis using Natural Language Processing",
      "Anomaly Detection in Large Datasets"
    ]
  },
  {
    "title": "Cloud Computing",
    "topics": [
      "Serverless Computing Architecture",
      "AI-as-a-Service in Cloud Platforms",
      "Cloud-Native Application Development",
      "Hybrid and Multi-Cloud Deployment Strategies",
      "Containerization with Kubernetes and Docker",
      "Disaster Recovery and Backup in Cloud"
    ]
  },
  {
    "title": "Other Emerging Trends",
    "topics": [
      "Digital Twins in Smart Manufacturing",
      "Metaverse and Extended Reality (XR)",
      "5G and Beyond in Smart Systems",
      "Blockchain in Supply Chain Management",
      "AI in Space Exploration and Satellite Imaging",
      "AI and Ethics: Bias, Fairness, and Explainability",
      "Human-Centered AI and Trustworthy Systems",
      "Neuromorphic and Quantum Computing",
      "AI for Sustainable Development Goals (SDGs)"
    ]
  }
];

export const keynotes: Keynote[] = contentSeed.speakers.map((k) => ({ name: k.name, role: k.org, url: k.url }));

export const committee: CommitteeGroup[] = committeeSeed;

export const heritage = [
  {
    "place": "Dubai",
    "years": "2015"
  },
  {
    "place": "Denmark",
    "years": "2016, 2018"
  },
  {
    "place": "Ireland",
    "years": "2017"
  },
  {
    "place": "Morocco",
    "years": "2019"
  },
  {
    "place": "Russia",
    "years": "2020"
  },
  {
    "place": "Peru",
    "years": "2021"
  },
  {
    "place": "Mauritius",
    "years": "2022"
  },
  {
    "place": "Cape Town",
    "years": "2023"
  },
  {
    "place": "Zanzibar",
    "years": "2024"
  },
  {
    "place": "Vietnam",
    "years": "2026"
  },
  {
    "place": "Kathmandu, Nepal",
    "years": "2027"
  }
];

export const sisterSeries = [
  { name: 'RTCSE®', editions: 'Malaysia (2016, 2017), Thailand (2018), USA (2019–2023), Indonesia (2025) and Thailand (2027)' },
  { name: 'IEEE ICAIC®', editions: 'USA (2022, 2023, 2024, 2025) and USA (planned 2027)' },
];

export const journals = [
  { badge: 'Scopus / ESCI', name: 'Journal of Mechanics of Continua and Mathematical Sciences', url: 'https://www.scopus.com/sourceid/21101184510', link: 'Scopus source page' },
  { badge: 'DOAJ', name: 'Journal of Independent Studies and Research Computing', url: 'https://doaj.org/toc/1998-4154', link: 'DOAJ journal page' },
];

export const partners: LinkItem[] = contentSeed.sponsors.map((p) => ({ label: p.name, url: p.url }));

export const destinations: Destination[] = [
  {
    "name": "Kathmandu",
    "knownFor": "Capital city, UNESCO temples, Durbar Square, trekking base"
  },
  {
    "name": "Nagarkot",
    "knownFor": "Hill station, panoramic Himalayan sunrise views"
  },
  {
    "name": "Sagarmatha National Park",
    "knownFor": "UNESCO site, Everest region wildlife and peaks"
  },
  {
    "name": "Pokhara",
    "knownFor": "Phewa Lake, paragliding, gateway to Annapurna"
  },
  {
    "name": "Annapurna Circuit",
    "knownFor": "Iconic multi-day trekking route"
  },
  {
    "name": "Bhaktapur",
    "knownFor": "Royal city, Durbar Square, traditional handicrafts"
  },
  {
    "name": "Chitwan National Park",
    "knownFor": "Wildlife safaris, one-horned rhinos, Bengal tigers"
  },
  {
    "name": "Lumbini",
    "knownFor": "Birthplace of Lord Buddha, international monastic zone"
  },
  {
    "name": "Langtang National Park",
    "knownFor": "Alpine trekking region, Gosaikunda Lake"
  },
  {
    "name": "Mt. Everest",
    "knownFor": "World's highest peak, Everest Base Camp trek"
  }
];

// Draft outline: replace with the confirmed timetable (times, rooms, chairs) when it is final.
export const agendaDays = [{ id: 'd1', label: 'Day 1 · 28 April' }, { id: 'd2', label: 'Day 2 · 29 April' }];

export const faqs: Faq[] = [
  {
    "q": "What is included in my registration?",
    "a": "Authors receive the welcome reception, programme participation, lunch, coffee with snacks, entry card, conference folder, certificate, proceedings booklet and publication in an ESCI/Scopus indexed journal. Listeners receive the same apart from the proceedings booklet and publication."
  },
  {
    "q": "Can co-authors attend on one registration?",
    "a": "No. Each registration fee admits one author to the conference hall. Co-authors who want to attend register as Listeners."
  },
  {
    "q": "What is the refund policy?",
    "a": "No refund is given after three weeks from the date of deposit. The fee does not cover travel or daily allowance."
  },
  {
    "q": "Is there a page limit?",
    "a": "Papers may be up to 6 pages including introduction, figures, tables and references. Each extra page costs USD 25."
  },
  {
    "q": "Where is the venue?",
    "a": "Hotel Himalaya, Kupondole Height, Kathmandu, Nepal."
  },
  {
    "q": "How can I submit a paper?",
    "a": "Submit the full paper through EasyChair using the Word paper format template. Both are linked from the official submission page."
  },
  {
    "q": "Do I need a visa for Nepal?",
    "a": "Most visitors can get a tourist visa on arrival after completing the online form. Check the Department of Immigration of Nepal for the rules that apply to your passport."
  },
  {
    "q": "Is there a code of conduct?",
    "a": "Yes. All participants are expected to follow the Code of Conduct linked in the footer."
  }
];

/** Your own photos. Put files in public/photos/ and set e.g. hero: '/photos/hall.jpg'.
 *  While a value is empty, the site shows an original illustration.
 *  Speaker portraits: add photo: '/photos/name.jpg' to a keynote above. */
export const photos = { hero: '', conference: '', banner: '', venue: '', authors: '', gallery: [] as string[] };
