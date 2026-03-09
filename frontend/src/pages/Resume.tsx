import DashboardLayout from "../components/DashboardLayout"

const Resume = () => {

return (

<DashboardLayout>

<h1 className="text-3xl font-bold mb-6">
Upload Resume
</h1>

<input type="file" className="border p-3 rounded w-full"/>

<button className="mt-4 bg-red-600 text-white px-4 py-2 rounded">
Upload Resume
</button>

</DashboardLayout>

)

}

export default Resume