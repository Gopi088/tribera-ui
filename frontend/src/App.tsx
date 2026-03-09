import { BrowserRouter,Routes,Route } from "react-router-dom"

import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/DashBoard"
import Jobs from "./pages/Jobs"
import Companies from "./pages/Companies"
import Resume from "./pages/Resume"
import Applications from "./pages/Applications"
import Profile from "./pages/Profile"
import Settings from "./pages/Settings"

function App(){

return(

<BrowserRouter>

<Routes>

<Route path="/" element={<Login/>}/>
<Route path="/register" element={<Register/>}/>

<Route path="/dashboard" element={<Dashboard/>}/>
<Route path="/jobs" element={<Jobs/>}/>
<Route path="/companies" element={<Companies/>}/>
<Route path="/resume" element={<Resume/>}/>
<Route path="/applications" element={<Applications/>}/>
<Route path="/profile" element={<Profile/>}/>
<Route path="/settings" element={<Settings/>}/>

</Routes>

</BrowserRouter>

)

}

export default App