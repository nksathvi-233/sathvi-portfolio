/**
 * Centralized portfolio data configuration for Sathvi N K.
 * Update this single file to adjust copy, add certifications, attach static
 * resume/certificate asset paths, or toggle public contact visibility.
 */

export const portfolioData = {
  profile: {
    brandName: 'SATHVI N K',
    fullName: 'Sathvi N K',
    initials: 'SNK',
    avatarUrl: './profile/sathvi-portrait.jpg',
    greetingHeading: "Hi, I'm Sathvi N K",
    subtitle: 'Information Science and Engineering Student',
    heroIntroduction:
      'An aspiring technology professional with foundational knowledge of Python, C, Java and SQL, interested in software development, problem-solving and emerging technologies.',
    institutionShort: 'NMAMIT, Nitte',
    degreeShort: 'B.E. Information Science & Engineering',
    githubUrl: 'https://github.com/nksathvi-233',
    githubHandle: 'nksathvi-233',
    linkedinUrl: 'https://www.linkedin.com/in/sathvi-n-k-a85021382',
  },

  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' },
  ],

  about: {
    heading: 'About Me',
    tagline: 'Building strong computing fundamentals with curiosity and intent.',
    paragraphs: [
      'I am currently pursuing a Bachelor of Engineering (B.E.) in Information Science and Engineering at NMAMIT, Nitte (2025 – Present), where I am building a solid academic foundation in core computer science and engineering principles.',
      'My technical toolkit spans foundational programming in Python, C, and Java, alongside core concepts including Object-Oriented Programming (OOP), Data Structures, and basic SQL database querying using developer tools such as VS Code and PyCharm.',
      'With a keen interest in software development and structured problem-solving, I am eager to keep learning emerging technologies and gain practical industry experience where I can contribute thoughtfully and grow as an engineer.',
    ],
    highlights: [
      { label: 'Current Program', value: 'B.E. Information Science & Engineering' },
      { label: 'Institution', value: 'NMAMIT, Nitte' },
      { label: 'Core Focus', value: 'Software Development & Problem Solving' },
      { label: 'Learning Mindset', value: 'Emerging Technologies & Industry Practice' },
    ],
  },

  education: [
    {
      id: 'be-ise',
      degree: 'B.E. – Information Science and Engineering',
      institution: 'NMAMIT, Nitte',
      periodAndLocation: '2025 – Present | Mangaluru, India',
      current: true,
    },
    {
      id: 'pu',
      degree: 'Pre-University (PU)',
      institution: 'Expert PU College',
      periodAndLocation: '2023–2025 | Mangalore, India',
      current: false,
    },
    {
      id: 'higher-secondary',
      degree: 'Higher Secondary School',
      institution: 'St. Joseph School, Sullia',
      periodAndLocation: '2023 | Sullia, India',
      current: false,
    },
  ],

  skillGroups: [
    {
      id: 'languages',
      category: 'Programming Languages',
      iconKey: 'code',
      items: [
        { name: 'Python', iconKey: 'python' },
        { name: 'C', iconKey: 'c' },
        { name: 'Java', iconKey: 'java' },
      ],
    },
    {
      id: 'concepts',
      category: 'Core Concepts',
      iconKey: 'layers',
      items: [
        { name: 'Object-Oriented Programming (OOP)', iconKey: 'oop' },
        { name: 'Data Structures', iconKey: 'structures' },
      ],
    },
    {
      id: 'database',
      category: 'Database',
      iconKey: 'database',
      items: [{ name: 'Basic SQL', iconKey: 'sql' }],
    },
    {
      id: 'tools',
      category: 'Development Tools',
      iconKey: 'wrench',
      items: [
        { name: 'VS Code', iconKey: 'vscode' },
        { name: 'PyCharm', iconKey: 'pycharm' },
      ],
    },
    {
      id: 'additional',
      category: 'Additional Skills',
      iconKey: 'brain',
      items: [
        { name: 'Basic Programming', iconKey: 'programming' },
        { name: 'Logical Thinking', iconKey: 'logic' },
        { name: 'Problem Solving', iconKey: 'solving' },
      ],
    },
  ],

  certifications: [
    {
      id: 'cert-ubtechzone-copilot',
      title: 'UBTechZone – Copilot Learning Pathways (Level 3) – Microsoft',
      issuer: 'Microsoft / UBTechZone',
      date: 'December 26, 2025',
      staticImagePath: './certificates/copilot-learning-pathways-level-3.png',
      suggestedFilename: 'copilot-learning-pathways-level-3.png',
    },
    {
      id: 'cert-mslearn-milestone-2',
      title: 'Microsoft Learn – Milestone 2',
      issuer: 'Microsoft Learn',
      date: 'December 26, 2025',
      staticImagePath: './certificates/microsoft-learn-milestone-2.png',
      suggestedFilename: 'microsoft-learn-milestone-2.png',
    },
    {
      id: 'cert-mslearn',
      title: 'Microsoft Learn',
      issuer: 'Microsoft Learn',
      date: 'December 26, 2025',
      staticImagePath: './certificates/microsoft-learn.png',
      suggestedFilename: 'microsoft-learn.png',
    },
  ],

  languages: [
    { name: 'English', scriptTag: 'EN' },
    { name: 'Kannada', scriptTag: 'KN' },
    { name: 'Hindi', scriptTag: 'HI' },
  ],

  interests: [
    {
      id: 'music',
      name: 'Music',
      description: 'Listening and unwinding through melody and rhythm.',
    },
    {
      id: 'badminton',
      name: 'Badminton',
      description: 'Staying active, focused, and agile on the court.',
    },
  ],

  resume: {
    // To bundle a downloadable PDF directly on deploy, place your PDF in public/resume/
    // and set staticPdfPath: './resume/Sathvi_NK_Resume.pdf'
    staticPdfPath: null,
    downloadFilename: 'Sathvi_NK_Resume.pdf',
  },

  contact: {
    email: 'nksathvi@gmail.com',
    phoneDisplay: '79752 49997',
    phoneHref: 'tel:+917975249997',
    location: 'Nitte, Karkala, Karnataka',
    githubUrl: 'https://github.com/nksathvi-233',
    githubDisplay: 'github.com/nksathvi-233',
    linkedinUrl: 'https://www.linkedin.com/in/sathvi-n-k-a85021382',
    linkedinDisplay: 'linkedin.com/in/sathvi-n-k-a85021382',
    // Set showPhone to false if the portfolio owner prefers not to publish her phone number publicly.
    privacy: {
      showPhone: false,
      showLocation: true,
    },
  },
};
