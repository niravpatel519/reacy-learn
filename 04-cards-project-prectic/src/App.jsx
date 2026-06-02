import { useState } from 'react'  
import Card from './components/Card';

function App() {
  const [count, setCount] = useState(0)
  const jobCandidates = [
    {
      id: 1,
      status: "Available",
      pay: "$40/hr",
      image: "https://mockmind-api.uifaces.co/content/human/219.jpg",
      name: "John Doe",
      position: "Senior UI/UX Designer",
      tags: ["UI", "UX", "Photoshop"],
      description: "Experienced designer specializing in user-centered design and digital product experiences."
    },
    {
      id: 2,
      status: "Available",
      pay: "$35/hr",
      image: "https://mockmind-api.uifaces.co/content/human/220.jpg",
      name: "Sarah Wilson",
      position: "Frontend Developer",
      tags: ["React", "JavaScript", "CSS"],
      description: "Frontend developer with expertise in building responsive and modern web applications."
    },
    {
      id: 3,
      status: "Busy",
      pay: "$55/hr",
      image: "https://mockmind-api.uifaces.co/content/human/221.jpg",
      name: "Michael Brown",
      position: "Full Stack Developer",
      tags: ["Node.js", "React", "MongoDB"],
      description: "Full stack engineer experienced in scalable web applications and cloud deployments."
    },
    {
      id: 4,
      status: "Available",
      pay: "$50/hr",
      image: "https://mockmind-api.uifaces.co/content/human/222.jpg",
      name: "Emily Davis",
      position: "Product Designer",
      tags: ["Figma", "UI", "Research"],
      description: "Creative product designer focused on intuitive interfaces and engaging user experiences."
    },
    {
      id: 5,
      status: "Available",
      pay: "$45/hr",
      image: "https://mockmind-api.uifaces.co/content/human/223.jpg",
      name: "David Miller",
      position: "Backend Developer",
      tags: ["Python", "Django", "API"],
      description: "Backend specialist building secure APIs and high-performance server-side systems."
    },
    {
      id: 6,
      status: "Busy",
      pay: "$60/hr",
      image: "https://mockmind-api.uifaces.co/content/human/224.jpg",
      name: "Jessica Taylor",
      position: "DevOps Engineer",
      tags: ["AWS", "Docker", "Kubernetes"],
      description: "DevOps engineer skilled in cloud infrastructure, CI/CD, and automation."
    },
    {
      id: 7,
      status: "Available",
      pay: "$38/hr",
      image: "https://mockmind-api.uifaces.co/content/human/225.jpg",
      name: "Robert Anderson",
      position: "Mobile App Developer",
      tags: ["Flutter", "Android", "iOS"],
      description: "Cross-platform mobile developer delivering fast and user-friendly applications."
    },
    {
      id: 8,
      status: "Available",
      pay: "$42/hr",
      image: "https://mockmind-api.uifaces.co/content/human/226.jpg",
      name: "Olivia Thomas",
      position: "UX Researcher",
      tags: ["Research", "Testing", "Analytics"],
      description: "Research-driven UX specialist focused on understanding user behavior and needs."
    },
    {
      id: 9,
      status: "Busy",
      pay: "$48/hr",
      image: "https://mockmind-api.uifaces.co/content/human/227.jpg",
      name: "William Jackson",
      position: "Data Analyst",
      tags: ["SQL", "Power BI", "Excel"],
      description: "Data analyst transforming complex datasets into actionable business insights."
    },
    {
      id: 10,
      status: "Available",
      pay: "$65/hr",
      image: "https://mockmind-api.uifaces.co/content/human/228.jpg",
      name: "Sophia White",
      position: "AI Engineer",
      tags: ["Python", "Machine Learning", "LLM"],
      description: "AI engineer building intelligent applications powered by machine learning models."
    }
  ];
  return (
    <div className="parent">
      {jobCandidates.map(function(job,idx){
        return <div key={idx}>
          <Card status={job.status} pay={job.pay} image={job.image} name={job.name} position={job.position} tags={job.tags} description={job.description} />
        </div>
      })}
      
    </div>
  )
}
export default App
