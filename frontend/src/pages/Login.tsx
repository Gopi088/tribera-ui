import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../services/api";
import AuthLayout from "../components/AuthLayout";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Login = () => {

  const navigate = useNavigate();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [loading,setLoading] = useState(false);
  const [showPassword,setShowPassword] = useState(false);

  const handleLogin = async (e:React.FormEvent) => {

    e.preventDefault();
    setLoading(true);

    try {

      await signInWithEmailAndPassword(auth,email,password);

      alert("Login successful");

      navigate("/profile");

    } catch (error:any) {

      try {

        await createUserWithEmailAndPassword(auth,email,password);

        alert("Account created and logged in");

        navigate("/profile");

      } catch (createError:any) {

        console.error(createError);

        if(createError.code === "auth/wrong-password"){
          alert("Incorrect password");
        }
        else if(createError.code === "auth/invalid-email"){
          alert("Invalid email format");
        }
        else if(createError.code === "auth/weak-password"){
          alert("Password must be at least 6 characters");
        }
        else{
          alert("Login failed. Please try again.");
        }

      }

    }

    setLoading(false);

  }

  return (

    <AuthLayout>

      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-xl shadow-md w-96"
      >

        <h2 className="text-2xl font-bold mb-6 text-center">
          Sign In
        </h2>

        <input
          required
          type="email"
          placeholder="Email"
          className="w-full mb-4 p-3 border rounded-lg"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        {/* Password Field with Eye Icon */}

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
            className="absolute right-3 top-3 cursor-pointer text-gray-500 hover:text-black"
            onClick={()=>setShowPassword(!showPassword)}
          >

            {showPassword ? <FaEyeSlash /> : <FaEye />}

          </span>

        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#da0007] text-white p-3 rounded-lg"
        >
          {loading ? "Signing in..." : "Login"}
        </button>

        <div className="flex justify-between mt-4 text-sm">

          <Link to="/forgot-password">
            Forgot Password?
          </Link>

          <Link to="/register">
            Create Account
          </Link>

        </div>

      </form>

    </AuthLayout>

  );

};

export default Login;