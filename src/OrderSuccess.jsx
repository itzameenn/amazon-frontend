import { CheckCircle } from "lucide-react"
import { Link } from "react-router-dom"
import Navbar from "./Navbar"
import { useLocation } from "react-router-dom"
import { useEffect } from "react"

function OrderSuccess() {

const location = useLocation()
const search = new URLSearchParams(location.search)
const orderId = search.get("order_id") || search.get("orderId")

useEffect(() => {

  const saveOrder = async () => {

    const order = JSON.parse(localStorage.getItem("pendingOrder"))

    if (!order) return

localStorage.removeItem("pendingOrder")

await fetch("http://localhost:7788/orders", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(order)
})

localStorage.removeItem("cart")

  }

  saveOrder()

}, [])

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

        <div className="bg-white w-full max-w-lg rounded-3xl shadow-xl p-10 text-center">

          {/* Success Icon */}
          <div className="flex justify-center">
            <div className="bg-green-100 p-5 rounded-full">
              <CheckCircle size={70} className="text-green-600" />
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-4xl font-bold text-gray-800 mt-6">
            Order Placed!
          </h1>

          {/* Message */}
          <p className="text-gray-500 mt-4 leading-7">
            Your order has been placed successfully.
            Thank you for shopping with us ❤️
          </p>

          {/* Order Info */}
          <div className="bg-gray-50 rounded-2xl p-5 mt-8 text-left space-y-3 border border-gray-100">

            <div className="flex justify-between">
              <span className="text-gray-500">Order ID</span>
              <span className="font-semibold text-gray-800">
                {orderId || "Processing..."}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Payment</span>
              <span className="font-semibold text-green-600">
                Paid Online
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Delivery</span>
              <span className="font-semibold text-gray-800">
                2 - 3 Days
              </span>
            </div>

          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-8">

            <Link to="/" className="w-full">
              <button className="w-full bg-gray-900 hover:bg-black text-white py-3 rounded-2xl font-medium transition">
                Continue Shopping
              </button>
            </Link>

            <Link to="/cart" className="w-full">
              <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-black py-3 rounded-2xl font-medium transition">
                View Cart
              </button>
            </Link>

          </div>

        </div>

      </div>
    </>
  )
}

export default OrderSuccess