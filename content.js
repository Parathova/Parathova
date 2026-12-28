/* EDIT THIS FILE to update your site. You shouldn't need to touch index.html.

   New job:     copy one { ... } block in "experience" and paste it at the TOP of that list.
   New project: copy one block in "projects", paste it where you want it, give it a unique "id".
                Filter buttons are created from "filters" automatically.
                "points", "images", "cover", "note", "related", "link" are all optional.
   Resume:      put the PDF next to index.html and set  "resume": "your-file.pdf"
   Keep the commas between blocks. A blank page usually means a missing comma or quote.
*/
const SITE = {
  "name": "Parto Tolouashtiany",
  "headline": "Computer engineering student at the University of Waterloo. I build, test and debug embedded systems and hardware.",
  "about": "I'm a 20 year old Computer Engineering student studying at the University of Waterloo. Alongside my studies, I love playing Varsity Squash, trying new video games (currently playing Subnautica!), and creating new things from electronics to arts & crafts.",
  "photo": "Parto.jpeg",
  "email": "ptolouas@gmail.com",
  "github": "https://github.com/Parathova",
  "linkedin": "https://www.linkedin.com/in/parto-tolou",
  "devpost": "https://devpost.com/paralock6",
  "resume": "",
  "experience": [
    {
      "role": "Can-Am Accessories Development Intern, Mechatronics & Calibration",
      "org": "Bombardier Recreational Products",
      "dates": "Sept – Dec 2026",
      "points": [
        "Root-caused a lighting software bug using oscilloscopes, function generators, and INCA.",
        "Developed a firmware fix for it in MPLAB (C).",
        "Executed design verification plans (DVPs) over CAN and PWM with BUDS2/3, BusMaster, and Ethernet-connected INCA, reporting bugs to software and other teams with summary reports and recordings.",
        "Built a wiring harness (crimping, soldering), wrote control code, and validated an accessory prototype on a bench setup simulating vehicle controls.",
        "Contributed an Altium schematic for an accessory PCB during design selection."
      ]
    },
    {
      "role": "Electrical Circuits & Instrumentation Lab Tutor",
      "org": "University of Waterloo",
      "dates": "Jan – Apr 2026",
      "points": [
        "Taught first-year circuits to 80+ Management Engineering students through hands-on labs, tutorials, and office hours, covering KVL, KCL, op-amps, diodes, inductors, and capacitors.",
        "Demoed labs beforehand and debugged student circuits with oscilloscopes, power supplies, and DMMs.",
        "Marked labs, helped mark exams, proctored exams, and recommended lab content changes to supervisors."
      ]
    },
    {
      "role": "Regulatory Research & Innovation Assistant",
      "org": "Crystal Claire Cosmetics",
      "dates": "May – Aug 2025",
      "points": [
        "Requested and organized raw material documentation (SDS, regulatory, compliance) from 25+ suppliers, entered it into SAP, and uploaded files to client portals for customer submissions.",
        "Applied Leaping Bunny, ISO, and naturality index standards and built Excel sheets for naturality calculations."
      ]
    },
    
  ],
  "projects": [
    {
      "id": "PCB",
      "title": "Custom PCB for NEMA 17 Motor Driver (KiCad)",
      "type": "Hardware Design",
      "filters": [
        "hardware"
      ],
      "summary": "A 2 layer motor controller PCB created in KiCad. It interfaces an A4988 Driver module, 2 pushbuttons and an Arduino Uno to a Nema-17 Motor.",
      "intro": "A 2 layer motor controller PCB created in KiCad. It interfaces an A4988 Driver module, 2 pushbuttons and an Arduino Uno to a Nema-17 Motor.",
      "points": [],
      "tags": [
        "PCB Design",
        "Hardware",
        "KiCad"
      ],
      "cover": "PCB_Photos/myFirstPCB.png",
      "images": [
        "PCB_Photos/myFirstPCB.png",
        "PCB_Photos/MyFirstPCBDesign.png",
        "PCB_Photos/myFirstPCBSchematic.png"
      ]
    },
    {
      "id": "FPGA",
      "title": "FPGA-Based Traffic Controller (VHDL)",
      "type": "Embedded",
      "filters": [
        "embedded",
        "hardware"
      ],
      "summary": "An FPGA-based traffic controller in VHDL using Quartus Prime and a Moore state machine architecture.",
      "intro": "An FPGA-based traffic controller in VHDL using Quartus Prime and a Moore state machine architecture.",
      "points": [
        "Implemented a synchronous traffic light controller with pedestrian crossing functionality on an FPGA.",
        "Designed circuit schematics and integrated logic gates with timing-based state transitions.",
        "Developed 4 testing protocols and simulations to validate timing accuracy, display behaviour, and input handling."
      ],
      "tags": [
        "Embedded",
        "Hardware",
        "FPGA"
      ],
      "cover": "FPGA_Photos/FPGA.jpeg",
      "images": [
        "FPGA_Photos/FPGA.jpeg"
      ]
    },
    {
      "id": "riscv",
      "title": "RISC-V LED Counter (Assembly)",
      "type": "Embedded",
      "filters": [
        "embedded",
        "hardware"
      ],
      "summary": "Interrupt-driven LED control using pushbutton input, memory-mapped I/O, and embedded debugging.",
      "intro": "An interrupt-driven embedded project where pushbutton input changes LED state without constant polling.",
      "points": [
        "Configured interrupt handling and control/status registers.",
        "Used memory-mapped I/O to control LED output.",
        "Debugged register and memory behaviour with embedded tooling."
      ],
      "tags": [
        "SparkFun RED-V Thing Plus",
        "Embedded",
        "RISC-V",
        "Interrupts"
      ],
      "cover": "RISC-V Photos/RISC-V.jpeg",
      "images": [
        "RISC-V Photos/RISC-V.jpeg"
      ]
    },
    {
      "id": "medicine",
      "title": "STM32-Based Medicine Dispenser(C/C++)",
      "type": "Embedded/Firmware",
      "filters": [
        "hardware"
      ],
      "summary": "A medicine dispenser made in a team using two STM32 microcontrollers",
      "intro": "A medicine dispenser made in a team using 2 STM32 microcontrollers",
      "points": [
        "Engineered dispenser using STM32 MCU with UART comm. in C, optimizing servo control for 92% dispensing accuracy",
        "Designed schematics and a 2:1 gear mechanism, authoring 32 pages of technical assembly documentation",
        "Implemented 5 structured testing protocols to validate system and reduce dispensing errors by 43% compared to prototypes."
      ],
      "tags": [
        "embedded",
        "STM32",
        "C++"
      ],
      "cover": "Medicine Dispenser/schematic.png",
      "images": [
        "Medicine Dispenser/medicine.png",
        "Medicine Dispenser/schematic.png"
      ],
      "note": "Image shown is from a very early design iteration."
    },
    {
      "id": "maze",
      "title": "STM32-Controlled Maze Game",
      "type": "Embedded",
      "filters": [
        "hardware",
        "embedded"
      ],
      "summary": "An interactive mechatronic maze game controlled through STM32 firmware and serial communication.",
      "intro": "Developed an interactive mechatronic maze game using STM32-based firmware to control a NEMA 17 stepper motor via serial communication.",
      "points": [
        "Implemented interrupt-driven UART communication on an STM32 to parse incoming commands and update motor control registers.",
        "Ported the initial hardware logic from a manual Arduino prototype to an STM32 architecture to support real-time serial control.",
        "Integrated firmware with a custom motor controller PCB to ensure reliable signal routing between the microcontroller and the motor driver."
      ],
      "tags": [
        "STM32",
        "UART",
        "Embedded",
        "C"
      ],
      "cover": "Maze Game/maze.png",
      "images": [
        "Maze Game/maze.png",
        "Maze Game/maze1.png"
      ],
      "related": "PCB"
    },
    {
      "id": "enghacks",
      "title": "EngHacks Mechanical Egg Transporter",
      "type": "Hardware Design",
      "filters": [
        "hardware"
      ],
      "summary": "A fully non-electrical VEX-based prototype designed to transport an egg from a table to the floor.",
      "intro": "A fully hardware-based EngHacks prototype designed to transport an egg safely from the top of a table to the floor and past a wooden obstacle, without using electricity.",
      "points": [
        "Built a 3-person prototype in 12–14 hours using VEX kit parts and materials purchased under a hackathon budget.",
        "Designed an 8-wheel chassis with 4 wheels on the bottom and 4 wheels on top to support movement before and after descending from the table.",
        "Used elastic bands to power the wheel motion and gravity to lower the vehicle from the table.",
        "Created a clamp-and-rope lowering mechanism to control descent and reduce impact on the egg payload.",
        "Tested a working fast-moving prototype, but final performance was limited by small wheel size and incomplete descent calibration."
      ],
      "tags": [
        "Mechanical Design",
        "VEX",
        "Prototyping"
      ],
      "cover": "EngHacks/enghacks1.png",
      "images": [
        "EngHacks/enghacks1.png",
        "EngHacks/enghacks2.jpg",
        "EngHacks/enghacks3.jpg"
      ]
    },
    {
      "id": "robotics",
      "title": "FIRST Tech Robotics team",
      "type": "Robotics",
      "filters": [
        "hardware",
        "embedded"
      ],
      "summary": "Hardware and outreach executive for FIRST Tech Challenge Robotics Team.",
      "intro": "An FTC robotics project involving the design, assembly, and testing of a competition robot. Achieved 6th place at regional qualifiers and earned 2nd place for the Think Award.",
      "points": [
        "Contributed to the design, assembly, and testing of an FTC competition robot.",
        "Served as Hardware and Outreach Executive, supporting team operations and community events.",
        "Achieved 6th place at regional qualifiers and received 2nd place for the Think Award."
      ],
      "tags": [
        "Robotics",
        "Java",
        "Hardware"
      ],
      "cover": "FIRST Robotics/FIRST4.jpg",
      "images": [
        "FIRST Robotics/FIRST3.jpeg",
        "FIRST Robotics/FIRST1.jpeg",
        "FIRST Robotics/FIRST2.jpeg",
        "FIRST Robotics/FIRST4.jpg"
      ]
    }
  ],
  "skills": {
    "Languages": [
      "C",
      "C++",
      "VHDL",
      "ASSEMBLY (RISC-V)",
      "Python",
      "Java",
      "HTML",
      "CSS",
      "JavaScript",
      "MATLAB"
    ],
    "Hardware & Lab Tools": [
      "STM32",
      "FPGA",
      "Raspberry Pi",
      "Arduino",
      "RED-V Thing Plus",
      "Oscilloscope",
      "Power Supply",
      "Digital Multimeter (DMM)",
      "Soldering Iron",
      "Function Generator",
      "Wiring Harnesses",
      "CAN",
      "PWM"
    ],
    "Software": [
      "Altium Designer",
      "INCA",
      "BUDS",
      "BusMaster",
      "MPLAB",
      "Confluence",
      "KiCad (PCB Design)",
      "Quartus Prime",
      "STMCubeIDE",
      "PlatformIO",
      "Git"
    ]
  },
  "coursework": [
    "ECE-224: Embedded Microprocessor Systems (C, Verilog, VHDL)",
    "ECE-240: Electronic Circuits",
    "ECE-298: Instrumentation and Prototyping Laboratory",
    "ECE-252: Systems Programming and Concurrency (C, Linux)",
    "ECE-250: Data Structures & Algorithms (C++)"
  ]
};
