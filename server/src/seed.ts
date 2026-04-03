/**
 * Seed the MaterialPrice table with initial Nigerian construction market data.
 * Run once: npm run db:seed
 */
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const prices = [
  { label: "Dangote Cement (50kg)",   value: "₦8,500",   unit: "/bag",    change: 2.4  },
  { label: "BUA Cement (50kg)",       value: "₦8,200",   unit: "/bag",    change: 1.8  },
  { label: "Iron Rod 16mm (Y16)",     value: "₦1,420",   unit: "/kg",     change: -1.2 },
  { label: "Iron Rod 12mm (Y12)",     value: "₦1,380",   unit: "/kg",     change: -0.8 },
  { label: "Binding Wire",            value: "₦2,100",   unit: "/kg",     change: 0.5  },
  { label: "Sharp Sand",              value: "₦95,000",  unit: "/tipper", change: 3.1  },
  { label: "Granite (3/4\")",         value: "₦145,000", unit: "/tipper", change: 2.7  },
  { label: "Hollow Blocks (9\")",     value: "₦850",     unit: "/unit",   change: 1.5  },
  { label: "Plywood (8×4 ft)",        value: "₦6,800",   unit: "/sheet",  change: -0.4 },
  { label: "Skilled Labour",          value: "₦12,000",  unit: "/day",    change: 4.2  },
  { label: "Unskilled Labour",        value: "₦6,500",   unit: "/day",    change: 3.8  },
  { label: "Diesel",                  value: "₦1,350",   unit: "/litre",  change: -2.1 },
  { label: "PVC Pipe (110mm)",        value: "₦4,200",   unit: "/length", change: 0.9  },
  { label: "Roofing Sheet (0.55mm)",  value: "₦3,800",   unit: "/m²",     change: 1.3  },
];

