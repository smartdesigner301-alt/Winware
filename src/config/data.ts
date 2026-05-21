/* ========================================
   Winware IT INSTITUTE - CONFIGURATION DATA
   ======================================== */

import {
  Megaphone,
  Briefcase,
  ShoppingCart,
  Youtube,
  Languages,
  Code2,
  Palette,
  Cpu,
  Layers,
  FileSpreadsheet,
  Cloud,
  ShieldCheck,
  Coins,
  Terminal,
  Binary,
  Smartphone,
  GraduationCap,
  Video,
  Calculator,
  TrendingUp
} from "lucide-react";

/* ───────── COURSES OFFERED ───────── */
export const COURSES = [
  {
    id: 1,
    name: "Digital Marketing",
    description: "Learn SEO, SMM, SEM, content strategy, and PPC advertising to grow businesses online.",
    icon: Megaphone,
    level: "Beginner to Advanced",
    duration: "2 Months",
    thumbnail: "/Cources/new-digital-marketing.webp",
    rating: 4.8,
    reviews: 142,
    students: 1250
  },
  {
    id: 2,
    name: "Freelancing",
    description: "Master Upwork, Fiverr, proposal writing, bidding, and global client communication.",
    icon: Briefcase,
    level: "Beginner to Intermediate",
    duration: "1-2 months",
    thumbnail: "/Cources/freelancing.webp",
    rating: 4.9,
    reviews: 98,
    students: 840
  },
  {
    id: 3,
    name: "E-Commerce Shopify ( PAK, UAE, KSA )",
    description: "Setup and scale profitable Shopify dropshipping/private label stores in local and international markets.",
    icon: ShoppingCart,
    level: "Beginner to Advanced",
    duration: "2 Months",
    thumbnail: "/Cources/new-e-commerce.webp",
    rating: 4.7,
    reviews: 215,
    students: 1980
  },
  {
    id: 4,
    name: "Youtube Automation",
    description: "Launch and automate faceless YouTube channels, content creation, SEO, and monetization.",
    icon: Youtube,
    level: "Beginner to Advanced",
    duration: "2 Months",
    thumbnail: "/Cources/new-youtube-automation.webp",
    rating: 4.6,
    reviews: 84,
    students: 720
  },
  {
    id: 5,
    name: "Spoken English IELTS, PTE",
    description: "Improve your English communication skills, IELTS band scores, and PTE academic preparation.",
    icon: Languages,
    level: "Beginner to Advanced",
    duration: "2-3 months",
    thumbnail: "/Cources/new-spoken-english.webp",
    rating: 4.8,
    reviews: 165,
    students: 1450
  },
  {
    id: 6,
    name: "Full Stack Web Development",
    description: "Master HTML, CSS, JavaScript, React, Node.js, databases, and modern cloud deployment.",
    icon: Code2,
    level: "Beginner to Advanced",
    duration: "6 Months",
    thumbnail: "/Cources/new-full-stack-web.webp",
    rating: 4.9,
    reviews: 328,
    students: 2890
  },
  {
    id: 7,
    name: "Advance Graphic Designing",
    description: "Master Adobe Photoshop, Illustrator, branding, typography, and UI/UX layouts.",
    icon: Palette,
    level: "Beginner to Intermediate",
    duration: "2 Months",
    thumbnail: "/Cources/new-graphic-designing.webp",
    rating: 4.8,
    reviews: 189,
    students: 1670
  },
  {
    id: 8,
    name: "AI Automation",
    description: "Leverage ChatGPT, Midjourney, and custom LLMs to automate tasks and build AI-powered workflows.",
    icon: Cpu,
    level: "Beginner to Advanced",
    duration: "4 Months",
    thumbnail: "/Cources/new-ai-automation.webp",
    rating: 4.7,
    reviews: 67,
    students: 540
  },
  {
    id: 9,
    name: "AutoCAD 3D Max, CNC",
    description: "Master 2D/3D architectural drafting, modeling, texturing, and CNC programming basics.",
    icon: Layers,
    level: "Beginner to Advanced",
    duration: "3 months",
    thumbnail: "/Cources/autocad-3d-max-cnc.webp",
    rating: 4.5,
    reviews: 52,
    students: 410
  },
  {
    id: 10,
    name: "CCA MS Office",
    description: "Professional certificate in Word, Excel, PowerPoint, and complete office productivity tools.",
    icon: FileSpreadsheet,
    level: "Beginner to Intermediate",
    duration: "1.5-2 months",
    thumbnail: "/Cources/cca-ms-office.webp",
    rating: 4.8,
    reviews: 280,
    students: 2450
  },
  {
    id: 11,
    name: "Cloud Computing",
    description: "Master AWS, Azure, Google Cloud platform, cloud hosting, security, and infrastructure.",
    icon: Cloud,
    level: "Intermediate to Advanced",
    duration: "3 Months",
    thumbnail: "/Cources/new-cloud-computing.webp",
    rating: 4.7,
    reviews: 79,
    students: 690
  },
  {
    id: 12,
    name: "Cyber Security",
    description: "Learn ethical hacking, network defense, threat assessment, and security audits.",
    icon: ShieldCheck,
    level: "Beginner to Advanced",
    duration: "6 Months",
    thumbnail: "/Cources/new-cyber-security.webp",
    rating: 4.9,
    reviews: 112,
    students: 980
  },
  {
    id: 13,
    name: "Crypto Spot Trading",
    description: "Learn technical analysis, chart patterns, risk management, and spot trading strategies.",
    icon: Coins,
    level: "Beginner to Intermediate",
    duration: "1 Month",
    thumbnail: "/Cources/new-crypto-spot-trading.webp",
    rating: 4.6,
    reviews: 95,
    students: 820
  },
  {
    id: 14,
    name: "Python Programming",
    description: "Master Python syntax, scripting, data structures, automation, and basic machine learning.",
    icon: Terminal,
    level: "Beginner to Intermediate",
    duration: "6 Months",
    thumbnail: "/Cources/new-python-programming.webp",
    rating: 4.8,
    reviews: 130,
    students: 1150
  },
  {
    id: 15,
    name: "C++, Java C#, JavaScript",
    description: "Master core programming fundamentals, OOP concepts, data structures, and algorithms.",
    icon: Binary,
    level: "Beginner to Advanced",
    duration: "4 Months",
    thumbnail: "/Cources/new-coding-master.webp",
    rating: 4.7,
    reviews: 154,
    students: 1320
  },
  {
    id: 16,
    name: "App Develpment",
    description: "Build high-performance iOS and Android mobile apps using React Native or Flutter.",
    icon: Smartphone,
    level: "Intermediate to Advanced",
    duration: "4 Months",
    thumbnail: "/Cources/new-app-development.webp",
    rating: 4.8,
    reviews: 89,
    students: 790
  },
  {
    id: 17,
    name: "ADP, BS 4 Years BS 5th Semester",
    description: "Direct admissions and expert academic counseling for regular ADP and Bachelor's degrees.",
    icon: GraduationCap,
    level: "Academic Admission",
    duration: "2-4 years",
    thumbnail: "/Cources/adp-bs-4-years-bs-5th-semester.webp",
    rating: 4.9,
    reviews: 310,
    students: 2750
  },
  {
    id: 18,
    name: "Advance Video Editing",
    description: "Master Premiere Pro, After Effects, color grading, motion graphics, and audio sync.",
    icon: Video,
    level: "Beginner to Intermediate",
    duration: "2 Months",
    thumbnail: "/Cources/new-advance-video-editing.webp",
    rating: 4.8,
    reviews: 118,
    students: 1050
  },
  {
    id: 19,
    name: "Computerised Accounting",
    description: "Learn Peachtree, QuickBooks, Tally, and computerized financial accounting systems.",
    icon: Calculator,
    level: "Beginner to Intermediate",
    duration: "2 Months",
    thumbnail: "/Cources/new-computerised-accounting.webp",
    rating: 4.6,
    reviews: 74,
    students: 620
  },
  {
    id: 20,
    name: "eBay",
    description: "Master eBay selling strategies, product listing, pricing, and international shipping.",
    icon: ShoppingCart,
    level: "Beginner to Intermediate",
    duration: "2 months",
    thumbnail: "/Cources/ebay.webp",
    rating: 4.7,
    reviews: 88,
    students: 650
  },
  {
    id: 21,
    name: "SEO",
    description: "Master search engine optimization, keyword research, and ranking strategies.",
    icon: TrendingUp,
    level: "Beginner to Advanced",
    duration: "2 Months",
    thumbnail: "/Cources/SEO.webp",
    rating: 4.8,
    reviews: 124,
    students: 980
  }
];

