/**
 * ============================================================
 * ANKIT KUMAR — PORTFOLIO CONTENT CONFIG
 * ============================================================
 * Edit ANY text in this file to update your portfolio website.
 * Save the file and refresh index.html in your browser to see
 * your changes.
 *
 * Tips:
 * - Keep text inside quotation marks ("...").
 * - Do not add fake grades, awards, internships, or certifications.
 * - Replace empty strings ("") in `contact.links` when you are
 *   ready to publish your real email or GitHub link.
 */

window.PORTFOLIO_DATA = {
  meta: {
    pageTitle: "Ankit Kumar — Computer Science Student Portfolio",
    brandLabel: "ANKIT KUMAR · PORTFOLIO",
    copyrightName: "Ankit Kumar",
    footerNote: "Built as an editable student portfolio · KLE Technological University"
  },

  hero: {
    eyebrow: "ANKIT KUMAR · PORTFOLIO",
    greeting: "Hello, I'm Ankit.",
    role: "Computer Science Student",
    tagline: "Building projects, solving problems and exploring technology.",
    primaryCta: {
      label: "Explore My Work",
      href: "#projects"
    },
    secondaryCta: {
      label: "About Me",
      href: "#about"
    },
    // Subtle quick-reference badges shown on the hero card (keep factual only)
    quickFacts: [
      { label: "Year", value: "2nd Year B.E." },
      { label: "Department", value: "CSE" },
      { label: "Division", value: "F" },
      { label: "Current Project", value: "CampusCare" }
    ]
  },

  about: {
    eyebrow: "About Me",
    heading: "A curious student learning by building.",
    paragraphs: [
      "I am Ankit Kumar, a second-year Computer Science and Engineering student at KLE Technological University. I enjoy understanding how software works behind the scenes and turning everyday problems into practical web applications.",
      "Right now, I am focused on strengthening my core fundamentals in programming, problem solving, and modern web development. I learn best by building hands-on projects, experimenting with new tools, and gradually improving my code with every iteration.",
      "Outside of coursework, I enjoy exploring video editing and photography—focusing on clean visual storytelling, color grading, and framing to create engaging content."
    ],
    // Used in the selected #AFDDE5 Academic Information card
    academicTitle: "Academic Information",
    academicSubtitle: "Consistent student profile details",
    academicDetails: [
      { label: "Full Name", value: "Ankit Kumar" },
      { label: "USN", value: "01FE25BCS386" },
      { label: "Roll Number", value: "631" },
      { label: "Division", value: "F" },
      { label: "Department", value: "Computer Science and Engineering" },
      { label: "Institution", value: "KLE Technological University" },
      { label: "Year of Study", value: "Second Year (Undergraduate)" }
    ]
  },

  interests: {
    eyebrow: "Technical Interests",
    heading: "Areas I enjoy exploring.",
    subtitle: "Topics that keep me curious as I grow through my Computer Science degree.",
    items: [
      {
        title: "Web Development",
        description: "Designing clean, responsive, and user-friendly interfaces that work smoothly across devices.",
        highlight: false
      },
      {
        title: "Problem Solving & DSA",
        description: "Practicing structured thinking, breaking problems down logically, and improving code efficiency.",
        highlight: false
      },
      {
        title: "Software Engineering Basics",
        description: "Writing readable, maintainable code and learning how real-world projects are organized.",
        highlight: false
      }
    ]
  },

  skills: {
    eyebrow: "Skills & Technologies",
    heading: "What I am learning and using.",
    subtitle: "Update these lists anytime as you pick up new languages, frameworks, and tools.",
    groups: [
      {
        id: "programming",
        title: "Programming Skills",
        description: "Core languages and foundational programming concepts from coursework and practice.",
        items: ["C", "C++", "Python", "JavaScript"]
      },
      {
        id: "web",
        title: "Web Development Skills",
        description: "Front-end building blocks for creating structured, accessible web pages.",
        items: ["HTML5", "CSS3", "Responsive Layouts", "Flexbox & Grid", "DOM Manipulation", "Basic Form Handling"]
      },
      {
        id: "tools",
        title: "Tools & Technologies",
        description: "Everyday tools I use to write, test, organize, and track my code.",
        items: ["VS Code", "Git", "GitHub", "Command Line / Terminal"]
      }
    ]
  },

  projects: {
    eyebrow: "Current Project",
    heading: "Featured Work",
    subtitle: "Focused on hands-on learning through a practical, ongoing student project.",
    featured: {
      badge: "In Development · Student Project",
      title: "CampusCare",
      tagline: "Smart Campus Issue Tracker",
      summary: "CampusCare is an ongoing web project designed to help students report campus maintenance or facility issues—such as broken lights, water dispensers, or classroom equipment—in one clear place instead of relying on scattered messages.",
      problem: "Everyday campus issues often go unreported or take longer to track when there is no simple, structured way to submit details and check progress.",
      approach: "I am building CampusCare step by step to practice clean UI design, structured data handling, form validation, and clear issue status workflows.",
      plannedFeatures: [
        "Simple issue submission form with category and location fields",
        "Status tracking flow (Submitted, In Progress, Resolved)",
        "Clean dashboard view for browsing and filtering reported issues",
        "Responsive layout designed for both mobile phones and laptops"
      ],
      focusAreas: ["HTML5", "CSS3", "JavaScript", "UI/UX Design", "Status Workflow Logic"],
      // Displayed inside the selected #AFDDE5 info card next to the project details
      infoCard: {
        title: "Project Snapshot",
        rows: [
          { label: "Status", value: "Currently Building" },
          { label: "Role", value: "Student Developer" },
          { label: "Type", value: "Web Application" },
          { label: "Goal", value: "Practical Campus Utility" }
        ],
        note: "This project is actively evolving as I learn more full-stack concepts. Replace the links below when your repository or live demo is ready."
      },
      links: {
        repoLabel: "Source Code (Coming Soon)",
        repoUrl: "",
        demoLabel: "Live Demo (Coming Soon)",
        demoUrl: ""
      }
    }
  },

  learning: {
    eyebrow: "Learning & Career Interests",
    heading: "Where I am headed next.",
    subtitle: "Honest goals focused on steady learning during my undergraduate journey.",
    cards: [
      {
        title: "Current Learning Focus",
        description: "Strengthening JavaScript fundamentals, practicing core Data Structures and Algorithms regularly, and learning how to connect front-end interfaces with backend APIs and databases.",
        selected: true // Uses #AFDDE5 as a selected information card
      },
      {
        title: "Career Interests",
        description: "I am interested in building a career at the intersection of software engineering, cybersecurity, and creative technology—developing secure, reliable systems while continuing to refine my skills in video editing and photography for compelling visual storytelling.",
        selected: false
      },
      {
        title: "How I Approach Learning",
        description: "I prefer starting small, building working prototypes, reading documentation carefully, and refining my projects step by step as my understanding improves.",
        selected: false
      }
    ]
  },

  contact: {
    eyebrow: "Contact",
    heading: "Connect with me.",
    subtitle: "Feel free to reach out for study collaborations, project discussions, or feedback on CampusCare.",
    // Leave a URL or email empty ("") to show a clean placeholder state instead of fake info
    email: "01fe25bcs386@gmail.com",
    github: "https://github.com/01fe25bcs386-jpg",
    note: "You can update your contact details anytime in data/profile.js (or via the Edit Content button below)."
  }
};
