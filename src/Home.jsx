import { Navigate, useNavigate } from "react-router-dom"
import Navbar from "./Navbar"
import { useState,useEffect } from "react"
import Banner from './Banner'
import { Link } from "react-router-dom"

function Home() {
const token=localStorage.getItem("login")
const [products, setProducts] = useState([])
const [banners, setBanners] = useState([])

const nav=useNavigate()
const islogin=localStorage.getItem("login")

const logout=()=>{
    localStorage.removeItem("login")
        nav("/login")
    }

const [categories,setCategories] = useState([])

useEffect(() => {
  fetch("http://localhost:7788/categories")
  .then(res => res.json())
  .then(data => setCategories(data))
}, [])

useEffect(() => {
  fetch("http://localhost:7788/products")
    .then(res => res.json())
    .then(data => setProducts(data))
}, [])

useEffect(() => {
  fetch("http://localhost:7788/banners")
  .then(res => res.json())
  .then(data => setBanners(data))
}, [])

  return (
    <>
    <Navbar/>

<div className="flex items-center gap-2 px-4 bg-[#232f3e] text-white text-sm overflow-x-auto">

  {/* All Option with icon */}
  <Link
    to="/"
    className="h-10 flex items-center px-3 border border-transparent hover:border-white cursor-pointer gap-2"
  >
    <span className="text-lg">☰</span>
    <span>All</span>
  </Link>

  {categories.map((item) => (
    <Link
      key={item._id}
      to={`/CategoryDetails/${item._id}`}
      className="h-10 flex items-center px-3 border border-transparent hover:border-white cursor-pointer"
    >
      {item.category}
    </Link>
  ))}

</div>

<Banner products={products} banners={banners}/>

<footer className="bg-[#131921] text-white text-center text-xs py-4 mt-6">
  <p>© {new Date().getFullYear()} Amazon Clone. All rights reserved.</p>
  <p className="text-gray-400 mt-1">
    This is a demo project built with React & Tailwind CSS.
  </p>
</footer>
    </>
  )
}

export default Home 