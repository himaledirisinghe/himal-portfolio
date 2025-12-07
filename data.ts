import { Project, Experience, SkillCategory } from './types';

// Use a placeholder for the profile image, user should replace this with the actual file path or URL
export const PROFILE_IMAGE = "images/profile_image.png"; 

// Replace this with your actual Google Drive Share Link
// Ensure the link has "Anyone with the link" access permission
export const RESUME_LINK = "https://drive.google.com/file/d/YOUR_GOOGLE_DRIVE_FILE_ID/view?usp=sharing";

export const CONTACT_INFO = {
  name: "Himal Edirisinghe",
  role: "IoT Project Developer (Assistant Engineer)",
  email: "dhke1996@gmail.com",
  phone: "+94 76 841 6364",
  linkedin: "linkedin.com/in/himal-edirisinghe",
  github: "github.com/himaledirisinghe",
  location: "Kalutara, Sri Lanka",
  bio: "Motivated and detail-oriented Software Developer with hands-on experience in IoT systems, automation, and full-stack development. Proven ability to design and implement production-level solutions involving Python, C#, JS, MQTT, OPC UA, Modbus, and industrial automation."
};

export const SKILLS: SkillCategory[] = [
  {
    name: "Languages",
    skills: ["Python", "JavaScript", "TypeScript", "C#", "C++", "Java", "PHP", "SQL"]
  },
  {
    name: "Frontend & Mobile",
    skills: ["React.js", "React Native", "HTML5", "CSS3", "Tailwind CSS", "Redux"]
  },
  {
    name: "Backend & APIs",
    skills: ["Node.js", "Express.js", "REST APIs", "WebSocket"]
  },
  {
    name: "IoT & Automation",
    skills: ["MQTT", "OPC UA", "Modbus", "PLC (Ladder Logic)", "Node-RED", "Arduino/ESP32", "Raspberry Pi", "ROS2"]
  },
  {
    name: "AI & Data",
    skills: ["TensorFlow", "Keras", "Pandas", "NumPy", "OpenCV (Computer Vision)"]
  }
];

