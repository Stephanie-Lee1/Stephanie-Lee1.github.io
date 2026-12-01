/* ==========================================================
   EDIT THIS FILE ONLY.
   Everything on the site is generated from the data below.
   Replace the placeholder text with your own, save, and push.
   ========================================================== */

window.PORTFOLIO = {
  name: "Your Name",
  title: "Mechanical Engineer", // e.g. "Aerospace Engineer", "Mechatronics Engineer"
  tagline:
    "I design, build, and test hardware, from first sketch to working prototype.",
  location: "City, State",
  email: "you@example.com",
  resume: "assets/resume.pdf", // put your PDF in /assets, or set to "" to hide the button
  links: [
    { label: "GitHub", url: "https://github.com/your-username" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/your-username" }
  ],

  about: {
    paragraphs: [
      "Write 2–3 short paragraphs here. Who are you, what kind of problems do you like to solve, and what are you looking for next?",
      "Mention how you work: hands-on prototyping, simulation-driven design, systems thinking, working with teams, and so on."
    ],
    // Shown as chips. Keep these to what you genuinely want to work on.
    interests: [
      "Robotics",
      "Space systems",
      "Design for manufacturing",
      "Embedded systems",
      "Additive manufacturing"
    ]
  },

  /* ---------- PROJECTS ----------
     tags: used for the filter buttons (they are generated automatically).
     image: path in /assets, or "" to show a clean placeholder.
     links: any number of { label, url } (repo, report, CAD, video, paper...).
     highlights: 2–4 short bullets with measurable results where possible. */
  projects: [
    {
      title: "Project One: Short Descriptive Name",
      year: "2025",
      role: "Team lead",
      summary:
        "One or two sentences: the problem, your approach, and the outcome.",
      highlights: [
        "Reduced mass by 18% through topology optimization and FEA validation",
        "Built and tested 3 prototype iterations in 6 weeks"
      ],
      tags: ["Mechanical", "CAD", "FEA"],
      tools: ["SolidWorks", "ANSYS", "Python"],
      image: "",
      links: [
        { label: "Report (PDF)", url: "#" },
        { label: "Source", url: "#" }
      ]
    },
    {
      title: "Project Two: Short Descriptive Name",
      year: "2024",
      role: "Controls & firmware",
      summary:
        "Describe what you built, what was hard about it, and what you learned.",
      highlights: [
        "Closed-loop control running at 1 kHz on a microcontroller",
        "Reached ±0.5 mm positioning accuracy in testing"
      ],
      tags: ["Electrical", "Controls", "Embedded"],
      tools: ["C/C++", "KiCad", "MATLAB"],
      image: "",
      links: [{ label: "Demo video", url: "#" }]
    },
    {
      title: "Project Three: Short Descriptive Name",
      year: "2023",
      role: "Design engineer",
      summary:
        "Keep summaries tight. Details belong in the linked report or repository.",
      highlights: [
        "Designed for manufacture: reduced part count from 24 to 9",
        "Documented drawings and a tolerance stack-up"
      ],
      tags: ["Mechanical", "DFM", "CAD"],
      tools: ["Fusion 360", "GD&T"],
      image: "",
      links: []
    }
  ],

  /* ---------- EXPERIENCE ---------- */
  experience: [
    {
      role: "Engineering Intern",
      org: "Company or Lab Name",
      location: "City, State",
      start: "Jun 2025",
      end: "Aug 2025",
      bullets: [
        "Start each bullet with a strong verb and end with the result.",
        "Quantify impact: time saved, cost reduced, performance gained.",
        "Name the tools and methods you used."
      ]
    },
    {
      role: "Undergraduate Research Assistant",
      org: "University Lab Name",
      location: "City, State",
      start: "Jan 2024",
      end: "May 2025",
      bullets: [
        "Describe the research question and your contribution.",
        "Mention any publication, poster, or presentation."
      ]
    }
  ],

  education: [
    {
      degree: "B.S. Mechanical Engineering",
      school: "University Name",
      years: "2021 – 2025",
      note: "GPA, honors, relevant coursework (optional)"
    }
  ],

  /* ---------- SKILLS ---------- */
  skills: {
    "Design & CAD": ["SolidWorks", "Fusion 360", "GD&T"],
    "Analysis": ["ANSYS", "MATLAB / Simulink", "Python (NumPy, SciPy)"],
    "Electronics & Embedded": ["C/C++", "KiCad", "Arduino / STM32"],
    "Fabrication": ["3D printing", "Machining", "Soldering"]
  }
};
