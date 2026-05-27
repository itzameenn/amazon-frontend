import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import Navbar from "./Navbar"

function Cart() {

  const [cart, setCart] = useState([])

  useEffect(() => {
    let data = JSON.parse(localStorage.getItem("cart")) || []
    setCart(data)
  }, [])

  const increaseQty = (id) => {
    let updateCart = cart.map((item) => {
      if (item._id === id) {
        return { ...item, quantity: item.quantity + 1 }
      }
      return item
    })

    setCart(updateCart)
    localStorage.setItem("cart", JSON.stringify(updateCart))
  }

  const decreaseQty = (id) => {
    let updateCart = cart.map((item) => {

      if (item._id === id) {

        if (item.quantity > 1) {
          return { ...item, quantity: item.quantity - 1 }
        }

      }

      return item
    })

    setCart(updateCart)
    localStorage.setItem("cart", JSON.stringify(updateCart))
  }

  const deleteProduct = (id) => {
    let updatedCart = cart.filter((item) => item._id !== id)

    setCart(updatedCart)
    localStorage.setItem("cart", JSON.stringify(updatedCart))
  }

  let totalPrice = 0

  cart.forEach((item) => {
    totalPrice += (item.offerPrice || item.price) * item.quantity
  })

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 p-6">

        <div className="max-w-5xl mx-auto">

          <h1 className="text-3xl font-bold mb-8 text-gray-800">
            Shopping Cart
          </h1>

          {
            cart.length === 0 && localStorage.getItem("token") &&
            <div className="bg-white rounded-2xl shadow-sm p-10 text-center">
              <h1 className="text-2xl font-semibold text-gray-700">
                Nthengilum add cheyy pishkaa 😭
              </h1>
            </div>
          }

          <div className="space-y-6">

          {
  !localStorage.getItem("token") ? (

    <div className="bg-white rounded-3xl shadow-sm p-10 flex flex-col items-center justify-center text-center">

      <div className="w-32 h-32 flex items-center justify-center rounded-full bg-gray-100 text-6xl">
        🛒
      </div>

      <h1 className="text-3xl font-bold text-gray-800 mt-8">
        Missing Cart items?
      </h1>

      <p className="text-gray-500 mt-3 max-w-sm">
        Login to view products added to your cart and continue shopping.
      </p>

      <Link to="/login" className="w-full max-w-xs">
        <button className="w-full mt-8 bg-yellow-400 hover:bg-yellow-500 text-black py-4 rounded-2xl font-semibold text-lg transition">
          Login
        </button>
      </Link>

      <Link
        to="/"
        className="mt-5 text-blue-600 hover:text-blue-700 font-medium transition"
      >
        Continue Shopping
      </Link>

    </div>

  ) : (

              cart.map((item) => (
                <div
                  key={item._id}
                  className="bg-white rounded-2xl shadow-sm p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
                >

                  {/* LEFT */}
                  <div className="flex items-center gap-5">

                    <img
                      src={item.imageURL}
                      alt={item.name}
                      className="w-28 h-28 object-contain bg-gray-50 rounded-xl p-2"
                    />

                    <div>
                      <h1 className="text-xl font-semibold text-gray-800">
                        {item.name}
                      </h1>

                      <p className="text-gray-500 mt-1">
                        Price: ₹{item.offerPrice || item.price}
                      </p>

                      {item.selectedRam && (
  <p className="text-sm text-gray-500">
    RAM: {item.selectedRam}
  </p>
)}

{item.selectedStorage && (
  <p className="text-sm text-gray-500">
    Storage: {item.selectedStorage}
  </p>
)}

{item.selectedSize && (
  <p className="text-sm text-gray-500">
    Size: {item.selectedSize}
  </p>
)}

                      <p className="text-gray-500">
                        Quantity: {item.quantity}
                      </p>

                      <p className="font-semibold text-green-600 mt-2">
                        Subtotal: ₹{(item.offerPrice || item.price) * item.quantity}
                      </p>
                    </div>

                  </div>

                  {/* RIGHT */}
                  <div className="flex items-center gap-3">

                    <button
                      onClick={() => decreaseQty(item._id)}
                      className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 text-xl font-bold transition"
                    >
                      -
                    </button>

                    <div className="w-10 text-center font-semibold text-lg">
                      {item.quantity}
                    </div>

                    <button
                      onClick={() => increaseQty(item._id)}
                      className="w-10 h-10 rounded-full bg-gray-900 text-white hover:bg-black text-xl font-bold transition"
                    >
                      +
                    </button>

                    <button
                      onClick={() => deleteProduct(item._id)}
                      className="ml-4 bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl transition font-medium"
                    >
                      Remove
                    </button>

                  </div>

                </div>
              ))

            )
            }

          </div>

          {
            cart.length > 0 && localStorage.getItem("token") &&
            <div className="bg-white rounded-2xl shadow-sm p-6 mt-8">

              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-800">
                  Total Cart Price
                </h1>

                <h1 className="text-3xl font-bold text-green-600">
                  ₹{totalPrice}
                </h1>
              </div>

              <Link to="/checkout">
                <button className="w-full mt-6 bg-yellow-400 hover:bg-yellow-500 text-black py-4 rounded-2xl font-semibold text-lg transition">
                  Buy Now
                </button>
              </Link>

            </div>
          }

        </div>

      </div>
    </>
  )
}

export default Cart