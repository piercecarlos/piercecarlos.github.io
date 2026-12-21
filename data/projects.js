// =====================================================================
//  PROJECT DATA — edit this file to add or change projects.
//  The site rebuilds itself from this list. Newest/most important first.
//
//  To add images: put files in  assets/projects/<slug>/  and list them in
//  `gallery` like:  { src: "assets/projects/<slug>/cad.png", caption: "CAD render" }
//  A project with no `cover` shows a generated placeholder.
//
//  status: "Completed" | "In progress"
// =====================================================================
window.PROFILE = {
  name: "Carlos Pierce",
  tagline: "Aerospace engineering student building things that fly, flow, and get tested.",
  intro:
    "I'm a junior in Aerospace Engineering Sciences at the University of Colorado Boulder. " +
    "I like projects where the design has to survive contact with reality: airfoil trade studies, " +
    "balloon payloads, gliders, and a wind tunnel I'm building from scratch.",
  school: "University of Colorado Boulder",
  degree: "B.S. Aerospace Engineering Sciences",
  grad: "Expected April 2028",
  gpa: "3.10",
  location: "Boulder, CO",
  email: "piercecarlos007@gmail.com",
  linkedin: "https://www.linkedin.com/in/carlos-pierce-144872361",
  resume: "", // e.g. "assets/Carlos_Pierce_Resume.pdf" once you drop a PDF in
  languages: "English / Spanish (bilingual)",
  skills: [
    { group: "CAD & Design", items: ["SolidWorks", "Design for 3D printing", "Laser/CNC cutting"] },
    { group: "Analysis & Simulation", items: ["MATLAB", "XFLR5", "CFD (SimScale)", "Airfoil polar analysis (XFOIL-derived data)"] },
    { group: "Instrumentation & DAQ", items: ["Arduino DAQ", "Sensors & data logging", "H-bridge motor control", "Oscilloscopes & function generators"] },
    { group: "Tools", items: ["Microsoft Excel / 365", "LaTeX (Overleaf)", "Claude Code (documentation & research workflows)"] }
  ],
  coursework: [
    "Aerospace Structures", "Aerospace Dynamics & Control", "Aerospace Computational Methods",
    "Aerospace Electronics", "Introduction to Aeronautics", "Dynamics", "Introduction to Astronautics",
    "Thermodynamics", "Differential Equations w/ Linear Algebra"
  ]
};

