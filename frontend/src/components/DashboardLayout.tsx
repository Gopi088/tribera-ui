import Sidebar from "./Sidebar"

const DashboardLayout = ({children}:any) => {

return (

<div className="flex min-h-screen bg-gray-100">

<Sidebar/>

<div className="flex-1 p-10">
{children}
</div>

</div>

)

}

export default DashboardLayout