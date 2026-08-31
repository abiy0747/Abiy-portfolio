// data/projectsData.ts

export type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  image: string;
  video: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
};

export const projectsData: Project[] = [
  {
    number: "01",
    title: "Zenbaba Delivery",
    category: "FOOD DELIVERY PLATFORM",
    description:
      "A modern food delivery platform built for a smooth ordering experience. Users can explore restaurants, browse food, add items to their cart, place orders, and track their delivery experience.",
    image: "/projects/zenbaba-delivery.png",
    video: "/projects/zenbaba-delivery.mp4",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.io",
    ],
    liveUrl: "https://zenbaba-delivery-cq9f.vercel.app/",
    githubUrl: "#",
  },

  {
    number: "02",
    title: "QuickMenu",
    category: "DIGITAL MENU PLATFORM",
    description:
      "A premium digital QR menu platform that allows restaurants to create beautiful online menus. Customers can scan a QR code, browse categories, favorite products, and leave reviews.",
    image: "/projects/quickmenu.png",
    video: "/projects/quickmenu.mp4",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "PostgreSQL",
      "QR Code",
      "PWA",
    ],
    liveUrl: "https://quick-menu-one.vercel.app",
    githubUrl: "#",
  },

  {
    number: "03",
    title: "Business Management Platform",
    category: "BUSINESS MANAGEMENT SYSTEM",
    description:
      "A complete business management platform designed for sellers to manage products, stock, purchases, sales, expenses, profit and analytics from one powerful dashboard.",
    image: "/projects/business-management.png",
    video: "/projects/business-management.mp4",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "PostgreSQL",
      "Recharts",
    ],
    liveUrl: "https://bizadmin.vercel.app/admin/login",
    githubUrl: "#",
  },
];
