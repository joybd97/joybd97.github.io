// All text on the site lives here. Sources: LinkedIn profile export (PDF) and public GitHub repositories.
export const profile = {
  name: 'Md. Mania Ahmed Joy',
  shortName: 'M. A. Joy',
  role: 'Software Engineer III',
  company: 'Neural Soft Limited',
  headline: ['Building software', 'that is robust,', 'scalable and clear.'],
  intro:
    'Computer science and engineering graduate, passionate about learning new technologies and sharing that knowledge.',
  location: 'Dhaka, Bangladesh',
  email: 'maniaahmedjoy@gmail.com',
  phone: '', // Left empty so no number is published.
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/maniaahmedjoy/' },
    { label: 'GitHub', url: 'https://github.com/joybd97' },
  ],
  resumeUrl: '', // e.g. 'resume.pdf'. The button stays hidden while this is empty.
};

export const about = {
  title: 'Hello, I am Joy.',
  summary: [
    'I am a computer science and engineering graduate and a software engineer. I have always been passionate about different technologies and inquisitive to learn newer technologies. I always enjoyed software applications and have been interested in web development since my university days.',
    'I believe that computer applications are meant to create easier solutions for computational problems and provide people with easier and faster solutions. I also believe that my educational background endowed me with the qualities required for the development of software that is robust, user-friendly, scalable, and easily maintainable. I enjoy learning and sharing my knowledge as I strongly believe that the technological revolution we are witnessing can be carried forward by sharing the knowledge and practicing them on a regular basis.',
    'I specialize in C, C++, MongoDB, Express, React JS, and Node JS, with working experience with other latest technologies such as PHP, MySQL, REST API, Git and GitHub, Machine Learning, etc.',
  ],
  layers: [
    ['User-friendly', 'Easier and faster solutions for people'],
    ['Robust', 'Software that holds up'],
    ['Scalable', 'Ready to grow'],
    ['Maintainable', 'Easy to change later'],
    ['Shared', 'Learn, practise and pass it on'],
  ],
  stats: [
    ['4+', 'years at Neural'],
    ['4', 'certifications'],
    ['35', 'GitHub repositories'],
  ],
};

export const skills = {
  title: 'A connected toolkit.',
  body: 'Top skills: Project Management, TLM and SystemC. Hover or focus a group to find it in the graph.',
  groups: [
    { name: 'Languages', items: ['C', 'C++', 'PHP'] },
    { name: 'MERN & APIs', items: ['React JS', 'Node JS', 'Express', 'REST API'] },
    { name: 'Data & ML', items: ['MongoDB', 'MySQL', 'Machine Learning'] },
    { name: 'Modelling', items: ['SystemC', 'TLM'] },
    { name: 'Delivery', items: ['Project Management', 'Git', 'GitHub'] },
  ],
};

const repo = (name) => `https://github.com/joybd97/${name}`;

// `shape` picks the 3D form: knot | wave | rings | tower
export const projects = [
  {
    name: 'Doctors Portal',
    kind: 'Full-stack web app',
    shape: 'knot',
    summary: 'A doctors portal with a React client and a separate Express and MongoDB API.',
    flow: ['React client', 'Express API', 'MongoDB'],
    stack: ['React', 'Material UI', 'Firebase', 'Node.js', 'Express', 'MongoDB'],
    links: [['Client code', repo('doctors-portal-client')]],
  },
  {
    name: 'Connect',
    kind: 'Community platform',
    shape: 'rings',
    summary: 'A PHP community site with sign-up and login, profiles, communities, members and posts with privacy settings.',
    stack: ['PHP', 'SQL'],
    links: [['Source code', repo('Connect')]],
  },
  {
    name: 'E-commerce',
    kind: 'React storefront',
    shape: 'tower',
    summary: 'An e-commerce project built with React, React Router, Sass and Firebase.',
    stack: ['React', 'React Router', 'Sass', 'Firebase'],
    links: [['Source code', repo('complete-eCommerce-project')]],
  },
  {
    name: 'Medicine Entry',
    kind: 'ASP.NET web app',
    shape: 'tower',
    summary: 'A .NET 6 web application for medicine entry, with ASP.NET Identity pages.',
    stack: ['C#', '.NET 6', 'ASP.NET Identity'],
    links: [['Source code', repo('toDo-webApplication')]],
  },
  {
    name: 'Digit Recognition',
    kind: 'Machine learning',
    shape: 'wave',
    summary: 'Handwritten digit recognition, built as a machine learning project in a Jupyter notebook.',
    stack: ['Machine Learning', 'Jupyter Notebook'],
    links: [['Notebook', repo('hand-written-digit-recognization')]],
  },
  {
    name: 'Water Level Controller',
    kind: 'Embedded system',
    shape: 'wave',
    summary: 'A microprocessor-based controller for a domestic water tank: it switches the pump off when the water is high and on when it is low.',
    stack: ['C++', 'Arduino', 'Water level sensor'],
    links: [['Sketch and report', repo('autometic-water-level-controler')]],
  },
];

