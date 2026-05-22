import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

function Register() {

const nav=useNavigate()

const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const register = async(e)=>{
    e.preventDefault()

    const res = await fetch("http://localhost:7788/users",{
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({email,password})
    })

const data = await res.text()

if (res.ok) {
    alert("Registered Successfully")

    nav("/login")

    setEmail("")
    setPassword("")
} else {
    alert(data)
}
}

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      
      <form 
        onSubmit={register}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm space-y-5"
      >

        <h2 className="text-2xl font-bold text-center text-gray-800">
          Register
        </h2>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Email
          </label>
          <input 
            value={email}
            type="email"
            name="email"
            onChange={(e)=>setEmail(e.target.value)} 
            required
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Password
          </label>
          <input 
            type="password"
            value={password}
            name="password"
            onChange={(e)=>setPassword(e.target.value)} 
            required
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <button 
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-lg font-semibold hover:bg-blue-600 transition duration-200"
        >
          Register
        </button>

<div className="flex items-center gap-3 my-2">
  <div className="flex-1 h-px bg-gray-300"></div>
  <span className="text-sm text-gray-400">or</span>
  <div className="flex-1 h-px bg-gray-300"></div>
</div>

<p className="text-sm text-center text-gray-600">
  Already have an account?{" "}
  <Link to="/login" className="text-blue-500 font-medium hover:underline">
    Login
  </Link>
</p>

      </form>
    </div>
  )
}

export default Register