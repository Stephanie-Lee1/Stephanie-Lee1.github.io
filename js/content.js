/* ==========================================================
   EDIT THIS FILE TO CHANGE THE SITE'S TEXT.
   Everything on the page is generated from the data below.
   ========================================================== */

window.PORTFOLIO = {
  name: "Stephanie Lee",
  title: "Mechanical & Robotics Engineering · WPI ’27",
  tagline:
    "I design robotic mechanisms for aerospace and medical applications, taking them from CAD and FEA through fabrication and testing.",
  location: "Bay Area, CA",
  email: "stephanieshinfanglee@gmail.com",
  resume: "assets/Stephanie_Lee_Resume.pdf",
  headshot: "assets/headshot.jpg",
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/stephanie-lee-5aa43429a/" },
    { label: "YouTube demos", url: "https://www.youtube.com/channel/UCxZn2MdALNB7seroPwPm4Qw" }
  ],

  about: {
    paragraphs: [
      "I am a senior at Worcester Polytechnic Institute pursuing a B.S. in Mechanical Engineering and Robotics Engineering. My work centers on the mechanical design of robotic systems, and I am especially interested in how multiple robots can collaborate to accomplish tasks that no single machine could complete alone.",
      "My research and project experience has drawn me toward aerospace and medical robotics. At NASA Ames Research Center, I designed modular power distribution hardware for robots that autonomously assemble lunar surface infrastructure, and I am the first author of a paper on this work accepted to the IEEE Aerospace Conference. For my Major Qualifying Project, I am designing a robotic manipulator that positions an optical imaging probe for early melanoma detection, in partnership with the University of California, Irvine.",
      "I intend to pursue graduate research in robotic mechanical design: building hardware that is precise, safe, and reliable enough to work alongside people and other robots in demanding environments."
    ],
    interests: [
      "Robotic mechanical design",
      "Multi-robot collaboration",
      "Space robotics",
      "Medical robotics",
      "Manipulator design"
    ]
  },

  /* ---------- CURRENT PROJECTS (shown as large featured cards) ---------- */
  current: [
    {
      title: "Robot-Assisted Imaging of Skin Diseases",
      status: "Major Qualifying Project",
      dates: "Aug 2025 – Present",
      org: "WPI in partnership with the University of California, Irvine · Advised by Prof. Haichong Zhang and Prof. Yihao Zheng",
      image: "assets/mqp-gantry-cad.jpg",
      imageAlt: "CAD model of a gantry-style manipulator holding an imaging probe inside a rectangular frame",
      caption: "Early CAD concept of the gantry manipulator and probe mount.",
      paragraphs: [
        "Researchers at UC Irvine are developing FLAME (Fast Large Area Multiphoton Exoscope), a high-resolution optical imaging system for melanoma diagnosis. The probe has a small field of view and is currently positioned by hand on a manual arm, which is slow and depends on the operator's skill.",
        "Our six-person team is building a robotic system that finds a ring marker placed around a spot of interest on a patient's forearm and automatically aligns the probe over it. The project has three parts: a custom manipulator, an RGB-D vision pipeline that localizes the marker in 3D, and a simulation of the full workflow."
      ],
      contributions: [
        "Designing the hardware: a gantry-based 4-DoF manipulator in Onshape that supports the ~7 kg FLAME probe and reaches targets anywhere on a human forearm.",
        "Chose a gantry over serial, SCARA, and parallel designs for its payload capacity and rigidity, and specified a non-backdrivable vertical axis so the probe cannot drop on the patient if power is lost.",
        "Engineered overhead and angled approaches to the target while keeping the probe stable enough for high-quality imaging.",
        "Validated structural integrity and positional stability under payload with FEA.",
        "Built a simulation of the robot, human arm, and ring marker to test the full pipeline before deployment.",
        "Authored the proposal's hardware methodology, hardware deliverables, and risk analysis, including layered safety measures (torque and velocity limits, compliant coverings, and a dead-man switch)."
      ],
      tags: ["Medical robotics", "Gantry manipulator", "Onshape", "FEA", "Simulation"],
      links: []
    },
    {
      title: "First-Author Paper: Modular Power Distribution for Autonomous Lunar Construction",
      status: "Accepted · IEEE Aerospace Conference",
      dates: "2026 – Present",
      org: "Based on my internship at NASA Ames Research Center, ARMADAS project",
      image: "",
      paragraphs: [
        "NASA's ARMADAS project develops robots that autonomously assemble infrastructure on the lunar surface. Those structures need a way to carry power between generators and loads, so during my internship I led the power management and distribution (PMAD) network effort. I am now the first author of a paper on this work, which has been accepted to the IEEE Aerospace Conference."
      ],
      contributions: [
        "Designed modular electromechanical PMAD units in SolidWorks and manufactured 4+ units for the ARMADAS network.",
        "Demonstrated generator-to-load power transfer through the PMAD network at 95% efficiency.",
        "Developed a reliability model that predicts the performance and failure probability of modular PMAD networks with 88% accuracy."
      ],
      tags: ["Space robotics", "Modular systems", "SolidWorks", "Reliability modeling"],
      links: []
    }
  ],

  /* ---------- PAST PROJECTS ----------
     tags: used for the filter buttons (generated automatically). */
  projects: [
    {
      title: "Autonomous Palletizing Workcell",
      year: "2025",
      role: "RBE 4815 Industrial Robotics · team of 4",
      summary:
        "A multi-robot cell in which two UR5e arms and a FANUC M-1iA, coordinated by a PLC over Modbus TCP, move randomly placed cubes onto conveyors, pair them, and palletize them with no human intervention.",
      highlights: [
        "Integrated 3 robots, conveyors, EOAT, a PLC, and a SICK PLOC2D vision system for continuous \"run-forever\" operation",
        "Set robot base placements and shared work zones through reach, singularity, and collision studies",
        "Supported event-driven PLC logic that synchronizes robot motion, conveyor indexing, and interlocks",
        "Achieved 100% block transfer with vision-guided paired picking"
      ],
      tags: ["Industrial automation", "Manipulators"],
      tools: ["Multi-robot", "UR5e", "FANUC", "PLC", "Modbus TCP", "Machine vision"],
      image: "https://img.youtube.com/vi/sUMbV3gleSE/hqdefault.jpg",
      imageAlt: "Video thumbnail of the palletizing workcell in operation",
      links: [
        { label: "Demo video", url: "https://youtu.be/sUMbV3gleSE" },
        { label: "Report (PDF)", url: "assets/RBE4815_Palletizing_Workcell_Report.pdf" }
      ]
    },
    {
      title: "Pick-and-Place Color Sorting Robot",
      year: "2025",
      role: "Manipulator design & control",
      summary:
        "A 4-DoF manipulator that uses a calibrated camera to locate colored objects and sort them, designed for mechanical precision and dynamic stability.",
      highlights: [
        "Derived Denavit–Hartenberg forward and inverse kinematics and used Jacobian analysis to avoid singularities",
        "Generated cubic and quintic joint-space trajectories for smooth velocity and acceleration",
        "Calibrated camera intrinsics and extrinsics for 95% detection accuracy",
        "94% grasp success and sub-centimeter placement accuracy over 30+ trials"
      ],
      tags: ["Manipulators"],
      tools: ["Kinematics", "Trajectory planning", "Computer vision"],
      image: "",
      links: [{ label: "Videos", url: "https://www.youtube.com/channel/UCxZn2MdALNB7seroPwPm4Qw" }]
    },
    {
      title: "Autonomous SLAM Robot",
      year: "",
      role: "RBE 3002 · team of 3",
      summary:
        "A TurtleBot3 that explores an unknown maze on its own with LiDAR, builds a map, returns to its start, and localizes itself in the finished map.",
      highlights: [
        "Mapped the entire maze in about 220 seconds with no collisions or human intervention",
        "Custom frontier detection ranked by distance, heading, navigation risk, and unexplored area",
        "Custom A* planner on a dilated C-space with a risk map that keeps the robot away from walls",
        "Localized with AMCL in less than one full turn"
      ],
      tags: ["Mobile robots"],
      tools: ["ROS 2", "SLAM", "AMCL", "A*", "Gazebo", "RViz"],
      image: "assets/slam-map.jpg",
      imageAlt: "RViz view of the occupancy map, planned path, and frontiers in the maze",
      links: [
        { label: "Report (PDF)", url: "assets/RBE3002_Autonomous_SLAM_Report.pdf" },
        { label: "Videos", url: "https://www.youtube.com/channel/UCxZn2MdALNB7seroPwPm4Qw" }
      ]
    },
    {
      title: "Microbial Grease Management in Bangkok's Food Districts",
      year: "2026",
      role: "Interactive Qualifying Project · Bangkok, Thailand",
      summary:
        "Partnered with SCG Chemicals and Chulalongkorn University to study fats, oils, and grease (FOG) compliance in restaurants and field-test a new microbial treatment in real kitchens.",
      highlights: [
        "Interviewed 13 restaurants and ran a 3-week product trial with 7 of them",
        "Measured baseline grease accumulation and gathered user feedback during testing",
        "Recommended changes to improve usability, community awareness, and long-term adoption"
      ],
      tags: ["Fieldwork"],
      tools: ["Field testing", "Interviews", "International team"],
      image: "assets/iqp-bangkok.jpg",
      imageAlt: "Project poster with photos of the WPI and Chulalongkorn team presenting in Bangkok",
      links: [{ label: "Paper (PDF)", url: "assets/IQP_FOG_Management_Bangkok.pdf" }]
    },
    {
      title: "Autonomous Navigation Robot",
      year: "2025",
      role: "Sensing, localization & navigation",
      summary:
        "A mobile robot that navigates a grid, adapts to inclines, avoids obstacles, and weighs its payload in real time.",
      highlights: [
        "Odometry-based localization within ±2 cm and ±8° over a 30 cm course",
        "IMU sensor fusion detects inclines and adjusts speed to reduce slip",
        "Load cell with an AD620 instrumentation amplifier weighs the payload to ±3 g",
        "Completed 98% of navigation tasks using IR line following and rangefinders"
      ],
      tags: ["Mobile robots"],
      tools: ["IMU", "Sensor fusion", "Embedded"],
      image: "",
      links: []
    },
    {
      title: "2-DoF Planar Manipulator",
      year: "2025",
      role: "Mechanical design & motor control",
      summary:
        "A five-bar planar pick-and-place robot designed and simulated in SolidWorks and driven with inverse kinematics.",
      highlights: [
        "Optimized linkage geometry to reduce stress and raise payload capacity to 20 g",
        "Synchronized servo, brushed DC, and brushless DC motors with PWM for ±0.8 mm precision",
        "98% placement accuracy in a 2D workspace"
      ],
      tags: ["Manipulators", "Mechanical design"],
      tools: ["SolidWorks", "Arduino", "Inverse kinematics"],
      image: "",
      links: []
    },
    {
      title: "Ford Model T Restoration",
      year: "2022 – 2023",
      role: "Team fabrication",
      summary:
        "Restored a Ford Model T as part of a team, designing and fabricating mechanical systems including bodywork, suspension, engine, cooling, and steering.",
      highlights: [
        "Led custom manufacturing of parts from scrap metal to match original geometry",
        "Used a drill press, welder, bandsaw, and plasma cutter with both conventional and improvised techniques"
      ],
      tags: ["Mechanical design"],
      tools: ["Fabrication", "Welding", "Machining"],
      image: "",
      links: []
    }
  ],

  /* ---------- EXPERIENCE ---------- */
  experience: [
    {
      role: "Robotic Engineering Intern",
      org: "NASA Ames Research Center",
      location: "Moffett Field, CA",
      start: "May 2026",
      end: "Aug 2026",
      bullets: [
        "Led the power management and distribution (PMAD) network initiative for autonomous robotic construction of lunar surface infrastructure on the ARMADAS project.",
        "Designed modular electromechanical PMAD units in SolidWorks and manufactured 4+ units; demonstrated generator-to-load power transfer at 95% efficiency.",
        "Developed a reliability model that predicts the performance and failure probability of modular PMAD networks with 88% accuracy.",
        "Engineered 4 robotic assembly operational plans for the StarShade project."
      ]
    },
    {
      role: "Technician Assistant Intern",
      org: "Jack Frost Auto Museum",
      location: "Washington, MI",
      start: "Jun 2025",
      end: "Jun 2025",
      bullets: [
        "Designed and fabricated custom automotive components to replace missing or damaged parts for full-scale vehicle restorations.",
        "Manufactured precision parts by cutting, grinding, welding, shaping, and bonding, working with a team of 10+ restoration specialists."
      ]
    },
    {
      role: "Secretary",
      org: "IEEE WPI Student Chapter",
      location: "Worcester, MA",
      start: "Feb 2025",
      end: "Mar 2026",
      bullets: [
        "Coordinated communications with members, faculty, and industry partners, and kept executive board meeting minutes.",
        "Wrote weekly technical newsletters that increased member engagement by 30%."
      ]
    },
    {
      role: "Site Director",
      org: "Integem",
      location: "Palo Alto, CA",
      start: "Summer 2024",
      end: "Summer 2025",
      bullets: [
        "Led a team of instructors in a robotics education program serving over 550 students.",
        "Taught robot assembly, mechanical systems, wiring, and Python, and troubleshot 100+ student robotics projects."
      ]
    }
  ],

  education: [
    {
      degree: "B.S. Mechanical Engineering and B.S. Robotics Engineering",
      school: "Worcester Polytechnic Institute",
      years: "Expected May 2027",
      note: "GPA 3.83/4.0. Coursework: Modeling and Analysis of Mechatronic Systems, Industrial Robotics, Manipulation in Robotics, Mechanical Applications in Robotics, Statics, Dynamics"
    }
  ],

  /* ---------- SKILLS ---------- */
  skills: {
    "Design & analysis": ["SolidWorks", "Onshape", "Finite element analysis (FEA)", "MATLAB", "Reliability modeling"],
    "Robotics": ["Kinematics (DH, Jacobians)", "Trajectory planning", "ROS 2, SLAM, AMCL", "Camera calibration & vision", "UR5e and FANUC programming"],
    "Controls & electronics": ["PLC programming (Modbus TCP)", "Arduino", "Motor control (PWM)", "Sensors & sensor fusion", "Soldering"],
    "Fabrication": ["3D printing", "CNC & laser cutting", "Welding & plasma cutting", "Drill press, bandsaw, belt sander"]
  },

  contactText:
    "I am applying to graduate programs and am always glad to talk about robotic mechanical design, research opportunities, or any of the projects above."
};
