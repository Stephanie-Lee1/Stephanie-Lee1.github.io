/* ==========================================================
   EDIT THIS FILE TO CHANGE THE SITE'S TEXT.
   Every page (home, about, and each project page) is built
   from the data below.
   ========================================================== */

window.PORTFOLIO = {
  name: "Stephanie Lee",
  title: "Mechanical & Robotics Engineering · WPI ’27",
  tagline:
    "I design mechanical systems with an interest in robotic mechanisms for aerospace and medical applications, taking them from CAD and FEA through fabrication and testing.",
  location: "Bay Area, CA",
  email: "stephanieshinfanglee@gmail.com",
  resume: "assets/Stephanie_Lee_Resume.pdf",
  headshot: "assets/headshot.jpg",
  links: [
    { label: "LinkedIn", display: "stephanie-lee-5aa43429a", url: "https://www.linkedin.com/in/stephanie-lee-5aa43429a/" },
    { label: "YouTube", display: "@StephanieLee-w2e", url: "https://www.youtube.com/channel/UCxZn2MdALNB7seroPwPm4Qw" }
  ],

  about: {
    // The first two paragraphs are shown on the home page; all of them on the About page.
    paragraphs: [
      "I am a senior at Worcester Polytechnic Institute pursuing a B.S. in Mechanical Engineering and Robotics Engineering. My work centers on the mechanical design of robotic systems, and I am especially interested in how multiple robots can collaborate to accomplish tasks that no single machine could complete alone.",
      "My research and project experience has drawn me toward aerospace and medical robotics. At NASA Ames Research Center, I designed modular power distribution hardware for robots that autonomously assemble lunar surface infrastructure, and I am the first author of a paper on this work accepted to the IEEE Aerospace Conference. For my Major Qualifying Project, I am designing a robotic manipulator that positions an optical imaging probe for early melanoma detection, in partnership with the University of California, Irvine.",
      "I intend to pursue graduate research in robotic mechanical design: building hardware that is precise, safe, and reliable enough to work alongside people and other robots in demanding environments."
    ],
    interests: [
      "Robotic Mechanical Design",
      "Multi-Robot Collaboration",
      "Space Robotics",
      "Medical Robotics",
      "Manipulator Design"
    ]
  },

  /* ---------- PROJECTS ----------
     Each project gets its own page at project.html?p=<id>.
     current: true   → listed under "Current Projects" on the home page
     summary         → 2–3 sentences, shown on the home page card
     aspects         → "Key Aspects" (application, software, core products)
     description     → the longer explanation on the project page
     documents       → listed as "Report (PDF)" etc. on the project page
     videos          → labelled "Presentation", "Demo", or "Demos" */
  projects: [
    {
      id: "skin-imaging-mqp",
      current: true,
      title: "Robot-Assisted Imaging Of Skin Diseases",
      category: "Major Qualifying Project",
      dates: "2026 – Present",
      people: ["Nathanael Chao", "Daniel Gomes", "Stephanie Lee", "Theodore Mah", "Nandana Nair", "Ashley Reyes"],
      advisors: ["Prof. Haichong Zhang", "Prof. Yihao Zheng", "Xihan Ma"],
      contributors: ["Worcester Polytechnic Institute", "University of California, Irvine"],
      summary:
        "A robotic system that automatically positions a multiphoton imaging probe over suspicious spots on a patient's forearm for early melanoma detection. I am designing the gantry-based manipulator that carries the 7 kg probe.",
      aspects: {
        application: "Medical imaging · melanoma detection",
        software: ["Onshape", "FEA", "Robot simulation"],
        products: ["4-DoF gantry manipulator", "FLAME imaging probe", "RGB-D camera"]
      },
      image: "assets/mqp-gantry-cad.jpg",
      imageAlt: "Onshape CAD model of the gantry manipulator: an aluminum extrusion frame with X, Y, and vertical linear axes carrying the FLAME imaging probe",
      imageFit: "contain",
      description: [
        "Researchers at UC Irvine are developing FLAME (Fast Large Area Multiphoton Exoscope), a high-resolution optical imaging system for melanoma diagnosis. The probe has a small field of view and is currently positioned by hand on a manual arm, which is slow and depends on the operator's skill.",
        "Our team is building a robotic system that finds a ring marker placed around a spot of interest on a patient's forearm and automatically aligns the probe over it. The project has three parts: a custom manipulator, an RGB-D vision pipeline that localizes the marker in 3D, and a simulation of the full workflow used to test the pipeline before physical deployment.",
        "For the hardware, we compared serial, SCARA, parallel, and gantry designs. A gantry offers the payload capacity and rigidity needed to hold the probe steady, and it avoids the long lever arms and weak joints of a SCARA arm. The vertical axis uses non-backdrivable actuation so the probe cannot fall onto the patient if power is lost, and the system adds layered safety measures: torque and velocity limits that trigger a protective stop, compliant coverings, and an operator dead-man switch."
      ],
      contributions: [
        "Designing a gantry-based 4-DoF manipulator in Onshape that supports the ~7 kg FLAME probe and reaches targets anywhere on a human forearm.",
        "Engineering overhead and angled approaches to the target while keeping the probe stable enough for high-quality imaging.",
        "Validating structural integrity and positional stability under payload with FEA.",
        "Building a simulation of the robot, human arm, and ring marker to test the full pipeline before deployment.",
        "Authored the proposal's hardware methodology, hardware deliverables, and risk analysis."
      ],
      tags: ["Research", "Medical Robotics", "Mechanical Design"],
      documents: [],
      videos: []
    },
    {
      id: "nasa-pmad-paper",
      current: true,
      title: "Modular Power Distribution For Autonomous Lunar Construction",
      category: "Research · NASA Ames Research Center",
      dates: "2026 – Present",
      people: ["Stephanie Lee", "James Gloyd", "Olivia Formoso", "Kenneth Cheung"],
      contributors: ["NASA Ames Research Center · ARMADAS project"],
      summary:
        "A modular power management and distribution (PMAD) network that lets robots building lunar surface infrastructure route power from generators to loads. Prototype units transferred power at 95% efficiency, and the work has been accepted as a paper to the IEEE Aerospace Conference.",
      aspects: {
        application: "Space robotics · lunar surface construction",
        software: ["SolidWorks", "Reliability modeling"],
        products: ["Modular PMAD units", "ARMADAS robotic assembly system"]
      },
      image: "",
      description: [
        "NASA's ARMADAS (Automated Reconfigurable Mission Adaptive Digital Assembly Systems) project develops robots that autonomously assemble structures from modular building blocks, with the goal of constructing infrastructure on the lunar surface. Once those structures are built, they also need to carry power: generators and the equipment that uses power will sit at different points, and the network between them has to be assembled by robots rather than wired by hand.",
        "This project develops a modular PMAD network for that purpose. Electromechanical PMAD units are designed to integrate with the robotically assembled structure, so power connections are made as the structure is built. Prototype units were manufactured and connected into a network to demonstrate power transfer from a generator to a load.",
        "Because a structure may contain many units and many connections, the project also models network reliability: how performance and the probability of failure change as modular networks grow. The work has been accepted as a paper to the IEEE Aerospace Conference."
      ],
      contributions: [
        "Led the PMAD network initiative during my internship at NASA Ames.",
        "Designed modular electromechanical PMAD units in SolidWorks and manufactured 4+ units for the ARMADAS network.",
        "Demonstrated generator-to-load power transfer through the PMAD network at 95% efficiency.",
        "Developed a reliability model that predicts the performance and failure probability of modular PMAD networks with 88% accuracy.",
        "First author of the accepted IEEE Aerospace Conference paper."
      ],
      tags: ["Research", "Space Robotics", "Mechanical Design"],
      documents: [],
      videos: []
    },
    {
      id: "palletizing-workcell",
      title: "Autonomous Palletizing Workcell",
      category: "Industrial Automation",
      dates: "2025",
      team: "4 team members",
      contributors: ["Worcester Polytechnic Institute"],
      summary:
        "A multi-robot workcell in which two UR5e arms and a FANUC M-1iA, coordinated by a PLC, move randomly placed cubes onto conveyors, pair them, and stack them onto a pallet. The cell ran continuously with no human intervention and transferred 100% of blocks.",
      aspects: {
        application: "Industrial automation · palletizing",
        software: ["UR teach pendant", "FANUC programming", "Arduino PLC IDE (Structured Text)", "Modbus TCP"],
        products: ["2× UR5e", "FANUC M-1iA", "Arduino Opta PLC", "SICK PLOC2D vision", "Conveyors"]
      },
      image: "assets/palletizing-workcell.jpg",
      imageAlt: "UR5e collaborative arm with a gripper above white cubes on a fixture plate, next to a conveyor belt",
      description: [
        "In industry, robots rarely work alone: several machines run in a line, and each one's behavior depends on the others. The goal of this project was to integrate two UR5e collaborative arms, a FANUC M-1iA delta robot, two conveyors, and a vision system into a single cell that relocates and palletizes cubes with no operator input.",
        "The first UR5e uses a SICK PLOC2D camera to find cubes scattered on a table and places them on a conveyor. The second UR5e picks cubes in pairs with a custom gripper, pausing the conveyor when it is not ready so no block falls off, and loads them into a feeder chute. The FANUC M-1iA then palletizes them in a 2×2×2 pattern. An Arduino Opta PLC coordinates the whole cell over Modbus TCP, using event-driven counters with rising-edge detection to track cubes in the feeder and on the pallet, and a RUN/STOP state machine that halts the cell when a pallet is complete until the operator clears it.",
        "The main challenges were timing and cycle-time mismatches between robots, which we resolved through tuning and PLC logic. The report identifies blend radii in the UR5e motion and a streamlined PLC protocol as the next improvements."
      ],
      results: [
        "Integrated 3 robots, conveyors, end-of-arm tooling, a PLC, and a vision system for continuous \"run-forever\" operation.",
        "Set robot base placements and shared work zones through reach, singularity, and collision studies.",
        "Achieved 100% block transfer with vision-guided paired picking."
      ],
      tags: ["Industrial Automation"],
      documents: [{ label: "Report (PDF)", url: "assets/RBE4815_Palletizing_Workcell_Report.pdf" }],
      videos: [{ label: "Demos", url: "https://www.youtube.com/playlist?list=PLR45yGY2--0iYRzwZTBhMCG0XQahkjKJ0" }]
    },
    {
      id: "color-sorting-robot",
      title: "Pick-And-Place Color Sorting Robot",
      category: "Manipulator Design & Control",
      dates: "2025",
      team: "3 team members",
      contributors: ["Worcester Polytechnic Institute"],
      summary:
        "A 4-DoF manipulator that uses a calibrated camera to find colored balls and sort them. It reached 94% grasp success with sub-centimeter placement accuracy over 30+ trials.",
      aspects: {
        application: "Vision-guided pick-and-place",
        software: [], // TODO: add the software used (e.g. MATLAB) once confirmed
        products: ["4-DoF manipulator", "Camera", "Gripper"]
      },
      image: "assets/color-sorting-robot.jpg",
      imageAlt: "Black 4-DoF robot arm reaching toward colored balls on a checkerboard workspace",
      description: [
        "This project focused on building a manipulator with the mechanical precision and dynamic stability needed for reliable pick-and-place. The arm's motion is modeled with Denavit–Hartenberg forward and inverse kinematics, and Jacobian analysis keeps the arm away from singular configurations during operation.",
        "To move smoothly, the arm follows cubic and quintic joint-space trajectories that keep velocity and acceleration continuous. A camera calibrated for its intrinsic and extrinsic parameters locates the colored balls on the workspace and guides the end-effector to each one."
      ],
      results: [
        "95% object detection accuracy with calibrated vision localization.",
        "94% grasp success and sub-centimeter placement accuracy over 30+ physical trials."
      ],
      tags: ["Industrial Automation"],
      documents: [],
      videos: [{ label: "Demos", url: "https://www.youtube.com/playlist?list=PLGBuovZhavkY" }]
    },
    {
      id: "navigation-slam-robot",
      title: "Autonomous Navigation & SLAM Robot",
      category: "Mobile Robotics",
      dates: "2026",
      team: "3 team members",
      contributors: ["Worcester Polytechnic Institute"],
      summary:
        "A TurtleBot3 that explores an unknown maze on its own with LiDAR, builds a map, returns to its start, and localizes itself in the finished map. It mapped the full maze in about 220 seconds with no collisions or human input.",
      aspects: {
        application: "Autonomous navigation & mapping",
        software: ["ROS 2", "nav2 (SLAM, AMCL)", "RViz", "Gazebo"],
        products: ["TurtleBot3", "LiDAR"]
      },
      image: "assets/navigation-slam.jpg",
      imageAlt: "Laptop showing the robot's completed occupancy map of the maze in RViz, next to the TurtleBot3 on the lab table",
      gallery: [
        { src: "assets/slam-gallery-1.jpg", alt: "RViz showing the completed maze map with the planned path back to the start" },
        { src: "assets/slam-gallery-2.jpg", alt: "Gazebo simulation beside the RViz map during testing" },
        { src: "assets/slam-gallery-3.jpg", alt: "TurtleBot3 in the maze while the laptop shows the map being built" },
        { src: "assets/slam-gallery-4.jpg", alt: "RViz map partway through exploration, with frontiers highlighted" }
      ],
      description: [
        "Autonomous navigation is a foundation for robots in warehouses, search and rescue, and planetary exploration, where they must work in unknown environments without constant human help. At its center is SLAM (simultaneous localization and mapping), which lets a robot build a map of its surroundings while estimating its own position within it.",
        "On a TurtleBot3 running ROS 2, the robot explores an unknown maze with LiDAR-based SLAM. A custom node finds frontiers, the boundaries between explored and unexplored space, and ranks them by distance, heading, navigation risk, and unexplored area. A custom A* planner finds paths on a dilated configuration space with a risk map that keeps the robot away from walls, and a turn-drive controller follows the path. Once the map is complete, the robot returns to its start and uses AMCL to localize itself within the finished map."
      ],
      results: [
        "Mapped the entire maze in about 220 seconds with no collisions or human intervention.",
        "Returned to the starting point after mapping and localized with AMCL in less than one full turn."
      ],
      tags: ["Mobile Robotics"],
      documents: [{ label: "Report (PDF)", url: "assets/RBE3002_Autonomous_SLAM_Report.pdf" }],
      videos: [{ label: "Demos", url: "https://www.youtube.com/playlist?list=PLHNat9g684GQ" }]
    },
    {
      id: "autonomous-navigation-robot",
      title: "Mobile Robot And Sensor Design",
      category: "Sensing & Perception",
      dates: "2025",
      contributors: ["Worcester Polytechnic Institute"],
      summary:
        "A mobile robot that localizes itself with odometry, follows a grid while avoiding obstacles, adapts its speed on slopes, and weighs its payload in real time. It completed 98% of navigation tasks.",
      aspects: {
        application: "Mobile robot sensing & navigation",
        software: [],
        products: ["IMU", "Load cell with AD620 amplifier", "IR line sensors", "Sharp IR & ultrasonic rangefinders"]
      },
      image: "assets/mobile-robot-sensor-design.jpg",
      imageAlt: "Wheeled robot with a yellow 3D-printed arm and bin, a load cell, and ultrasonic sensors on a grid-lined floor next to a blue bucket",
      description: [
        "This project combined several sensing systems on one mobile robot: odometry for localization, an IMU for terrain awareness, a load cell for payload monitoring, and IR, Sharp IR, and ultrasonic sensors for navigating a grid and avoiding obstacles."
      ],
      results: [
        "Developed a real-time odometry-based localization system using forward and inverse kinematics, achieving positional accuracy within ±2 cm and orientation error under ±8° over a 30 cm test course.",
        "Enhanced terrain adaptability through IMU sensor fusion that detected incline angles and descent transitions, enabling dynamic speed control to reduce slip and improve path tracking, and integrated a load cell payload-monitoring system with an AD620 instrumentation amplifier for real-time weighing with ±3 g accuracy.",
        "Deployed grid navigation using IR line-following with intersection detection, combined with Sharp IR and ultrasonic rangefinders for obstacle localization and avoidance, successfully completing 98% of navigation tasks."
      ],
      tags: ["Mobile Robotics"],
      documents: [],
      videos: [{ label: "Demos", url: "https://www.youtube.com/playlist?list=PLR45yGY2--0gZEpVKwWJkoWnkXMQbtuoF" }]
    },
    {
      id: "2dof-manipulator",
      title: "2-DoF Planar Manipulator",
      category: "Mechanical Design & Motor Control",
      dates: "2025",
      team: "4 team members",
      contributors: ["Worcester Polytechnic Institute"],
      summary:
        "A four-bar linkage pick-and-place robot designed and simulated in SolidWorks and driven with inverse kinematics. It placed objects with 98% accuracy and ±0.8 mm precision.",
      aspects: {
        application: "Planar pick-and-place",
        software: ["SolidWorks", "Arduino IDE"],
        products: ["Four-bar linkage", "Servo, brushed DC & brushless DC motors", "Gripper"]
      },
      image: "assets/2dof-arm.jpg",
      imageAlt: "3D-printed orange four-bar linkage arm with a geared gripper on a green base",
      gallery: [
        { src: "assets/2dof-gallery-1.jpg", alt: "Top view of the gripper open, with its gear train and servo" },
        { src: "assets/2dof-gallery-2.jpg", alt: "Top view of the gripper closed" },
        { src: "assets/2dof-gallery-3.jpg", alt: "Side view of the four-bar linkage arm raised" },
        { src: "assets/2dof-gallery-4.jpg", alt: "Arm reaching toward a tray with the gripper open" }
      ],
      description: [
        "The linkages for this four-bar linkage manipulator were modeled and simulated in SolidWorks, and their geometry was optimized to reduce stress in the parts and raise the payload the arm can carry while keeping it structurally sound.",
        "The arm is driven by a mix of servo, brushed DC, and brushless DC motors, synchronized with PWM control in the Arduino IDE. Inverse kinematics in a 2D X–Y workspace turns target positions into joint commands for automated pick-and-place."
      ],
      results: [
        "Raised payload capacity to 20 g through linkage optimization.",
        "±0.8 mm motor-control precision.",
        "98% placement accuracy."
      ],
      tags: ["Industrial Automation", "Mechanical Design"],
      documents: [],
      videos: [{ label: "Demos", url: "https://www.youtube.com/playlist?list=PLUS6XT4Lgcb4" }]
    },
    {
      id: "bangkok-grease-iqp",
      title: "Microbial Grease Management In Bangkok's Food Districts",
      category: "Interactive Qualifying Project · Bangkok, Thailand",
      dates: "2025 – 2026",
      people: ["Stephanie Lee", "Emily Lei", "Amanda Longo", "Jeronimo Ruiz Fernandez"],
      advisors: ["Prof. Elizabeth Ryder", "Prof. Douglas Creed", "Dr. Numpon Insin", "Dr. Panawan Vanaphuti", "Patompong Leksomboon"],
      contributors: ["Worcester Polytechnic Institute", "SCG Chemicals (sponsor)", "Chulalongkorn University"],
      summary:
        "With SCG Chemicals and Chulalongkorn University, our team field-tested a microbial grease treatment in Bangkok restaurants and studied how kitchens manage fats, oils, and grease. Grease accumulation fell by 38–70% in restaurants with complete measurements, and our recommendations guided further product development.",
      aspects: {
        application: "Wastewater & grease trap management",
        software: [],
        products: ["SCGC Zyclonic Green: De-FOG microbial treatment", "Environmental awareness brochure"]
      },
      image: "assets/iqp-bangkok.jpg",
      imageAlt: "Project poster with photos of the WPI and Chulalongkorn team presenting in Bangkok",
      showImageOnPage: false, // the full post is shown in the Gallery instead
      gallery: [
        { src: "assets/IQP_Instagram_Post.png", alt: "Instagram post for the project: Fats, Oils, Grease Management in Bangkok's Food Districts, with team photos" }
      ],
      description: [
        "Fats, oils, and grease (FOG) poured down kitchen drains cool, solidify, and clog sewer lines, contributing to flooding and poor sanitation in Bangkok's dense food districts. Although grease traps are required, inconsistent maintenance and limited access to effective treatment let large volumes of FOG reach the city's waterways.",
        "Our team of WPI and Chulalongkorn students studied grease management in restaurants along Banthat Thong Road in the Pathum Wan district. We interviewed 13 restaurants, measured baseline grease accumulation, and ran a 3-week field trial of SCG Chemicals' microbial treatment with 7 of them, checking in weekly on grease levels, odor, and ease of use. We also created an environmental awareness brochure, endorsed by SCGC, linking FOG disposal to canal pollution.",
        "The treatment reduced grease and odor and made grease traps easier to clean, but it lasted less long in small under-sink traps than in large centralized systems. Restaurants valued odor control, ease of use, and fit with their workflow more than grease reduction alone, and price affected willingness to buy. We recommended building environmental education into the product rollout, improving durability in small traps, simplifying use in busy kitchens, and addressing price through durability or cost."
      ],
      results: [
        "Average grease reduction exceeded 50% early in the trial, with reductions of 38–70% in restaurants with complete measurements.",
        "Almost all participating restaurants reported that cleaning was easier by the end of testing.",
        "Co-wrote the report's introduction, findings, and conclusions and recommendations."
      ],
      tags: ["Research"],
      documents: [
        { label: "Report (PDF)", url: "assets/IQP_FOG_Management_Bangkok.pdf" },
        { label: "Presentation (PDF)", url: "assets/IQP_Final_Presentation.pdf" },
        { label: "Instagram Post (PNG)", url: "assets/IQP_Instagram_Post.png" }
      ],
      videos: [{ label: "Presentation", url: "https://www.youtube.com/watch?v=U2AL5EO8thg&t=250s" }]
    },
    {
      id: "model-t-restoration",
      title: "Ford Model-T Restoration",
      category: "Mechanical Design",
      dates: "2022 – 2023",
      contributors: ["Henry M. Gunn High School"],
      summary:
        "A team restoration of a Ford Model-T covering the bodywork, suspension, engine, cooling, and steering. I led the custom manufacturing of replacement parts from scrap metal to match the original geometry.",
      aspects: {
        application: "Vehicle restoration",
        software: [],
        products: ["Ford Model-T", "Custom-fabricated parts"]
      },
      image: "assets/model-t.jpg",
      imageAlt: "Ford Model-T being restored in a shop, with the radiator, front axle, and red-spoked wheels installed",
      gallery: [
        { src: "assets/model-t-gallery-1.jpg", alt: "Team working on the Model-T engine bay and wiring" }
      ],
      description: [
        "Working in a team, I helped restore a Ford Model-T, focusing on the design and fabrication of its mechanical systems: the bodywork, suspension, engine, cooling, and steering.",
        "Many original parts were missing or damaged, so I led the custom manufacturing of replacements from scrap metal using manual tools such as a drill press, welder, bandsaw, and plasma cutter, combining conventional and improvised techniques to match the original part geometry."
      ],
      results: [],
      tags: ["Mechanical Design"],
      documents: [],
      videos: []
    }
  ],

  // Filter buttons on the home page, in this order ("All" is added first automatically).
  filters: ["Industrial Automation", "Medical Robotics", "Research", "Mobile Robotics", "Space Robotics", "Mechanical Design"],

  /* ---------- EXPERIENCE (About page) ---------- */
  experience: [
    {
      role: "Robotic Engineering Intern",
      org: "NASA Ames Research Center",
      location: "Moffett Field, CA",
      start: "2026",
      end: "2026",
      bullets: [
        "Led the power management and distribution (PMAD) network initiative for autonomous robotic construction of lunar surface infrastructure on the ARMADAS project.",
        "Designed modular electromechanical PMAD units in SolidWorks and manufactured 4+ units; demonstrated generator-to-load power transfer at 95% efficiency.",
        "Developed a reliability model that predicts the performance and failure probability of modular PMAD networks with 88% accuracy.",
        "Engineered 4 robotic assembly operational plans for the StarShade project."
      ]
    },
    {
      role: "Undergraduate Researcher, Major Qualifying Project",
      org: "Worcester Polytechnic Institute · with UC Irvine",
      location: "Worcester, MA",
      start: "2026",
      end: "Present",
      bullets: [
        "Designing a gantry-based 4-DoF manipulator to position the ~7 kg FLAME imaging probe for melanoma detection, validated with FEA and simulation."
      ]
    },
    {
      role: "Technician Assistant Intern",
      org: "Jack Frost Auto Museum",
      location: "Washington, MI",
      start: "2025",
      end: "2025",
      bullets: [
        "Designed and fabricated custom automotive components to replace missing or damaged parts for full-scale vehicle restorations.",
        "Manufactured precision parts by cutting, grinding, welding, shaping, and bonding, working with a team of 10+ restoration specialists."
      ]
    },
    {
      role: "Secretary",
      org: "IEEE WPI Student Chapter",
      location: "Worcester, MA",
      start: "2025",
      end: "2026",
      bullets: [
        "Coordinated communications with members, faculty, and industry partners, and kept executive board meeting minutes.",
        "Wrote weekly technical newsletters that increased member engagement by 30%."
      ]
    },
    {
      role: "Site Director",
      org: "Integem",
      location: "Palo Alto, CA",
      start: "2024 & 2025",
      end: "",
      bullets: [
        "Led a team of instructors in a robotics education program serving over 550 students.",
        "Taught robot assembly, mechanical systems, wiring, and Python, and troubleshot 100+ student robotics projects."
      ]
    }
  ],

  education: [
    {
      degree: "B.S. Mechanical Engineering And B.S. Robotics Engineering",
      school: "Worcester Polytechnic Institute",
      years: "Expected 2027",
      note: "GPA 3.83/4.0. Coursework: Modeling and Analysis of Mechatronic Systems, Industrial Robotics, Manipulation in Robotics, Mechanical Applications in Robotics, Statics, Dynamics"
    }
  ],

  skills: {
    "Design & Analysis": ["SolidWorks", "Onshape", "Finite element analysis (FEA)", "MATLAB", "Reliability modeling"],
    "Robotics": ["Kinematics (DH, Jacobians)", "Trajectory planning", "ROS 2, SLAM, AMCL", "Camera calibration & vision", "UR5e and FANUC programming"],
    "Controls & Electronics": ["PLC programming (Modbus TCP)", "Arduino", "Motor control (PWM)", "Sensors & sensor fusion", "Soldering"],
    "Fabrication": ["3D printing", "CNC & laser cutting", "Welding & plasma cutting", "Drill press, bandsaw, belt sander"]
  }
};
