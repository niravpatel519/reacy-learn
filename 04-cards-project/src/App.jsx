import React from 'react'
import Card from './components/Card';

const App = () => {
  const jobOpenings = [
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2sSeQqjaUTuZ3gRgkKjidpaipF_l6s72lBw&s",
      companyName: "Google",
      datePosted: "3 days ago",
      post: "UI/UX Designer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$65/hr",
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZxKYJk-lyQEXHHCZBWsN20X_iWvzzaYMQbw&s",
      companyName: "Meta",
      datePosted: "5 days ago",
      post: "Product Designer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$78/hr",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://1000logos.net/wp-content/uploads/2016/10/Amazon-logo-meaning.jpg",
      companyName: "Amazon",
      datePosted: "2 days ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$52/hr",
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://cdn-icons-png.flaticon.com/512/0/747.png",
      companyName: "Apple",
      datePosted: "7 days ago",
      post: "Interaction Designer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$82/hr",
      location: "Pune, India"
    },
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShBu0cnozmDr454aSmHhedZltGVgU8fTfZwA&s",
      companyName: "Microsoft",
      datePosted: "1 day ago",
      post: "UX Researcher",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$70/hr",
      location: "Noida, India"
    },
    {
      brandLogo: "https://1000logos.net/wp-content/uploads/2017/05/Netflix-Logo-2006.png",
      companyName: "Netflix",
      datePosted: "10 days ago",
      post: "Senior Product Designer",
      tag1: "Remote",
      tag2: "Senior Level",
      pay: "$95/hr",
      location: "Remote, India"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/sco/thumb/2/21/Nvidia_logo.svg/3840px-Nvidia_logo.svg.png",
      companyName: "NVIDIA",
      datePosted: "4 days ago",
      post: "Visual Designer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$68/hr",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzTmVc7unwsynm3Ofz31vehWOoGK4FMpkPtw&s",
      companyName: "Adobe",
      datePosted: "6 days ago",
      post: "UX Designer",
      tag1: "Part Time",
      tag2: "Junior Level",
      pay: "$48/hr",
      location: "Chennai, India"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Salesforce.com_logo.svg/1280px-Salesforce.com_logo.svg.png",
      companyName: "Salesforce",
      datePosted: "8 days ago",
      post: "Product Design Lead",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$88/hr",
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://static.vecteezy.com/system/resources/previews/022/227/364/non_2x/openai-chatgpt-logo-icon-free-png.png",
      companyName: "OpenAI",
      datePosted: "2 days ago",
      post: "AI Product Designer",
      tag1: "Remote",
      tag2: "Senior Level",
      pay: "$110/hr",
      location: "Remote, India"
    }
  ]; 
  return (
    <div className="parent">
       {jobOpenings.map(function(job,idx){
        return <div key={idx}>
          <Card company={job.companyName} post={job.post} pay={job.pay} location={job.location} brandLogo={job.brandLogo} datePosted={job.datePosted} tag1={job.tag1} tag2={job.tag2} />
        </div>
       })}
    </div>
  )
}

export default App