import { Project, TechItem, ExperienceItem, BlogPost } from "./types";

export const JESTIN_BIO = {
  name: "Jestin",
  title: "Backend Java Developer",
  subtitle: "Spring Boot Architect & Cloud Security Enthusiast",
  aboutFull: `I’m studying for my Master of Computer Applications in Kottayam. Most of my work starts with a question about what happens behind the screen. How does a lab assign a free computer when a student scans an ID? How can several teams share a cluster without affecting each other?

I use Spring Boot, relational databases, and Kubernetes to build and test those systems.`,
  tagline: "I build Java APIs and the tools that test, deploy, and monitor them.",
  location: "Kerala, India",
  email: "jestinshaji777@gmail.com",
  socials: {
    github: "https://github.com/jestin-16",
    linkedin: "https://linkedin.com",
    email: "mailto:jestinshaji777@gmail.com"
  },
  stats: [
    { label: "Architecture Speed", value: "< 120ms response" },
    { label: "Projects Completed", value: "15+ engineered" },
    { label: "Orchestration Efficiency", value: "0% downtime target" },
    { label: "Learning Engine", value: "MCA Candidate" }
  ]
};

export const PROJECTS: Project[] = [
  {
    id: "opspilot",
    title: "OpsPilot",
    subtitle: "Developer platform",
    description: "A dashboard for deploying and monitoring Spring Boot services. Each team gets its own Kubernetes namespace and resource limits.",
    longDescription: "OpsPilot brings GitHub, Jenkins, Docker, Kubernetes, and AWS into one dashboard. At least six student projects share the cluster, each with separate permissions and CPU and memory quotas. The React interface connects to Spring Boot services that manage deployments and monitoring.",
    category: "devops",
    tags: ["Spring Boot", "Kubernetes", "React", "PostgreSQL", "Spring Security", "TypeScript", "Docker", "Redis", "Apache Kafka", "Jenkins", "GitHub Actions", "Prometheus", "Grafana", "AWS"],
    colorPreset: "indigo",
    metrics: [
      { label: "Projects onboarded", value: "6+ projects" },
      { label: "Namespace isolation", value: "Per project" },
      { label: "Deployment controls", value: "One dashboard" }
    ],
    features: [
      "One dashboard for project setup, releases, and monitoring",
      "Role-based access for each student team",
      "Separate Kubernetes namespaces with CPU and memory limits",
      "Prometheus metrics and Grafana alerts"
    ],
    architectureDiagramTitle: "Deployment architecture",
    architectureDetails: [
      "The React dashboard sends project and deployment requests to Spring Boot.",
      "Spring Boot checks the user’s role and sends deployment commands through Kafka.",
      "Jenkins and GitHub Actions build, test, and tag Docker images.",
      "Kubernetes runs the images in the project’s namespace.",
      "Prometheus collects CPU and memory metrics for Grafana."
    ],
    steps: [
      { title: "Set up a project", description: "The team sets permissions and resource limits.", time: "0.0s" },
      { title: "Build the image", description: "A GitHub push starts the Jenkins build.", time: "+35s" },
      { title: "Deploy the service", description: "The platform checks quotas and applies the Kubernetes manifests.", time: "+1m 10s" },
      { title: "Monitor the pods", description: "Prometheus starts collecting metrics from the new pods.", time: "+1m 30s" }
    ],
    githubUrl: "https://github.com"
  },
  {
    id: "microservices-cicd",
    title: "Microservice delivery pipeline",
    subtitle: "Continuous delivery",
    description: "A push to GitHub starts a Jenkins build, runs the tests, and rolls out the new service on Kubernetes.",
    longDescription: "Jenkins builds and tests each Spring Boot service with Maven, then publishes a versioned Docker image. Kubernetes replaces pods in stages so existing replicas can keep serving requests during the rollout.",
    category: "devops",
    tags: ["Jenkins", "Docker", "Kubernetes", "Spring Boot", "Git/GitHub", "Microservices"],
    colorPreset: "blue",
    metrics: [
      { label: "Build and deploy overhead", value: "60% lower" },
      { label: "Downtime", value: "0%" },
      { label: "Image registry", value: "Docker Hub" }
    ],
    features: [
      "Automatic builds on GitHub pushes",
      "Multi-stage builds with Maven and Docker",
      "Canary releases on Kubernetes",
      "Build logs for diagnosing failed deployments"
    ],
    architectureDiagramTitle: "From commit to deployment",
    architectureDetails: [
      "A GitHub webhook starts the Jenkins job.",
      "Maven compiles the service, runs unit tests, and packages the application.",
      "Docker builds the image and publishes it to Docker Hub.",
      "Kubernetes replaces replicas in stages and checks that the new pods are ready."
    ],
    steps: [
      { title: "Push code", description: "GitHub notifies Jenkins of a new commit.", time: "0.0s" },
      { title: "Run tests", description: "Jenkins checks out the code and runs the Maven test suite.", time: "+45.0s" },
      { title: "Publish the image", description: "Docker tags the image for the release.", time: "+1m 15s" },
      { title: "Roll out the update", description: "Kubernetes starts the new pods. The pipeline can roll back a failed release.", time: "+2m 00s" }
    ],
    githubUrl: "https://github.com"
  },
  {
    id: "lab-automation",
    title: "Lab automation system",
    subtitle: "Campus infrastructure",
    description: "Students scan their ID once to record attendance and get an available workstation. Staff can see which computers are in use.",
    longDescription: "The lab receives a barcode from a student card, verifies the student, and reserves a compatible computer in MySQL. The administrator view shows seat assignments, hardware details, and current memory usage.",
    category: "automation",
    tags: ["React.js", "Node.js", "MySQL", "Barcode SDK", "Tailwind CSS", "Responsive UI"],
    colorPreset: "cyan",
    metrics: [
      { label: "Daily seat assignments", value: "120+" },
      { label: "Manual tracking saved", value: "100%" },
      { label: "Seat lookup", value: "< 0.5 s" }
    ],
    features: [
      "Student ID scanning and attendance records",
      "Computer assignments based on hardware requirements",
      "Live workstation health and memory usage",
      "Automatic inventory updates"
    ],
    architectureDiagramTitle: "Seat allocation",
    architectureDetails: [
      "A scanner reads the barcode on a student card.",
      "The application checks the ID against the student register.",
      "MySQL records the reservation and the API returns a seat assignment.",
      "Staff can see attendance and workstation status in the same dashboard."
    ],
    steps: [
      { title: "Scan a card", description: "The scanner reads the student ID.", time: "0.0s" },
      { title: "Check the ID", description: "The API verifies the student’s details.", time: "+0.1s" },
      { title: "Reserve a computer", description: "The system selects an available workstation and displays the assignment.", time: "+0.3s" },
      { title: "Start the session", description: "The dashboard records attendance and shows the computer as occupied.", time: "+0.5s" }
    ],
    githubUrl: "https://github.com"
  },
  {
    id: "event-management",
    title: "Event booking dashboard",
    subtitle: "Reservations and analytics",
    description: "Organizers can schedule events, track registrations, and check seat availability. Attendees receive a QR ticket when they book.",
    longDescription: "React handles the booking flow and presents the schedule to organizers. Spring Security checks access to registration records. PostgreSQL transactions keep seat availability and confirmed bookings in sync.",
    category: "fullstack",
    tags: ["React.js", "Spring Boot", "PostgreSQL", "Spring Data JPA", "Tailwind CSS", "JWT Security"],
    colorPreset: "purple",
    metrics: [
      { label: "Concurrent visitors", value: "5,000" },
      { label: "Dashboard frame rate", value: "60 FPS" },
      { label: "Registration query", value: "< 35 ms" }
    ],
    features: [
      "Separate permissions for attendees and staff",
      "A calendar that flags scheduling conflicts",
      "Registration trends and attendee demographics",
      "Confirmation emails with QR tickets"
    ],
    architectureDiagramTitle: "Booking flow",
    architectureDetails: [
      "The React client sends a registration request with an access token.",
      "Spring Security checks the token and the caller’s permissions.",
      "PostgreSQL records the booking and updates seat availability in one transaction.",
      "The service schedules a confirmation after the transaction commits."
    ],
    steps: [
      { title: "Select tickets", description: "The attendee chooses a date and requests seats.", time: "0.0s" },
      { title: "Check access", description: "Spring Security validates the access token.", time: "+0.1s" },
      { title: "Confirm availability", description: "A transaction saves the booking and adjusts the number of seats left.", time: "+0.2s" },
      { title: "Send tickets", description: "The service generates a QR ticket for the attendee.", time: "+0.4s" }
    ],
    githubUrl: "https://github.com"
  },
  {
    id: "music-recommender",
    title: "Music recommendations",
    subtitle: "Android and machine learning",
    description: "An Android app suggests tracks based on a mood selected in a quiz or estimated from a facial expression.",
    longDescription: "The app accepts quiz answers or, with permission, a camera image. A Python service estimates a mood from the input. The recommender uses that estimate and track characteristics such as tempo to assemble a listening queue.",
    category: "ai_ml",
    tags: ["Android Studio", "Python", "Flask API", "Spotify API Sync", "Machine Learning", "Recsys"],
    colorPreset: "indigo",
    metrics: [
      { label: "Expression classification", value: "92.4%" },
      { label: "Audio sync latency", value: "< 125 ms" },
      { label: "Recommendation rating", value: "4.8 / 5" }
    ],
    features: [
      "Mood selection by quiz or camera",
      "Track recommendations based on tempo and other audio features",
      "An Android player with waveform visualization",
      "Recommendations that account for local weather"
    ],
    architectureDiagramTitle: "How the app selects tracks",
    architectureDetails: [
      "The Android app asks for camera permission if the listener chooses a photo.",
      "The app extracts facial features and sends the measurements to a Python service.",
      "The model estimates a mood from the measurements.",
      "The recommender looks up matching tracks and returns a queue to the app."
    ],
    steps: [
      { title: "Take a photo", description: "The listener can use the camera or choose the quiz instead.", time: "0.0s" },
      { title: "Estimate a mood", description: "For a photo, the model evaluates features around the eyes and mouth.", time: "+0.2s" },
      { title: "Find tracks", description: "The Flask service matches the estimate to tracks by tempo.", time: "+0.3s" },
      { title: "Load the queue", description: "The Android player receives the suggested tracks.", time: "+0.4s" }
    ],
    githubUrl: "https://github.com"
  }
];

