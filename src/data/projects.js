import ticTacImg from "../assets/tic tac.avif";
import zomatoImg from "../assets/zomato.png";
import touristImg from "../assets/tourist.jpg";
import tourist1Img from "../assets/tourist1.jpg";
import bloodImg from "../assets/blood.png";
import careerGenesisImg from "../assets/robo.webp";
import counterImg from "../assets/counter.jpeg";
import guessImg from "../assets/guess the number.jpeg";
import otpImg from "../assets/otp generator.webp";
import smsPredictorImg from "../assets/sms_predictor.png";
import cleanSlateImg from "../assets/cleanslate.png";
import ecosphereImg from "../assets/ecosphere.jpg";
import beyondDegreesImg from "../assets/Screenshot 2026-06-26 202042.png";

export const basicProjects = [
  {
    title: "TIC-TAC-TOE",
    desc: "A classic Tic-Tac-Toe game built with HTML, CSS, and JavaScript.",
    img: ticTacImg,
    link: "https://sohel123-code.github.io/tic-tac-toe2/",
    tags: ["HTML", "CSS", "JS"],
  },
  {
    title: "ZOMATO CLONE",
    desc: "Front-end clone of Zomato food ordering website.",
    img: zomatoImg,
    link: "https://sohel123-code.github.io/zomatoclone/",
    tags: ["HTML", "CSS"],
  },
  {
    title: "TOURIST PLACES",
    desc: "A website showcasing tourist destinations with beautiful UI.",
    img: touristImg,
    link: "https://sohel123-code.github.io/TOURIST3-PLACES/",
    tags: ["HTML", "CSS", "JS"],
  },
  {
    title: "CAREER GENESIS",
    desc: "An intelligent chatbot helping users navigate career paths and find resources.",
    img: careerGenesisImg,
    link: "https://chatbot-sigma-murex-12.vercel.app/",
    tags: ["React", "AI"],
  },
  {
    title: "OTP GENERATOR",
    desc: "Generate and validate OTPs seamlessly with this application.",
    img: otpImg,
    link: "https://glistening-stardust-69e3be.netlify.app/",
    tags: ["JS", "CSS"],
  },
  {
    title: "COUNTER APP",
    desc: "A beautifully styled interactive counter application.",
    img: counterImg,
    link: "https://taupe-pika-c20a6b.netlify.app/",
    tags: ["HTML", "JS"],
  },
  {
    title: "TEMPERATURE CONVERTER",
    desc: "Converts Temperature from Celsius to Fahrenheit and vice versa.",
    img: guessImg,
    link: "https://steady-kataifi-8ee5bf.netlify.app/",
    tags: ["HTML", "JS"],
  },
  {
    title: "SMS PREDICTOR",
    desc: "A machine learning application that predicts whether an SMS is spam or not.",
    img: smsPredictorImg,
    link: "https://sms-predictor.vercel.app/",
    tags: ["ML", "Python"],
  },
];

export const hackathonProjects = [
  {
    title: "ECOSPHERE",
    desc: "Full-stack weather prediction platform with AI-powered forecasting and interactive climate maps.",
    img: ecosphereImg,
    link: "https://eco-sphere-cyan.vercel.app/",
    tags: ["React", "AI", "Full-Stack"],
  },
  {
    title: "CLEANSLATE",
    desc: "Data profiling, cleaning & preprocessing platform that transforms raw datasets into analysis-ready data.",
    img: cleanSlateImg,
    link: "https://thiranex-ass4.vercel.app/",
    tags: ["React", "Data", "ML"],
  },
  {
    title: "COSMO EXPLORER",
    desc: "An interactive space exploration website showcasing planets, stars, and galaxies with stunning visuals.",
    img: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?auto=format&fit=crop&w=1000&q=80",
    link: "https://sohel123-code.github.io/COSMO-EXPLORER--2/",
    tags: ["HTML", "CSS", "JS"],
  },
  {
    title: "CHALO JHARKHAND",
    desc: "A tourism website highlighting the beautiful landscapes, culture, and heritage of Jharkhand.",
    img: tourist1Img,
    link: "https://sultanam265-stack.github.io/CHALO-JHARKHAND/",
    tags: ["HTML", "CSS"],
  },
  {
    title: "BLOOD CONNECT",
    desc: "A platform to connect blood donors and recipients, making life-saving donations easier and faster.",
    img: bloodImg,
    link: "https://blood-bank1-sandy.vercel.app/",
    tags: ["Full-Stack", "AI"],
  },
  {
    title: "TRAVEL MINT",
    desc: "A comprehensive travel platform for booking and exploring new destinations.",
    img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1000&q=80",
    link: "https://travel-mint-2.vercel.app/",
    tags: ["React", "Full-Stack"],
  },
  {
    title: "BEYOND DEGREES",
    desc: "A platform focused on skill-building and continuous learning beyond traditional education.",
    img: beyondDegreesImg,
    link: "https://beyond-degrees2-3meag9zig-sohel123-codes-projects.vercel.app/",
    tags: ["React", "EdTech"],
  },
];

const projectCover = (background, accent, title, subtitle, graphic) =>
  "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
    <rect width="800" height="450" fill="${background}"/>
    <g fill="none" stroke="${accent}" transform="translate(610 225)">${graphic}</g>
    <g font-family="Arial,sans-serif">
      <text x="64" y="195" fill="${accent}" font-size="16" letter-spacing="3">${subtitle}</text>
      <text x="60" y="266" fill="white" font-size="56" font-weight="bold" letter-spacing="-2">${title}</text>
    </g>
  </svg>`);

export const projects = [
  {
    title: "SPILL FORENSICS",
    desc: "Detects oil spills in satellite images and traces them to possible sources using vessel movements.",
    img: projectCover("#071e30", "#55e2d4", "Spill Forensics", "OIL SPILL INTELLIGENCE", `
      <g opacity=".4"><circle r="148"/><circle r="102"/><circle r="56"/>
        <path d="M-170 0H170M0-170V170"/></g>
      <path d="M0 0L100-109A148 148 0 0 1 148 0Z" fill="#55e2d4" fill-opacity=".2"/>
      <path d="M-86 54Q-20 74 12 0T88-60" stroke-width="4" stroke-dasharray="7 7"/>
      <circle cx="-86" cy="54" r="9" fill="#ffac5d"/><circle cx="88" cy="-60" r="7" fill="#55e2d4"/>`),
    link: "https://main-user-interface.vercel.app/",
    tags: ["AI", "Computer Vision", "Remote Sensing", "Deep Learning", "Geospatial Analysis"],
  },
  {
    title: "FITZER",
    desc: "Personalized workouts, meal plans and an AI coach for fitness and nutrition questions.",
    img: projectCover("#151715", "#c1fa53", "Fitzer", "TRAIN. FUEL. TRANSFORM.", `
      <g stroke-width="18" stroke-linecap="round" transform="rotate(-38)">
        <circle r="142" opacity=".14"/><circle r="142" stroke-dasharray="640 900"/>
        <circle r="108" stroke-dasharray="410 680" opacity=".55"/>
        <path d="M-70 0H70M-48-30V30M48-30V30M-68-13V13M68-13V13" stroke="white"/>
      </g>`),
    link: "https://fitzer-three.vercel.app/",
    tags: ["AI", "Full-Stack Development", "Responsive Design", "Vercel"],
  },
  ...hackathonProjects,
  ...basicProjects,
];
