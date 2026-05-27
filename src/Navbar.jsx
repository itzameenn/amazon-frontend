import { useState } from "react"
import { Menu, X, Home, ShoppingCart, Info, Phone, User, Search,  Package, Heart } from "lucide-react"
import { Link } from "react-router-dom"

function Navbar() {

  const [isOpen, setIsOpen] = useState(false)

  const islogin = localStorage.getItem("token")

  let cart = islogin
    ? JSON.parse(localStorage.getItem("cart")) || []
    : []

  const logout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    window.location.reload()
  }

  const [search, setSearch] = useState("")
  const [result, setResult] = useState([])

  const handleSearch = async (value) => {

    if (!value.trim()) {
      setResult([])
      return
    }

    const res = await fetch(`http://localhost:7788/products/search?name=${value}`)

    const data = await res.json()

    setResult(data)

  }

  return (
    <nav className="bg-[#131921] text-white sticky top-0 z-50 shadow-lg">

      {/* Top Navbar */}
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center">

        {/* Logo */}
        <h1 className="text-2xl font-bold tracking-wide flex items-end mr-4">

          <Link to="/" className="flex items-end">
            <span className="text-white text-2xl font-bold">
              Amazon
            </span>

            <span className="text-yellow-400 text-sm font-medium">
              .in
            </span>
          </Link>

        </h1>

        {/* Search Bar */}
        <div className="hidden md:flex flex-1 mx-6 max-w-2xl relative">

          <div className="flex w-full rounded-md overflow-hidden shadow-sm">

            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                handleSearch(e.target.value)
              }}
              type="text"
              placeholder="Search cheyyda"
              className="w-full px-4 py-2 bg-white text-black outline-none"
            />

            <button
              onClick={() => handleSearch(search)}
              className="bg-yellow-400 px-5 flex items-center justify-center hover:bg-yellow-500"
            >
              <Search size={20} className="text-black" />
            </button>

          </div>

          {result.length > 0 && (

            <div className="absolute top-full left-0 w-full bg-white text-black shadow-lg rounded-md mt-1 z-50 max-h-60 overflow-y-auto">

              {result.map((item) => (

                <Link
                  key={item._id}
                  to={`/ProductPage/${item._id}`}
                  onClick={() => {
                    setSearch("")
                    setResult([])
                  }}
                >

                  <div className="p-3 border-b hover:bg-gray-100 cursor-pointer transition">
                    {item.name}
                  </div>

                </Link>

              ))}

            </div>

          )}

        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 font-medium items-center ml-4">

          <Link
            to="/"
            className="flex items-center gap-2 hover:text-yellow-400 cursor-pointer transition"
          >
            <Home size={18} /> Home
          </Link>

<Link
  to="/wishlist"
  className="flex items-center gap-2 hover:text-yellow-400 transition"
>
  <Heart size={18} /> Wishlist
</Link>

          <Link
            to="/cart"
            className="flex items-center gap-2 hover:text-yellow-400 transition"
          >

            <ShoppingCart size={18} />

            <span className="flex items-center gap-1">

              Cart

              {cart.length > 0 && (
                <span className="text-xs font-medium text-yellow-400">
                  ({cart.length})
                </span>
              )}

            </span>

          </Link>

<Link
  to="/orders"
  className="flex items-center gap-2 hover:text-yellow-400 transition"
>
  <Package  size={18} /> Orders
</Link> 

          <Link
            to="/about"
            className="flex items-center gap-2 hover:text-yellow-400 cursor-pointer transition"
          >
            <Info size={18} /> About
          </Link>

          <Link
            to="/contact"
            className="flex items-center gap-2 hover:text-yellow-400 cursor-pointer transition"
          >
            <Phone size={18} /> Contact
          </Link>

        </ul>

        {/* Right Side */}
        {islogin ? (

          <div className="hidden md:flex items-center gap-4 ml-4">

            <button
              onClick={logout}
              className="flex items-center gap-2 bg-yellow-400 text-black px-5 py-2 rounded-full hover:bg-yellow-500 transition font-semibold shadow-md"
            >
              <User size={18} /> Logout
            </button>

          </div>

        ) : (

          <Link
            to="/login"
            className="hidden md:flex items-center gap-4 ml-4"
          >

            <button className="flex items-center gap-2 bg-yellow-400 text-black px-5 py-2 rounded-full hover:bg-yellow-500 transition font-semibold shadow-md">
              <User size={18} /> Login
            </button>

          </Link>

        )}

        {/* Mobile Button */}
        <div className="md:hidden ml-auto">

          <button onClick={() => setIsOpen(!isOpen)}>

            {isOpen ? <X size={26} /> : <Menu size={26} />}

          </button>

        </div>

      </div>

      {/* Mobile Search */}
      {isOpen && (

        <div className="md:hidden px-6 pb-3">

          <div className="flex">

            <input
              type="text"
              placeholder="Search..."
              className="w-full px-3 py-2 rounded-l-md outline-none text-black"
            />

            <button className="bg-yellow-400 px-3 rounded-r-md flex items-center justify-center">
              <Search size={18} className="text-black" />
            </button>

          </div>

        </div>

      )}

      {/* Mobile Menu */}
      {isOpen && (

        <div className="md:hidden bg-[#232f3e] px-6 pb-6 shadow-lg">

          <ul className="flex flex-col gap-5 font-medium mt-4">

            <Link
              to="/"
              className="flex items-center gap-3 hover:text-yellow-400"
            >
              <Home size={18} /> Home
            </Link>

            <Link
              to="/cart"
              className="flex items-center gap-3 hover:text-yellow-400"
            >
              <ShoppingCart size={18} /> Cart
            </Link>

            <Link
              to="/orders"
              className="flex items-center gap-3 hover:text-yellow-400"
            >
              <ShoppingCart size={18} /> Orders
            </Link>

            <Link
              to="/about"
              className="flex items-center gap-3 hover:text-yellow-400"
            >
              <Info size={18} /> About
            </Link>

            <Link
              to="/contact"
              className="flex items-center gap-3 hover:text-yellow-400"
            >
              <Phone size={18} /> Contact
            </Link>

            {islogin ? (

              <button
                onClick={logout}
                className="flex items-center justify-center gap-2 bg-yellow-400 text-black px-5 py-2 rounded-full mt-3 font-semibold"
              >
                <User size={18} /> Logout
              </button>

            ) : (

              <Link to="/login">

                <button className="flex items-center justify-center gap-2 bg-yellow-400 text-black px-5 py-2 rounded-full mt-3 font-semibold">
                  <User size={18} /> Login
                </button>

              </Link>

            )}

          </ul>

        </div>

      )}

    </nav>
  )
}

export default Navbar