window.PROJECTS = [
  {
    slug: "active-rear-wing",
    title: "Active Aerodynamic Rear Wing",
    subtitle: "CU Boulder Racing — Endurance Division",
    status: "In progress",
    date: "Fall 2026 – present",
    context: "Student race team · 1991 Miata endurance car",
    role: "Lead, Wing Design subdivision",
    team: "Three-subteam engineering effort (Wing Design, Mounting & Actuation, Trigger & Controls)",
    tags: ["Aerodynamics", "CFD", "CAD", "Team lead"],
    tools: ["XFLR5", "Airfoil Tools", "SimScale", "CAD"],
    summary:
      "A two-position active rear wing: deployed for downforce under braking and cornering, retracted for low drag on straights. " +
      "I lead the Wing Design subdivision, which picks the airfoil and sets the loads and geometry the other two subteams build around.",
    highlights: [
      "Screened about 10 candidate airfoils (EH 2.0/10, Eppler 422, NACA 64A410, S9000, SG6043, S1223, e423 and others) on Cl/Cd, drag vs. angle of attack, stall behavior, and pitching moment.",
      "Ran the comparison at Re = 500k with Ncrit 5 (dirty air around the car) versus Ncrit 9 (wind tunnel conditions), using XFLR5 and XFOIL-derived polar data.",
      "Presented the research and data review to the combined engineering team and leads on Oct 26, 2026.",
      "Down-selected the Selig S9000 and NACA 4412. The 4412 offers lower drag, less pitching moment, and easier mounting and stress testing.",
      "Modeled both wings in CAD, mounted each on a Miata CAD model, and am running SimScale CFD to compare them.",
      "Pitching moment feeds directly into actuator force, so I coordinate angle range, loads, and geometry with the Mounting & Actuation and Trigger & Controls subteams.",
      "Actuation target: roughly 30° of wing travel in under 0.4 s, with a fail-safe retracted state."
    ],
    results: [
      "CFD is still running. Downforce, drag, and L/D numbers will be added here when the SimScale runs finish."
    ],
    gallery: [],
    links: []
  },
  {
    slug: "wind-tunnel",
    title: "Open-Circuit Subsonic Wind Tunnel",
    subtitle: "Solo personal project — scratch-built",
    status: "In progress",
    date: "Ongoing",
    context: "Independent project outside coursework",
    role: "Sole designer",
    team: "Solo",
    tags: ["Experimental", "Aerodynamics", "CAD", "Instrumentation"],
    tools: ["SolidWorks", "Arduino", "MPXV7002DP", "Load cells"],
    summary:
      "Designing a small open-circuit wind tunnel to validate airfoil lift and drag against XFOIL-derived predictions at Re ≈ 50,000. " +
      "The design is about 50% complete in SolidWorks. Nothing has been fabricated yet.",
    highlights: [
      "Target envelope: Re ≈ 50,000, about 9.8 m/s in the test section at a 3 in reference chord.",
      "Test section is complete in CAD: 3 in × 3 in internal cross-section, 1 in walls, removable roof panel for mounting models.",
      "6:1 contraction ratio from settling chamber to test section.",
      "Fan: AC Infinity Cloudline T4 (205 CFM, 223 Pa), sized with about 1.7× margin over the calculated flow rate to cover contraction and screen losses. PWM speed control lets me dial in the exact Reynolds number.",
      "Instrumentation: Pitot-static tube with an MPXV7002DP pressure sensor, Arduino DAQ, and a two-axis flexure-decoupled dual load cell balance for lift and drag (in design).",
      "Flow visualization with an ultrasonic water-vapor mister. I chose it over glycol fog for simplicity and cost, and accepted less crisp streaklines at higher speeds."
    ],
    results: [
      "Still to design: contraction cone geometry, fan-to-settling-chamber transition, and the load-cell balance mount. Fabrication comes after that."
    ],
    gallery: [],
    links: []
  },
  {
    slug: "foam-glider",
    title: "Foam Glider",
    subtitle: "ASEN 2502 Introduction to Aeronautics",
    status: "Completed",
    date: "Spring 2026",
    context: "Course project · Team Boulder PMs",
    role: "Aerodynamic design and modeling",
    team: "6 students",
    cover: "assets/projects/foam-glider/cover.jpg",
    coverPos: "center 28%",
    tags: ["Aerodynamics", "MATLAB", "Fabrication", "Flight test"],
    tools: ["MATLAB", "Airfoil Tools", "Laser/CNC cutting", "GoPro"],
    summary:
      "A hand-launched foam glider, modeled in MATLAB and built by a team of six. " +
      "Each of us modeled our own design, the team picked one on paper, and then we rebuilt around a simpler layout that was easier to make and repair.",
    stats: [
      { value: "Top 5", label: "of 40 groups" },
      { value: "75 m", label: "glide on a windy day" },
      { value: "100 m+", label: "on a separate flight" },
      { value: "6", label: "designs modeled and compared" }
    ],
    videosTitle: "Launch tests",
    videos: [
      { video: "assets/projects/foam-glider/balcony-launch.mp4", poster: "assets/projects/foam-glider/balcony-launch.jpg", caption: "Hand launch from a campus balcony" },
      { video: "assets/projects/foam-glider/rooftop-launch.mp4", poster: "assets/projects/foam-glider/rooftop-launch.jpg", caption: "Hand launch from a rooftop" }
    ],
    sections: [
      {
        title: "Design and model",
        text:
          "We modeled our designs in a course-provided MATLAB framework covering wing geometry, lift, drag, induced drag, weight, and glide descent. " +
          "Mine, TREE 17, has a Clark Y airfoil, aspect ratio 6.25, 4° of dihedral per side, and a conventional tail. I chose the airfoil using XFOIL-derived polar data from Airfoil Tools. " +
          "The model gave about 170 m of glide at 9.21 m/s from a 14.5 m launch."
      },
      {
        title: "Compare and choose",
        text:
          "We reviewed each other's code and values, found no errors or outliers, and compared all six on estimated glide range and velocity. " +
          "Designs that missed the glide-velocity requirement were cut, and the camera had to fit, which left two options. " +
          "The team picked the E393 PM for its modeled range, then made a call to rebuild from scratch with a simpler layout to cut fabrication risk."
      },
      {
        title: "Build and trim",
        text:
          "The final glider has a tapered rectangular fuselage and laser/CNC-cut foam wings held on with rubber bands, so they can be swapped in the field. " +
          "With no electronics allowed, I solved pitch trim with taped flap hinges on the horizontal stabilizer. It flew with a GoPro on board, and we recovered the footage."
      },
      {
        title: "Result",
        text: "The team placed in the top 5 of 40 groups with a 75 m glide on a windy day. A separate flight on another day went over 100 m."
      }
    ],
    results: [],
    study: {
      title: "Design study",
      intro: "Modeled values from the team's Analysis of Alternatives. They are estimates for a 14.5 m launch height, not flight measurements.",
      plot: { src: "assets/projects/foam-glider/best-glide-plots.jpg", caption: "Modeled best-glide paths for the six candidate designs" },
      table: {
        title: "Candidate designs",
        head: ["Design", "Designer", "Glide range", "Velocity"],
        rows: [
          ["E393 PM (selected)", "Team pick", "267.4 m", "14.39 m/s"],
          ["NA35 Eclipse", "Neil Adley", "240.5 m", "3.74 m/s"],
          ["SD7037 Glidinator", "Caden Becker", "193.1 m", "8.06 m/s"],
          ["AG35 RangeRunner", "Anton Livits", "190.7 m", "5.37 m/s"],
          ["TREE 17", "Carlos Pierce", "169.5 m", "9.21 m/s"],
          ["MH-32 Flatiron Cruiser", "Noah Formes", "159.1 m", "6.45 m/s"]
        ],
        highlight: 4
      },
      drawings: [
        { src: "assets/projects/foam-glider/tree17-design.jpg", caption: "TREE 17, my design: dimensioned views and parameters" },
        { src: "assets/projects/foam-glider/e393-selected-design.jpg", caption: "E393 PM, the team's pick (a teammate's design)" }
      ]
    },
    gallery: [],
    links: []
  },
  {
    slug: "balloon-payload",
    title: "High-Altitude Balloon Payload",
    subtitle: "ASEN 1400 Gateway to Space · Team Freshies",
    status: "Completed",
    date: "Spring 2025",
    context: "Freshman projects course · launched April 19, 2025",
    role: "Structural build and Budget Manager",
    team: "8 students",
    cover: "assets/projects/balloon-payload/concept-of-operations.jpg",
    coverPos: "center top",
    tags: ["Spaceflight", "Electromechanical", "Testing", "Arduino"],
    tools: ["Arduino Nano / Uno", "H-bridge motor control", "3D printing", "GoPro"],
    summary:
      "An eight-person freshman team built a balloon payload to test whether solar panels make more power in the stratosphere than on the ground. " +
      "It carried a motorized scissor mechanism that unfolded two solar panels at altitude, then pulled them back in before the balloon burst.",
    stats: [
      { value: "12 km", label: "panels deploy at this altitude" },
      { value: "931 g", label: "payload mass" },
      { value: "$40.75", label: "hardware budget" },
      { value: "3", label: "independent ways to confirm deployment" }
    ],
    sections: [
      {
        title: "The question",
        text:
          "Do solar panels collect more energy in the upper atmosphere than on the ground? Thinner air, stronger sunlight, and no dust, pollution, or clouds should help. " +
          "Cold helps too, until it gets too cold: panel performance may drop below about −40 °F, and the troposphere can reach −60 °F. " +
          "We planned to compare voltage logged in flight against readings taken on the ground before launch."
      },
      {
        title: "Design",
        text:
          "Two 60 × 110 mm panels ride on scissor-linkage arms driven by a lead screw and a DC motor. The arms fold the panels from vertical to horizontal at 12 km, then retract them before the balloon bursts so the mechanism isn't hit by the fall. " +
          "We chose the scissor linkage over other options for its support and ease of motion, and the lead screw for reversible motion, low cost, and low mass.",
        points: [
          "An Arduino Nano reads a barometric altimeter and limit switches and drives the motor through an H-bridge.",
          "A separate Arduino Uno with a balloon shield logs pressure, two temperatures, and acceleration to an SD card.",
          "Electronics sit behind foam insulation on the opposite side of the box from the mechanism, which balances the weight and keeps them warm.",
          "Deployment is confirmed three ways: limit switch state, solar panel voltage, and GoPro video."
        ]
      },
      {
        title: "Build and test",
        text:
          "The design changed a lot from the first sketches. We added two batteries, an accessible external control panel, and a slotted frame, and moved the motor parallel to the lead screw. " +
          "Before launch the payload went through a whip test (post-burst g-loads), a 15–20 ft drop test (hard landing), a stair-pitch test (dragging after landing), and full-length bench runs of 90 minutes of ascent and 45–60 minutes of descent."
      },
      {
        title: "A failure worth learning from",
        text:
          "In testing, the motor spun right through its foam support. Other pieces of foam failed the same way. " +
          "I redesigned it as a rigid 3D-printed motor mount, which survived repeated stress tests."
      },
      {
        title: "Launch and recovery",
        text:
          "The payload launched April 19, 2025. Both power lights were on after release. The payload and its data were recovered, although the exterior failed on landing and damaged part of the interior. " +
          "Looking back, we'd start prototyping earlier, keep a more detailed schedule, ask experts for help sooner, and test more aggressively to match real flight conditions."
      }
    ],
    results: [],
    study: {
      title: "Design details",
      intro: "Figures from the team's design document and final presentation.",
      plot: { src: "assets/projects/balloon-payload/cad-annotated.jpg", caption: "Final CAD with the foam removed for visibility: Arduinos, batteries, GoPro case, and deployment mechanism" },
      table: {
        title: "Ground voltage tests (before flight)",
        head: ["Condition", "Panel voltage"],
        rows: [
          ["Sunny day", "about 3 V"],
          ["Cloudy day", "about 0.8 V"],
          ["Night", "about 0.1 V"],
          ["Expected in flight", "about 1.3× sunny ground"]
        ],
        highlight: 3,
        note: "The first three rows are measurements on the ground. The last row was our prediction. The measurable maximum was 4 V."
      },
      drawings: [
        { src: "assets/projects/balloon-payload/cad-mechanism.jpg", caption: "The scissor linkage, lead screw, and motor" },
        { src: "assets/projects/balloon-payload/block-diagram.jpg", caption: "Functional block diagram: sensors, data acquisition, batteries, and storage" }
      ]
    },
    photosTitle: "Build, test, and recovery",
    photos: [
      { src: "assets/projects/balloon-payload/payload-built.jpg", caption: "The assembled payload on the scale before launch" },
      { src: "assets/projects/balloon-payload/mechanism-wiring.jpg", caption: "The scissor mechanism and wiring during assembly" },
      { src: "assets/projects/balloon-payload/whip-test.jpg", caption: "Whip test: simulating post-burst forces" },
      { src: "assets/projects/balloon-payload/stair-test.jpg", caption: "Stair-pitch test: simulating dragging after landing" },
      { src: "assets/projects/balloon-payload/recovered-payload.jpg", caption: "The recovered payload after landing" }
    ],
    gallery: [],
    links: []
  }
];
