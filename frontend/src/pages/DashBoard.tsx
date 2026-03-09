import DashboardLayout from "../components/DashboardLayout"

const Dashboard = () => {

return (

<DashboardLayout>

<h1 className="text-3xl font-bold mb-6">
Candidate Dashboard
</h1>

<div className="grid grid-cols-3 gap-6">

<div className="bg-white p-6 rounded shadow">
<p className="text-gray-400">Applications</p>
<h2 className="text-2xl font-bold">12</h2>
</div>

<div className="bg-white p-6 rounded shadow">
<p className="text-gray-400">Profile Views</p>
<h2 className="text-2xl font-bold">7</h2>
</div>

<div className="bg-white p-6 rounded shadow">
<p className="text-gray-400">Job Matches</p>
<h2 className="text-2xl font-bold">3</h2>
</div>

</div>

</DashboardLayout>

)

}

export default Dashboard