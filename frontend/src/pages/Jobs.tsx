import DashboardLayout from "../components/DashboardLayout"

const Jobs = () => {

return (

<DashboardLayout>

<h1 className="text-3xl font-bold mb-6">
Jobs
</h1>

<div className="space-y-4">

<div className="bg-white p-4 rounded shadow">
<h3 className="font-semibold">Frontend Developer</h3>
<p className="text-gray-500">TechCorp</p>
<button className="mt-2 bg-red-600 text-white px-3 py-1 rounded">
Apply
</button>
</div>

</div>

</DashboardLayout>

)

}

export default Jobs