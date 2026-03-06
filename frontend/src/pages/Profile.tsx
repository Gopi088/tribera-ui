import { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../services/api";
import { useNavigate } from "react-router-dom";

const skillOptions = [
  "React",
  "Node.js",
  "Java",
  "Python",
  "Full Stack",
  "AWS",
  "Docker"
];

const Profile = () => {

const navigate = useNavigate()

const [name,setName] = useState("")
const [phone,setPhone] = useState("")
const [skills,setSkills] = useState<string[]>([])
const [github,setGithub] = useState("")
const [linkedin,setLinkedin] = useState("")
const [saved,setSaved] = useState(false)

const handleLogout = async () => {

  await signOut(auth)

  navigate("/")

}

const handleSkillChange = (skill:string) => {

  if(skills.includes(skill)){
    setSkills(skills.filter(s => s !== skill))
  } else {
    setSkills([...skills,skill])
  }

}

const handleSave = (e:React.FormEvent) => {

  e.preventDefault()

  const phoneRegex = /^[0-9]{10}$/

  if(!name){
    alert("Name is required")
    return
  }

  if(!phoneRegex.test(phone)){
    alert("Enter valid 10 digit phone number")
    return
  }

  if(skills.length === 0){
    alert("Please select at least one skill")
    return
  }

  setSaved(true)

}

const handleEdit = () => {
  setSaved(false)
}

return (

<div className="min-h-screen flex justify-center items-center bg-gray-100">

<div className="bg-white p-8 rounded-xl shadow-md w-[500px]">

<h2 className="text-2xl font-bold mb-6">
Candidate Profile
</h2>

<p className="text-sm mb-4 text-gray-500">
Logged in as: {auth.currentUser?.email}
</p>

{saved ? (

<>
<h3 className="font-semibold mb-3">Profile Details</h3>

<p><b>Name:</b> {name}</p>
<p><b>Phone:</b> {phone}</p>
<p><b>Skills:</b> {skills.join(", ")}</p>
<p><b>Github:</b> {github}</p>
<p><b>LinkedIn:</b> {linkedin}</p>

<button
onClick={handleEdit}
className="w-full mt-4 bg-[#da0007] text-white p-3 rounded"
>
Edit Profile
</button>

<button
onClick={handleLogout}
className="w-full mt-3 bg-gray-700 text-white p-3 rounded"
>
Logout
</button>

</>

) : (

<form onSubmit={handleSave}>

<input
required
placeholder="Full Name"
className="w-full mb-3 p-3 border rounded"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
required
placeholder="Phone Number"
className="w-full mb-3 p-3 border rounded"
value={phone}
onChange={(e)=>setPhone(e.target.value)}
/>

<p className="font-medium mb-2">Select Skills</p>

<div className="grid grid-cols-2 gap-2 mb-3">

{skillOptions.map((skill)=>(
<label key={skill} className="flex items-center gap-2">

<input
type="checkbox"
checked={skills.includes(skill)}
onChange={()=>handleSkillChange(skill)}
/>

{skill}

</label>
))}

</div>

<input
placeholder="Github Link"
className="w-full mb-3 p-3 border rounded"
value={github}
onChange={(e)=>setGithub(e.target.value)}
/>

<input
placeholder="LinkedIn Link"
className="w-full mb-4 p-3 border rounded"
value={linkedin}
onChange={(e)=>setLinkedin(e.target.value)}
/>

<button
type="submit"
className="w-full bg-red-500 text-white p-3 rounded"
>
Save Profile
</button>

</form>

)}

</div>

</div>

)

}

export default Profile