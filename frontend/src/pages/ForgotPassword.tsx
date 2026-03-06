import { useState } from "react";
import { Link } from "react-router-dom";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../services/api";
import AuthLayout from "../components/AuthLayout";

const ForgotPassword = () => {

  const [email,setEmail] = useState("")

  const handleReset = async (e:React.FormEvent) => {

    e.preventDefault()

    try {

      await sendPasswordResetEmail(auth,email)

      alert("Password reset email sent")

    } catch(error){

      console.error(error)
      alert("Failed to send reset email")

    }

  }

  return (
    <AuthLayout>

      <form
        onSubmit={handleReset}
        className="bg-white p-8 rounded-xl shadow-md w-96"
      >

        <h2 className="text-xl font-bold mb-6 text-center">
          Reset Password
        </h2>

        <input
          required
          placeholder="Enter your email"
          className="w-full mb-4 p-3 border rounded-lg"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <button
          type="submit"
          className="w-full bg-[#da0007] text-white p-3 rounded-lg"
        >
          Send Reset Link
        </button>

        <p className="text-center text-[#da0007] mt-4 text-sm">
          <Link to="/">Back to Login</Link>
        </p>

      </form>

    </AuthLayout>
  );
};

export default ForgotPassword;