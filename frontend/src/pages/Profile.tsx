import { useState } from "react"
import { signOut } from "firebase/auth"
import { auth } from "../services/api"
import { useNavigate } from "react-router-dom"

const Profile = () => {

const navigate = useNavigate()

const [profileImage,setProfileImage] = useState<string | null>(null)

const handleLogout = async () => {

  await signOut(auth)
  navigate("/")

}

const handleImageUpload = (e:any) => {

  const file = e.target.files[0]

  if(file){
    const url = URL.createObjectURL(file)
    setProfileImage(url)
  }

}

return (

<div className="flex min-h-screen bg-gray-100">

{/* SIDEBAR */}

<div className="w-64 bg-white shadow-md p-6 flex flex-col justify-between">

<div>

<h2 className="text-xl font-bold text-red-600 mb-10">
CareerHub
</h2>

<ul className="space-y-5 text-gray-700">

<li
onClick={()=>navigate("/dashboard")}
className="cursor-pointer hover:text-red-500"
>
Dashboard
</li>

<li
onClick={()=>navigate("/jobs")}
className="cursor-pointer hover:text-red-500"
>
Jobs
</li>

<li
onClick={()=>navigate("/companies")}
className="cursor-pointer hover:text-red-500"
>
Companies
</li>

<li
onClick={()=>navigate("/resume")}
className="cursor-pointer hover:text-red-500"
>
Resume
</li>

<li
onClick={()=>navigate("/applications")}
className="cursor-pointer hover:text-red-500"
>
Applications
</li>

</ul>

</div>

{/* ACCOUNT SECTION */}

<div>

<p className="text-gray-400 text-sm mb-4">
Account
</p>

<ul className="space-y-4 text-gray-700">

<li
onClick={()=>navigate("/profile")}
className="cursor-pointer hover:text-red-500"
>
Profile
</li>

<li
onClick={()=>navigate("/settings")}
className="cursor-pointer hover:text-red-500"
>
Settings
</li>

<li
onClick={handleLogout}
className="cursor-pointer hover:text-red-500"
>
Sign out
</li>

</ul>

</div>

</div>

{/* MAIN CONTENT */}

<div className="flex-1 p-10">

{/* HEADER */}

<div className="flex justify-between items-center mb-8">

<div>

<h1 className="text-2xl font-bold">
Welcome back
</h1>

<p className="text-gray-500">
Manage your profile and track job applications
</p>

</div>

{/* PROFILE PHOTO */}

<div className="relative">

<img
src={
profileImage
? profileImage
: "https://cdn-icons-png.flaticon.com/512/149/149071.png"
}
className="w-12 h-12 rounded-full"
/>

<label className="absolute bottom-0 right-0 bg-red-500 text-white w-5 h-5 text-xs rounded-full flex items-center justify-center cursor-pointer">

+

<input
type="file"
accept="image/*"
onChange={handleImageUpload}
className="hidden"
/>

</label>

</div>

</div>

{/* STATS */}

<div className="grid grid-cols-3 gap-6 mb-8">

<div className="bg-white p-6 rounded-xl shadow">

<p className="text-gray-400 text-sm">
Applications
</p>

<h2 className="text-2xl font-bold">
0
</h2>

</div>

<div className="bg-white p-6 rounded-xl shadow">

<p className="text-gray-400 text-sm">
Profile Views
</p>

<h2 className="text-2xl font-bold">
0
</h2>

</div>

<div className="bg-white p-6 rounded-xl shadow">

<p className="text-gray-400 text-sm">
Job Matches
</p>

<h2 className="text-2xl font-bold">
0
</h2>

</div>

</div>

{/* QUICK ACTIONS */}

<div className="bg-white rounded-xl shadow p-6">

<h3 className="font-semibold mb-4">
Quick Actions
</h3>

<div className="grid grid-cols-3 gap-4">

<div className="border p-4 rounded-lg">

<h4 className="font-semibold">
Complete Profile
</h4>

<p className="text-sm text-gray-500">
Add your skills and experience
</p>

<button
onClick={()=>navigate("/profile")}
className="text-red-500 mt-2 text-sm"
>
Open
</button>

</div>

<div className="border p-4 rounded-lg">

<h4 className="font-semibold">
Upload Resume
</h4>

<p className="text-sm text-gray-500">
Upload resume for recruiters
</p>

<button
onClick={()=>navigate("/resume")}
className="text-red-500 mt-2 text-sm"
>
Upload
</button>

</div>

<div className="border p-4 rounded-lg">

<h4 className="font-semibold">
Find Jobs
</h4>

<p className="text-sm text-gray-500">
Explore recommended jobs
</p>

<button
onClick={()=>navigate("/jobs")}
className="text-red-500 mt-2 text-sm"
>
Browse
</button>

</div>

</div>

</div>

</div>

</div>

)

}

export default Profile