export const EXPERIENCE: Experience[] = [
  {
    id: "exp1",
    role: "IoT Project Developer",
    company: "Atlas Axillia Co. (Pvt) Ltd.",
    period: "01/2025 - Present",
    description: [
      "Optimized gantry palletizer control logic with collision-avoidance path planning.",
      "Enhanced robust error recovery across AMR, gantry, and laser marker, reducing system stoppages.",
      "Created a GUI integrating emergency stops, curtain sensors, and stack-light systems.",
      "Modernized Web Apps with WebSocket for real-time monitoring and weight adjustments."
    ],
    technologies: ["Python", "PyQT5", "Express.js", "WebSocket", "Modbus"]
  },
  {
    id: "exp2",
    role: "Intern Software Developer",
    company: "Atlas Axillia Co. (Pvt) Ltd.",
    period: "06/2023 - 12/2024",
    description: [
      "Engineered a MySQL-based workflow to synchronize five integrated software systems.",
      "Developed Python controllers for PLC-driven conveyor and gantry.",
      "Built Web Apps to manage AMR tasks and dynamic REST API control.",
      "Mentored a university team on ROS2-based TurtleBot development."
    ],
    technologies: ["Python", "C#", "React", "Node.js", "MySQL", "ROS2", "OPC UA"]
  },
  {
    id: "exp3",
    role: "Freelance Software Developer",
    company: "Self-Employed",
    period: "04/2024 - 08/2024",
    description: [
      "Built a production report generator system reading Xinje PLC data via Modbus.",
      "Created a UI for reports and dashboards."
    ],
    technologies: ["Python", "C++", "Modbus", "MySQL"]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "palletizing-gantry-amr",
    title: "Automated Palletizing Gantry & AMR System",
    category: "Automation",
    shortDescription: "A massive system automating the transportation and palletizing of corrugated boxes using Gantry robots and AMRs.",
    fullDescription: "This project automated the transportation of corrugated boxes from 8 packing stations to a gantry area. It involved measuring box weights, printing package details via Laser Marking, and placing boxes on 9 different pallets. The system coordinates between Conveyors, Gantry Robots, and Autonomous Mobile Robots (AMR).",
    features: [
      "Automated pallet handling from 3 to 8 positions.",
      "Collision-avoidance path planning.",
      "Real-time monitoring via WebSocket.",
      "Handles 157 boxes/day with 6 packing stations supported.",
      "Custom AMR requesting web app for operators."
    ],
    technologies: ["Python", "MySQL", "Node.js", "Express.js", "React", "PLC", "Modbus"],
    timeline: "Oct 2023 - Sept 2024",
    tags: ["Industrial IoT", "Robotics", "Full Stack"],
    images: [
      "https://picsum.photos/id/1/800/600", // Replace with Gantry photo
      "https://picsum.photos/id/20/800/600", // Replace with AMR photo
      "https://picsum.photos/id/119/800/600"  // Replace with Dashboard photo
    ]
  },
  {
    id: "operator-dashboard",
    title: "Real-time Operator Dashboard",
    category: "Web",
    shortDescription: "A React/Node.js dashboard displaying real-time details about machines, products, and operators.",
    fullDescription: "This dashboard visualizes data received from PLCs and HMIs via MQTT. It allows management and operators to view machine status (PA01 to PA09), production counts, and operator details in real-time. It includes a mobile-responsive view for access via local area network.",
    features: [
      "Live MQTT data visualization.",
      "Responsive design for mobile and desktop.",
      "Historical data analysis.",
      "Integration with Entgra MQTT broker."
    ],
    technologies: ["React.js", "Node.js", "MySQL", "MQTT", "Tailwind CSS"],
    tags: ["Dashboard", "Real-Time", "Data Visualization"],
    images: [
      "https://picsum.photos/id/48/800/600",
      "https://picsum.photos/id/60/800/600"
    ]
  },
  {
    id: "sales-decision-assistant",
    title: "Sales Decision Assistant AI",
    category: "AI",
    shortDescription: "Python application using LSTM models to predict sales batches.",
    fullDescription: "Developed a Python application integrating data preprocessing and a TensorFlow LSTM model to predict and save batch sales for all products. This assists the sales team in making data-driven decisions regarding inventory and production targets.",
    features: [
      "LSTM Neural Network for prediction.",
      "Data preprocessing pipeline.",
      "Tkinter GUI for easy interaction.",
      "Batch sales forecasting."
    ],
    technologies: ["Python", "TensorFlow", "Keras", "Pandas", "Tkinter"],
    tags: ["Machine Learning", "AI", "Data Science"],
    images: [
      "https://picsum.photos/id/201/800/600",
      "https://picsum.photos/id/445/800/600"
    ]
  },
  {
    id: "inm-data-sending",
    title: "INM Data Integration Pipeline",
    category: "IoT",
    shortDescription: "OPC UA to MQTT bridge for Injection Molding Machines.",
    fullDescription: "A Python program that reads data from Injection Molding Machines via OPC UA, combines it with HMI data sent via MQTT, and pushes unified records to a central server and MySQL database. Includes a Tkinter GUI for configuration.",
    features: [
      "OPC UA Data Extraction.",
      "MQTT bridging.",
      "Automatic data redundancy and recovery.",
      "GUI for managing IP addresses and topics."
    ],
    technologies: ["Python", "OPC UA", "MQTT", "Tkinter", "MySQL", "Node-RED"],
    tags: ["IoT", "Backend", "Industrial Automation"],
    images: [
      "https://picsum.photos/id/3/800/600",
      "https://picsum.photos/id/180/800/600"
    ]
  },
  {
    id: "pen-parts-app",
    title: "Pen Parts R&D Web App",
    category: "Web",
    shortDescription: "Web application for configuring pen designs and calculating costs.",
    fullDescription: "Created for the R&D department to facilitate the choice of back plugs, barrels, and nose cones among various designs. It generates a preview image (prototype) and calculates the total individual costs and percentages dynamically.",
    features: [
      "Dynamic cost calculation.",
      "Component selection logic.",
      "Visual assembly preview.",
      "User-friendly interface for non-tech staff."
    ],
    technologies: ["JavaScript", "HTML", "CSS", "Logic Handling"],
    tags: ["Frontend", "Tooling"],
    images: [
      "images/Screenshot (1101)j.png",
      "https://youtu.be/EEnSDy4PouE?si=uLyMz4ik4uC7LAtB"
    ]
  },
  {
    id: "amr-request-button",
    title: "AMR Request Hardware Button",
    category: "IoT",
    shortDescription: "Physical ESP32/Arduino button for operators to summon robots.",
    fullDescription: "A hardware solution for operators without smartphones. When powered, the button connects to the router and sends a request to summon the robot to the specific packing station. The station ID and product details can be configured via a web interface.",
    technologies: ["C++", "Arduino", "ESP32", "WiFi"],
    tags: ["Embedded Systems", "Hardware"],
    images: [
      "https://picsum.photos/id/250/800/600"
    ]
  }
];