export const TECH_STACK: TechItem[] = [
  // Frontend
  { name: "React.js", category: "frontend", proficiency: "Advanced", glowingColor: "rgba(59, 130, 246, 0.4)" },
  { name: "JavaScript", category: "frontend", proficiency: "Expert", glowingColor: "rgba(252, 211, 77, 0.4)" },
  { name: "HTML5", category: "frontend", proficiency: "Expert", glowingColor: "rgba(239, 68, 68, 0.4)" },
  { name: "CSS3", category: "frontend", proficiency: "Expert", glowingColor: "rgba(59, 130, 246, 0.4)" },
  { name: "Tailwind CSS", category: "frontend", proficiency: "Advanced", glowingColor: "rgba(6, 182, 212, 0.4)" },
  { name: "Bootstrap", category: "frontend", proficiency: "Intermediate", glowingColor: "rgba(139, 92, 246, 0.4)" },

  // Backend
  { name: "Java Enterprise", category: "backend", proficiency: "Expert", glowingColor: "rgba(239, 68, 68, 0.4)" },
  { name: "Spring Boot", category: "backend", proficiency: "Expert", glowingColor: "rgba(34, 197, 94, 0.4)" },
  { name: "REST APIs", category: "backend", proficiency: "Expert", glowingColor: "rgba(6, 182, 212, 0.4)" },
  { name: "Node.js", category: "backend", proficiency: "Advanced", glowingColor: "rgba(34, 197, 94, 0.4)" },

  // Database
  { name: "MySQL", category: "database", proficiency: "Advanced", glowingColor: "rgba(59, 130, 246, 0.4)" },
  { name: "PostgreSQL", category: "database", proficiency: "Advanced", glowingColor: "rgba(14, 116, 144, 0.4)" },
  { name: "MongoDB", category: "database", proficiency: "Intermediate", glowingColor: "rgba(34, 197, 94, 0.4)" },

  // DevOps & Cloud
  { name: "Docker", category: "devops", proficiency: "Advanced", glowingColor: "rgba(6, 182, 212, 0.4)" },
  { name: "Kubernetes", category: "devops", proficiency: "Intermediate", glowingColor: "rgba(59, 130, 246, 0.4)" },
  { name: "Jenkins", category: "devops", proficiency: "Advanced", glowingColor: "rgba(224, 73, 52, 0.4)" },
  { name: "Git & GitHub", category: "devops", proficiency: "Expert", glowingColor: "rgba(255, 255, 255, 0.4)" },
  { name: "CI/CD Workflows", category: "devops", proficiency: "Advanced", glowingColor: "rgba(168, 85, 247, 0.4)" },

  // Programming
  { name: "Java Language", category: "programming", proficiency: "Expert", glowingColor: "rgba(239, 68, 68, 0.4)" },
  { name: "Python", category: "programming", proficiency: "Advanced", glowingColor: "rgba(252, 211, 77, 0.4)" },
  { name: "C Language", category: "programming", proficiency: "Intermediate", glowingColor: "rgba(107, 114, 128, 0.4)" },

  // AI & ML
  { name: "Machine Learning", category: "ai_ml", proficiency: "Enthusiast", glowingColor: "rgba(168, 85, 247, 0.4)" },
  { name: "Artificial Intelligence", category: "ai_ml", proficiency: "Enthusiast", glowingColor: "rgba(6, 182, 212, 0.4)" },
  { name: "Recommendation Systems", category: "ai_ml", proficiency: "Intermediate", glowingColor: "rgba(59, 130, 246, 0.4)" },

  // Tools
  { name: "IntelliJ IDEA", category: "tools", proficiency: "Daily User", glowingColor: "rgba(168, 85, 247, 0.4)" },
  { name: "VS Code", category: "tools", proficiency: "Daily User", glowingColor: "rgba(6, 182, 212, 0.4)" },
  { name: "Postman API Client", category: "tools", proficiency: "Daily User", glowingColor: "rgba(249, 115, 22, 0.4)" },
  { name: "Android Studio", category: "tools", proficiency: "Advanced", glowingColor: "rgba(34, 197, 94, 0.4)" },
  { name: "MySQL Workbench", category: "tools", proficiency: "Advanced", glowingColor: "rgba(59, 130, 246, 0.4)" }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-1-mca",
    period: "2025 – Present",
    role: "Master of Computer Applications (MCA)",
    institution: "Amal Jyothi College of Engineering, Kottayam",
    location: "APJ Abdul Kalam Technological University",
    description: "My coursework covers distributed systems, software engineering, and database design.",
    achievements: [],
    category: "academic"
  },
  {
    id: "exp-2-bca",
    period: "2022 – 2025",
    role: "Bachelor of Computer Applications (BCA)",
    institution: "NSS College, Rajakumari",
    location: "Mahatma Gandhi University",
    description: "I studied object-oriented programming, data structures, web development, and databases.",
    achievements: [
      "CGPA 7.83"
    ],
    category: "academic"
  },
  {
    id: "exp-3-class12",
    period: "2020 – 2022",
    role: "Senior Secondary School (Class XII)",
    institution: "SNV Higher Secondary School, NR City",
    location: "Board of Higher Secondary Examinations, Kerala",
    description: "Completed Class XII with distinction in Science and Computer Science subjects.",
    achievements: [
      "Final score of 88.17%"
    ],
    category: "academic"
  },
  {
    id: "exp-4-class10",
    period: "2019 – 2020",
    role: "Secondary School (Class X / SSLC)",
    institution: "St. Sebastian's High School, Pottankad",
    location: "Kerala Board of Public Examinations",
    description: "Completed secondary school with distinction.",
    achievements: [
      "Grade A+"
    ],
    category: "academic"
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "microservices-patterns",
    title: "Running Spring Boot microservices in Docker",
    category: "microservices",
    summary: "How a gateway finds services and handles failures when containers restart.",
    date: "April 18, 2026",
    readTime: "1 min read",
    content: "When a container restarts, its address can change. A gateway that stores that address directly can keep sending requests to a container that no longer exists. With service discovery, the gateway looks up a service by name and routes traffic to a running instance.\n\nI separate the Maven build from the runtime in a multi-stage Dockerfile. That keeps build tools out of the final image. A circuit breaker at the gateway also limits repeated calls to a failing service while it recovers."
  },
  {
    id: "spring-api-hardening",
    title: "JWT authentication in Spring Security",
    category: "springboot",
    summary: "Where token validation and role checks fit in the Spring Security filter chain.",
    date: "May 9, 2026",
    readTime: "1 min read",
    content: "A request reaches the Spring Security filter chain before it reaches a controller. A OncePerRequestFilter can read the bearer token, validate it, and put the authenticated identity in the security context.\n\nAuthentication and authorization answer different questions. A valid token identifies the caller. The access rules for an endpoint decide whether that caller can read a record or change it."
  },
  {
    id: "docker-kubernetes-workflow",
    title: "Running Spring services locally with Minikube",
    category: "kubernetes",
    summary: "How local images, configuration, and Ingress routes fit together in a test cluster.",
    date: "May 22, 2026",
    readTime: "1 min read",
    content: "A local Docker build and a Minikube cluster can use different image stores. If a pod cannot find an image that exists on the laptop, I check which store the cluster is using before changing the deployment.\n\nOnce the image is available to Minikube, I keep configuration separate from the image and route traffic through a Service. An Ingress rule then gives the local app a stable address while the pods change during a rollout."
  }
];
