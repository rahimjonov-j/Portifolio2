import {
  Code2,
  Database,
  Layout,
  Monitor,
  Palette,
  Server,
  Smartphone,
} from "lucide-react";

export const navLinks = [
  { id: "home", label: "Bosh sahifa" },
  { id: "about", label: "Haqimda" },
  { id: "projects", label: "Loyihalar" },
  { id: "experience", label: "Tajriba" },
  { id: "contact", label: "Aloqa" },
];

export const stack = [
  { name: "React", icon: Layout },
  { name: "Node.js", icon: Server },
  { name: "TypeScript", icon: Code2 },
  { name: "Tailwind CSS", icon: Palette },
  { name: "PostgreSQL", icon: Database },
  { name: "Mobile UI", icon: Smartphone },
  { name: "Frontend", icon: Monitor },
];

export const projects = [
  {
    title: "Girgiton",
    description:
      "To'liq oshxona va restaranlar dagi afitsiantlar ishini va buyurtmalarni avtomatlashtirish uchun yaratilgan real loyiha",
    tags: ["React", "Tailwind", "Node.js","shadcn"],
    image: "./girgiton.jpg",
    live: "https://girgiton-ui.vercel.app/",
    github: "https://github.com/rahimjonov-j/Girgiton-ui",
  },
  {
    title: "E-Kotiba",
    description:
      "Har bir inson uchun shaxsiy online kotiba,har bir ishingiz harajatlaringizni eslab tahlil qiladi,siz uchun uchrashuv belgilaydi va barcha qilishingiz kerak bo'lgan ishlarni  eslatadi.",
    tags: ["React", "React Native","shadcn","Tailwind",  "UX"],
    image: "./kotiba.jpg",
    live: "https://example.com/demo-2",
    github: "https://github.com/example/demo-2",
  },
  {
    title: "E-Kutubxona",
    description:
      "Istalgan turdagi kitobni topish va barcha malumotlarini bilib olishingiz mumkun.",
    tags: ["Javascript", "React", "Tailwind"],
    image: "./e-kutubxona.jpg",
    live: "https://example.com/demo-3",
    github: "https://github.com/example/demo-3",
  },
  {
    title: "Resume Builder",
    description:
      "Resume yaratib beruvchi, ish oqish ga topshirish uchun resume qolda birma bir yozib chiqishni o'rniga shunchaki kerakli yerlani to'ldirib resumeni yuklab olishingiz mumkun. ",
    tags: ["React",  "Vite", "Tailwind"],
    image: "./resume.jpg",
    live: "https://web-resume-builder.vercel.app/",
    github: "https://github.com/rahimjonov-j/Resume-builder",
  },
];

export const experience = [

  {
    company: "Zamon Agency",
    role: "Frontend Developer",
    date: "Xozir",
    achievements: [
      "E-Kotiba loyihasida front-end dasturchi.",
    ],
  },

];
