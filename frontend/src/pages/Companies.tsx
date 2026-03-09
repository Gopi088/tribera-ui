import DashboardLayout from "../components/DashboardLayout"

const Companies = () => {

return (

<DashboardLayout>

<h1 className="text-3xl font-bold mb-6">
Companies
</h1>

<div className="space-y-4">

<div className="bg-white p-4 rounded shadow">
<h3 className="font-semibold">Google</h3>
<p className="text-gray-500">Technology Company</p>
</div>

<div className="bg-white p-4 rounded shadow">
<h3 className="font-semibold">Amazon</h3>
<p className="text-gray-500">Cloud & Ecommerce</p>
</div>

</div>

</DashboardLayout>

)

}

export default Companies