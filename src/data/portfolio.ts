export interface SkillItem {
  name: string;
  glow: string;
  icon: string;
}

export interface SkillPillar {
  index: string;
  title: string;
  badge: string;
  description: string;
  skills: SkillItem[];
}

export interface ProjectItem {
  number: string;
  title: string;
  status?: string;
  description: string;
  tags: string[];
  githubUrl: string;
  architecture: {
    topLeft: string;
    topRight: string;
    boxes: [string, string];
    footerLeft: string;
    footerRight: string;
  };
}

export const PROFILE = {
  brand: "Meet",
  name: "Meet Parekh",
  role: "DevOps Engineer",
  location: "Ahmedabad, Gujarat, India",
  email: "parekhmeet127@gmail.com",
  phone: "+91 9409758089",
  github: "https://github.com/mitparekh31",
  linkedin: "https://www.linkedin.com/in/meet-parekh31",
  x: "https://x.com/mitparekh42",
  resumeUrl: "/Meet%20Parekh%20%E2%80%93%20DevOps%20Resume.pdf",
  photoUrl: "/meet-portrait.jpg",
};

export const HERO_STACK = [
  {
    name: "Docker",
    icon: "https://www.vectorlogo.zone/logos/docker/docker-icon.svg",
  },
  {
    name: "Kubernetes",
    icon: "https://www.vectorlogo.zone/logos/kubernetes/kubernetes-icon.svg",
  },
  {
    name: "Terraform",
    icon: "https://www.vectorlogo.zone/logos/terraformio/terraformio-icon.svg",
  },
  {
    name: "AWS",
    icon: "/aws-logo.svg",
  },
];

export const ABOUT_STATS = [
  { value: "MCA '27", label: "Silver Oak University" },
  { value: "Docker", label: "KodeKloud Certified" },
  { value: "Java → Ops", label: "Backend-First Infra" },
];

export const EXPERIENCE = {
  type: "Full-Time",
  period: "Jan 2026 - Present · Ahmedabad",
  role: "Java Developer",
  company: "Niall Services",
  badges: ["Backend Systems", "Cloud & Automation"],
  summary:
    "Building and maintaining RESTful APIs with Java and Spring Boot integrated with MySQL, while applying DevOps workflows—containerization, modular AWS provisioning, and CI/CD automation.",
  focusAreas: [
    {
      num: "01",
      title: "Backend & RESTful APIs",
      detail:
        "Built and maintained Java & Spring Boot REST APIs integrated with MySQL schemas and efficient CRUD operations.",
    },
    {
      num: "02",
      title: "Cloud & IaC Foundations",
      detail:
        "Provisioned modular AWS environments (EC2, VPC, IAM, S3, RDS, ECR) using declarative Terraform configurations.",
    },
    {
      num: "03",
      title: "Containerization & Docker",
      detail:
        "Containerized Spring Boot and Python microservices with multi-stage Docker builds, Compose networks, and Kubernetes.",
    },
    {
      num: "04",
      title: "CI/CD & Git Workflows",
      detail:
        "Automated testing and image publishing with GitHub Actions (OIDC) and Jenkins, alongside collaborative Git branching and PRs.",
    },
  ],
};

export const EDUCATION_AND_CERT = [
  {
    title: "Master of Computer Applications (MCA)",
    org: "Silver Oak University · IT Project Management",
    period: "Jun 2025 – Jul 2027",
  },
  {
    title: "BCA, Information Technology",
    org: "Christ College",
    period: "Jun 2022 – Apr 2025",
  },
  {
    title: "KodeKloud Engineer – Docker",
    org: "KodeKloud · Containers",
    period: "Dec 2026",
  },
  {
    title: "Java & Spring Boot Development",
    org: "Udemy · Backend",
    period: "Sep 2025",
  },
];

