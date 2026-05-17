import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import API from "../api"

function Register() {

  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const registerUser = async () => {

    try {

      await API.post(
        "/register",
        {
          email,
          password
        }
      )

      alert("Registration Successful")

      navigate("/")

    } catch (error) {

      console.log(error)

      alert("Registration Failed")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">

        <h1 className="text-3xl font-bold mb-6 text-center">
          Register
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
          onClick={registerUser}
          className="w-full bg-green-500 text-white p-3 rounded hover:bg-green-600"
        >
          Register
        </button>

        <p className="mt-4 text-center">
          Already have an account?
        </p>

        <Link
          to="/"
          className="block text-center text-blue-500 mt-2"
        >
          Login Here
        </Link>

      </div>

    </div>
  )
}

export default Register