/* ───────── CONTACT INFORMATION ───────── */
export const CONTACT_INFO = {
  phone: "0092-344-4141-143",
  whatsapp: "+92 344 4141143",
  email: "pmdk01@vu.edu.pk",
  website: "http://www.Winware.pk",
  officeHours: "Monday – Saturday · 9:00 AM – 8:00 PM",
  campus: {
    name: "Behind Mujahid Hotel, G.T Road, Muridke",
    mapUrl: "https://www.google.com/maps?q=Winware+Institute+of+Computer+Science+Muridke,+Grand+Trunk+Rd,+behind+Mujahid+Hotel,+Mohalla+Sheikhan,+Muridke&output=embed",
    directionsUrl: "https://www.google.com/maps/dir//Winware+Institute+of+Computer+Science+Muridke,+Grand+Trunk+Rd,+behind+Mujahid+Hotel,+Mohalla+Sheikhan,+Muridke,+39000/data=!4m6!4m5!1m1!4e2!1m2!1m1!1s0x391920db3eff41f3:0x9346fed7aab00871?sa=X&ved=1t:57443&ictx=111"
  }
};

/* ───────── SOCIAL MEDIA LINKS ───────── */
export const SOCIAL_LINKS = [
  { name: "Facebook", url: "https://www.facebook.com/winwaregroupofcollegesmuridkecampus" },
  { name: "Instagram", url: "https://www.instagram.com/winware_institute" },
  { name: "LinkedIn", url: "https://linkedin.com/company/Winware" },
  { name: "YouTube", url: "https://youtube.com/Winware" }
];

/* ───────── ADMISSION DOCUMENTS ───────── */
export const ADMISSION_DOCS = {
  form: "/Admission-Form-CCA-new-2025.pdf",
  formName: "Admission Form"
};

/* ───────── BUSINESS INFO ───────── */
export const BUSINESS_INFO = {
  name: "Winware Institute of Computer Science",
  tagline: "Learn. Build. Get Hired.",
  description: "Pakistan's No.1 IT Training Institute - Knowledge Beyond Boundaries",
  founded: "27 years of excellence in IT education"
};


