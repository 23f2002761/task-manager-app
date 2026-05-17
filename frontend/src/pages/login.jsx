import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import API from "../api"

function Login() {

  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const loginUser = async () => {

    try {

      const response = await API.post(
        "/login",
        {
          email,
          password
        }
      )

      localStorage.setItem("token", response.data.token)

      alert("Login Successful")

      navigate("/dashboard")

    } catch (error) {

      console.log(error)

      alert("Login Failed")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">

        <h1 className="text-3xl font-bold mb-6 text-center">
          Login
        </h1>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-3 rounded mb-4"
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-3 rounded mb-4"
        />

        <button
          onClick={loginUser}
          className="w-full bg-blue-500 text-white p-3 rounded hover:bg-blue-600"
        >
          Login
        </button>

        <p className="mt-4 text-center">
          Don’t have an account?
        </p>

        <Link
          to="/register"
          className="block text-center text-blue-500 mt-2"
        >
          Register Here
        </Link>

      </div>

    </div>
  )
}

export default Login