const projects = [
  {
    title: "Niger River Bridge Extension",
    category: "Infrastructure",
    location: "Bida, Niger State",
    timeline: "2022–2024",
    status: "Completed",
    progress: 100,
    featured: true,
    description: "A 450-meter reinforced concrete bridge spanning the Niger River, designed to withstand seasonal flooding and support heavy vehicular traffic. The project included approach roads, drainage systems, and safety barriers.",
    problem: "The existing river crossing relied on a single-lane ferry service that caused daily bottlenecks for over 15,000 commuters and commercial vehicles, severely limiting economic activity between Bida and surrounding communities.",
    solution: "Deployed cofferdam technology and prefabricated bridge segments to accelerate construction during dry seasons. Deep pile foundations were engineered to handle the complex riverbed geology.",
    costEfficiency: "Prefabrication of bridge segments off-site reduced on-site labour costs by 22% and cut the construction timeline by 8 months, saving an estimated ₦480 million against the original budget.",
    milestones: [
      { label: "Site Survey & Geotechnical Study", date: "Jan 2022", completed: true },
      { label: "Foundation & Pile Works", date: "Jun 2022", completed: true },
      { label: "Superstructure Erection", date: "Mar 2023", completed: true },
      { label: "Approach Roads & Drainage", date: "Oct 2023", completed: true },
      { label: "Commissioning & Handover", date: "Apr 2024", completed: true },
    ],
  },
  {
    title: "Lagos–Ibadan Expressway Section C",
    category: "Roads",
    location: "Sagamu, Ogun State",
    timeline: "2021–2023",
    status: "Completed",
    progress: 100,
    featured: true,
    description: "12km dual carriageway section with 6 lanes, incorporating modern drainage, service roads, and interchange ramps. Designed for 20-year lifecycle with heavy traffic loading.",
    problem: "The existing road section was a major bottleneck on Nigeria's busiest inter-state corridor, with chronic potholes, inadequate drainage causing flooding, and no service roads forcing pedestrians onto the carriageway.",
    solution: "Implemented phased traffic management plans to maintain flow during construction. Used geosynthetic reinforcement for stabilization of weak subgrade in swamp areas, and installed a comprehensive underground drainage network.",
    costEfficiency: "Value engineering on the drainage design reduced material costs by ₦120 million while improving hydraulic performance. Phased construction avoided the need for a full road closure, saving an estimated ₦200 million in diversion costs.",
    milestones: [
      { label: "Route Survey & Design", date: "Feb 2021", completed: true },
      { label: "Earthworks & Drainage", date: "Aug 2021", completed: true },
      { label: "Sub-base & Base Course", date: "Feb 2022", completed: true },
      { label: "Asphalt Paving", date: "Sep 2022", completed: true },
      { label: "Markings, Signage & Handover", date: "Jun 2023", completed: true },
    ],
  },
  {
    title: "Abuja Commercial Complex",
    category: "Buildings",
    location: "Central Business District, FCT Abuja",
    timeline: "2023–2025",
    status: "In Progress",
    progress: 65,
    featured: true,
    description: "A 12-story mixed-use development featuring office spaces, retail outlets, and underground parking. Steel-frame construction with curtain wall facades for energy efficiency.",
    problem: "The CBD faced a critical shortage of Grade-A office space, with occupancy rates above 95% and rents rising 40% in two years, pushing businesses to less accessible locations outside the city core.",
    solution: "Adopted just-in-time material delivery and used tower cranes with noise-dampening technology to comply with CBD regulations. BIM coordination ensured zero clashes between structural, MEP, and architectural systems.",
    costEfficiency: "BIM clash detection eliminated ₦85 million in potential rework costs. The curtain wall facade system is projected to reduce tenant energy bills by 35% compared to conventional construction.",
    milestones: [
      { label: "Foundation & Basement", date: "Jan 2023", completed: true },
      { label: "Steel Frame (Floors 1–6)", date: "Aug 2023", completed: true },
      { label: "Steel Frame (Floors 7–12)", date: "Mar 2024", completed: true },
      { label: "Curtain Wall & Facade", date: "Oct 2024", completed: false },
      { label: "MEP & Fit-out", date: "Apr 2025", completed: false },
      { label: "Commissioning & Handover", date: "Dec 2025", completed: false },
    ],
  },
  {
    title: "Lekki Deep Sea Port Access Road",
    category: "Roads",
    location: "Lekki, Lagos State",
    timeline: "2020–2022",
    status: "Completed",
    progress: 100,
    featured: false,
    description: "8km heavy-duty access road designed for container truck traffic, including 3 roundabouts and 2 flyover bridges connecting the port to the Lekki-Epe Expressway.",
    problem: "The Lekki Deep Sea Port lacked a dedicated access road, meaning container trucks would have shared the existing Lekki-Epe Expressway, which was not designed for heavy axle loads and would have deteriorated rapidly.",
    solution: "Used sand-fill compaction with wick drains for ground improvement on swampy terrain. Coordinated scheduling with port construction contractors to ensure the road was ready for port commissioning.",
    costEfficiency: "Early completion of the access road 3 months ahead of schedule allowed port operations to begin earlier, generating an estimated ₦1.2 billion in additional port revenue in the first year.",
    milestones: [
      { label: "Land Reclamation & Ground Improvement", date: "Mar 2020", completed: true },
      { label: "Earthworks & Drainage", date: "Oct 2020", completed: true },
      { label: "Flyover Bridge Construction", date: "Apr 2021", completed: true },
      { label: "Pavement & Roundabouts", date: "Nov 2021", completed: true },
      { label: "Handover", date: "Mar 2022", completed: true },
    ],
  },
  {
    title: "Kaduna Water Treatment Plant",
    category: "Infrastructure",
    location: "Kaduna South, Kaduna State",
    timeline: "2019–2021",
    status: "Completed",
    progress: 100,
    featured: false,
    description: "Construction of a 50,000 m³/day water treatment facility including intake structures, sedimentation tanks, filtration units, and 15km distribution pipeline network.",
    problem: "Over 800,000 residents of Kaduna South had no access to treated piped water, relying on boreholes and surface water sources with high contamination risk, contributing to waterborne disease outbreaks.",
    solution: "Deployed mobile generators and temporary water supply for the remote site. Prefabricated major components off-site to reduce on-site construction time and maintain quality control.",
    costEfficiency: "Off-site prefabrication of tank components reduced on-site construction time by 30% and cut labour costs by ₦160 million. The plant's energy-efficient design reduces operating costs by 18% versus conventional designs.",
    milestones: [
      { label: "Site Preparation & Intake Structure", date: "Jun 2019", completed: true },
      { label: "Sedimentation & Filtration Tanks", date: "Jan 2020", completed: true },
      { label: "Pipeline Network", date: "Sep 2020", completed: true },
      { label: "Electrical & Mechanical Works", date: "Mar 2021", completed: true },
      { label: "Commissioning & Handover", date: "Aug 2021", completed: true },
    ],
  },
  {
    title: "Enugu State Housing Estate",
    category: "Buildings",
    location: "New Haven, Enugu State",
    timeline: "2022–2024",
    status: "Completed",
    progress: 100,
    featured: false,
    description: "150-unit residential estate with community facilities, internal road network, water and sewage systems. Affordable housing designed to international comfort standards.",
    problem: "Enugu State faced a housing deficit of over 200,000 units, with low-income earners unable to afford market-rate housing. Existing informal settlements lacked basic infrastructure.",
    solution: "Designed terraced layouts to work with the natural hilly topography, minimizing cut-and-fill volumes. Standardized unit designs allowed repetitive construction, improving speed and reducing waste.",
    costEfficiency: "Standardized construction reduced per-unit cost by 28% compared to bespoke designs, bringing the average unit cost to ₦8.5 million — within reach of the target income bracket with mortgage financing.",
    milestones: [
      { label: "Site Clearing & Earthworks", date: "Feb 2022", completed: true },
      { label: "Infrastructure (Roads, Water, Sewage)", date: "Aug 2022", completed: true },
      { label: "Housing Units Phase 1 (75 units)", date: "Mar 2023", completed: true },
      { label: "Housing Units Phase 2 (75 units)", date: "Oct 2023", completed: true },
      { label: "Community Facilities & Handover", date: "Apr 2024", completed: true },
    ],
  },
];

async function main() {
  console.log("Seeding material prices...");
  for (const p of prices) {
    await prisma.materialPrice.upsert({
      where:  { label: p.label },
      update: p,
      create: p,
    });
  }
  console.log(`✓ Seeded ${prices.length} prices.`);

  console.log("Seeding projects...");
  for (const proj of projects) {
    const { milestones, ...projectData } = proj;
    const existing = await prisma.project.findFirst({ where: { title: projectData.title } });
    if (!existing) {
      await prisma.project.create({
        data: {
          ...projectData,
          milestones: { create: milestones },
        },
      });
    }
  }
  console.log(`✓ Seeded ${projects.length} projects.`);

  console.log("Seeding admin user...");
  await prisma.user.upsert({
    where: { email: "info@olusamccc.qzz.i" },
    update: {},
    create: { name: "Olumide Moyeolu Samson", email: "info@olusamccc.qzz.i", role: "admin" },
  });
  console.log("✓ Seeded admin user.");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
