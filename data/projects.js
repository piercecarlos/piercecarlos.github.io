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
    "balloon payloads, gliders, and a wind tunnel I'm designing from scratch.",
  school: "University of Colorado Boulder",
  degree: "B.S. Aerospace Engineering Sciences",
  grad: "Expected April 2028",
  gpa: "3.11",
  location: "Boulder, CO",
  email: "piercecarlos007@gmail.com",
  linkedin: "https://www.linkedin.com/in/carlos-pierce-144872361",
  resume: "assets/Carlos_Pierce_Resume.pdf",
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
    title: "Low-Speed Wind Tunnel Design Study",
    subtitle: "Solo personal project — bench-top open-circuit tunnel",
    status: "In progress",
    date: "Ongoing (design phase)",
    context: "Independent project outside coursework",
    role: "Sole designer",
    team: "Solo",
    cover: "assets/projects/wind-tunnel/test-section-assembled.png",
    coverPos: "center",
    tags: ["Experimental", "Aerodynamics", "CAD", "Instrumentation"],
    tools: ["SolidWorks", "Arduino", "Load cell + HX711", "SimScale (planned)"],
    summary:
      "I'm designing a bench-top open-circuit tunnel that could measure airfoil lift at Re 40,000 in Boulder air for under $500, with drag as a stretch goal. " +
      "This is design only: nothing has been built, tested or simulated yet, and every performance figure below is a calculated estimate.",
    stats: [
      { value: "4 × 4 × 8 in", label: "test section (inside)" },
      { value: "11.3 m/s", label: "nominal speed, Re 40,000" },
      { value: "~54 Pa", label: "estimated total pressure loss" },
      { value: "±4.7%", label: "estimated lift uncertainty at Cl = 0.5" }
    ],
    sections: [
      {
        title: "The problem",
        text: "Design a tunnel that could measure airfoil lift at Re 40,000 in Boulder air, for under $500, with drag as a stretch goal.",
        table: {
          wrap: true,
          head: ["Target", "Value"],
          rows: [
            ["Test section", "4 × 4 × 8 in"],
            ["Wall thickness", "0.5 in per side"],
            ["Airfoil", "2.5 in chord, 4 in span"],
            ["Speed and airflow", "11.3 m/s, 248 CFM"],
            ["Lift coefficient uncertainty", "±5% at Cl ≥ 0.5"],
            ["Lift-curve slope (thin flat plate)", "within 10% of published low-Re data, after corrections"],
            ["Speed uniformity", "±2% over the central 3 × 3 in"]
          ]
        }
      },
      {
        title: "Key design decisions",
        text: "A few choices shaped everything else, and each one has a cost.",
        table: {
          wrap: true,
          head: ["Decision", "Why", "Trade-off"],
          rows: [
            ["Grew the test section from 3 × 3 to 4 × 4 in", "Chord/height drops from 0.83 to 0.63", "Needs a larger fan (248 vs 139 CFM)"],
            ["Re 40,000 rather than 50,000", "Allows a small chord at an achievable speed in thin Boulder air", "Low-Re flow is sensitive to turbulence"],
            ["Fan at the exit, pulling air through", "Fan swirl stays downstream of the model", "Room drafts enter the inlet"],
            ["Lift first, drag as a stretch goal", "Drag is only about 1 gram-force", "No drag polar in the first version"],
            ["Yarn tufts instead of a water mister", "Mist was likely to evaporate and risked the sensors", "Less detailed visualization"]
          ]
        }
      },
      {
        title: "Layout",
        text: "Concept layout of the whole tunnel. The force balance and fan body are placeholders.",
        figures: [
          { src: "assets/projects/wind-tunnel/layout.svg", caption: "Concept layout (design only, not built)" }
        ]
      },
      {
        title: "Test section CAD",
        text: "My current SolidWorks assembly, designed for a 4 × 4 in inside: a body with a flange at each end, a lift-off roof panel with a handle, and a flat side window.",
        figures: [
          { src: "assets/projects/wind-tunnel/test-section-assembled.png", caption: "Assembled test section" },
          { src: "assets/projects/wind-tunnel/test-section-exploded.png", caption: "Exploded view: the roof panel lifts out and the side window comes away from the body. The pitot slot and flange bolt holes are not yet modeled." },
          { src: "assets/projects/wind-tunnel/first-prototype.png", caption: "My first SolidWorks test section (3 × 3 in) with removable roof. It was later revised to the 4 × 4 in design above." }
        ]
      },
      {
        title: "Sizing",
        text:
          "V = Re ν / c = 40,000 × 1.8×10⁻⁵ / 0.0635 = 11.3 m/s. " +
          "Q = V A = 11.34 × 0.01032 = 0.117 m³/s = 248 CFM. " +
          "Dynamic pressure q = ½ρV² ≈ 64 Pa (ρ ≈ 1.0 kg/m³). " +
          "Lift at Cl = 1 is q c b ≈ 0.41 N, or about 42 gram-force."
      },
      {
        title: "Contraction",
        text:
          "6:1 area ratio, from 9.8 in to 4 in square, 10 in long, with a fifth-order wall profile that has zero slope and curvature at both ends: " +
          "h(x) = hᵢ − (hᵢ − hₑ)(10t³ − 15t⁴ + 6t⁵), with t = x / L.",
        extra:
          "I used a fifth-order polynomial wall profile, following Bell and Mehta [1], because it has zero slope and curvature at both ends, which helps avoid flow separation. " +
          "Their study covered small, low-speed contractions with length-to-inlet-height ratios near 1, as here (1.02), but area ratios near 8 and exit aspect ratios near 5, unlike this 6:1 square design. " +
          "Separation, including in the corners, still needs to be checked by simulation.",
        figures: [
          { src: "assets/projects/wind-tunnel/contraction.svg", caption: "Contraction wall profile. Steepest wall angle: 29°. Separation has not been checked by simulation." }
        ]
      },
      {
        title: "Pressure-loss budget",
        text: "The hand budget comes to about 54 Pa at 248 CFM (69 Pa at top speed), within the 100 Pa limit.",
        figures: [
          { src: "assets/projects/wind-tunnel/loss-budget.svg", caption: "Pressure loss by component at 248 CFM. Loss coefficients are textbook-style assumptions, not measurements." }
        ],
        after:
          "The candidate fan (AC Infinity Cloudline T6) is listed at 402–425 CFM and 503 Pa maximum. A straight-line approximation of its curve gives about 190 Pa at 248 CFM, so speed control should have room. The real fan curve still needs checking."
      },
      {
        title: "Measurement plan",
        text: "Speed, lift and wall corrections each have their own approach.",
        points: [
          "Speed: pitot-static tube in a sliding slot across the roof with a 500 Pa differential sensor, read by an Arduino.",
          "Lift: the airfoil sits on a 6 mm aluminum rod through the side wall to a load cell and HX711 amplifier. A counterweight offsets model and rod weight, and a wind-off zero is taken at each angle. Estimated rod deflection is under 0.1 mm.",
          "Uncertainty at Cl = 0.5: 0.5 gram-force on 21 (2.4%), dynamic pressure (4%) and area (0.5%) combine to about ±4.7%. This excludes wall-correction and angle errors.",
          "Wall corrections (Allen and Vincenti, NACA Report 782): σ = (π²/48)(c/h)² = 0.080. For an airfoil with Cl = 1 and Cd = 0.05, the corrected lift is about 13% lower than measured (shape factor Λ ≈ 0.24 assumed)."
        ]
      },
      {
        title: "Simulation plan (SimScale, not yet run)",
        text: "The full design will be modeled in SolidWorks, then checked with CFD in SimScale.",
        table: {
          wrap: true,
          head: ["Study", "Question", "Pass condition"],
          rows: [
            ["Contraction and empty test section", "Is the flow uniform and attached?", "Speed within ±2% over the central 3 × 3 in; no separation"],
            ["Diffuser", "Does the flow stay attached?", "No significant separation"],
            ["Duct pressure loss", "Does the hand budget hold?", "Total of 100 Pa or less, with honeycomb and screen losses added by hand"],
            ["Airfoil in free air and between walls (2D)", "How large are the wall effects?", "Compare the difference with the analytical correction"]
          ]
        },
        after:
          "Approach: model the duct without honeycomb, screens or fan, set the flow rate at the outlet, use symmetry and refine the mesh until results settle. " +
          "The airfoil cases need a transition model because of the low Reynolds number. Simulation can check the aerodynamic design, but it does not replace testing."
      },
      {
        title: "Limitations and risks",
        text: "Where this design is weakest.",
        points: [
          "Large wall corrections; stall data will be least reliable.",
          "Turbulence level cannot be measured with this equipment.",
          "Small forces make the balance the highest-risk part.",
          "No CFD results yet."
        ]
      },
      {
        title: "Next steps",
        text: "In order:",
        points: [
          "Finish the full design in SolidWorks to the requirements above.",
          "Run the SimScale studies and revise the geometry where they fail.",
          "Check the loss budget against the real fan curve and detail the balance.",
          "Optionally, build and test later."
        ],
        after: "Reference: [1] J. H. Bell and R. D. Mehta, Contraction Design for Small Low-Speed Wind Tunnels, NASA CR-177488, 1988. An AI assistant helped prepare the calculations, layout drawing and this write-up."
      }
    ],
    results: [
      "Design only. Nothing has been built, tested or simulated, and all performance figures are calculated estimates."
    ],
    gallery: [],
    links: [
      { label: "Contraction Design for Small Low-Speed Wind Tunnels (NASA CR-177488)", url: "https://ntrs.nasa.gov/citations/19890004382" }
    ]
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
