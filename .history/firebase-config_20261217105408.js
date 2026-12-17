import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

// 1) PASTE YOUR FIREBASE KEYS HERE (Project settings > Your apps > Web app)
export const firebaseConfig = {
  apiKey: "AIzaSyCu-2JYdp3BgF654HeHBIcjeGhNid4qzjw",
  authDomain: "portfolio-bdb3e.firebaseapp.com",
  projectId: "portfolio-bdb3e",
  appId: "1:904885349981:web:d16961065dcfaa7aca67b4",
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

// Contact-form emails (Web3Forms). Messages are ALSO always saved to admin > Leads.
export const EMAIL_KEY = "b3467153-4fed-4565-854a-d3e297f782b3";

// Shown until you save from the admin panel. Edit everything there later.
export const DEFAULTS = {
  name: "Balashekar",
  role: "Java Developer · AI & Data Science Student",
  tagline: "Student, still learning, mostly by building things.",
  photo: "profile.jpg",
  about: "I'm Balashekar, studying AI & Data Science at Parul University. I learn best by building, so most of what I know about Java came from small projects, a lot of them broken at first.\n\nRight now I'm getting better at Java and data work. If you have an internship, a small project or just a question, write to me below.",
  skills: [
    { name: "Java", level: 75 }, { name: "C", level: 65 },
    { name: "Video Editing", level: 70 }, { name: "MS Office", level: 80 }
  ],
  projects: [
    { title: "Number Guessing Game", desc: "A console game I wrote to practise core Java logic.", tech: "Java", live: "", github: "" },
    { title: "Drone Delivery System", desc: "A Java model of how a drone would pick up and deliver parcels.", tech: "Java", live: "", github: "" },
    { title: "EV Car Charging", desc: "A Java model of how cars queue and charge at a station.", tech: "Java", live: "", github: "" },
    { title: "Excel Project", desc: "Cleaning data and building reports in Excel.", tech: "MS Excel", live: "", github: "" }
  ],
  experience: [
    { title: "B.Tech, AI & Data Science", org: "Parul University", period: "Pursuing", desc: "" }
  ],
  notes: [],
  certs: [],
  testimonials: [],
  contact: {
    email: "balashekar202@gmail.com", phone: "+919398555608",
    github: "https://github.com/balashekar2006",
    linkedin: "https://www.linkedin.com/in/balashekartellagorla/", resume: "",
    instagram: "", twitter: "", youtube: "", website: ""
  },
  labels: {
    greet: "Hi, I'm", cta: "Say hello", resume: "My resume", aboutT: "A bit about me", skillsT: "What I use",
    projectsT: "Things I've made", expT: "Experience and education", certsT: "Certifications", testiT: "Kind words",
    contactT: "Say hello", contactIntro: "Have an internship, a project or just a question? Write to me. I read every message.",
    notesT: "Notes", send: "Send", footer: ""
  },
  settings: { accent: "", theme: "light", tracking: true, hide: {} },
  maintenance: { on: false, message: "Something better is on the way. Back shortly." }
};