export const moreRepos = [
  'quiz-app', 'aj-website-react', 'personal-portfolio', 'redux-toolkit-crud-app', 'mk-website',
  'edu-care-react-app', 'player-auction-react-app', 'simple-react-project', 'slider-using-api',
  'api-practice-project', 'ticket-booking-cart-js', 'code-assignment', 'resposnsive-website',
  'personal-web', 'e-school', 'path-finder-in-maze', 'html5-practice', 'coursera_assessment-',
  'hot-gadgets', 'personal-website', 'my-first-project', 'cse105_lab2',
].map((name) => ({ name, url: repo(name) }));

export const experience = {
  title: 'Commit history.',
  jobs: [
    {
      company: 'Neural Soft Limited',
      place: 'Dhaka, Bangladesh',
      roles: [['Software Engineer III', 'July 2026 — Present']],
    },
    {
      company: 'Neural Semiconductor Limited',
      place: 'Dhaka, Bangladesh · 3 years 7 months',
      roles: [
        ['Software Engineer III', 'January 2026 — June 2026'],
        ['Software Engineer II', 'January 2024 — December 2025'],
        ['Software Engineer I', 'March 2023 — December 2023'],
        ['Associate Engineer', 'December 2022 — February 2023'],
      ],
      note: 'A concern of DBL Group and one of the leading semiconductor companies in Bangladesh, dedicated to providing a full package of hardware and software solutions.',
    },
    {
      company: 'AJ Associates',
      place: 'Dhaka, Bangladesh',
      roles: [['MERN Stack Developer', 'June 2022 — September 2022']],
    },
  ],
};

export const leadership = {
  title: 'Community and leadership.',
  orgs: [
    {
      company: 'IEEE Computer Society Bangladesh Chapter — Team SPARK',
      place: '1 year 9 months',
      roles: [
        ['Administration and Finance Coordinator', '2021 — December 2021'],
        ['Administrative Executive', 'April 2020 — January 2021'],
      ],
      note: 'Team SPARK is the student body of the IEEE Computer Society Bangladesh Chapter: undergraduate students working under its supervision.',
    },
    {
      company: 'IEEE Computer Society Student Branch Chapter of EWU',
      place: 'Dhaka · 2 years 5 months',
      roles: [
        ['Chairperson', 'December 2020 — November 2021'],
        ['Event Coordinator', 'July 2019 — December 2020'],
      ],
    },
    {
      company: 'IEEE East West University Student Branch',
      place: 'Dhaka · 2 years 5 months',
      roles: [
        ['Vice-Chairperson', 'November 2020 — November 2021'],
        ['Event Coordinator', 'July 2019 — November 2020'],
      ],
    },
  ],
};

export const education = {
  title: 'Education and certifications.',
  schools: [
    ['Bangladesh University of Engineering and Technology (BUET)', 'M.Sc. in Management of Technology', 'October 2026'],
    ['East West University', 'BSc. Engineering, Computer Science and Engineering', 'January 2018 — February 2022'],
    ['Kushtia Govt College', 'HSC, Science', '2015 — 2017'],
    ['Kushtia Zilla School', 'SSC, Science', '2010 — 2015'],
  ],
  certifications: [
    'Foundations of Project Management',
    'Master the Coding Interview: Data Structures + Algorithms',
    'Introduction to Git and GitHub',
    'The Fundamentals of Digital Marketing',
  ],
};

export const contact = {
  title: "Let's connect.",
  body: 'Reach me by email or LinkedIn.',
};
