(function (root) {
  'use strict';

  var PORTFOLIO_DATA = {
    profile: {
      name: 'Yugeswaran D',
      nickname: 'Yugesh',
      title: 'UI/UX Designer & Frontend Developer',
      tagline: 'I blend aesthetic UI design with robust frontend development to build immersive web applications.',
      summary:
        'Full-stack & AI enthusiast with real-world projects across ReactJS, Node.js, Python Flask, and GenAI/LegalBERT. Final-year B.Tech IT student at SRIT, Coimbatore, certified in Front-End Dev, UI/UX, Data Analytics, and Prompt Engineering.',
      location: 'Coimbatore, India',
      availability: 'Available for freelance projects and entry-level SWE / Frontend / UI-UX roles.',
      email: 'yugeshdhanasekaran@gmail.com',
      phone: '+91 8754251849',
      github: 'https://github.com/BlackDevil6010',
      linkedin: 'https://www.linkedin.com/in/yugeswaran-d-37a65b28b/',
      website: 'https://yugesh-6010.vercel.app/',
      resumeUrl: './Yugeswaran_Resume.pdf',
      education: [
        {
          degree: 'B.Tech – Information Technology',
          institution: 'Sri Ramakrishna Institute of Technology – Coimbatore',
          period: 'Expected May 2027',
          score: 'CGPA: 7.12'
        },
        {
          degree: 'Class XII',
          institution: 'Vidya Vikashini Matric Hr Sec School – Coimbatore',
          period: 'May 2023',
          score: '75.6%'
        }
      ]
    },

    projects: [
      {
        id: 'my-logic',
        title: 'MY-LogiC',
        subtitle: 'Contract Clause Extraction & Risk Analysis System',
        description:
          'Extracts legal contract clauses and flags risk areas using GenAI and LegalBERT NLP models across 10+ risk categories with automated scoring. Reduced manual contract review time by ~70% in demo evaluations.',
        url: 'https://my-logic.vercel.app/',
        category: 'AI / NLP',
        stack: ['HTML', 'CSS', 'JavaScript', 'Python Flask', 'GenAI', 'LegalBERT', 'NLP'],
        tags: ['ai', 'nlp', 'legalbert', 'risk analysis', 'contract', 'flask', 'genai'],
        featured: true,
        hasInteractiveDemo: true
      },
      {
        id: 'global-retail',
        title: 'Global Retail',
        subtitle: 'E-commerce Dashboard for Retail Shop',
        description:
          'Responsive e-commerce admin dashboard with sales analytics, order management, product listings, and customer insights built with clean UI/UX.',
        url: 'https://global-retail.vercel.app/',
        category: 'Frontend / UI',
        stack: ['ReactJS', 'CSS3', 'Figma', 'Bootstrap'],
        tags: ['react', 'dashboard', 'ecommerce', 'analytics', 'figma', 'ui/ux'],
        featured: true
      },
      {
        id: 'apex-bikes',
        title: 'Apex Bikes',
        subtitle: 'High-performance landing page for premium cycles',
        description:
          'Conversion-focused product landing page featuring smooth animations, bold typography, and responsive layout for premium bicycles.',
        url: 'https://astounding-chebakia-d411ee.netlify.app/',
        category: 'Frontend / UI',
        stack: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS'],
        tags: ['landing page', 'frontend', 'animation', 'responsive', 'ui'],
        featured: false
      },
      {
        id: 'weather-app',
        title: 'Weather App',
        subtitle: 'Real-time weather tracking with geolocation support',
        description:
          'Live weather forecast web app supporting browser geolocation, city search, and dynamic condition-based UI updates.',
        url: 'https://weatherapp6010.netlify.app/',
        category: 'Frontend',
        stack: ['JavaScript', 'REST API', 'HTML5', 'CSS3'],
        tags: ['api', 'geolocation', 'javascript', 'weather', 'frontend'],
        featured: false
      },
      {
        id: 'social-media-kit',
        title: 'Social Media Kit',
        subtitle: 'Dark mode interface design system',
        description:
          'Modular dark-mode UI kit and component design system crafted in Figma for social media and brand redesign workflows.',
        url: 'https://www.figma.com/design/sCTjozkLYh2vhz22zooTAy/creed-care-redesign?node-id=0-1&t=KQ6jhGYOkIQ3dRXe-1',
        category: 'UI/UX Design',
        stack: ['Figma', 'Design Systems', 'Prototyping'],
        tags: ['figma', 'design system', 'dark mode', 'ui/ux', 'components'],
        featured: false
      },
      {
        id: 'crave-bit',
        title: 'Crave Bit',
        subtitle: 'Food Ordering System',
        description:
          'Interactive food ordering web application with menu browsing, cart management, and streamlined checkout UX.',
        url: 'https://crave-bit.vercel.app/',
        category: 'Full-Stack / UI',
        stack: ['React', 'Tailwind CSS', 'JavaScript'],
        tags: ['food', 'ordering', 'ecommerce', 'react', 'ux'],
        featured: false
      },
      {
        id: 'wanderlust',
        title: 'WanderLust',
        subtitle: 'Travel-Guide App',
        description:
          'Destination discovery and travel-guide web app designed for intuitive trip browsing and visual storytelling.',
        url: 'https://travel-wanderlust.infinityfreeapp.com/',
        category: 'Web App',
        stack: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL'],
        tags: ['travel', 'guide', 'php', 'mysql', 'ui'],
        featured: false
      },
      {
        id: 'neuro-analyzer',
        title: 'Neuro-Analyzer',
        subtitle: 'NCS & EMG Clinical Report Analyzer & PDF Generator',
        description:
          'Clinical NCS & EMG report analyzer with KG Hospital reference values, OCR/PDF parsing (Tesseract.js & PDF.js), and aligned PDF report generation.',
        url: 'https://neuro-analyzer.vercel.app',
        repoUrl: 'https://github.com/BlackDevil6010/neuro-analyzer',
        category: 'AI / Healthcare',
        stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Electron', 'Tesseract.js', 'PDF.js', 'pdf-lib'],
        tags: ['neuro', 'analyzer', 'ncs', 'emg', 'clinical', 'ocr', 'pdf', 'react', 'typescript', 'ai', 'healthcare'],
        featured: true
      }
    ],

    skills: [
      {
        group: 'UI/UX Design',
        items: [
          'User Research & Personas',
          'Wireframing & Prototyping',
          'Design Systems (Figma)',
          'Interaction Design'
        ]
      },
      {
        group: 'Frontend Dev',
        items: [
          'React, Vue, & Angular',
          'Tailwind CSS & SASS',
          'GSAP & Three.js Animations',
          'Responsive & Accessible'
        ]
      },
      {
        group: 'Backend & Tools',
        items: [
          'Node.js & Express',
          'Python Flask & PHP / MySQL',
          'Firebase & Supabase',
          'Git & CI/CD Pipelines'
        ]
      },
      {
        group: 'AI / ML',
        items: [
          'Generative AI',
          'LegalBERT & NLP',
          'Prompt Engineering',
          'AI Workflow & UI Integration'
        ]
      }
    ],

    experience: [
      {
        role: 'Frontend Developer Intern',
        company: 'TechSolutions Inc.',
        period: 'Jan 2024 - Present',
        summary:
          'Developing responsive web interfaces using React.js and Tailwind CSS. Collaborating with UX designers to implement pixel-perfect designs.'
      },
      {
        role: 'Software Engineer Intern',
        company: 'JP Morgan / JPMorgan Chase & Co.',
        period: 'Nov 2024 - Dec 2024',
        summary:
          'Contributed to software development lifecycles, financial data systems, backend optimization, and data visualization tools.'
      },
      {
        role: 'UI/UX Design Intern',
        company: 'Creative Studio',
        period: 'Jun 2024 - Nov 2024',
        summary:
          'Designed user flows and wireframes for mobile applications. Conducted user research and usability testing to improve product experience.'
      },
      {
        role: 'Data Analyst – Virtual Internship',
        company: 'Deloitte',
        period: 'Jun 2024 - Dec 2024',
        summary:
          'Completed virtual internship focusing on data analytics, business intelligence, visualization tools, and data-driven decision making.'
      }
    ],

    certifications: [
      { title: 'Meta Frontend Developer', issuer: 'Coursera', year: '2024' },
      { title: 'Google UX Design', issuer: 'Google Career Certificates', year: '2024' },
      { title: 'AWS Cloud Practitioner', issuer: 'Amazon Web Services', year: '2024' },
      { title: 'Prompt Engineering', issuer: 'Amazon Web Services', year: '2024' },
      { title: 'Google Data Analytics', issuer: 'Google', year: '2025' }
    ],

    quickPrompts: [
      'Summarize Frontend/UX fit',
      'Explain MY-LogiC AI project',
      'Internships & certifications',
      'Availability & Resume'
    ],

    roleProfiles: [
      {
        id: 'ui-ux',
        label: 'UI/UX Designer',
        summary:
          'Strong fit for UI/UX roles: Google UX Design certified, Figma design systems (Social Media Kit), user research & usability testing at Creative Studio, plus frontend execution.',
        projectIds: ['social-media-kit', 'global-retail', 'apex-bikes', 'crave-bit'],
        keywords: ['figma', 'ux', 'ui', 'design', 'wireframe', 'prototype', 'research', 'accessibility']
      },
      {
        id: 'frontend',
        label: 'Frontend Engineer',
        summary:
          'Strong fit for Frontend Engineering: React, Tailwind CSS, GSAP/Three.js, Meta Frontend certified, and active Frontend Developer Intern experience shipping responsive web apps.',
        projectIds: ['global-retail', 'apex-bikes', 'weather-app', 'neuro-analyzer'],
        keywords: ['react', 'javascript', 'tailwind', 'css', 'html', 'vue', 'angular', 'frontend', 'api']
      },
      {
        id: 'ai-product',
        label: 'AI Product Builder',
        summary:
          'Strong fit for AI Product / Full-Stack roles: Built MY-LogiC (GenAI + LegalBERT NLP clause extraction with Python Flask), AWS Prompt Engineering certified, and JPMorgan SWE experience.',
        projectIds: ['my-logic', 'neuro-analyzer', 'global-retail', 'weather-app'],
        keywords: ['ai', 'genai', 'nlp', 'legalbert', 'prompt', 'python', 'flask', 'node', 'analytics']
      }
    ],

    sampleClauses: [
      {
        id: 'indemnity',
        label: 'Uncapped Indemnity Clause',
        text: 'The Vendor shall indemnify, defend, and hold harmless the Client from any and all claims, damages, losses, and expenses without limitation of liability, arising from any breach or alleged breach of this Agreement.'
      },
      {
        id: 'termination',
        label: 'Asymmetric Termination',
        text: 'Client may terminate this Agreement at any time for convenience upon 5 days written notice without penalty. Service Provider may only terminate for material breach after a 60-day cure period.'
      },
      {
        id: 'ip',
        label: 'IP Assignment & Confidentiality',
        text: 'All deliverables, source code, and derivative works created under this Statement of Work shall be the sole intellectual property of Client upon full payment. Confidential Information shall remain protected for 3 years.'
      }
    ]
  };

  root.PORTFOLIO_DATA = PORTFOLIO_DATA;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = PORTFOLIO_DATA;
  }
})(typeof window !== 'undefined' ? window : globalThis);
