/**
 * Centralized Portfolio Data
 * Edit your links, bio, projects, experience, and skills here.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Abhiram Pulicherla",
    badge: "VLSI & RTL DESIGN • EMBEDDED IOT • 5G SYSTEMS",
    subtitle: "Exploring the Intersection of 5G, Hardware & Real-Time Systems",
    bio: "ECE undergrad at SRM University – AP focused on VLSI, RTL design and FPGA development, with hands-on experience building embedded IoT and 5G hardware systems.",
    email: "abhirampulicherla482@gmail.com",
    githubUrl: "https://github.com/abhirampulicherla482-cpu",
    linkedinUrl: "https://www.linkedin.com/in/abhiram-pulicherla-3113023a5",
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

  categories: ["All", "5G & IoT", "Embedded"],

  projects: [
    {
      id: "5g-rfid-access",
      title: "5G Smart RFID Vehicle Access Control",
      category: "5G & IoT",
      year: "2026",
      shortDesc:
        "End-to-end vehicle gate authentication system linking Arduino Uno + RC522 RFID hardware to a live WebSocket dashboard over 5G.",
      tags: ["Arduino Uno", "Python", "WebSockets", "5G", "RC522", "HTML/CSS/JS"],
      repoUrl: "https://github.com/abhirampulicherla482-cpu/5G-Based-Smart-RFID-Vehicle-Access-Control-System",
      repoLabel: "View on GitHub",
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
      id: "smart-motor-monitor",
      title: "IoT Fault Detection System for DC Motors",
      category: "Embedded",
      year: "2026",
      shortDesc:
        "ESP32-based motor health monitor measuring current, vibration and temperature, with threshold-based fault detection and a live Firebase dashboard.",
      tags: ["ESP32", "INA219", "MPU6050", "DHT11", "Firebase", "Blynk"],
      repoUrl: "https://github.com/abhirampulicherla482-cpu/-IoT-based-system-for-monitoring-and-detecting-faults-in-DC-motors.",
      repoLabel: "View on GitHub",
      details: {
        overview:
          "A predictive maintenance prototype that continuously monitors a DC motor's electrical, mechanical and thermal condition, flags abnormal operation, and lets the user control the motor, fan and buzzer remotely.",
        highlights: [
          "INA219 for voltage, current and power; MPU6050 for vibration; DHT11 for temperature and humidity",
          "Threshold-based fault detection with a computed Motor Health Index",
          "Real-time data through Firebase Realtime Database and Blynk alerts",
          "Web dashboard with live readings, history charts and English, Telugu and Hindi support",
        ],
        architecture: [
          "Firmware: `SmartMotor_Firmware.ino` (ESP32)",
          "Cloud: Firebase Realtime Database",
          "Web Dashboard: `index.html`, `script.js`, `style.css`",
        ],
      },
    },
  ],

  skills: [
    {
      group: "VLSI & Digital Design",
      icon: "cpu",
      items: ["Verilog HDL", "SystemVerilog", "Xilinx Vivado", "Cadence", "Digital Logic Design", "RTL Simulation"],
    },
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
