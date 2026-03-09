import { Link } from "react-router-dom"
import { signOut } from "firebase/auth"
import { auth } from "../services/api"

const Sidebar = () => {

const handleLogout = async () => {
  await signOut(auth)
}

return (

<div className="w-64 bg-white shadow-md p-6 flex flex-col justify-between">

<div>

<h2 className="text-xl font-bold text-red-600 mb-10">
CareerHub
</h2>

<ul className="space-y-5 text-gray-700">

<li>
<Link to="/dashboard" className="hover:text-red-500">
Dashboard
</Link>
</li>

<li>
<Link to="/jobs" className="hover:text-red-500">
Jobs
</Link>
</li>

<li>
<Link to="/companies" className="hover:text-red-500">
Companies
</Link>
</li>

<li>
<Link to="/resume" className="hover:text-red-500">
Resume
</Link>
</li>

<li>
<Link to="/applications" className="hover:text-red-500">
Applications
</Link>
</li>

</ul>

</div>

<div>

<p className="text-gray-400 text-sm mb-4">
Account
</p>

<ul className="space-y-4">

<li>
<Link to="/profile" className="hover:text-red-500">
Profile
</Link>
</li>

<li>
<Link to="/settings" className="hover:text-red-500">
Settings
</Link>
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

)

}

export default Sidebar