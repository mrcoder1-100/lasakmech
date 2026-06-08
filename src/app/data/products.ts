export interface Product {
  id: string;
  name: string;
  subName: string;
  price: string;
  description: string;
  folderPath: string;
  themeColor: string;
  gradient: string;
  features: string[];
  stats: { label: string; val: string }[];
  section1: { title: string; subtitle: string };
  section2: { title: string; subtitle: string };
  section3: { title: string; subtitle: string };
  section4: { title: string; subtitle: string };
  detailsSection: {
    title: string;
    description: string;
    imageAlt: string;
  };
  manufacturingSection: {
    title: string;
    description: string;
  };
  buyNowSection: {
    price: string;
    unit: string;
    specifications: string[];
    deliveryPromise: string;
    warranty: string;
  };
  // Extended fields for dynamic canvas sequence loading
  fileExtension: "jpg" | "webp";
  totalFrames: number;
  videoPath?: string;
}

export const products: Product[] = [
  {
    id: "gear",
    name: "Precision Gear Assembly",
    subName: "Ultra-Low Backlash Hypoid Drive",
    price: "$2,450",
    description: "Designed for high-torque robotics and aerospace positioning, featuring zero-backlash meshing, case-hardened alloy steels, and sub-micron dimensional accuracy.",
    folderPath: "gear",
    themeColor: "#f97316", // Industrial Orange
    gradient: "from-orange-500 via-amber-500 to-yellow-600",
    features: [
      "Angular backlash < 0.5 arc-min",
      "Case-hardened steel (62 HRC)",
      "High torque density efficiency",
      "Integrated cross-roller bearing"
    ],
    stats: [
      { label: "Backlash Limit", val: "0.5 Arc-Min" },
      { label: "Max Torque", val: "1,200 Nm" },
      { label: "Material HRC", val: "62 HRC" },
      { label: "Gear Ratio", val: "80:1" }
    ],
    section1: {
      title: "Engineered for Zero Backlash",
      subtitle: "The ultimate drive assembly for precision robotics and astronomical tracking, achieving unparalleled positioning repeatability."
    },
    section2: {
      title: "Sub-Micron CNC Profile Grinding",
      subtitle: "Each tooth profile is ground on specialized 5-axis CNC machines to a roughness average (Ra) of less than 0.1 micrometers, reducing friction and noise."
    },
    section3: {
      title: "98.5% Power Transmission Efficiency",
      subtitle: "Innovative hypoid geometry minimizes sliding friction losses, ensuring maximum output torque and energy conservation under extreme loads."
    },
    section4: {
      title: "Aerospace-Grade Materials and Heat-Treat",
      subtitle: "Constructed using vacuum-melted steel alloy, carb-nitrided to 62 Rockwell C hardness for wear resistance exceeding 10,000 operational hours."
    },
    detailsSection: {
      title: "Technical Breakdown & Hypoid Engineering",
      description: "Our Precision Gear Assembly employs a unique offset hypoid configuration that combines the high load capacity of worm gears with the extreme efficiency of helical drives. Sealed with synthetic low-viscosity fluorinated grease, it guarantees performance from -40°C to +125°C without leaking or degradation.",
      imageAlt: "Exploded blueprint schematic of the hypoid gear assembly showing internal roller bearings and spline rings"
    },
    manufacturingSection: {
      title: "Advanced Materials & Inspection Metrology",
      description: "Machined in our class-10,000 cleanroom facilities using German-engineered 5-axis machining centers. Every unit undergoes non-destructive ultrasonic inspection for internal micro-cracks, and is checked on a Zeiss Coordinate Measuring Machine (CMM) to verify deviations under 0.8 micrometers."
    },
    buyNowSection: {
      price: "2,450",
      unit: "Per Assembly Unit",
      specifications: [
        "ISO 1328 Grade 4 Gear Accuracy",
        "Axial Runout: < 1.2 μm",
        "Radial Runout: < 1.5 μm",
        "Mass: 3.4 kg",
        "Input Speed Limit: 6,500 RPM"
      ],
      deliveryPromise: "Worldwide expedited dispatch. Standard configuration units ship within 3-5 business days.",
      warranty: "36-Month Comprehensive Structural and Performance Warranty"
    },
    fileExtension: "jpg",
    totalFrames: 200,
    videoPath: "/videos/gear.mp4"
  },
  {
    id: "turbine",
    name: "Aerospace Turbine Component",
    subName: "Single-Crystal Superalloy Blade",
    price: "$8,900",
    description: "Vacuum-cast single-crystal turbine blades engineered for commercial jet engines and gas turbines, designed to operate in environments exceeding the alloy's melting point.",
    folderPath: "turbine",
    themeColor: "#06b6d4", // Electric Cyan
    gradient: "from-cyan-500 via-sky-500 to-blue-600",
    features: [
      "Single-crystal microstructure",
      "Thermal barrier coating (TBC)",
      "Internal cooling passages",
      "Tested at speeds up to 15k RPM"
    ],
    stats: [
      { label: "Max Operating Temp", val: "1,650°C" },
      { label: "Rotational Limit", val: "15,000 RPM" },
      { label: "Superalloy Base", val: "Nickel-CMSX-4" },
      { label: "Service Life", val: "25,000 Hrs" }
    ],
    section1: {
      title: "Defying Thermal Limits",
      subtitle: "Engineered to operate in high-pressure combustion zones where gas temperatures exceed the blade's alloy melting point by 150°C."
    },
    section2: {
      title: "Eliminating Grain Boundaries",
      subtitle: "Cast in specialized vacuum induction furnaces, solidification is controlled dynamically to force a single crystal growth direction, eliminating creep failures."
    },
    section3: {
      title: "Laser-Drilled Film Cooling",
      subtitle: "Complex internal convective channels force compressed air through microscopic, laser-drilled exit ports, shielding the blade surface in a layer of cool air."
    },
    section4: {
      title: "Yttria-Stabilized Zirconia Barrier",
      subtitle: "Plasma-sprayed thermal barrier coatings provide a 0.2mm ceramic blanket, reducing metal temperatures by up to 100°C for extreme durability."
    },
    detailsSection: {
      title: "Micro-Structural & Superalloy Engineering",
      description: "Using the third-generation nickel-based superalloy CMSX-4, this blade features high concentrations of Rhenium and Cobalt to resist plastic deformation. The single-crystal structure means zero grain-boundary cracking under centrifugal stresses exceeding 20,000 Gs.",
      imageAlt: "Microscopic grain structure analysis showing single-crystal orientation and laser-drilled cooling channels"
    },
    manufacturingSection: {
      title: "Precision casting & X-ray Metrology",
      description: "Vacuum investment cast using premium alumina-silica shell molds. Post-cast treatments include Hot Isostatic Pressing (HIP) to remove internal microporosities. Every single blade undergoes real-time digital X-ray scan and fluorescent penetrant inspect to guarantee structural integrity."
    },
    buyNowSection: {
      price: "8,900",
      unit: "Per Blade Component",
      specifications: [
        "Material: Nickel Superalloy CMSX-4",
        "Coating: YSZ Thermal Barrier",
        "Cooling: Multiphase Internal Channels",
        "FAA Airworthiness Certification Available",
        "Mass: 420 g"
      ],
      deliveryPromise: "Aerospace custom certified item. Manufactured to order; standard production lead time is 6 weeks.",
      warranty: "10,000 Operating Hours or 24-Month Aerospace Flight Operations Warranty"
    },
    fileExtension: "webp",
    totalFrames: 120
  },
  {
    id: "robotics",
    name: "Robotic Joint Module",
    subName: "Integrated Frameless Actuator",
    price: "$4,120",
    description: "Compact, high-torque smart joint integrating a frameless brushless motor, absolute encoders, magnetic brakes, and an EtherCAT controller.",
    folderPath: "robotics",
    themeColor: "#3b82f6", // Electric Blue
    gradient: "from-blue-600 via-indigo-500 to-violet-600",
    features: [
      "Integrated EtherCAT protocol",
      "Dual 19-bit absolute encoders",
      "Direct drive hollow shaft",
      "Power-off safety brake"
    ],
    stats: [
      { label: "Encoder Resolution", val: "19-Bit Absolute" },
      { label: "Static Holding Torque", val: "45 Nm" },
      { label: "Supply Voltage", val: "48 VDC" },
      { label: "Hollow Shaft Dia.", val: "25 mm" }
    ],
    section1: {
      title: "All-in-One Kinematic Joint",
      subtitle: "Everything needed for high-payload robotic arms, collaborative automation, and advanced exoskeletons inside a single lightweight anodized shell."
    },
    section2: {
      title: "Hollow Shaft Architecture",
      subtitle: "A 25mm central bore allows communication wires, high-pressure air lines, and lasers to pass straight through the center of the joint, preventing cable twist."
    },
    section3: {
      title: "Dual-Loop Absolute Encoder Feedback",
      subtitle: "Monitors joint position before and after the harmonic speed reducer, compensating for mechanical deflection and achieving 0.001° path precision."
    },
    section4: {
      title: "Real-time EtherCAT Networking",
      subtitle: "Provides sub-millisecond control loop response, enabling dynamic force feedback, collision detection, and cooperative safety limits."
    },
    detailsSection: {
      title: "Integrated Actuator Electronics & Safety",
      description: "The module houses a high-flux frameless PMSM motor with neodymium magnets, coupled to an lightweight harmonic gearing. A spring-loaded magnetic safety brake acts instantly in case of power interruption, preventing structural collapse under load.",
      imageAlt: "CAD cross-section of the hollow-shaft actuator highlighting PCB placement, brake coil, and dual encoders"
    },
    manufacturingSection: {
      title: "CNC Shell Milling & Calibration",
      description: "The exterior housing is milled from a solid block of aircraft-grade 7075-T6 aluminum, hard-anodized for corrosion and abrasion protection. Custom calibration routines map mechanical inaccuracies into the onboard flash memory for sub-arcsecond accuracy."
    },
    buyNowSection: {
      price: "4,120",
      unit: "Per Kinematic Joint",
      specifications: [
        "Input Voltage: 24 - 48 VDC",
        "Control Protocol: EtherCAT / CANopen",
        "Dynamic Torque Peak: 110 Nm",
        "Ingress Protection: IP65 Rated",
        "Operating Temperature: -20°C to +60°C"
      ],
      deliveryPromise: "Standard configurations ship in 7-10 business days. Custom cable options add 3 days.",
      warranty: "24-Month Wear-and-Tear Collaborative Application Warranty"
    },
    fileExtension: "webp",
    totalFrames: 120
  }
];
