/**
 * Centralized Portfolio Data
 * Edit your links, bio, projects, experience, and skills here.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Abhiram Pulicherla",
    badge: "5G SYSTEMS • EMBEDDED IOT • FULL-STACK",
    subtitle: "Exploring the Intersection of 5G, Hardware & Real-Time Systems",
    bio: "ECE undergrad at SRM University – AP building end-to-end embedded IoT pipelines, 5G telemetry systems, and clean web interfaces.",
    email: "abhiram@example.com", // Replace with your email
    githubUrl: "https://github.com/", // Replace with your GitHub profile URL
    linkedinUrl: "https://www.linkedin.com/", // Replace with your LinkedIn profile URL
  },

  marquee: [
    "5G Systems",
    "Arduino Uno",
    "Raspberry Pi",
    "Python",
    "WebSockets",
    "RC522 RFID",
    "Embedded C / C++",
    "Real-Time Dashboards",
    "HTML / CSS / JS",
    "AT Modem Alerts",
  ],

  featured: {
    label: "FEATURED PROJECT • IIT TIRUPATI 5G LAB",
    title: "5G-Based Smart RFID Vehicle Access Control System",
    summary:
      "Real-time RFID vehicle authentication and gate monitoring pipeline integrating an Arduino Uno, RC522 reader, 16×2 I²C LCD, Raspberry Pi WebSocket bridge, 5G Evolution Board connectivity, and a live web dashboard.",
    points: [
      "Embedded firmware on Arduino Uno with RC522 SPI reader, I²C LCD prompts, and LED access indicators",
      "Python Serial-to-WebSocket telemetry server on Raspberry Pi with CSV logging and --simulate test mode",
      "5G Evolution Board connectivity with automated SMTP email and AT-modem / Twilio SMS unauthorized-scan alerts",
      "Live dark-mode Gate Monitor dashboard with KPI counters, event stream, and one-click CSV export",
    ],
    tags: ["Arduino Uno", "RC522 RFID", "Raspberry Pi", "Python", "WebSockets", "5G Evolution Board", "HTML/CSS/JS"],
    architecture: [
      {
        title: "01. Edge Hardware Layer",
        desc: "Arduino Uno + MFRC522 (SPI) + 16×2 I²C LCD + Green/Red LEDs emitting structured Serial JSON.",
      },
      {
        title: "02. Raspberry Pi Bridge",
        desc: "Python server.py reads USB serial events, persists CSV logs, and dispatches Email / 5G SMS alerts.",
      },
      {
        title: "03. 5G Connectivity & WebSocket",
        desc: "5G Evolution Board network link streaming low-latency WebSocket events on port 8765.",
      },
      {
        title: "04. Real-Time Gate Dashboard",
        desc: "Live browser UI (rfid.html) with Gate Monitor animation, KPI counters, filters, and offline simulation.",
      },
    ],
    projectId: "5g-rfid-access",
  },

  experience: [
    {
      role: "Project Intern — 5G Laboratory",
      org: "Indian Institute of Technology (IIT) Tirupati",
      meta: "Guided by Dr. Sarvendranath Rimalapudi",
      bullets: [
        "Designed and built a 5G-Based Smart RFID Vehicle Access Control System bridging physical RFID hardware with a real-time browser dashboard.",
        "Implemented Arduino Uno firmware (SPI RC522, I²C LCD, LED indicators) communicating via structured JSON over USB serial to a Raspberry Pi.",
        "Built a Python asyncio WebSocket server supporting live event streaming, CSV audit logging, SMTP email alerts, and 5G AT-modem SMS notifications.",
      ],
    },
    {
      role: "B.Tech in Electronics & Communication Engineering (ECE)",
      org: "SRM University – AP",
      meta: "Undergraduate",
      bullets: [
        "Focusing on embedded systems, wireless & 5G communications, microcontroller interfacing, and full-stack software tooling.",
        "Building hardware-to-cloud prototypes combining C/C++ firmware, Python backend bridges, and modern web interfaces.",
      ],
    },
  ],

  categories: ["All", "5G & IoT", "Embedded", "Full Stack"],

  projects: [
    {
      id: "5g-rfid-access",
      title: "5G Smart RFID Vehicle Access Control",
      category: "5G & IoT",
      year: "2026",
      shortDesc:
        "End-to-end vehicle gate authentication system linking Arduino Uno + RC522 RFID hardware to a live WebSocket dashboard over 5G.",
      tags: ["Arduino Uno", "Python", "WebSockets", "5G", "RC522", "HTML/CSS/JS"],
      repoUrl: "../5G_Smart_RFID_Vehicle_Access_Control/README.md",
      repoLabel: "View Local README",
      details: {
        overview:
          "Developed during an internship at the 5G Laboratory, IIT Tirupati under Dr. Sarvendranath Rimalapudi. The system authenticates vehicles via RFID tags in real time, triggers local hardware feedback, and streams gate events over a 5G-connected Raspberry Pi WebSocket server to a live monitoring UI.",
        highlights: [
          "RC522 RFID reader wired via SPI (D9–D13) and 16×2 I²C LCD wired via A4/A5 on Arduino Uno",
          "Python Serial-to-WebSocket server (`server.py`) with `--simulate` flag for hardware-free testing",
          "Automated unauthorized-access alerts via SMTP email and 5G Evolution Board AT-modem SMS",
          "Real-time Gate Monitor web dashboard (`rfid.html`) with live KPI counters, CSV export, and offline simulation buttons",
        ],
        architecture: [
          "Arduino Firmware: `arduino/rfid_vehicle_access/rfid_vehicle_access.ino`",
          "Pi Telemetry Server: `raspberry_pi/server.py` (pyserial + websockets)",
          "Web Dashboard: `dashboard/rfid.html`, `styles.css`, `app.js`",
        ],
      },
    },
    {
      id: "embedded-telemetry-template",
      title: "Edge Sensor Telemetry Node (Sample Slot)",
      category: "Embedded",
      year: "Template",
      shortDesc:
        "Customizable project card — swap this with another microcontroller, PCB, or signal-processing project in portfolio-data.js.",
      tags: ["Embedded C", "UART / I2C", "Telemetry", "Template"],
      repoUrl: "https://github.com/",
      repoLabel: "Add Repo Link",
      details: {
        overview:
          "This is a sample slot styled like venkatkolasani.in's project cards. Open `portfolio-data.js` inside `Abhiram_Portfolio/` to replace it with your own project title, summary, architecture notes, and GitHub URL.",
        highlights: [
          "Edit the `projects` array in `portfolio-data.js` to add or remove cards",
          "Category pills (`5G & IoT`, `Embedded`, `Full Stack`) filter automatically",
          "Clicking any card opens this architecture & highlights modal",
        ],
        architecture: [
          "Data Source: `Abhiram_Portfolio/portfolio-data.js`",
          "Renderer & Modal Logic: `Abhiram_Portfolio/app.js`",
        ],
      },
    },
    {
      id: "fullstack-ui-template",
      title: "Interactive Web Dashboard (Sample Slot)",
      category: "Full Stack",
      year: "Template",
      shortDesc:
        "Customizable project card — replace with your web app, REST/WebSocket tool, or hackathon build in portfolio-data.js.",
      tags: ["JavaScript", "WebSockets", "UI Design", "Template"],
      repoUrl: "https://github.com/",
      repoLabel: "Add Repo Link",
      details: {
        overview:
          "Placeholder card demonstrating the multi-column project grid and category filtering. Update `portfolio-data.js` with your real repositories and demos.",
        highlights: [
          "Zero-build static setup: works directly by opening `index.html`",
          "Responsive 2-column grid matching the dark monochrome aesthetic",
        ],
        architecture: [
          "HTML Shell: `Abhiram_Portfolio/index.html`",
          "Theme & Grid CSS: `Abhiram_Portfolio/styles.css`",
        ],
      },
    },
  ],

  skills: [
    {
      group: "Embedded & Hardware",
      icon: "cpu",
      items: ["Arduino Uno", "RC522 RFID (SPI)", "16×2 I²C LCD", "Raspberry Pi", "5G Evolution Board", "UART / SPI / I²C"],
    },
    {
      group: "Languages & Backend",
      icon: "terminal",
      items: ["Python", "C / C++", "JavaScript", "WebSockets", "Serial Telemetry", "AT Modem Commands"],
    },
    {
      group: "Frontend & Interfaces",
      icon: "layout",
      items: ["HTML5", "CSS3", "Responsive UI", "Real-Time Dashboards", "DOM & State Handling"],
    },
    {
      group: "Tools & Workflow",
      icon: "wrench",
      items: ["Git & GitHub", "Arduino IDE", "Linux / Raspberry Pi OS", "CSV Logging", "SMTP / SMS Alerting"],
    },
  ],
};
