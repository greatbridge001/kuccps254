// ============================================================
// FULL KUCCPS + KMTC COURSE DATASET
// Grading: A=12, A-=11, B+=10, B=9, B-=8, C+=7, C=6,
//          C-=5, D+=4, D=3, D-=2, E=1
// ============================================================

const GRADE_MAP = {
  "A": 12, "A-": 11, "B+": 10, "B": 9, "B-": 8,
  "C+": 7, "C": 6, "C-": 5, "D+": 4, "D": 3, "D-": 2, "E": 1
};

const courses = [

  // ============================================================
  // KMTC COURSES
  // ============================================================
  {
    name: "Diploma in Nursing",
    category: "Health Sciences",
    level: "Diploma",
    minMean: "C",
    subjectRequirements: { "Biology": "C", "Chemistry": "C-", "English": "C-" },
    clusterSubjects: ["Biology", "Chemistry", "English", "Mathematics"],
    source: "KMTC",
    duration: "3 years",
    description: "Train to become a registered nurse in clinical settings."
  },
  {
    name: "Diploma in Clinical Medicine",
    category: "Health Sciences",
    level: "Diploma",
    minMean: "C",
    subjectRequirements: { "Biology": "C", "Chemistry": "C-", "English": "C-" },
    clusterSubjects: ["Biology", "Chemistry", "English", "Mathematics"],
    source: "KMTC",
    duration: "3 years",
    description: "Train as a clinical officer to diagnose and treat patients."
  },
  {
    name: "Diploma in Medical Laboratory Sciences",
    category: "Health Sciences",
    level: "Diploma",
    minMean: "C",
    subjectRequirements: { "Biology": "C", "Chemistry": "C-", "English": "C-" },
    clusterSubjects: ["Biology", "Chemistry", "Mathematics"],
    source: "KMTC",
    duration: "3 years",
    description: "Perform diagnostic laboratory tests and analyses."
  },
  {
    name: "Diploma in Pharmacy Technology",
    category: "Health Sciences",
    level: "Diploma",
    minMean: "C",
    subjectRequirements: { "Biology": "C-", "Chemistry": "C", "English": "C-" },
    clusterSubjects: ["Biology", "Chemistry", "Mathematics"],
    source: "KMTC",
    duration: "3 years",
    description: "Dispense medicines and manage pharmacy operations."
  },
  {
    name: "Diploma in Public Health",
    category: "Health Sciences",
    level: "Diploma",
    minMean: "C",
    subjectRequirements: { "Biology": "C", "English": "C-" },
    clusterSubjects: ["Biology", "Chemistry", "English"],
    source: "KMTC",
    duration: "3 years",
    description: "Promote community health and disease prevention."
  },
  {
    name: "Diploma in Nutrition and Dietetics",
    category: "Health Sciences",
    level: "Diploma",
    minMean: "C",
    subjectRequirements: { "Biology": "C-", "Chemistry": "C-", "English": "C-" },
    clusterSubjects: ["Biology", "Chemistry", "Home Science"],
    source: "KMTC",
    duration: "3 years",
    description: "Plan and supervise preparation of meals and food programs."
  },
  {
    name: "Diploma in Community Health",
    category: "Health Sciences",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Biology": "C-", "English": "D+" },
    clusterSubjects: ["Biology", "English"],
    source: "KMTC",
    duration: "3 years",
    description: "Deliver healthcare services at the community level."
  },
  {
    name: "Diploma in Health Records and Information Management",
    category: "Health Sciences",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "English": "C-", "Mathematics": "D+" },
    clusterSubjects: ["Mathematics", "English"],
    source: "KMTC",
    duration: "3 years",
    description: "Manage patient health records and health information systems."
  },
  {
    name: "Diploma in Orthopaedic Technology",
    category: "Health Sciences",
    level: "Diploma",
    minMean: "C",
    subjectRequirements: { "Biology": "C-", "Chemistry": "C-", "English": "C-" },
    clusterSubjects: ["Biology", "Chemistry", "Physics"],
    source: "KMTC",
    duration: "3 years",
    description: "Fabricate and fit orthopaedic appliances and prosthetics."
  },
  {
    name: "Diploma in Physiotherapy",
    category: "Health Sciences",
    level: "Diploma",
    minMean: "C",
    subjectRequirements: { "Biology": "C", "Chemistry": "C-", "Physics": "D+" },
    clusterSubjects: ["Biology", "Chemistry", "Physics"],
    source: "KMTC",
    duration: "3 years",
    description: "Help patients recover physical function through therapeutic exercises."
  },
  {
    name: "Diploma in Occupational Therapy",
    category: "Health Sciences",
    level: "Diploma",
    minMean: "C",
    subjectRequirements: { "Biology": "C-", "English": "C-" },
    clusterSubjects: ["Biology", "English"],
    source: "KMTC",
    duration: "3 years",
    description: "Help patients develop, recover, and improve daily living skills."
  },
  {
    name: "Diploma in Medical Engineering",
    category: "Health Sciences",
    level: "Diploma",
    minMean: "C",
    subjectRequirements: { "Mathematics": "C-", "Physics": "C-", "English": "C-" },
    clusterSubjects: ["Mathematics", "Physics", "Chemistry"],
    source: "KMTC",
    duration: "3 years",
    description: "Maintain and repair medical equipment in healthcare facilities."
  },
  {
    name: "Diploma in Dental Technology",
    category: "Health Sciences",
    level: "Diploma",
    minMean: "C",
    subjectRequirements: { "Biology": "C-", "Chemistry": "C-", "English": "C-" },
    clusterSubjects: ["Biology", "Chemistry"],
    source: "KMTC",
    duration: "3 years",
    description: "Construct and repair dental prosthetics and appliances."
  },
  {
    name: "Diploma in Radiography",
    category: "Health Sciences",
    level: "Diploma",
    minMean: "C",
    subjectRequirements: { "Biology": "C", "Physics": "C-", "Chemistry": "C-" },
    clusterSubjects: ["Biology", "Physics", "Mathematics"],
    source: "KMTC",
    duration: "3 years",
    description: "Produce medical images using X-rays, MRI, and other technology."
  },
  {
    name: "Diploma in Optometry",
    category: "Health Sciences",
    level: "Diploma",
    minMean: "C",
    subjectRequirements: { "Biology": "C-", "Physics": "C-", "Chemistry": "C-" },
    clusterSubjects: ["Biology", "Physics", "Chemistry"],
    source: "KMTC",
    duration: "3 years",
    description: "Examine, diagnose, and treat visual problems and eye diseases."
  },
  {
    name: "Certificate in Community Health Assistance",
    category: "Health Sciences",
    level: "Certificate",
    minMean: "D+",
    subjectRequirements: { "Biology": "D", "English": "D" },
    clusterSubjects: ["Biology", "English"],
    source: "KMTC",
    duration: "2 years",
    description: "Provide basic healthcare services in community settings."
  },
  {
    name: "Certificate in Health Promotion",
    category: "Health Sciences",
    level: "Certificate",
    minMean: "D+",
    subjectRequirements: { "English": "D", "Biology": "D" },
    clusterSubjects: ["Biology", "English"],
    source: "KMTC",
    duration: "2 years",
    description: "Promote healthy lifestyles and disease prevention in communities."
  },

  // ============================================================
  // KUCCPS - ICT COURSES
  // ============================================================
  {
    name: "Diploma in Information Technology",
    category: "ICT",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Mathematics": "D+" },
    clusterSubjects: ["Mathematics", "Physics", "Computer Studies"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Study computer systems, networks, and software development."
  },
  {
    name: "Diploma in Computer Science",
    category: "ICT",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Mathematics": "C-" },
    clusterSubjects: ["Mathematics", "Physics", "Computer Studies"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Develop skills in programming, algorithms, and computing systems."
  },
  {
    name: "Diploma in Computer Studies",
    category: "ICT",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Mathematics": "D+" },
    clusterSubjects: ["Mathematics", "Computer Studies"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Gain practical skills in computing and information systems."
  },
  {
    name: "Diploma in Cyber Security",
    category: "ICT",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Mathematics": "C-" },
    clusterSubjects: ["Mathematics", "Computer Studies", "Physics"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Protect computer systems and networks from digital attacks."
  },
  {
    name: "Diploma in Software Engineering",
    category: "ICT",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Mathematics": "C-" },
    clusterSubjects: ["Mathematics", "Computer Studies", "Physics"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Design and develop software applications and systems."
  },
  {
    name: "Diploma in Data Communication and Networking",
    category: "ICT",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Mathematics": "D+", "Physics": "D+" },
    clusterSubjects: ["Mathematics", "Physics", "Computer Studies"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Install and manage computer networks and telecommunications systems."
  },
  {
    name: "Certificate in Computer Applications",
    category: "ICT",
    level: "Certificate",
    minMean: "D",
    subjectRequirements: { "Mathematics": "D" },
    clusterSubjects: ["Mathematics", "Computer Studies"],
    source: "KUCCPS",
    duration: "1 year",
    description: "Master essential computer applications for office and business use."
  },
  {
    name: "Certificate in Information Technology",
    category: "ICT",
    level: "Certificate",
    minMean: "D",
    subjectRequirements: { "Mathematics": "D" },
    clusterSubjects: ["Mathematics", "Computer Studies"],
    source: "KUCCPS",
    duration: "2 years",
    description: "Learn fundamentals of IT systems, support, and basic programming."
  },
  {
    name: "Artisan in Computer Operations",
    category: "ICT",
    level: "Artisan",
    minMean: "E",
    subjectRequirements: {},
    clusterSubjects: [],
    source: "KUCCPS",
    duration: "1 year",
    description: "Operate computers and perform basic data entry and office tasks."
  },

  // ============================================================
  // KUCCPS - ENGINEERING & TECHNOLOGY
  // ============================================================
  {
    name: "Diploma in Electrical and Electronic Engineering",
    category: "Engineering",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Mathematics": "C-", "Physics": "C-" },
    clusterSubjects: ["Mathematics", "Physics"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Design, install, and maintain electrical and electronic systems."
  },
  {
    name: "Diploma in Mechanical Engineering",
    category: "Engineering",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Mathematics": "C-", "Physics": "C-" },
    clusterSubjects: ["Mathematics", "Physics"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Design and maintain mechanical systems, machines, and equipment."
  },
  {
    name: "Diploma in Civil Engineering",
    category: "Engineering",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Mathematics": "C-", "Physics": "C-" },
    clusterSubjects: ["Mathematics", "Physics", "Geography"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Design and construct roads, bridges, buildings, and infrastructure."
  },
  {
    name: "Diploma in Building and Construction",
    category: "Engineering",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Mathematics": "C-", "Physics": "D+" },
    clusterSubjects: ["Mathematics", "Physics"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Oversee construction projects and building activities."
  },
  {
    name: "Diploma in Automotive Engineering",
    category: "Engineering",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Mathematics": "C-", "Physics": "D+" },
    clusterSubjects: ["Mathematics", "Physics"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Repair and maintain motor vehicles and automotive systems."
  },
  {
    name: "Diploma in Welding and Fabrication",
    category: "Engineering",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Mathematics": "D+", "Physics": "D+" },
    clusterSubjects: ["Mathematics", "Physics"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Weld and fabricate metal components for industrial use."
  },
  {
    name: "Diploma in Plumbing and Pipe Fitting",
    category: "Engineering",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Mathematics": "D+" },
    clusterSubjects: ["Mathematics", "Physics"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Install and maintain plumbing systems in buildings."
  },
  {
    name: "Diploma in Refrigeration and Air Conditioning",
    category: "Engineering",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Mathematics": "D+", "Physics": "D+" },
    clusterSubjects: ["Mathematics", "Physics"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Install and maintain refrigeration and HVAC systems."
  },
  {
    name: "Diploma in Telecommunication Engineering",
    category: "Engineering",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Mathematics": "C-", "Physics": "C-" },
    clusterSubjects: ["Mathematics", "Physics"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Design and maintain telecommunications and broadcasting systems."
  },
  {
    name: "Diploma in Mining and Mineral Processing",
    category: "Engineering",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Mathematics": "C-", "Chemistry": "D+" },
    clusterSubjects: ["Mathematics", "Chemistry", "Physics"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Extract and process minerals from the earth."
  },
  {
    name: "Diploma in Architecture",
    category: "Engineering",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Mathematics": "C-", "Physics": "D+" },
    clusterSubjects: ["Mathematics", "Physics", "Art & Design"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Design buildings and spaces with aesthetic and functional excellence."
  },
  {
    name: "Diploma in Geospatial Engineering",
    category: "Engineering",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Mathematics": "C-", "Geography": "D+" },
    clusterSubjects: ["Mathematics", "Geography", "Physics"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Map and analyze geographical data using modern surveying tools."
  },
  {
    name: "Certificate in Electrical Installation",
    category: "Engineering",
    level: "Certificate",
    minMean: "D",
    subjectRequirements: { "Mathematics": "D", "Physics": "D" },
    clusterSubjects: ["Mathematics", "Physics"],
    source: "KUCCPS",
    duration: "2 years",
    description: "Install wiring and electrical systems in residential and commercial buildings."
  },
  {
    name: "Certificate in Mechanical Engineering",
    category: "Engineering",
    level: "Certificate",
    minMean: "D",
    subjectRequirements: { "Mathematics": "D", "Physics": "D" },
    clusterSubjects: ["Mathematics", "Physics"],
    source: "KUCCPS",
    duration: "2 years",
    description: "Perform basic mechanical maintenance and repair tasks."
  },
  {
    name: "Certificate in Motor Vehicle Mechanics",
    category: "Engineering",
    level: "Certificate",
    minMean: "D",
    subjectRequirements: { "Mathematics": "D" },
    clusterSubjects: ["Mathematics", "Physics"],
    source: "KUCCPS",
    duration: "2 years",
    description: "Diagnose and repair faults in motor vehicle engines and systems."
  },
  {
    name: "Certificate in Building Construction",
    category: "Engineering",
    level: "Certificate",
    minMean: "D",
    subjectRequirements: { "Mathematics": "D" },
    clusterSubjects: ["Mathematics"],
    source: "KUCCPS",
    duration: "2 years",
    description: "Perform construction work including masonry and carpentry."
  },
  {
    name: "Certificate in Plumbing",
    category: "Engineering",
    level: "Certificate",
    minMean: "D",
    subjectRequirements: { "Mathematics": "D" },
    clusterSubjects: ["Mathematics"],
    source: "KUCCPS",
    duration: "2 years",
    description: "Install and repair pipes and plumbing fixtures."
  },
  {
    name: "Artisan in Electrical Wiring",
    category: "Engineering",
    level: "Artisan",
    minMean: "E",
    subjectRequirements: {},
    clusterSubjects: [],
    source: "KUCCPS",
    duration: "1 year",
    description: "Wire buildings for domestic and light commercial electrical installations."
  },
  {
    name: "Artisan in Motor Vehicle Mechanics",
    category: "Engineering",
    level: "Artisan",
    minMean: "E",
    subjectRequirements: {},
    clusterSubjects: [],
    source: "KUCCPS",
    duration: "1 year",
    description: "Perform basic motor vehicle repairs and routine maintenance."
  },
  {
    name: "Artisan in Welding",
    category: "Engineering",
    level: "Artisan",
    minMean: "E",
    subjectRequirements: {},
    clusterSubjects: [],
    source: "KUCCPS",
    duration: "1 year",
    description: "Join metal parts by welding using various techniques."
  },
  {
    name: "Artisan in Plumbing",
    category: "Engineering",
    level: "Artisan",
    minMean: "E",
    subjectRequirements: {},
    clusterSubjects: [],
    source: "KUCCPS",
    duration: "1 year",
    description: "Install basic plumbing systems in homes and buildings."
  },
  {
    name: "Artisan in Masonry",
    category: "Engineering",
    level: "Artisan",
    minMean: "E",
    subjectRequirements: {},
    clusterSubjects: [],
    source: "KUCCPS",
    duration: "1 year",
    description: "Build structures using bricks, stones, and concrete blocks."
  },
  {
    name: "Artisan in Carpentry and Joinery",
    category: "Engineering",
    level: "Artisan",
    minMean: "E",
    subjectRequirements: {},
    clusterSubjects: [],
    source: "KUCCPS",
    duration: "1 year",
    description: "Construct and repair wooden structures and furniture."
  },
  {
    name: "Artisan in Painting and Decorating",
    category: "Engineering",
    level: "Artisan",
    minMean: "E",
    subjectRequirements: {},
    clusterSubjects: [],
    source: "KUCCPS",
    duration: "1 year",
    description: "Apply paints and decorative finishes to buildings and surfaces."
  },

  // ============================================================
  // KUCCPS - BUSINESS & COMMERCE
  // ============================================================
  {
    name: "Diploma in Business Administration",
    category: "Business",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: {},
    clusterSubjects: ["Business Studies", "Mathematics", "English"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Manage business operations, human resources, and strategy."
  },
  {
    name: "Diploma in Accounting",
    category: "Business",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Mathematics": "D+" },
    clusterSubjects: ["Mathematics", "Business Studies"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Prepare financial statements and manage organizational accounts."
  },
  {
    name: "Diploma in Banking and Finance",
    category: "Business",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Mathematics": "D+" },
    clusterSubjects: ["Mathematics", "Business Studies"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Manage financial products, banking operations, and investments."
  },
  {
    name: "Diploma in Marketing",
    category: "Business",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: {},
    clusterSubjects: ["Business Studies", "English"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Plan and execute marketing strategies for products and services."
  },
  {
    name: "Diploma in Supply Chain Management",
    category: "Business",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: {},
    clusterSubjects: ["Business Studies", "Mathematics"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Manage procurement, logistics, and supply chain operations."
  },
  {
    name: "Diploma in Human Resource Management",
    category: "Business",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: {},
    clusterSubjects: ["Business Studies", "English"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Recruit, train, and manage employees in organizations."
  },
  {
    name: "Diploma in Entrepreneurship",
    category: "Business",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: {},
    clusterSubjects: ["Business Studies", "Mathematics"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Develop skills to start and manage successful businesses."
  },
  {
    name: "Diploma in Purchasing and Supplies Management",
    category: "Business",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: {},
    clusterSubjects: ["Business Studies", "Mathematics"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Manage procurement processes and supplier relationships."
  },
  {
    name: "Diploma in Co-operative Management",
    category: "Business",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: {},
    clusterSubjects: ["Business Studies", "Mathematics"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Manage cooperative societies and member-owned enterprises."
  },
  {
    name: "Diploma in Insurance",
    category: "Business",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Mathematics": "D+" },
    clusterSubjects: ["Mathematics", "Business Studies"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Assess risk and manage insurance products and claims."
  },
  {
    name: "Diploma in Real Estate Management",
    category: "Business",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: {},
    clusterSubjects: ["Business Studies", "Mathematics"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Manage properties, land, and real estate transactions."
  },
  {
    name: "Certificate in Business Administration",
    category: "Business",
    level: "Certificate",
    minMean: "D",
    subjectRequirements: {},
    clusterSubjects: ["Business Studies"],
    source: "KUCCPS",
    duration: "2 years",
    description: "Gain foundational skills in office management and business operations."
  },
  {
    name: "Certificate in Accountancy",
    category: "Business",
    level: "Certificate",
    minMean: "D",
    subjectRequirements: { "Mathematics": "D" },
    clusterSubjects: ["Mathematics", "Business Studies"],
    source: "KUCCPS",
    duration: "2 years",
    description: "Maintain basic financial records and perform bookkeeping tasks."
  },
  {
    name: "Certificate in Marketing",
    category: "Business",
    level: "Certificate",
    minMean: "D",
    subjectRequirements: {},
    clusterSubjects: ["Business Studies", "English"],
    source: "KUCCPS",
    duration: "2 years",
    description: "Learn marketing fundamentals and customer relations skills."
  },
  {
    name: "Certificate in Co-operative Management",
    category: "Business",
    level: "Certificate",
    minMean: "D",
    subjectRequirements: {},
    clusterSubjects: ["Business Studies"],
    source: "KUCCPS",
    duration: "2 years",
    description: "Understand cooperative principles and basic management skills."
  },

  // ============================================================
  // KUCCPS - AGRICULTURE
  // ============================================================
  {
    name: "Diploma in Agriculture",
    category: "Agriculture",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Biology": "D+", "Agriculture": "D+" },
    clusterSubjects: ["Biology", "Agriculture", "Chemistry"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Study crop production, animal husbandry, and farm management."
  },
  {
    name: "Diploma in Animal Health",
    category: "Agriculture",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Biology": "C-", "Chemistry": "D+" },
    clusterSubjects: ["Biology", "Chemistry", "Agriculture"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Diagnose and treat animal diseases and promote animal welfare."
  },
  {
    name: "Diploma in Animal Production",
    category: "Agriculture",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Biology": "D+", "Agriculture": "D+" },
    clusterSubjects: ["Biology", "Agriculture"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Manage livestock enterprises and improve animal productivity."
  },
  {
    name: "Diploma in Crop Production",
    category: "Agriculture",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Biology": "D+", "Agriculture": "D+" },
    clusterSubjects: ["Biology", "Agriculture", "Chemistry"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Grow and manage crops for food and commercial production."
  },
  {
    name: "Diploma in Horticulture",
    category: "Agriculture",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Biology": "D+", "Agriculture": "D+" },
    clusterSubjects: ["Biology", "Agriculture", "Chemistry"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Produce fruits, vegetables, flowers, and ornamental plants."
  },
  {
    name: "Diploma in Food Science and Technology",
    category: "Agriculture",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Biology": "C-", "Chemistry": "C-" },
    clusterSubjects: ["Biology", "Chemistry", "Mathematics"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Process, preserve, and package food products for consumption."
  },
  {
    name: "Diploma in Fisheries Management",
    category: "Agriculture",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Biology": "C-" },
    clusterSubjects: ["Biology", "Chemistry"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Manage fish farming operations and aquatic resources."
  },
  {
    name: "Diploma in Forestry",
    category: "Agriculture",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Biology": "D+", "Geography": "D+" },
    clusterSubjects: ["Biology", "Geography", "Agriculture"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Manage forest resources, conservation, and timber production."
  },
  {
    name: "Diploma in Environmental Management",
    category: "Agriculture",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Biology": "D+", "Geography": "D+" },
    clusterSubjects: ["Biology", "Chemistry", "Geography"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Manage natural resources and promote environmental conservation."
  },
  {
    name: "Certificate in Agriculture",
    category: "Agriculture",
    level: "Certificate",
    minMean: "D",
    subjectRequirements: { "Biology": "D" },
    clusterSubjects: ["Biology", "Agriculture"],
    source: "KUCCPS",
    duration: "2 years",
    description: "Learn practical farming skills for crop and livestock management."
  },
  {
    name: "Certificate in Horticulture",
    category: "Agriculture",
    level: "Certificate",
    minMean: "D",
    subjectRequirements: { "Biology": "D" },
    clusterSubjects: ["Biology", "Agriculture"],
    source: "KUCCPS",
    duration: "2 years",
    description: "Grow and manage garden crops, fruits, and ornamental plants."
  },
  {
    name: "Certificate in Animal Production",
    category: "Agriculture",
    level: "Certificate",
    minMean: "D",
    subjectRequirements: { "Biology": "D" },
    clusterSubjects: ["Biology", "Agriculture"],
    source: "KUCCPS",
    duration: "2 years",
    description: "Keep and manage livestock and poultry for production."
  },
  {
    name: "Artisan in Crop Production",
    category: "Agriculture",
    level: "Artisan",
    minMean: "E",
    subjectRequirements: {},
    clusterSubjects: [],
    source: "KUCCPS",
    duration: "1 year",
    description: "Perform basic farming activities and crop management tasks."
  },
  {
    name: "Artisan in Animal Husbandry",
    category: "Agriculture",
    level: "Artisan",
    minMean: "E",
    subjectRequirements: {},
    clusterSubjects: [],
    source: "KUCCPS",
    duration: "1 year",
    description: "Care for and manage farm animals at a basic level."
  },

  // ============================================================
  // KUCCPS - HOSPITALITY & TOURISM
  // ============================================================
  {
    name: "Diploma in Hotel Management",
    category: "Hospitality & Tourism",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "English": "D+" },
    clusterSubjects: ["English", "Home Science", "Business Studies"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Manage hotel operations including front office, housekeeping, and food service."
  },
  {
    name: "Diploma in Catering and Hospitality Management",
    category: "Hospitality & Tourism",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "English": "D+" },
    clusterSubjects: ["English", "Home Science", "Business Studies"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Prepare food, manage catering operations, and deliver hospitality services."
  },
  {
    name: "Diploma in Tourism Management",
    category: "Hospitality & Tourism",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "English": "D+", "Geography": "D+" },
    clusterSubjects: ["English", "Geography", "Business Studies"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Manage tourism products, tours, and travel services."
  },
  {
    name: "Diploma in Tour Guiding",
    category: "Hospitality & Tourism",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "English": "D+" },
    clusterSubjects: ["English", "Geography"],
    source: "KUCCPS",
    duration: "2 years",
    description: "Guide tourists at national parks, museums, and cultural sites."
  },
  {
    name: "Certificate in Food and Beverage Production",
    category: "Hospitality & Tourism",
    level: "Certificate",
    minMean: "D",
    subjectRequirements: { "English": "D" },
    clusterSubjects: ["English", "Home Science"],
    source: "KUCCPS",
    duration: "2 years",
    description: "Prepare and present food and beverages in hotel and restaurant settings."
  },
  {
    name: "Certificate in Front Office Operations",
    category: "Hospitality & Tourism",
    level: "Certificate",
    minMean: "D",
    subjectRequirements: { "English": "D" },
    clusterSubjects: ["English", "Business Studies"],
    source: "KUCCPS",
    duration: "2 years",
    description: "Manage hotel reception, reservations, and guest services."
  },
  {
    name: "Certificate in Housekeeping and Laundry",
    category: "Hospitality & Tourism",
    level: "Certificate",
    minMean: "D",
    subjectRequirements: { "English": "D" },
    clusterSubjects: ["English"],
    source: "KUCCPS",
    duration: "1 year",
    description: "Maintain cleanliness and order in hotel rooms and public areas."
  },
  {
    name: "Artisan in Cookery",
    category: "Hospitality & Tourism",
    level: "Artisan",
    minMean: "E",
    subjectRequirements: {},
    clusterSubjects: [],
    source: "KUCCPS",
    duration: "1 year",
    description: "Prepare and cook meals in restaurants, hotels, and homes."
  },
  {
    name: "Artisan in Bakery and Confectionery",
    category: "Hospitality & Tourism",
    level: "Artisan",
    minMean: "E",
    subjectRequirements: {},
    clusterSubjects: [],
    source: "KUCCPS",
    duration: "1 year",
    description: "Bake bread, cakes, pastries, and confectionery products."
  },

  // ============================================================
  // KUCCPS - EDUCATION & SOCIAL SCIENCES
  // ============================================================
  {
    name: "Diploma in Early Childhood Education",
    category: "Education",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "English": "C-" },
    clusterSubjects: ["English", "Kiswahili"],
    source: "KUCCPS",
    duration: "2 years",
    description: "Teach and care for children from birth to age 8 years."
  },
  {
    name: "Diploma in Special Needs Education",
    category: "Education",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "English": "C-" },
    clusterSubjects: ["English"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Teach and support learners with special educational needs."
  },
  {
    name: "Diploma in Social Work",
    category: "Social Sciences",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: {},
    clusterSubjects: ["English", "History & Government"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Provide social support and intervention services to communities."
  },
  {
    name: "Diploma in Community Development",
    category: "Social Sciences",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: {},
    clusterSubjects: ["English", "History & Government"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Plan and implement programs for sustainable community development."
  },
  {
    name: "Diploma in Library and Information Science",
    category: "Education",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "English": "C-" },
    clusterSubjects: ["English"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Manage library resources and information systems."
  },
  {
    name: "Certificate in Early Childhood Education",
    category: "Education",
    level: "Certificate",
    minMean: "D",
    subjectRequirements: { "English": "D" },
    clusterSubjects: ["English"],
    source: "KUCCPS",
    duration: "2 years",
    description: "Teach pre-primary children using play-based learning methods."
  },
  {
    name: "Certificate in Social Work and Community Development",
    category: "Social Sciences",
    level: "Certificate",
    minMean: "D",
    subjectRequirements: {},
    clusterSubjects: ["English"],
    source: "KUCCPS",
    duration: "2 years",
    description: "Assist communities in accessing social services and support."
  },

  // ============================================================
  // KUCCPS - ARTS, DESIGN & MEDIA
  // ============================================================
  {
    name: "Diploma in Graphic Design",
    category: "Arts & Media",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: {},
    clusterSubjects: ["Art & Design", "Computer Studies"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Create visual content for print, digital media, and branding."
  },
  {
    name: "Diploma in Fashion Design and Clothing Technology",
    category: "Arts & Media",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: {},
    clusterSubjects: ["Home Science", "Art & Design"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Design and produce clothing and fashion accessories."
  },
  {
    name: "Diploma in Interior Design",
    category: "Arts & Media",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: {},
    clusterSubjects: ["Art & Design", "Mathematics"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Design functional and aesthetic interior spaces for buildings."
  },
  {
    name: "Diploma in Film and Video Production",
    category: "Arts & Media",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "English": "D+" },
    clusterSubjects: ["English", "Art & Design"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Produce films, documentaries, and video content."
  },
  {
    name: "Diploma in Journalism and Mass Communication",
    category: "Arts & Media",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "English": "C-" },
    clusterSubjects: ["English", "Kiswahili"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Report news and produce media content across print and broadcast."
  },
  {
    name: "Diploma in Photography",
    category: "Arts & Media",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: {},
    clusterSubjects: ["Art & Design"],
    source: "KUCCPS",
    duration: "2 years",
    description: "Capture and edit photographs for commercial and artistic purposes."
  },
  {
    name: "Diploma in Music",
    category: "Arts & Media",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: {},
    clusterSubjects: ["Music"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Perform, compose, and teach music in various genres."
  },
  {
    name: "Certificate in Graphic Design",
    category: "Arts & Media",
    level: "Certificate",
    minMean: "D",
    subjectRequirements: {},
    clusterSubjects: ["Art & Design"],
    source: "KUCCPS",
    duration: "2 years",
    description: "Create basic visual designs for print and digital media."
  },
  {
    name: "Certificate in Fashion Design",
    category: "Arts & Media",
    level: "Certificate",
    minMean: "D",
    subjectRequirements: {},
    clusterSubjects: ["Home Science", "Art & Design"],
    source: "KUCCPS",
    duration: "2 years",
    description: "Design and sew clothing and fashion items."
  },
  {
    name: "Artisan in Tailoring and Dressmaking",
    category: "Arts & Media",
    level: "Artisan",
    minMean: "E",
    subjectRequirements: {},
    clusterSubjects: [],
    source: "KUCCPS",
    duration: "1 year",
    description: "Make and alter clothes by hand or using a sewing machine."
  },
  {
    name: "Artisan in Hairdressing and Beauty Therapy",
    category: "Arts & Media",
    level: "Artisan",
    minMean: "E",
    subjectRequirements: {},
    clusterSubjects: [],
    source: "KUCCPS",
    duration: "1 year",
    description: "Cut, style, and treat hair and provide basic beauty therapy services."
  },

  // ============================================================
  // KUCCPS - HOME SCIENCE & RELATED
  // ============================================================
  {
    name: "Diploma in Home Science",
    category: "Home Science",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Home Science": "C-" },
    clusterSubjects: ["Home Science", "Biology", "Chemistry"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Apply home management, nutrition, and consumer education skills."
  },
  {
    name: "Diploma in Food and Nutrition",
    category: "Home Science",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Biology": "C-", "Home Science": "D+" },
    clusterSubjects: ["Biology", "Chemistry", "Home Science"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Plan diets and manage food programs for health and wellness."
  },
  {
    name: "Certificate in Food and Nutrition",
    category: "Home Science",
    level: "Certificate",
    minMean: "D",
    subjectRequirements: {},
    clusterSubjects: ["Home Science", "Biology"],
    source: "KUCCPS",
    duration: "2 years",
    description: "Understand nutrition principles and prepare balanced meals."
  },

  // ============================================================
  // KUCCPS - SECURITY & CRIMINOLOGY
  // ============================================================
  {
    name: "Diploma in Criminology and Security Studies",
    category: "Security",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: {},
    clusterSubjects: ["History & Government", "English"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Study crime patterns, law enforcement, and security management."
  },
  {
    name: "Diploma in Peace and Conflict Management",
    category: "Security",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: {},
    clusterSubjects: ["History & Government", "English"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Mediate conflicts and promote peace in communities and organizations."
  },
  {
    name: "Certificate in Security Management",
    category: "Security",
    level: "Certificate",
    minMean: "D",
    subjectRequirements: {},
    clusterSubjects: ["English"],
    source: "KUCCPS",
    duration: "2 years",
    description: "Manage security operations and protect persons and property."
  },

  // ============================================================
  // KUCCPS - AVIATION & TRANSPORT
  // ============================================================
  {
    name: "Diploma in Aviation Technology",
    category: "Aviation",
    level: "Diploma",
    minMean: "C",
    subjectRequirements: { "Mathematics": "C-", "Physics": "C-" },
    clusterSubjects: ["Mathematics", "Physics", "Aviation Technology"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Maintain aircraft and aviation systems in a technical capacity."
  },
  {
    name: "Diploma in Maritime Studies",
    category: "Transport",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Mathematics": "D+", "Physics": "D+" },
    clusterSubjects: ["Mathematics", "Physics", "Geography"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Operate marine vessels and manage maritime operations."
  },
  {
    name: "Diploma in Logistics and Transport Management",
    category: "Transport",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: {},
    clusterSubjects: ["Mathematics", "Business Studies"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Plan and manage transportation of goods and supply chain logistics."
  },
  {
    name: "Certificate in Driving and Motor Vehicle Management",
    category: "Transport",
    level: "Certificate",
    minMean: "D",
    subjectRequirements: {},
    clusterSubjects: [],
    source: "KUCCPS",
    duration: "1 year",
    description: "Drive commercial vehicles and manage basic vehicle operations."
  },

  // ============================================================
  // KUCCPS - SCIENCE & LABORATORY
  // ============================================================
  {
    name: "Diploma in Applied Sciences",
    category: "Sciences",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Mathematics": "C-", "Biology": "C-" },
    clusterSubjects: ["Mathematics", "Biology", "Chemistry"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Apply scientific principles to solve real-world problems."
  },
  {
    name: "Diploma in Chemistry",
    category: "Sciences",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Chemistry": "C-", "Mathematics": "C-" },
    clusterSubjects: ["Chemistry", "Biology", "Mathematics"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Study chemical processes and their industrial applications."
  },
  {
    name: "Diploma in Biology",
    category: "Sciences",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "Biology": "C-" },
    clusterSubjects: ["Biology", "Chemistry"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Study living organisms and their interactions with the environment."
  },

  // ============================================================
  // KUCCPS - LAW & PARALEGAL
  // ============================================================
  {
    name: "Diploma in Law",
    category: "Law",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "English": "C-" },
    clusterSubjects: ["English", "History & Government"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Understand legal principles and perform paralegal functions."
  },
  {
    name: "Certificate in Paralegal Studies",
    category: "Law",
    level: "Certificate",
    minMean: "D",
    subjectRequirements: { "English": "D" },
    clusterSubjects: ["English", "History & Government"],
    source: "KUCCPS",
    duration: "2 years",
    description: "Assist lawyers by conducting research and drafting legal documents."
  },

  // ============================================================
  // KUCCPS - PUBLIC ADMINISTRATION
  // ============================================================
  {
    name: "Diploma in Public Administration",
    category: "Public Administration",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: {},
    clusterSubjects: ["History & Government", "English", "Business Studies"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Manage government and public sector operations and policies."
  },
  {
    name: "Diploma in Records Management",
    category: "Public Administration",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "English": "D+" },
    clusterSubjects: ["English", "Business Studies"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Create, maintain, and manage organizational records and archives."
  },
  {
    name: "Certificate in Records Management",
    category: "Public Administration",
    level: "Certificate",
    minMean: "D",
    subjectRequirements: {},
    clusterSubjects: ["English"],
    source: "KUCCPS",
    duration: "2 years",
    description: "Manage filing systems and organizational documentation."
  },
  {
    name: "Diploma in Office Administration",
    category: "Business",
    level: "Diploma",
    minMean: "C-",
    subjectRequirements: { "English": "D+" },
    clusterSubjects: ["English", "Business Studies", "Computer Studies"],
    source: "KUCCPS",
    duration: "3 years",
    description: "Manage office operations, correspondence, and administrative functions."
  },
  {
    name: "Certificate in Secretarial Studies",
    category: "Business",
    level: "Certificate",
    minMean: "D",
    subjectRequirements: { "English": "D" },
    clusterSubjects: ["English", "Business Studies"],
    source: "KUCCPS",
    duration: "2 years",
    description: "Provide secretarial and administrative support in offices."
  },

  // ============================================================
  // ADDITIONAL ARTISAN COURSES
  // ============================================================
  {
    name: "Artisan in Leatherwork",
    category: "Arts & Media",
    level: "Artisan",
    minMean: "E",
    subjectRequirements: {},
    clusterSubjects: [],
    source: "KUCCPS",
    duration: "1 year",
    description: "Craft shoes, bags, belts, and other leather products."
  },
  {
    name: "Artisan in Furniture Making",
    category: "Engineering",
    level: "Artisan",
    minMean: "E",
    subjectRequirements: {},
    clusterSubjects: [],
    source: "KUCCPS",
    duration: "1 year",
    description: "Design and construct furniture from wood and other materials."
  },
  {
    name: "Artisan in Dress Making",
    category: "Arts & Media",
    level: "Artisan",
    minMean: "E",
    subjectRequirements: {},
    clusterSubjects: [],
    source: "KUCCPS",
    duration: "1 year",
    description: "Create and alter dresses and women's clothing items."
  },
  {
    name: "Artisan in Tiling",
    category: "Engineering",
    level: "Artisan",
    minMean: "E",
    subjectRequirements: {},
    clusterSubjects: [],
    source: "KUCCPS",
    duration: "1 year",
    description: "Lay tiles on floors, walls, and surfaces of buildings."
  },
  {
    name: "Artisan in Upholstery",
    category: "Engineering",
    level: "Artisan",
    minMean: "E",
    subjectRequirements: {},
    clusterSubjects: [],
    source: "KUCCPS",
    duration: "1 year",
    description: "Cover furniture with fabric, leather, or other materials."
  },
  {
    name: "Artisan in Photography",
    category: "Arts & Media",
    level: "Artisan",
    minMean: "E",
    subjectRequirements: {},
    clusterSubjects: [],
    source: "KUCCPS",
    duration: "1 year",
    description: "Take and develop photographs for various purposes."
  },
];

module.exports = { courses, GRADE_MAP };
