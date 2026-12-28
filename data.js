/**
 * Portfolio content.
 * Edit text, links, projects and skills here — the page builds itself from this file.
 */
window.PORTFOLIO = {
  profile: {
    name: "Abhiram Pulicherla",
    initials: "AP",
    role: "ECE Undergraduate · RTL Design & Embedded Systems",
    tagline:
      "I design digital hardware in Verilog and build embedded systems that talk to the real world — from RTL modules simulated in Vivado to 5G-connected edge devices.",
    location: "SRM University – AP, Andhra Pradesh",
    email: "abhirampulicherla482@gmail.com",
    github: "https://github.com/abhirampulicherla482-cpu",
    linkedin: "https://www.linkedin.com/in/abhiram-pulicherla-3113023a5",
    openTo: "Open to VLSI & embedded internships",
  },

  focus: [
    {
      title: "RTL Design & Verification",
      text: "Synthesizable Verilog and SystemVerilog, self-checking testbenches, behavioural simulation in Xilinx Vivado.",
    },
    {
      title: "Embedded Systems",
      text: "ESP32, Arduino and Raspberry Pi firmware with SPI, I²C and UART sensors, actuators and edge control.",
    },
    {
      title: "Connected Hardware",
      text: "5G-linked prototypes, real-time WebSocket and Firebase dashboards that turn sensor data into decisions.",
    },
  ],

  experience: [
    {
      role: "Research Intern — 5G Communication Lab",
      org: "IIT Tirupati",
      period: "Jun 2026 – Jul 2026",
      meta: "Under the guidance of Dr. Sarvendranath Rimmalapudi",
      bullets: [
        "Built a 5G-Based Smart RFID Vehicle Access Control System for automated vehicle authentication.",
        "Integrated Arduino Uno + RC522 RFID hardware with a Raspberry Pi Python server and a 5G Evaluation Board.",
        "Developed live gate monitoring with WebSocket streaming, CSV audit logs, and email/SMS alerts on unauthorized access.",
      ],
      links: [
        { label: "GitHub", url: "https://github.com/abhirampulicherla482-cpu/5G-Based-Smart-RFID-Vehicle-Access-Control-System" },
        { label: "Demo video", url: "https://drive.google.com/file/d/1L19xfv1oPb1OnSActbUHB97B5ZLUgNhS/view?usp=drivesdk" },
      ],
    },
  ],

  categories: ["All", "VLSI / RTL", "5G & IoT", "Embedded", "MATLAB & ML"],

  projects: [
    {
      id: "digital-clock",
      title: "24-Hour Digital Clock with Dual Independent Stopwatches",
      categories: ["VLSI / RTL"],
      badge: "Verilog · Vivado",
      featured: true,
      image: "assets/clock-architecture.png",
      imageAlt: "Architecture: clock divider feeding a 24-hour clock and two stopwatches",
      summary:
        "RTL design of a 24-hour HH:MM:SS clock and two fully independent stopwatches driven by one shared one-second enable, verified by behavioural simulation in Xilinx Vivado 2025.2.",
      tags: ["Verilog HDL", "Xilinx Vivado", "RTL Design", "Testbench", "Digital Design"],
      links: [
        { label: "View code on GitHub", url: "https://github.com/abhirampulicherla482-cpu/digital-clock-dual-stopwatch-verilog", primary: true },
      ],
      details: {
        overview:
          "Team project for the VLSI System Verilog course at SRM University – AP. A parameterised clock divider generates a one-cycle tick_1sec enable that drives a 24-hour clock and a dual stopwatch, keeping every register on a single clock domain.",
        highlights: [
          "Four synthesizable modules: clock_divider, digital_clock, stopwatch and top_module",
          "24-hour carry chain with rollover 23:59:59 → 00:00:00 using non-blocking assignments",
          "Two stopwatches with separate start, stop and asynchronous reset — stopping or clearing one never affects the other",
          "Stop has priority over start in the same cycle; stopped values are held and resumed",
          "Parameterised CLK_FREQ (100 MHz default) overridden to 10 in simulation for fast verification",
          "Self-checking testbench covering independence, async reset, carry and rollover cases",
        ],
        image: "assets/clock-schematic.jpg",
        imageAlt: "Vivado elaborated RTL schematic of the design",
      },
    },
    {
      id: "async-fifo",
      title: "Asynchronous FIFO with UVM Verification",
      categories: ["VLSI / RTL"],
      badge: "SystemVerilog · UVM",
      featured: true,
      summary:
        "An 8 x 8-bit FIFO that moves data safely between two unrelated clocks, checked with a self-checking testbench and a UVM testbench, then synthesized for an FPGA.",
      tags: ["Verilog HDL", "SystemVerilog", "UVM", "Clock Domain Crossing", "Questa", "Yosys"],
      links: [
        { label: "View code on GitHub", url: "https://github.com/abhirampulicherla482-cpu/async-fifo", primary: true },
      ],
      details: {
        overview:
          "Dual-clock FIFO with 4-bit Gray-code pointers, a two flip-flop synchronizer in each direction, and a reset that starts immediately and ends in step with each clock.",
        highlights: [
          "Self-checking testbench in Icarus Verilog: 531,484 checks and 0 errors across six clock pairs",
          "UVM 1.2 testbench in Questa: two agents, queue-based scoreboard, 5 assertions and 0 UVM errors",
          "100% functional coverage on both the write and read side",
          "Lattice iCE40 HX8K, worst of 10 place-and-route runs: 138.48 MHz write clock and 160.77 MHz read clock (tool estimate)",
          "Size: 106 flip-flops and 79 LUTs",
        ],
        image: "assets/async-fifo-block-diagram.png",
        imageAlt: "Block diagram of the asynchronous FIFO",
      },
    },
    {
      id: "rfid-5g",
      title: "5G-Based Smart RFID Vehicle Access Control System",
      categories: ["5G & IoT", "Embedded"],
      badge: "IIT Tirupati · 5G Lab",
      featured: true,
      summary:
        "Real-time vehicle authentication: Arduino + RC522 RFID at the gate, a Raspberry Pi Python server, 5G connectivity, and a live web dashboard with alerts on unauthorized access.",
      tags: ["Arduino Uno", "RC522 RFID", "Raspberry Pi", "Python", "WebSockets", "5G"],
      links: [
        { label: "View code on GitHub", url: "https://github.com/abhirampulicherla482-cpu/5G-Based-Smart-RFID-Vehicle-Access-Control-System", primary: true },
        { label: "Watch demo", url: "https://drive.google.com/file/d/1L19xfv1oPb1OnSActbUHB97B5ZLUgNhS/view?usp=drivesdk" },
      ],
      details: {
        overview:
          "Built during the research internship at the 5G Communication Lab, IIT Tirupati. RFID tags are authenticated at the edge, events are streamed to a Raspberry Pi server over USB serial, and the gate is monitored live from any browser.",
        highlights: [
          "Arduino Uno firmware: RC522 reader over SPI, 16×2 I²C LCD prompts, green/red LED access indicators",
          "Raspberry Pi Python server: serial-to-WebSocket bridge, CSV audit logging, --simulate mode for hardware-free testing",
          "Unauthorized scans trigger email (SMTP) and SMS alerts",
          "Live Gate Monitor dashboard with KPI counters, event stream and CSV export",
        ],
      },
    },
    {
      id: "motor-fault",
      title: "IoT-Based Fault Detection System for DC Motors",
      categories: ["5G & IoT", "Embedded"],
      badge: "ESP32 · Firebase",
      summary:
        "ESP32 motor health monitor measuring current, vibration and temperature, with threshold-based fault detection, local protection and a cloud web app for remote monitoring and control.",
      tags: ["ESP32", "INA219", "MPU6050", "DHT11", "Firebase", "Blynk"],
      links: [
        { label: "View code on GitHub", url: "https://github.com/abhirampulicherla482-cpu/-IoT-based-system-for-monitoring-and-detecting-faults-in-DC-motors.", primary: true },
        { label: "Live web app", url: "https://smartmotor-anish.netlify.app" },
      ],
      details: {
        overview:
          "An ESP32 monitors a DC motor's electrical, thermal and vibration parameters in real time, triggers local protection, and syncs telemetry and remote commands through Firebase Realtime Database.",
        highlights: [
          "INA219 (voltage, current, power) and MPU6050 (3-axis acceleration) over I²C, DHT11 for temperature and humidity",
          "Fault thresholds: current > 100 mA (stall/overload), temperature > 40 °C, vibration ≥ 11 m/s², voltage < 9 V",
          "Local protection with 16×2 LCD, buzzer, cooling fan and relay cut-off",
          "Web app with a Motor Health Index, fault alarms with maintenance tips, history charts, and remote motor/fan/buzzer control",
          "English, Telugu and Hindi language support",
        ],
      },
    },
    {
      id: "pid-matlab",
      title: "DC Motor Speed Control using a PID Controller",
      categories: ["MATLAB & ML"],
      badge: "MATLAB",
      summary:
        "Closed-loop DC motor speed regulation modelled and tuned in MATLAB with a PID controller for stable tracking and better transient response.",
      tags: ["MATLAB", "PID Control", "Control Systems"],
      links: [],
      details: {
        overview:
          "Control systems project implementing closed-loop speed regulation of a DC motor in MATLAB.",
        highlights: [
          "Modelled DC motor electromechanical dynamics in a feedback loop",
          "Designed and tuned proportional, integral and derivative gains",
          "Evaluated step response, steady-state error and overshoot",
        ],
      },
    },
    {
      id: "ev-charge",
      title: "EV Charge Time Prediction",
      categories: ["MATLAB & ML"],
      badge: "MATLAB · Colab",
      summary:
        "Machine learning workflow in MATLAB and Google Colab that estimates electric-vehicle charging duration from charging-session data.",
      tags: ["MATLAB", "Python", "Machine Learning"],
      links: [],
      details: {
        overview:
          "Data-driven project predicting EV charging time from charging-session datasets.",
        highlights: [
          "Prepared and cleaned EV charging datasets for training and evaluation",
          "Built and compared charge-time prediction models in Google Colab and MATLAB",
          "Analysed which charging parameters drive the expected duration",
        ],
      },
    },
  ],

  skills: [
    {
      group: "VLSI & Digital Design",
      items: ["Verilog HDL", "SystemVerilog", "RTL Design", "Testbenches", "FSMs & Counters", "Digital Logic Design"],
    },
    {
      group: "EDA & Tools",
      items: ["Xilinx Vivado", "Cadence", "MATLAB", "Simulink", "Git & GitHub", "Arduino IDE"],
    },
    {
      group: "Embedded & Hardware",
      items: ["ESP32", "Arduino", "Raspberry Pi", "UART / SPI / I²C", "Sensors & Actuators", "5G Evaluation Board"],
    },
    {
      group: "Programming",
      items: ["C", "Python", "JavaScript", "HTML / CSS", "Firebase", "WebSockets"],
    },
  ],

  education: {
    degree: "B.Tech, Electronics and Communication Engineering",
    school: "SRM University – AP",
    period: "2024 – 2028",
    score: "CGPA 7.5 / 10",
  },

  certifications: [
    { title: "VLSI for Beginners", by: "NIELIT Calicut" },
    { title: "Control Design Onramp with Simulink", by: "MathWorks" },
    { title: "Simulink Onramp", by: "MathWorks" },
  ],
};