export const SKILL_PILLARS: SkillPillar[] = [
  {
    index: "01 / Foundation",
    title: "Cloud & infrastructure",
    badge: "BUILD",
    description:
      "Designing and managing reliable environments across AWS cloud, containers, and declarative infrastructure.",
    skills: [
      {
        name: "Linux",
        glow: "#fcc624",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg",
      },
      {
        name: "AWS",
        glow: "#ff9900",
        icon: "/aws-logo.svg",
      },
      {
        name: "Docker",
        glow: "#2496ed",
        icon: "https://www.vectorlogo.zone/logos/docker/docker-icon.svg",
      },
      {
        name: "Kubernetes",
        glow: "#326ce5",
        icon: "https://www.vectorlogo.zone/logos/kubernetes/kubernetes-icon.svg",
      },
      {
        name: "Terraform",
        glow: "#7b42bc",
        icon: "https://www.vectorlogo.zone/logos/terraformio/terraformio-icon.svg",
      },
      {
        name: "Ansible",
        glow: "#ee0000",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/ansible/ansible-original.svg",
      },
    ],
  },
  {
    index: "02 / Operations",
    title: "Delivery & backend systems",
    badge: "RUN",
    description:
      "Automating CI/CD releases, managing version control, and engineering the backend services & databases underneath.",
    skills: [
      {
        name: "Jenkins",
        glow: "#d24939",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jenkins/jenkins-original.svg",
      },
      {
        name: "Git",
        glow: "#f05032",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
      },
      {
        name: "GitHub Actions",
        glow: "#38bdf8",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/githubactions/githubactions-original.svg",
      },
      {
        name: "Java",
        glow: "#f89820",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
      },
      {
        name: "Spring Boot",
        glow: "#6db33f",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg",
      },
      {
        name: "PostgreSQL",
        glow: "#336791",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    number: "01",
    title: "Cloud-Native Order Management Platform",
    description:
      "Designed and developed a cloud-native microservices-based order management platform using Docker and Docker Compose (Frontend, API Gateway, Order Service, Inventory Service) with PostgreSQL, Redis, health checks, multi-stage builds, Pytest, AWS ECR/Docker Hub publishing, and GitHub Actions OIDC + IAM roles.",
    tags: [
      "Docker",
      "Microservices",
      "Python",
      "Flask",
      "Nginx",
      "PostgreSQL",
      "Redis",
      "GitHub Actions",
      "AWS ECR",
      "OIDC",
      "Terraform",
      "Pytest",
    ],
    githubUrl: "https://github.com/mitparekh31/cloud-native-order-platform",
    architecture: {
      topLeft: "Frontend",
      topRight: "Nginx Gateway",
      boxes: ["Order Service", "Inventory Service"],
      footerLeft: "PostgreSQL · Redis",
      footerRight: "GH Actions OIDC → ECR",
    },
  },
  {
    number: "02",
    title: "Terraform AWS Infrastructure Lab",
    status: "In Progress",
    description:
      "Hands-on AWS Infrastructure as Code lab provisioning a custom VPC, public subnet, Internet Gateway, route table, security groups, and Ubuntu EC2 instances via dynamic AMI lookup and TLS key pairs. Automates Nginx setup with EC2 User Data and templatefile(), configures EC2 IAM roles and restricted S3 access, and covers troubleshooting across Terraform, SSH, cloud-init, Nginx, and IAM.",
    tags: [
      "Terraform",
      "AWS",
      "VPC",
      "EC2",
      "IAM",
      "S3",
      "SSM",
      "AWS CLI",
      "Bash",
      "Nginx",
      "Linux",
    ],
    githubUrl: "https://github.com/mitparekh31/terraform-aws-infrastructure-lab",
    architecture: {
      topLeft: "Terraform IaC",
      topRight: "AWS VPC · IGW",
      boxes: ["Ubuntu EC2 + Nginx", "IAM Role · S3"],
      footerLeft: "User Data · templatefile()",
      footerRight: "SSM · Security Groups",
    },
  },
];
