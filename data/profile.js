// data/profile.js
const profile = {
    name: "Yanal Omar",
    title: "Full-Stack Developer",
    bio: `I’m a third-year Computer Engineering student at Birzeit University and currently a Full Stack Intern at Xario Tech. 
I’ve completed several online courses in Data Science and Full Stack Development, continuously expanding my technical and analytical skills.
I’ve also participated in multiple competitive programming contests and enjoy building intelligent, user-focused applications.`,
    location: "Ramallah, Palestine",
    photo: "/avatar.jpg", // make sure to place this file inside /public

    contacts: {
        whatsapp: "970568205206",
        phone: "+970-56-820-5206",
        email: "yaniomar2005@gmail.com",
        github: "https://github.com/yaniomar",
        linkedin: "https://www.linkedin.com/in/yanal-omar-a2919932a/",
        leetcode: "https://leetcode.com/u/YanalOmar/",
        cv: "/cv.pdf", // place your PDF in /public
    },

    skills: [
        "React", "Next.js", "Angular", "Node.js", "Spring Boot", "PHP (Laravel)",
        "MySQL", "PostgreSQL", "Tailwind CSS", "AWS", "Pandas", "OOP", "Data Structures"
    ],
};

export default profile;
