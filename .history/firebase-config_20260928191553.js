import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

// 1) PASTE YOUR FIREBASE KEYS HERE (Project settings > Your apps > Web app)
export const firebaseConfig = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  appId: "PASTE_APP_ID"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

// Shown until you save from the admin panel. Edit everything there later.
export const DEFAULTS = {
  name: "Balashekar",
  role: "Java Developer · AI & Data Science Student",
  tagline: "I turn ideas into practical, working software.",
  photo: "profile.jpg",
  about: "I'm Balashekar, an AI & Data Science student at Parul University who learns by building. I enjoy solving real-world problems, picking up new tools quickly, and turning ideas into hands-on projects.\n\nRight now I'm deepening my skills in Java, Data Science and AI, while sharpening my problem-solving and analytical thinking. My goal is to build impactful solutions that combine innovation, data and intelligence.",
  skills: [
    { name: "Java", level: 75 }, { name: "C", level: 65 },
    { name: "Video Editing", level: 70 }, { name: "MS Office", level: 80 }
  ],
  projects: [
    { title: "Number Guessing Game", desc: "A console game built with core Java logic.", tech: "Java", live: "", github: "" },
    { title: "Drone Delivery System", desc: "Concept system for automated drone parcel delivery.", tech: "Java", live: "", github: "" },
    { title: "EV Car Charging", desc: "Model of an EV charging station workflow.", tech: "Java", live: "", github: "" },
    { title: "Excel Project", desc: "Data analysis and reporting in Excel.", tech: "MS Excel", live: "", github: "" }
  ],
  experience: [
    { title: "B.Tech, AI & Data Science", org: "Parul University", period: "Pursuing", desc: "" }
  ],
  certs: [],
  testimonials: [
    { text: "A fast learner who delivers clean, structured and professional work.", author: "Team Member" }
  ],
  contact: {
    email: "balashekar202@gmail.com", phone: "+919398555608",
    github: "https://github.com/balashekar2006",
    linkedin: "https://www.linkedin.com/in/balashekartellagorla/", resume: ""
  },
  maintenance: { on: false, message: "Something better is on the way. Back shortly." }
};
