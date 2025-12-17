import Card from './components/card';

const jobOpenings = [
  {
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRwCkTUKcCSPuYMLL9Ociq6GbZ32bcSqV7wQ&s",
    companyName: "Google",
    datePosted: "2 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hr",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://substackcdn.com/image/fetch/$s_!G1lk!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8ed3d547-94ff-48e1-9f20-8c14a7030a02_2000x2000.jpeg",
    companyName: "Apple",
    datePosted: "3 days ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$50/hr",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://thumbs.dreamstime.com/b/meta-logo-icon-american-multinational-company-parent-organization-facebook-instagram-whatsapp-others-vector-233392134.jpg",
    companyName: "Meta",
    datePosted: "1 day ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$42/hr",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Amazon_icon.svg/2048px-Amazon_icon.svg.png",
    companyName: "Amazon",
    datePosted: "4 days ago",
    post: "Cloud Support Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$55/hr",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTITkhePAB2j3qJ1dMHHVPwrLqepbs5NM57bA&s",
    companyName: "Netflix",
    datePosted: "2 days ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$60/hr",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDiQXGMUd-boRykgZmJXW-MG1JD2x8GHwIyw&s",
    companyName: "Microsoft",
    datePosted: "5 days ago",
    post: "Full Stack Developer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$40/hr",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://cdn.logojoy.com/wp-content/uploads/20240110153809/Black-tesla-logo-600x600.png",
    companyName: "Tesla",
    datePosted: "1 day ago",
    post: "Software Automation Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$58/hr",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://blog.adobe.com/en/publish/2021/01/14/media_1bf4a3adb16a3257639816bda399106d05c245cd6.jpeg?width=750&format=jpeg&optimize=medium",
    companyName: "Adobe",
    datePosted: "3 days ago",
    post: "UI/UX Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$38/hr",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5eRETWKNQ0IuSETVDffHht0BpBthJtTH9Fg&s",
    companyName: "Oracle",
    datePosted: "6 days ago",
    post: "Database Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$48/hr",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://c8.alamy.com/comp/2F7DYFM/salesforce-logo-2F7DYFM.jpg",
    companyName: "Salesforce",
    datePosted: "2 days ago",
    post: "Platform Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$57/hr",
    location: "Mumbai, India"
  }
];
console.log(jobOpenings);



const App = () => {
  return (
    <div className='parent'>

      {jobOpenings.map(function(elem){
        return <Card brandlogo={elem.brandlogo}company={elem.companyName} datepost={elem.datePosted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location} />
      })}

   </div> 

  )
}

export default App
