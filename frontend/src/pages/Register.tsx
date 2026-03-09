import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../services/api";
import AuthLayout from "../components/AuthLayout";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Register = () => {

  const navigate = useNavigate()

  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")
  const [confirmPassword,setConfirmPassword] = useState("")
  const [loading,setLoading] = useState(false)

  const [showPassword,setShowPassword] = useState(false)
  const [showConfirmPassword,setShowConfirmPassword] = useState(false)

  const handleRegister = async (e:React.FormEvent) => {

    e.preventDefault()

    if(password !== confirmPassword){
      alert("Passwords do not match")
      return
    }

    setLoading(true)

    try{

      await createUserWithEmailAndPassword(auth,email,password)

      alert("Account created successfully")

      navigate("/")

    }catch(error:any){

      console.error(error)

      if(error.code === "auth/email-already-in-use"){
        alert("Email already exists")
      }

      else if(error.code === "auth/invalid-email"){
        alert("Invalid email format")
      }

      else if(error.code === "auth/weak-password"){
        alert("Password must be at least 6 characters")
      }

      else{
        alert("Registration failed")
      }

    }

    setLoading(false)

  }

  return (

    <AuthLayout>

      <form
        onSubmit={handleRegister}
        className="bg-white p-8 rounded-xl shadow-md w-96"
      >

        <h2 className="text-2xl font-bold mb-6 text-center">
          Create Account
        </h2>

        <input
          required
          type="email"
          placeholder="Email"
          className="w-full mb-4 p-3 border rounded-lg"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        {/* Password Field */}

        <div className="relative mb-4">

          <input
            required
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="w-full p-3 border rounded-lg pr-10"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          <span
            className="absolute right-3 top-3 cursor-pointer text-gray-500"
            onClick={()=>setShowPassword(!showPassword)}
          >
            {showPassword ? <FaEyeSlash/> : <FaEye/>}
          </span>

        </div>

        {/* Confirm Password Field */}

        <div className="relative mb-4">

          <input
            required
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm Password"
            className="w-full p-3 border rounded-lg pr-10"
            value={confirmPassword}
            onChange={(e)=>setConfirmPassword(e.target.value)}
          />

          <span
            className="absolute right-3 top-3 cursor-pointer text-gray-500"
            onClick={()=>setShowConfirmPassword(!showConfirmPassword)}
          >
            {showConfirmPassword ? <FaEyeSlash/> : <FaEye/>}
          </span>

        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#da0007] text-white p-3 rounded-lg"
        >
          {loading ? "Creating..." : "Register"}
        </button>

        <div className="text-center mt-4 text-sm">

          Already have an account?

          <Link to="/" className="ml-1 text-indigo-600">
            Login
          </Link>

        </div>

      </form>

    </AuthLayout>

  )

}

export default Register