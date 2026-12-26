/* ==================================================================
   ALL YOUR PERSONAL CONTENT LIVES IN THIS FILE.
   Replace every [bracketed] placeholder. Leave a link as "" until you
   have it: its button will say what to add instead of breaking.
   **double asterisks** make text bold.
   ================================================================== */
window.SITE = {
  /* ---- you ---- */
  name: "Nada Ibrahim Sayed",
  title: "Backend Developer",
  roles: ["Backend Developer", "AI Student"],
  photo: "assets/profile.png",
  placeholder: "assets/profile-placeholder.svg",
  greeting: "Assalamu Alaikum",
  taglines: [
    ["I am a Backend Developer who works with", "Python, C++ and SQL"],
    ["I study Artificial Intelligence and", "keep learning"]
  ],
  bio: [
    "I am a **Backend Developer** and a third-year Computer Science student majoring in **Artificial Intelligence**. I work with **Python, C++, SQL** and database fundamentals.",
    "Through IEEE and national youth initiatives I have built leadership and communication skills. I am looking for an internship or entry-level opportunity to contribute to real projects and grow as a Junior Backend Developer."
  ],

  /* ---- contact ---- */
  email: "nadae8657@gmail.com",
  phone: "",
  location: "Suez, Egypt",
  meetingUrl: "",        // Calendly, Cal.com, ...
  resumeUrl: "assets/Nada_Ibrahim_CV.pdf",         // e.g. "assets/resume.pdf"
  formEndpoint: "",      // e.g. a Formspree URL. Empty = the form opens your visitor's email app
  socials: { GitHub: "https://github.com/nada-ibarhiim", LinkedIn: "https://www.linkedin.com/in/nada-ibrahim-80110037a", X: "", "Hugging Face": "", Medium: "" },

  /* Shows a "Sample" tag on placeholder cards. Set to false when done. */
  showSampleTags: false,

  skills: [
    {
      "group": "Programming Languages",
      "icon": "code",
      "items": [
        "Python",
        "C++"
      ]
    },
    {
      "group": "Databases",
      "icon": "db",
      "items": [
        "SQL",
        "Database Fundamentals"
      ]
    },
    {
      "group": "Soft Skills",
      "icon": "user",
      "items": [
        "Leadership",
        "Communication"
      ]
    }
  ],

  projects: [
    {
      "name": "PathGuard (ResQRoute)",
      "category": "web",
      "image": "assets/projects/pathguard.jpg",
      "github": "https://github.com/nada-ibarhiim/ResQRoute",
      "demo": "https://res-q-route-t8ok.vercel.app/",
      "description": "A 3D hospital robot lab where non-urgent delivery robots wait in side bays so urgent medicine gets through. Includes Monte Carlo experiments and an optional ESP32 prototype.",
      "tech": [
        "JavaScript",
        "Three.js",
        "Node.js",
        "ESP32",
        "C++",
        "Monte Carlo"
      ]
    },
    {
      "name": "SEE BEYOND",
      "category": "web",
      "image": "assets/projects/see-beyond.jpg",
      "github": "https://github.com/nada-ibarhiim/SEE-BEYOND",
      "demo": "https://see-beyond.ai.studio",
      "description": "An accessible assistive platform that combines a Smart Reader (OCR), Gemini AI Vision, Human Assistance and an Audio Learning Hub.",
      "tech": [
        "React",
        "TypeScript",
        "Express",
        "Firebase",
        "PostgreSQL",
        "Gemini AI"
      ]
    },
    {
      "name": "ExamCraft AI",
      "category": "web",
      "image": "assets/projects/examcraft-ai.jpg",
      "github": "https://github.com/nada-ibarhiim/ExamCraft-AI",
      "demo": "https://exam-craft-ai-phi.vercel.app/",
      "description": "A university exam timetable scheduler powered by BFS, DFS, Greedy and A* search algorithms, with algorithm comparison and OWL ontology data.",
      "tech": [
        "React",
        "TypeScript",
        "Express",
        "SQLite",
        "OWL",
        "Search Algorithms"
      ]
    },
    {
      "name": "CPU Design and Implementation",
      "category": "hardware",
      "image": "assets/projects/cpu-1.jpg",
      "github": "",
      "demo": "",
      "description": "Hardware project: designed and implemented a CPU from scratch at the hardware level, applying computer architecture and digital logic concepts to its core components.",
      "tech": [
        "Computer Architecture",
        "Digital Logic",
        "CPU Design"
      ],
      "gallery": [
        "assets/projects/cpu-1.jpg",
        "assets/projects/cpu-2.jpg"
      ]
    }
  ],

  certificates: [
    {
      "name": "Freelancing for Beginners",
      "issuer": "Route Up",
      "date": "25 December 2026 · ID RU-2026-2428BC",
      "url": "https://routeup.ai/verify/2428bc71488495156644f75e4077648de3d0b66be6321cda19d5c84b90aa8fbf",
      "image": "assets/certificates/routeup-freelancing.jpg",
      "file": "assets/certificates/routeup-freelancing.pdf"
    },
    {
      "name": "Introduction to Artificial Intelligence",
      "issuer": "Simplilearn",
      "date": "24 December 2026 · Code 11208196",
      "url": "",
      "image": "assets/certificates/simplilearn-ai.jpg",
      "file": "assets/certificates/simplilearn-ai.pdf"
    },
    {
      "name": "HTML for Data Analytics Dashboards",
      "issuer": "Route Up",
      "date": "24 December 2026 · ID RU-2026-D40631",
      "url": "https://routeup.ai/verify/d4063167414fbe2f00dde2ecc14b3d069fccef72bfa4089d6533d61a755f778d",
      "image": "assets/certificates/routeup-html.jpg",
      "file": "assets/certificates/routeup-html.pdf"
    },
    {
      "name": "Certificate of Participation, 3rd Course Project Fair",
      "issuer": "Faculty of Computers and Information Technology, Innovation University",
      "date": "22 December 2026",
      "url": "",
      "image": "assets/certificates/project-fair.jpg",
      "file": "assets/certificates/project-fair.pdf"
    },
    {
      "name": "Introduction to Data Visualization",
      "issuer": "Simplilearn",
      "date": "27 October 2026 · Code 10949656",
      "url": "",
      "image": "assets/certificates/simplilearn-data-visualization.jpg",
      "file": "assets/certificates/simplilearn-data-visualization.pdf"
    },
    {
      "name": "Data Visualization",
      "issuer": "Kaggle",
      "date": "26 October 2026",
      "url": "",
      "image": "assets/certificates/kaggle-data-visualization.jpg",
      "file": "assets/certificates/kaggle-data-visualization.png"
    },
    {
      "name": "Certificate of Achievement: partnerships and external communication",
      "issuer": "Google Developer Groups On Campus, Innovation University",
      "date": "17 October 2026",
      "url": "",
      "image": "assets/certificates/gdg-achievement.jpg",
      "file": "assets/certificates/gdg-achievement.pdf"
    },
    {
      "name": "Volunteering Appreciation, Annual Closing Ceremony",
      "issuer": "Volunteer Management, Innovation University",
      "date": "27 September 2026",
      "url": "",
      "image": "assets/certificates/volunteer-management.jpg",
      "file": "assets/certificates/volunteer-management.pdf"
    },
    {
      "name": "Computer Vision",
      "issuer": "Kaggle",
      "date": "23 September 2026",
      "url": "",
      "image": "assets/certificates/kaggle-computer-vision.jpg",
      "file": "assets/certificates/kaggle-computer-vision.png"
    },
    {
      "name": "Intro to Deep Learning",
      "issuer": "Kaggle",
      "date": "22 September 2026",
      "url": "",
      "image": "assets/certificates/kaggle-deep-learning.jpg",
      "file": "assets/certificates/kaggle-deep-learning.png"
    },
    {
      "name": "AI and Machine Learning Foundations, Level 1",
      "issuer": "Information Technology Institute (ITI)",
      "date": "2 – 22 September 2026 · 90 hours",
      "url": "",
      "image": "assets/certificates/iti-ai-ml-level-1.jpg",
      "file": "assets/certificates/iti-ai-ml-level-1.pdf"
    },
    {
      "name": "Introduction to SQL",
      "issuer": "DataCamp",
      "date": "5 March 2026 · 2 hours · #46,062,858",
      "url": "",
      "image": "assets/certificates/datacamp-intro-sql.jpg",
      "file": "assets/certificates/datacamp-intro-sql.pdf"
    },
    {
      "name": "Supervised Learning with scikit-learn",
      "issuer": "DataCamp",
      "date": "13 February 2026 · 4 hours · #45,889,682",
      "url": "",
      "image": "assets/certificates/datacamp-supervised-learning.jpg",
      "file": "assets/certificates/datacamp-supervised-learning.pdf"
    },
    {
      "name": "Certificate of Excellence: 7th Place, Second Level",
      "issuer": "Faculty of Computers and Information Technology, Innovation University",
      "date": "Academic Year 2025–2026",
      "url": "",
      "image": "assets/certificates/excellence-7th-place.jpg",
      "file": "assets/certificates/excellence-7th-place.pdf"
    },
    {
      "name": "Certificate of Appreciation, TEP 2026",
      "issuer": "IEEE Student Branch, Innovation University",
      "date": "2026",
      "url": "",
      "image": "assets/certificates/ieee-tep-appreciation.jpg",
      "file": "assets/certificates/ieee-tep-appreciation.pdf"
    },
    {
      "name": "How to Prepare for a Career at Google (session)",
      "issuer": "GDG on Campus, Innovation University",
      "date": "",
      "url": "",
      "image": "assets/certificates/gdgoc-session.jpg",
      "file": "assets/certificates/gdgoc-session.pdf"
    },
    {
      "name": "Certificate of Appreciation",
      "issuer": "IEEE Student Branch, Innovation University, with MSI",
      "date": "",
      "url": "",
      "image": "assets/certificates/ieee-msi-appreciation.jpg",
      "file": "assets/certificates/ieee-msi-appreciation.pdf"
    },
    {
      "name": "Certificate of Participation, First Student Forum",
      "issuer": "Innovation University",
      "date": "",
      "url": ""
    }
  ],

  experience: [
    {
      "type": "activity",
      "title": "PR Head",
      "org": "IEEE Innovation University Student Branch",
      "place": "Innovation University",
      "when": "",
      "text": "PR Head and Executive Committee Member. Received a Certificate of Appreciation for leadership, dedication and contribution to the organization, promotion and execution of a Bootcamp and Competition."
    },
    {
      "type": "activity",
      "title": "Public Relations Committee Member",
      "org": "Youth Union \"YLY\", Ministry of Youth and Sports",
      "place": "",
      "when": "2025 – 2026 Season",
      "text": "Participated in planning and promoting Youth Union activities, and received recognition for distinguished efforts."
    },
    {
      "type": "education",
      "title": "B.Sc. in Computer Science (Artificial Intelligence)",
      "org": "Faculty of Computers and Information, Innovation University",
      "place": "",
      "when": "Third year · Expected 2028",
      "text": "Relevant coursework: Artificial Intelligence, Database Fundamentals, Programming (Python, C++), SQL."
    }
  ],

  /* ---- articles: set url to link out, or write the text in body ---- */
  articles: [
    { title: "[Article title]", summary: "[One or two sentences on what the reader will learn.]", date: "[Publication date]", url: "", body: "[Write the article here, or set url to link to where it is published.]" },
    { title: "[Article title]", summary: "[One or two sentences on what the reader will learn.]", date: "[Publication date]", url: "", body: "[Write the article here, or set url to link to where it is published.]" },
    { title: "[Article title]", summary: "[One or two sentences on what the reader will learn.]", date: "[Publication date]", url: "", body: "[Write the article here, or set url to link to where it is published.]" }
  ],

  ticker: ["Learning Every Day", "Exploring AI", "Staying Curious", "Backend Development"]
};
