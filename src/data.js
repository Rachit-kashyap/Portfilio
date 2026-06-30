// data.js
export const GENERAL_INFO = {
    email: 'rachitkumae101@gmail.com',
    emailSubject: "Let's collaborate on a project",
    emailBody: 'Hi Rachit Kumar, I am reaching out to you because...',
};

export const SOCIAL_LINKS = [
    { name: 'github', url: 'https://github.com/Rachit-kashyap' },
    { name: 'linkedin', url: 'https://www.linkedin.com/in/rachit-kumar-37bb572b7/' },
    { name: 'Old Version', url: 'https://jocular-malabi-e8553c.netlify.app/' },
];

export const MY_STACK = {
    frontend: [
        { name: 'JavaScript', icon: '/logo/js.png' },
        { name: 'React', icon: '/logo/react.png' },
        { name: 'Next.js', icon: '/logo/next.png' },
        { name: 'Redux', icon: '/logo/redux.png' },
        { name: 'Tailwind CSS', icon: '/logo/tailwind.png' },
        { name: 'Sass', icon: '/logo/sass.png' },
    ],
    backend: [
        { name: 'Node.js', icon: '/logo/node.png' },
        { name: 'Express.js', icon: '/logo/express.png' },
    ],
    database: [
        { name: 'MySQL', icon: '/logo/mysql.svg' },
        { name: 'PostgreSQL', icon: '/logo/postgreSQL.png' },
        { name: 'MongoDB', icon: '/logo/mongodb.svg' },
    ],
    tools: [
        { name: 'Git', icon: '/logo/git.png' },
        { name: 'Docker', icon: '/logo/docker.svg' },
    ],
};

export const PROJECTS = [
    // ---------- Existing Project ----------
    {
        title: "Service Booking Platform",
        slug: "service-booking-platform",
        liveUrl: "https://worker-ihaa.vercel.app/",
        year: 2026,
        description: `A full-stack service booking platform built using MERN stack for managing home services like plumbing, carpentry, and cleaning.

Key Features:
- Role-based system (User, Worker, Admin)
- Service booking and scheduling system
- JWT-based authentication & authorization
- Admin dashboard for managing services and users
- Fully responsive UI using React and Tailwind CSS`,
        role: `Full-Stack Developer:
- Built complete frontend using React.js and Tailwind CSS
- Developed REST APIs using Node.js and Express.js
- Implemented JWT authentication and role-based access control
- Designed and managed MongoDB database schemas
- Created admin and user dashboards for full system control`,
        techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Tailwind CSS"],
        thumbnail: "/projects/images/image3.png",
        longThumbnail: "/projects/thumbnail/thumb1.png",
        images: ["/projects/images/image1.png", "/projects/images/image2.png"],
    },

    // ---------- LiFly - URL Shortener ----------
    {
        title: "LiFly -Earn By URL",
        slug: "lifly-url-shortener",
        liveUrl: "https://incredible-cendol-309d26.netlify.app/",
        year: 2026,
        description: `A feature-rich URL shortening service with an earning program. Users can shorten links without login (15 chars, 5 days validity) or with an account (10 chars, 14 days validity). Registered users earn ₹0.10 per genuine click, with instant UPI withdrawals (min ₹50).`,
        role: `Full-Stack Developer:
- Built the complete frontend with React and Tailwind CSS
- Developed REST APIs using Node.js and Express
- Designed database schema for user accounts, links, and earnings
- Implemented user authentication and session management
- Integrated UPI withdrawal system with instant processing
- Added click tracking and fraud detection mechanisms`,
        techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT"],
        thumbnail: "/projects/images/lifly-thumb.png", // placeholder – update with actual image
        longThumbnail: "/projects/thumbnail/lifly-long.png",
        images: ["/projects/images/lifly-1.png", "/projects/images/lifly-2.png"],
    },

    // ---------- Dontpad - Collaborative Notepad ----------
    {
        title: "Dontpad - Real-Time Notepad",
        slug: "dontpad-collaborative-notepad",
        liveUrl: "https://quickwrite-dnzl.onrender.com/", // no live URL yet – update when deployed
        year: 2026,
        description: `A real-time collaborative text editor where multiple users can edit the same note simultaneously. Simply enter a key to create or join a room, and everyone sees changes instantly. Built with Socket.io for bidirectional real-time communication.`,
        role: `Full-Stack Developer:
- Designed and implemented the entire application (backend + frontend)
- Used Node.js and Express for the server with Socket.io for WebSockets
- Created EJS templates for the key entry and note editing pages
- Implemented in-memory storage for persistent messages per room
- Ensured seamless synchronization across all connected clients`,
        techStack: ["Node.js", "Express.js", "Socket.io", "EJS", "HTML/CSS"],
        thumbnail: "/projects/images/dontpad-thumb.png",
        longThumbnail: "/projects/thumbnail/dontpad-long.png",
        images: ["/projects/images/dontpad-1.png", "/projects/images/dontpad-2.png"],
    },

    // ---------- ATUM - Monorepo (Backend + Frontend) ----------
    {
        title: "ATUM - Full-Stack Monorepo",
        slug: "atum-monorepo",
        liveUrl: "https://super-cupcake-65a906.netlify.app/",
        year: 2026,
        description: `A monorepo project with a Node.js/Express backend providing HTTP APIs, file uploads (Multer), real-time communication (Socket.io), and email sending (Nodemailer). The frontend is a React + Vite app with socket.io-client for live updates.`,
        role: `Full-Stack Developer:
- Built a modular backend with separate routes, controllers, and services
- Implemented file upload with Multer and served static files
- Integrated Socket.io for real-time events between client and server
- Configured Nodemailer for SMTP email sending
- Developed a modern React frontend using Vite and ESLint
- Connected frontend to backend APIs and WebSocket server`,
        techStack: ["React.js", "Vite", "Node.js", "Express.js", "Socket.io", "Multer", "Nodemailer"],
        thumbnail: "/projects/images/atum-thumb.png",
        longThumbnail: "/projects/thumbnail/atum-long.png",
        images: ["/projects/images/atum-1.png", "/projects/images/atum-2.png"],
    },
];

export const MY_EXPERIENCE = [
    {
        title: "Full Stack Developer",
        company: "Arieal Sollutions Pvt Ltd",
        duration: "07-Jan-2025 - 25-May-2026",
    }
];