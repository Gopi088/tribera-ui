import { Navigate } from "react-router-dom"
import { auth } from "../services/api"

const ProtectedRoute = ({ children }: any) => {

  const user = auth.currentUser

  if (!user) {
    return <Navigate to="/" />
  }

  return children
}

export default ProtectedRoute