// All the words on the site. Change them here.
export const person = {
  name: "Yuvraj Dabhi",
  role: "Software developer",
  intro: "I build web apps with the MERN stack, PHP and Laravel. I'm an MCA student at SVIT Vasad, looking for a software developer role.",
  email: "dabhiyuvraj058@gmail.com",
  linkedin: "https://www.linkedin.com/in/yuvraj-dabhi-51765239b/",
  github: "https://github.com/Dabhi-Yuvraj",
  resume: "Yuvraj_Dabhi_Resume.pdf"
};

export const projects = [
  {
    id: "ydtix", name: "YDTix", when: "2026", kind: "Event booking platform",
    text: "Browse events and request seats, free or paid. Organisers create events, approve requests and track payments from an admin dashboard.",
    more: "Sign-in uses JWT, bcrypt and an email code. Nodemailer sends the confirmation.",
    tech: "MongoDB, Express, React, Node.js",
    code: "https://github.com/Dabhi-Yuvraj/TDTix"
  },
  {
    id: "nexus", name: "Nexus AI", when: "March to April 2026", kind: "AI chatbot",
    text: "A chatbot on the Google Gemini API that keeps the conversation in context and stores its history.",
    more: "When the API fails it retries, then gives a fallback reply.",
    tech: "MongoDB, Express, React, Node.js, Google Gemini API"
  },
  {
    id: "cars", name: "Car Rental", when: "December 2024 to March 2025", kind: "Online rental system",
    text: "Browse cars, pick rental dates and book online. An admin panel manages the cars and bookings.",
    tech: "PHP, MySQL, HTML, CSS",
    code: "https://github.com/Dabhi-Yuvraj/Car-Rental-System"
  },
  {
    id: "points", name: "Points Counter", kind: "For BGMI and Free Fire tournaments",
    text: "Admins enter each team's results and it works out the points and the leaderboard.",
    tech: "PHP, MySQL, HTML, CSS"
  },
  {
    id: "expense", name: "Expense Tracker", kind: "Daily spending log",
    text: "Add, edit and delete daily expenses, and see where the money goes.",
    tech: "Laravel, PHP, MySQL"
  }
];

export const experience = [
  {name: "MERN Stack Developer Intern", place: "Brainbeam Info-Tech Pvt. Ltd.", when: "May to June 2026"},
  {name: "Event Coordinator", place: "VYOM, SVIT", when: "February 2026"}
];
export const education = [
  {name: "Master of Computer Applications", place: "Gujarat Technological University", when: "2025 to 2027"},
  {name: "Bachelor of Computer Applications", place: "Sardar Patel University", when: "2022 to 2025"}
];
export const skills = [
  ["Languages", "Java, C, C++, C#, JavaScript, Python"],
  ["Frontend", "React, HTML, CSS"],
  ["Backend", "Node.js, Express, Laravel, PHP"],
  ["Database", "MySQL, MongoDB"],
  ["Tools", "Git, VS Code"]
];
