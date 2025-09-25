import React from "react";
import "./App.css";
import myPhoto from "./assets/myphoto.jpg"; // ✅ using assets

// Header component
function Header({ name, title }) {
  return (
    <div>
      <img src={myPhoto} alt="Profile" className="photo" />
      <h1 className="name">{name}</h1>
      <p className="title">{title}</p>
    </div>
  );
}

// Contact component
function Contact({ address, city, phone, email }) {
  return (
    <div>
      <h2>Contact</h2>
      
      <p><span className="label">Address</span><br />{city}</p>
      <p><span className="label">Phone</span><br />{phone}</p>
      <p><span className="label">E-mail</span><br />{email}</p>
    </div>
  );
}

// Skills component
function Skills({ skills }) {
  return (
    <div>
      <h2>Skills</h2>
      <ul>
        {skills.map((skill, i) => (
          <li key={i}>{skill}</li>
        ))}
      </ul>
    </div>
  );
}

// Profile component
function Profile({ text }) {
  return (
    <div>
      <h2></h2>
      <p>{text}</p>
    </div>
  );
}

// Education component
function Education({ items }) {
  return (
    <div>
      <h2>Education</h2>
      {items.map((edu, i) => (
        <p key={i}>
          <b>{edu.degree}</b>
          <br />
          {edu.institution}, {edu.year}
        </p>
      ))}
    </div>
  );
}

// Reusable JobEntry component
function JobEntry({ role, company, years, bullets }) {
  return (
    <div>
      <p>
        <b>{role}</b> ({years})
        <br />
        {company}
      </p>
      <ul>
        {bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>
    </div>
  );
}

// Experience component
function Experience({ jobs }) {
  return (
    <div>
      <h2>Experience</h2>
      {jobs.map((job, i) => (
        <JobEntry key={i} {...job} />
      ))}
    </div>
  );
}

// Main App component
function App() {
  const contact = {
   
    city: "San Fernando, Pampanga",
    phone: "+63 917 555 0123",
    email: "mnlcapulong.student@ua.edu.ph",
  };

  const skills = [
    "Programming: JavaScript, TypeScript, Python, SQL",
    "Frontend: React, Redux, HTML5, CSS3, Tailwind",
    "Backend: Node.js, Express, REST APIs",
    "DevOps & Cloud: AWS, Docker, GitHub Actions, Jenkins",
    "Databases: PostgreSQL, MongoDB",
    "Other: Agile/Scrum, Unit Testing, System Design",
  ];

  const education = [
    {
      degree: "Bachelor of Science in Computer Science",
      institution: "España Blvd, Sampaloc, Manila, 1008 Metro Manila, Philippines."
      
    }
    
  ];

  const jobs = [
    {
      role: "Software Engineer",
      company: "Google LLC",
      years: "2038 - Present",
      bullets: [
        "Designed and developed scalable microservices using Node.js and Express, serving 50,000+ daily users.",
        "Implemented React front-end applications with Redux state management, improving customer engagement by 25%",
        "Deployed applications to AWS using CI/CD pipelines, reducing downtime by 40%.",
      ],
    },
    {
      role: "Junior Software Developer",
      company: "Pointwest Technologies",
      years: "2031 - 2036",
      bullets: [
        "Built responsive web applications with HTML, CSS, JavaScript, and React.",
        "Developed REST APIs and optimized SQL queries for better performance.",
        "Conducted unit and integration testing using Jest and Mocha.",
      ],
    },
    {
      role: "IT Intern",
      company: "Smart Communications, Inc.",
      years: "2029 - 2030",
      bullets: [
        "Assisted senior developers in coding small features and fixing bugs for internal tools.",
        "Wrote technical documentation and maintained code repositories.",
        "Gained hands-on exposure to Agile workflows and version control (Git).",
        
      ],
    },
  ];

  return (
    <div className="resume">
      <div className="sidebar">
        <Header name="Marcus Capulong" title="" />
        <Contact {...contact} />
        <Skills skills={skills} />
      </div>
      <div className="main">
        <Profile text="Passionate and detail-oriented Software Engineer with 5+ years of experience designing, developing, and maintaining web and mobile applications. Skilled in full-stack development with strong expertise in JavaScript, React, Node.js, and cloud technologies. Adept at solving complex problems, collaborating in agile teams, and delivering scalable, high-performance software solutions." />
        <Education items={education} />
        <Experience jobs={jobs} />
      </div>
    </div>
  );
}

export default App;
