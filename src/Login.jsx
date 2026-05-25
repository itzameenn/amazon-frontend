import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

function Login() {

const nav=useNavigate()

const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const login = async(e)=>{
    e.preventDefault()

   const res= await fetch("http://localhost:7788/users/login",{
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({email,password})
    })



   let data = null

if (res.ok) {
  data = await res.json()
}



    if(res.ok){
      localStorage.setItem("token", data.token)

      localStorage.setItem("user", JSON.stringify(data.user))

      nav("/")

    }else{
      const error = await res.text()
      alert(error)
    }

    setEmail("")
    setPassword("")
}

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      
      <form 
        onSubmit={login}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm space-y-5"
      >

        <h2 className="text-2xl font-bold text-center text-gray-800">
          Login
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
            name="password"
            value={password} 
            onChange={(e)=>setPassword(e.target.value)} 
            required
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <button 
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-lg font-semibold hover:bg-blue-600 transition duration-200"
        >
          Login
        </button>

<div className="flex items-center gap-3 my-2">
  <div className="flex-1 h-px bg-gray-300"></div>
  <span className="text-sm text-gray-400">or</span>
  <div className="flex-1 h-px bg-gray-300"></div>
</div>

<p className="text-sm text-center text-gray-600">
  Don't have an account?{" "}
  <Link to="/register" className="text-blue-500 font-medium hover:underline">
    Register
  </Link>
</p>

      </form>
    </div>
  )
}

export default Login