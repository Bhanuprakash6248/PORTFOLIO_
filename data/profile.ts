/**
 * Single source of truth for portfolio content.
 * Edit this file to update copy, projects, skills, and links — no component changes needed.
 *
 * Profile photo: drop a GIF or static image at `public/images/profile.gif`
 * (EZGif exports work). Set `profileImage` below; leave empty to hide the photo.
 */

export type Project = {
  slug: string;
  title: string;
  client: string;
  role: string;
  featured?: boolean;
  summary: string;
  problem: string;
  built: string[];
  integrations: string[];
  stack: string[];
  skills: string[];
  architecture?: {
    agent: string;
    systems: string[];
    notes: string[];
  };
};

export type StoryChapter = {
  id: string;
  title: string;
  body: string;
  meta?: string;
  illustration: 'wires' | 'ship' | 'pronix' | 'regions' | 'agents' | 'build' | 'next';
};

export type SkillGroup = {
  id: string;
  label: string;
  skills: string[];
};

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  verifyUrl?: string;
  details: string;
};

export type Faq = {
  patterns: string[];
  answer: string;
};

export const profile = {
  name: 'Bhanu Prakash Mandla',
  shortName: 'Bhanu',
  title: 'AI Engineer · Agentic & Conversational AI',
  subtitle: 'Full-Stack Developer',
  company: 'Pronix',
  location: 'Hyderabad, India',
  experienceYears: '~2 years',
  tagline:
    'I build AI agents that do the legwork for support teams, and the apps around them.',
  summary:
    'Software Engineer specializing in Conversational AI, Agentic AI, enterprise integrations, and full-stack development. Experienced with Kore.ai XO / Artemis, Salesforce, Five9, React, React Native, Node.js, MongoDB, and Firebase.',

  /**
   * Profile photo — GIF or static.
   * Place your EZGif export at: public/images/profile.gif
   * Supported: .gif, .webp, .png, .jpg
   * Set to '' to hide until you add a file.
   */
  profileImage: '/images/profile.gif',
  profileImageAlt: 'Bhanu Prakash Mandla',

  email: 'mandlabhanuprakash6248@gmail.com',
  linkedin: 'https://www.linkedin.com/in/bhanu-prakash-mandla-a7ab44256/',
  github: 'https://github.com/bhanuprakash6248',
  githubHandle: 'bhanuprakash6248',
  resumeUrl:
    'https://drive.google.com/file/d/1RwJQcEtBrDAZn51sWptZ_7VNGdmhNCWQ/view?usp=sharing',
  siteUrl: 'https://bhanuprakashmandla.vercel.app',

  heroCtas: [
    { label: 'See my work', href: '#work' },
    { label: 'Resume', href: 'https://drive.google.com/file/d/1RwJQcEtBrDAZn51sWptZ_7VNGdmhNCWQ/view?usp=sharing' },
  ],

  agentConsole: {
    centerLabel: 'Agent',
    nodes: [
      { id: 'salesforce', label: 'Salesforce', x: 18, y: 18 },
      { id: 'oms', label: 'OMS', x: 82, y: 18 },
      { id: 'sap', label: 'SAP', x: 18, y: 82 },
      { id: 'search', label: 'Search AI', x: 82, y: 82 },
    ],
    scenarios: [
      {
        id: 'accessory',
        customer: 'My order arrived but the charging cable is missing.',
        tools: ['oms', 'sap'] as const,
        toolResults: [
          { tool: 'OMS', text: 'Order #48291 · shipped complete · SKU cable: line-item present' },
          { tool: 'SAP', text: 'Warehouse pick confirmed · accessory not in package scan' },
        ],
        guidance:
          'Missing accessory confirmed. Offer prepaid return label for cable only, or ship replacement same-day from nearest DC.',
      },
      {
        id: 'warranty',
        customer: 'Is my JBL Charge still under warranty? I bought it last March.',
        tools: ['salesforce', 'search'] as const,
        toolResults: [
          { tool: 'Salesforce', text: 'Case history · proof-of-purchase on file · purchase date 2025-03-12' },
          { tool: 'Search AI', text: 'Warranty window: 12 months from purchase · eligible' },
        ],
        guidance:
          'Warranty active until March 2026. Walk agent through eligibility check, then troubleshooting tree before RMA.',
      },
      {
        id: 'delay',
        customer: 'Tracking says delivered but I never got the package.',
        tools: ['oms', 'sap'] as const,
        toolResults: [
          { tool: 'OMS', text: 'Status: Delivered · carrier scan 14:22 · porch photo unavailable' },
          { tool: 'SAP', text: 'Shipment ID matched · no reship on record' },
        ],
        guidance:
          'Possible porch theft / misdeliver. Open delivery investigation, pause auto-close, prepare goodwill reship path.',
      },
    ],
  },

  story: {
    heading: 'From circuits to conversations',
    intro: 'A short path from EEE labs to agents that talk to enterprise systems.',
    chapters: [
      {
        id: 'ch1',
        title: 'Wires before words',
        body: 'B.Tech in Electrical and Electronics Engineering at Sreenidhi Institute of Science and Technology (2023, CGPA 7.3). Circuits taught me systems thinking — signals, constraints, and how pieces talk.',
        meta: 'B.Tech EEE · 2023',
        illustration: 'wires',
      },
      {
        id: 'ch2',
        title: 'Learning to ship on the web',
        body: 'Self-taught full stack — React, Node, MongoDB — with NxtWave CCBP certifications and a Web3 internship. Shipping small apps beat waiting for perfect curricula.',
        meta: 'React · Node · MongoDB',
        illustration: 'ship',
      },
      {
        id: 'ch3',
        title: 'Joining Pronix',
        body: 'At Pronix I met the Kore.ai XO Platform — dialog tasks, intents, entities, and the craft of turning messy support flows into reliable conversations.',
        meta: 'Pronix · Kore.ai XO',
        illustration: 'pronix',
      },
      {
        id: 'ch4',
        title: 'Bots that serve three regions',
        body: 'Epson automation and Search AI across the United States, Canada, and Latin America — dialog tasks on Kore.ai XO 11, BotKit webhooks, and live-agent escalation to Oracle Service Cloud.',
        meta: 'Epson · US · Canada · LATAM',
        illustration: 'regions',
      },
      {
        id: 'ch5',
        title: 'From bots to agents',
        body: 'Harman/JBL agentic Agent Assist for chat and email. The agent calls Salesforce, OMS, and SAP so support agents get warranty, order, delivery, and parts guidance without hopping between systems.',
        meta: 'Harman/JBL · Chat & Email',
        illustration: 'agents',
      },
      {
        id: 'ch5b',
        title: 'A voice line for lab results',
        body: 'For Quest Diagnostics, a Five9 IVR hands provider-office calls to a Kore.ai voice agent. It authenticates the caller, finds the accession, delivers the result, and writes a Salesforce case — or transfers when a person has to take the call.',
        meta: 'Quest Diagnostics · Five9',
        illustration: 'agents',
      },
      {
        id: 'ch6',
        title: 'Building my own things',
        body: 'StarAgent — an insurance agent management app on React Native, Expo, Node, MongoDB, and Firebase, with subscriptions and a Play Store release path.',
        meta: 'StarAgent',
        illustration: 'build',
      },
      {
        id: 'next',
        title: 'What is next',
        body: 'Keep deepening agentic AI, enterprise integrations, and full-stack craft — building agents that work in production, and the products around them.',
        meta: 'AI Engineer · Full-Stack',
        illustration: 'next',
      },
    ] satisfies StoryChapter[],
  },

  projects: [
    {
      slug: 'harman-jbl-agent-assist',
      title: 'Harman / JBL Agentic Agent Assist',
      client: 'Harman / JBL',
      role: 'GenAI Agent Assist · Kore.ai Agent Platform v1 · Chat & Email',
      featured: true,
      summary:
        'A GenAI agentic Agent Assist for Harman/JBL support agents on chat and email. It sits over Salesforce Service Cloud, OMS, and SAP and returns internal guidance plus a customer-ready reply.',
      problem:
        'Support agents juggled Salesforce, OMS, and SAP for warranty, orders, shipment, and delivery issues. Context switching slowed handle time and made answers inconsistent.',
      built: [
        'Agentic workflows on Kore.ai Agent Platform v1 with tool calling, structured tool outputs, and LLM instructions for multi-step support',
        'Warranty assistance: proof-of-purchase validation, eligibility and calculation, troubleshooting, verification, and escalation when the product is out of warranty',
        'Shipment and order status from OMS and SAP, so agents can give a fulfilment and delivery update in context',
        'Delivery-issue paths for wrong product, damaged product, missing product, and missing accessory',
        'Purchase-parts workflow that retrieves product and parts information and guides a replacement-part request',
        'Separate internal guidance for the agent and a customer-facing response',
        'Requirement and design sessions with the client, plus workflow demos in review',
      ],
      integrations: [
        'Salesforce Service Cloud (REST, OAuth2)',
        'OMS (REST / API keys)',
        'SAP (REST / API keys)',
        'JSON transform and enrichment before the LLM',
      ],
      stack: [
        'Kore.ai Agent Platform v1',
        'Agentic AI',
        'Prompt engineering',
        'Tool calling',
        'Document search',
        'OAuth2',
        'REST',
        'JSON',
        'Salesforce Service Cloud',
        'OMS',
        'SAP',
        'Chat & Email',
      ],
      skills: [
        'AI Agent Development',
        'Tool Calling and API Tools',
        'Kore.ai Artemis / Agent Platform',
        'Salesforce',
        'Salesforce Service Cloud',
        'Prompt Engineering',
        'Agent Assist',
        'REST API Integration',
      ],
      architecture: {
        agent: 'Agent Assist',
        systems: ['Salesforce Service Cloud', 'OMS', 'SAP'],
        notes: ['OAuth2 + API keys', 'JSON enrichment before LLM', 'Internal guidance ≠ customer reply'],
      },
    },
    {
      slug: 'epson-automation-search-ai',
      title: 'Epson Automation & Search AI Chatbot',
      client: 'Epson',
      role: 'Conversational AI · Kore.ai XO 11 · Automation AI & Search AI',
      summary:
        'A customer-support virtual assistant for Epson across the United States, Canada, and Latin America — automated service journeys plus knowledge-based self-service.',
      problem:
        'Epson needed one support assistant for customer-initiated service journeys and product knowledge, across regions and languages, with a clean handoff to a live agent.',
      built: [
        'Dialog tasks, node flows, intents, and entities on Kore.ai XO 11 Automation AI',
        'Search AI over product and support content, with answer quality and fallback handling',
        'Secure REST and JSON integrations for customer workflows',
        'Live-agent escalation to Oracle Service Cloud with the conversation context kept',
        'BotKit SDK (Node.js / JavaScript) for webhooks, events, and channel-specific behavior',
        'Multi-region, multi-language delivery for the US, Canada, and LATAM — English, Spanish, French, and Portuguese',
      ],
      integrations: [
        'Kore.ai XO 11 Automation AI',
        'Kore.ai Search AI',
        'BotKit SDK',
        'Oracle Service Cloud live-agent handoff',
        'Backend REST APIs',
      ],
      stack: [
        'Kore.ai XO 11',
        'Automation AI',
        'Search AI',
        'BotKit SDK',
        'Node.js',
        'JavaScript',
        'REST',
        'JSON',
        'Webhooks',
        'Oracle Service Cloud',
      ],
      skills: [
        'Conversational AI Development',
        'Kore.ai XO Platform',
        'Search AI',
        'BotKit',
        'REST API Integration',
        'Knowledge Base Integration',
        'Webhook Integrations',
        'Agent Handoff',
      ],
    },
    {
      slug: 'tarsus-simplr-connector',
      title: 'Tarsus (Simplr) Kore.ai Custom Connector',
      client: 'Tarsus / Simplr',
      role: 'Custom connector · Kore.ai',
      summary:
        'Custom Kore.ai connector work for Simplr / Tarsus integrations. Details to be expanded.',
      problem:
        'Enterprise support tooling needed a reliable bridge between Kore.ai and Simplr / Tarsus workflows.',
      built: [
        'Custom connector configuration on Kore.ai',
        'Integration mapping between platform entities and Simplr services',
        'Placeholder — expand with connector endpoints, auth, and test scenarios',
      ],
      integrations: ['Kore.ai custom connectors', 'Simplr / Tarsus APIs'],
      stack: ['Kore.ai', 'Custom Connectors', 'REST', 'Webhooks'],
      skills: ['Custom Connectors', 'Kore.ai XO Platform', 'REST API Integration', 'Webhook Integrations'],
    },
    {
      slug: 'quest-test-results-agent',
      title: 'Quest Diagnostics · Test Results AI Agent',
      client: 'Quest Diagnostics',
      role: 'Voice AI · Five9 + Kore.ai',
      summary:
        'A voice agent for provider offices requesting test results. Five9 takes the call, Kore.ai runs the conversation, and MuleSoft reaches Salesforce for authentication, lookup, delivery, and the case.',
      problem:
        'Provider offices calling for results needed a contained voice flow: prove who is calling, find the right accession, deliver or explain the result, and hand off with context when a Quest employee has to take over.',
      built: [
        'Five9 IVR entry for a provider-office call, including the results intent and the handoff into the AI agent',
        'Caller authentication: disclaimer, Quest account, caller name and job title, then confirmation of the account name',
        'Patient identification and accession lookup, including match checks, restricted-result handling, and a read-back before anything is released',
        'Result delivery by the fax or email already on file, or a turnaround time when the result is not ready',
        'Contained wrap-up, or a transfer to a Quest employee with a Salesforce case opened on their screen',
        'Post-call summary, service-reason classification, and the Salesforce case or service request',
      ],
      integrations: [
        'Five9 IVR and call routing',
        'Kore.ai voice agent',
        'MuleSoft',
        'Salesforce — provider authentication, accession lookup, fax and email, case',
      ],
      stack: ['Five9', 'Kore.ai', 'MuleSoft', 'Salesforce', 'Voice AI', 'IVR', 'REST'],
      skills: [
        'Voice AI',
        'Five9 Contact Center',
        'Kore.ai Artemis / Agent Platform',
        'Salesforce',
        'Case Management',
        'Agent Handoff',
        'Call Transfer',
        'REST API Integration',
      ],
      architecture: {
        agent: 'Test Results agent',
        systems: ['Five9', 'MuleSoft', 'Salesforce'],
        notes: ['Authenticate the caller before lookup', 'Deliver by fax or email on file', 'Case before a live transfer'],
      },
    },
  ] satisfies Project[],

  products: [
    {
      id: 'staragent',
      name: 'StarAgent',
      tagline: 'Insurance agent management on mobile',
      description:
        'Independent Android app for insurance agents — customers, policies, EMI and payment tracking, with subscription monetization via RevenueCat and Google Play Billing.',
      stack: [
        'React Native',
        'Expo',
        'Node.js',
        'MongoDB',
        'Firebase',
        'Vercel',
        'RevenueCat',
        'Google Play Billing',
      ],
      features: [
        'Agent login',
        'Customer create / update / search',
        'Policy management',
        'EMI tracking',
        'Payment tracking',
        'Subscription monetization',
        'Play Store release path (closed testing → production)',
      ],
      links: [] as { label: string; href: string }[],
    },
  ],

  skillGroups: [
    {
      id: 'agentic',
      label: 'Agentic AI',
      skills: [
        'Conversational AI Development',
        'AI Agent Development',
        'Multi-Agent Orchestration',
        'Tool Calling and API Tools',
        'Prompt Engineering',
        'Context and Session Management',
        'MCP (Model Context Protocol)',
        'Agent Assist',
        'Voice AI',
        'Search AI',
        'Knowledge Base Integration',
        'Generative AI',
      ],
    },
    {
      id: 'kore',
      label: 'Kore.ai',
      skills: [
        'Kore.ai XO Platform',
        'Kore.ai Artemis / Agent Platform',
        'BotKit',
        'Kore.ai Web SDK',
        'Custom Connectors',
        'JWT Authentication',
        'Webhook Integrations',
        'CSAT and Conversation Closure Workflows',
      ],
    },
    {
      id: 'integrations',
      label: 'Enterprise Integrations',
      skills: [
        'Salesforce',
        'Salesforce Service Cloud',
        'Salesforce MIAW',
        'Five9 Contact Center',
        'CTI Integration Concepts',
        'Case Management',
        'Agent Handoff',
        'Call Transfer',
        'REST API Integration',
      ],
    },
    {
      id: 'fullstack',
      label: 'Full Stack',
      skills: [
        'React.js',
        'React Native',
        'Expo',
        'Node.js',
        'Express.js',
        'MongoDB',
        'SQL',
        'Firebase',
        'JavaScript',
        'Bootstrap',
        'Tailwind CSS',
        'HTML',
        'CSS',
        'Python',
      ],
    },
    {
      id: 'cloud',
      label: 'Cloud & Tools',
      skills: [
        'Vercel',
        'AWS Fundamentals',
        'Git',
        'Bitbucket',
        'Postman',
        'Jira',
        'Google Play Console',
        'RevenueCat',
        'Cursor',
      ],
    },
    {
      id: 'ways',
      label: 'Ways of Working',
      skills: [
        'Requirement Analysis',
        'Workflow Design',
        'Functional Testing',
        'UAT',
        'Technical Documentation',
        'Debugging and Troubleshooting',
        'Cross-functional Collaboration',
      ],
    },
  ] satisfies SkillGroup[],

  certifications: [
    {
      id: 'artemis-product-essentials',
      title: 'Building on Artemis — Product Essentials',
      issuer: 'Kore.ai Academy',
      date: 'Issued 26 Aug 2026',
      image: '/certificates/artemis-product-essentials.png',
      details: 'Certificate of achievement for the Artemis product essentials course.',
    },
    {
      id: 'automation-ai-advanced',
      title: 'Automation AI Advanced Training',
      issuer: 'Kore.ai Academy',
      date: 'Valid through Sep 2027',
      image: '/certificates/automation-ai-advanced.jpg',
      details: 'Advanced training on Kore.ai XO Automation AI.',
    },
    {
      id: 'automation-ai-basic',
      title: 'Automation AI Basic Training',
      issuer: 'Kore.ai Academy',
      date: 'Valid through Aug 2027',
      image: '/certificates/automation-ai-basic.jpg',
      details: 'Foundations of Kore.ai XO Automation AI.',
    },
    {
      id: 'search-ai-basic',
      title: 'Search AI Basic Training',
      issuer: 'Kore.ai Academy',
      date: 'Valid through Sep 2027',
      image: '/certificates/search-ai-basic.jpg',
      details: 'Search AI for knowledge retrieval on the XO Platform.',
    },
    {
      id: 'agent-ai-training',
      title: 'Agent AI Training',
      issuer: 'Kore.ai Academy',
      date: 'Valid through Aug 2027',
      image: '/certificates/agent-ai-training.jpg',
      details: 'Agent AI training on the Kore.ai platform.',
    },
    {
      id: 'agentic-apps',
      title: 'Agent Platform — Agentic Apps',
      issuer: 'Kore.ai Academy',
      date: 'Valid through Sep 2027',
      image: '/certificates/agentic-apps.jpg',
      details: 'Participation in Agent Platform training for agentic apps.',
    },
    {
      id: 'contact-center-ai',
      title: 'Contact Center AI Training',
      issuer: 'Kore.ai Academy',
      date: 'Valid through Aug 2027',
      image: '/certificates/contact-center-ai.jpg',
      details: 'Contact Center AI training for administrators.',
    },
  ] satisfies Certification[],

  /**
   * Self-taught web work from the earlier portfolio
   * (https://bhanuprakash6248.github.io/Portfolio/).
   */
  personal: {
    title: 'Full stack, learned by shipping',
    line: 'Building bridges between front-end and back-end, transforming ideas into web reality.',
    about:
      'A full-stack foundation in HTML, CSS, JavaScript, Bootstrap, SQL, MongoDB, Node.js, Express.js, and React — built by shipping small products, not by collecting tutorials. This is the personal side: NxtWave projects, interface practice, and StarAgent.',
    services: [
      {
        title: 'Web development',
        body: 'Dynamic sites with a front end and a back end. Responsive interfaces for shops, content sites, and small web apps.',
      },
      {
        title: 'UI development',
        body: 'Turning a layout into something you can actually use, with HTML, CSS, and JavaScript, and a path through the screen that does not fight the person using it.',
      },
      {
        title: 'UI design',
        body: 'Layout, type, color, and navigation treated as one system — spacing and consistency included, not added at the end.',
      },
    ],
    projects: [
      {
        name: 'NxT Trendz',
        stack: 'React',
        summary:
          'An e-commerce site in the shape of a marketplace, built with React. The live demo still uses the classroom login published on the original portfolio: rahul / rahul@2021.',
        href: 'https://nxttrendzbybp.ccbp.tech/login',
      },
      {
        name: 'Food Much',
        stack: 'HTML, CSS, Flexbox',
        summary: 'A responsive food-delivery page. Layout is flexbox, built to hold together on a phone and on a desktop.',
        href: 'https://restrowebsite.ccbp.tech/',
      },
      {
        name: "Emoji's Game",
        stack: 'React',
        summary: 'A small React game from the NxtWave track.',
        href: 'https://emojigame6248bp.ccbp.tech',
      },
      {
        name: 'Rock Paper Scissor',
        stack: 'React',
        summary: 'A browser take on rock-paper-scissors, built in React as interface practice.',
        href: 'https://rocpapscbybp.ccbp.tech',
      },
    ],
    certificates: [
      { name: 'Static website', href: 'https://media-content.ccbp.in/certificates/share/TCTXSJZSHZ.png' },
      { name: 'Responsive website', href: 'https://media-content.ccbp.in/certificates/share/KQOOHLESCK.png' },
      { name: 'Dynamic website', href: 'https://media-content.ccbp.in/certificates/share/RNLFXIRAJJ.png' },
      { name: 'JavaScript essentials', href: 'https://media-content.ccbp.in/certificates/share/CMYKFTBIXZ.png' },
      { name: 'Python', href: 'https://media-content.ccbp.in/certificates/share/BPNXJOZRDS.png' },
      { name: 'SQL', href: 'https://media-content.ccbp.in/certificates/share/PKKMXYDNMM.png' },
      { name: 'CSS Flexbox', href: 'https://media-content.ccbp.in/certificates/share/XBNNJUEDRX.png' },
      { name: 'Git', href: 'https://media-content.ccbp.in/certificates/share/KXXRJHSSZO.png' },
      { name: 'Node.js', href: 'https://media-content.ccbp.in/certificates/share/TPLCWSMTLZ.png' },
      { name: 'React.js', href: 'https://media-content.ccbp.in/certificates/share/WUBCMXCPKU.png' },
    ],
    contact: {
      heading: 'Have an interface that should feel simpler?',
      body: 'The personal work is the full-stack practice: React apps, responsive pages, and StarAgent. The same inbox as the professional side.',
    },
  },

  personalNav: [
    { label: 'Projects', href: '#personal-projects' },
    { label: 'Services', href: '#services' },
    { label: 'StarAgent', href: '#products' },
    { label: 'Certificates', href: '#certificates' },
    { label: 'Contact', href: '#contact' },
  ],

  education: {
    degree: 'Bachelor of Technology (B.Tech)',
    specialization: 'Electrical and Electronics Engineering (EEE)',
    institution: 'Sreenidhi Institute of Science and Technology',
    year: '2023',
    cgpa: '7.3',
  },

  contact: {
    heading: 'Have a support problem an agent should solve?',
    body: 'Open to AI engineering, conversational / agentic AI, and full-stack roles — especially enterprise support automation.',
  },

  faqs: [
    {
      patterns: ['who are you', 'about you', 'introduce', 'name'],
      answer:
        "I'm Bhanu Prakash Mandla — an AI Engineer focused on agentic & conversational AI, and a full-stack developer, based in Hyderabad and working at Pronix.",
    },
    {
      patterns: ['experience', 'years', 'background'],
      answer:
        'About 2 years professionally in Conversational AI, Agentic AI, enterprise integrations, and software development — plus self-taught full-stack and StarAgent on the side.',
    },
    {
      patterns: ['pronix', 'work', 'job', 'company'],
      answer:
        'I work at Pronix on Kore.ai — Epson across the US, Canada, and LATAM, Harman/JBL Agent Assist on chat and email, and a Quest Diagnostics test-results voice agent on Five9.',
    },
    {
      patterns: ['harman', 'jbl', 'agent assist'],
      answer:
        'Harman/JBL is agentic Agent Assist on chat and email — Kore.ai Agent Platform v1 calling Salesforce, OMS, and SAP for warranty, shipment, delivery issues, and parts. Five9 is not part of that project.',
    },
    {
      patterns: ['epson', 'chatbot', 'search ai'],
      answer:
        'Epson is a Kore.ai XO 11 assistant: Automation AI for service journeys, Search AI for product and support content, BotKit webhooks, and live-agent escalation to Oracle Service Cloud across the US, Canada, and LATAM.',
    },
    {
      patterns: ['quest', 'five9', 'test result', 'diagnostics'],
      answer:
        'Quest Diagnostics is a separate voice project. A Five9 IVR hands provider-office calls to a Kore.ai agent, which authenticates the caller, looks up the accession through MuleSoft and Salesforce, delivers the result, and opens a case if the call transfers. Five9 is not part of Harman/JBL.',
    },
    {
      patterns: ['staragent', 'app', 'product', 'mobile'],
      answer:
        'StarAgent is my insurance agent management app: React Native + Expo, Node, MongoDB, Firebase, with RevenueCat / Play Billing and a Play Store release path.',
    },
    {
      patterns: ['stack', 'skills', 'technologies', 'tech'],
      answer:
        'Core stack: Kore.ai XO / Artemis, agentic tool calling, Salesforce, Five9, React, React Native, Node.js, MongoDB, Firebase, REST / OAuth2.',
    },
    {
      patterns: ['contact', 'email', 'reach', 'hire', 'linkedin'],
      answer:
        'Email mandlabhanuprakash6248@gmail.com, LinkedIn linkedin.com/in/bhanu-prakash-mandla-a7ab44256/, or GitHub bhanuprakash6248.',
    },
    {
      patterns: ['resume', 'cv'],
      answer:
        'The resume is the Google Drive file linked from the hero and the contact section — the same one as the earlier portfolio.',
    },
    {
      patterns: ['location', 'where', 'hyderabad', 'india'],
      answer: "I'm based in Hyderabad, Telangana, India.",
    },
    {
      patterns: ['nxt', 'trendz', 'food much', 'emoji', 'personal project', 'old portfolio'],
      answer:
        'The personal side has NxT Trendz, Food Much, an emoji game, and Rock Paper Scissor from the NxtWave years, plus StarAgent and ten CCBP certificates. Open it from the homepage with Personal.',
    },
    {
      patterns: ['education', 'college', 'degree', 'eee'],
      answer:
        'B.Tech in Electrical and Electronics Engineering from Sreenidhi Institute of Science and Technology, graduated 2023 (CGPA 7.3).',
    },
  ] satisfies Faq[],

  nav: [
    { label: 'Story', href: '#story' },
    { label: 'Work', href: '#work' },
    { label: 'Skills', href: '#skills' },
    { label: 'Certs', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
  ],

  commandPalette: [
    { id: 'gate', label: 'Choose a world', href: '/', keywords: 'home personal professional' },
    { id: 'professional', label: 'Open professional world', href: '/?world=professional', keywords: 'pronix work agents' },
    { id: 'personal', label: 'Open personal world', href: '/?world=personal', keywords: 'nxtwave projects fullstack' },
    { id: 'hero', label: 'Go to Hero', href: '/?world=professional#top', keywords: 'home top' },
    { id: 'story', label: 'Go to Story', href: '/?world=professional#story', keywords: 'about career path' },
    { id: 'work', label: 'Go to Work', href: '/?world=professional#work', keywords: 'projects case studies' },
    { id: 'products', label: 'Go to StarAgent', href: '/?world=personal#products', keywords: 'staragent app' },
    { id: 'skills', label: 'Go to Skills', href: '/?world=professional#skills', keywords: 'tech stack' },
    { id: 'certs', label: 'Go to Kore.ai seals', href: '/?world=professional#certifications', keywords: 'kore' },
    { id: 'ccbp', label: 'Go to NxtWave certificates', href: '/?world=personal#certificates', keywords: 'nxtwave ccbp' },
    { id: 'contact', label: 'Go to Contact', href: '/?world=professional#contact', keywords: 'email hire' },
    { id: 'resume', label: 'Open resume', href: 'https://drive.google.com/file/d/1RwJQcEtBrDAZn51sWptZ_7VNGdmhNCWQ/view?usp=sharing', keywords: 'cv pdf' },
    {
      id: 'linkedin',
      label: 'Open LinkedIn',
      href: 'https://www.linkedin.com/in/bhanu-prakash-mandla-a7ab44256/',
      keywords: 'social',
    },
    {
      id: 'github',
      label: 'Open GitHub',
      href: 'https://github.com/bhanuprakash6248',
      keywords: 'code repos',
    },
  ],
} as const;

export type Profile = typeof profile;
