import { useState } from "react";
import { Link } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../services/api";
import AuthLayout from "../components/AuthLayout";

const Register = () => {

  const [name,setName] = useState("")
  const [email,setEmail] = useState("")
  const [mobile,setMobile] = useState("")
  const [password,setPassword] = useState("")
  const [message,setMessage] = useState("")

  const handleRegister = async (e:React.FormEvent) => {

    e.preventDefault()

    try {

      await createUserWithEmailAndPassword(auth,email,password)

      setMessage("Registration successful. You can now login.")

      // clear form
      setName("")
      setEmail("")
      setMobile("")
      setPassword("")

    } catch {

      setMessage("Registration failed. Try another email.")

    }

  }

  return (
    <AuthLayout>

      <div className="bg-white p-8 rounded-xl shadow-md w-96">

        {message ? (

          <div className="text-center">

            <h2 className="text-xl font-bold mb-4">
              {message}
            </h2>

            <Link
              to="/"
              className="text-[#da0007]"
            >
              Go to Login
            </Link>

          </div>

        ) : (

          <form onSubmit={handleRegister}>

            <h2 className="text-2xl font-bold mb-6 text-center">
              Create Account
            </h2>

            <input
              required
              placeholder="Full Name"
              className="w-full mb-3 p-3 border rounded-lg"
              value={name}
              onChange={(e)=>setName(e.target.value)}
            />

            <input
              required
              placeholder="Email"
              className="w-full mb-3 p-3 border rounded-lg"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
            />

            <input
              required
              placeholder="Mobile Number"
              className="w-full mb-3 p-3 border rounded-lg"
              value={mobile}
              onChange={(e)=>setMobile(e.target.value)}
            />

            <input
              required
              type="password"
              placeholder="Password"
              className="w-full mb-4 p-3 border rounded-lg"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
            />

            <button
              type="submit"
              className="w-full bg-[#da0007] text-white p-3 rounded-lg"
            >
              Register
            </button>

            <p className="text-center mt-4 text-sm">

              Already have an account?

              <Link to="/" className="ml-1 text-[#da0007]">
                Login
              </Link>

            </p>

          </form>

        )}

      </div>

    </AuthLayout>
  );
};

export default Register;