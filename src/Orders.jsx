import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import Navbar from "./Navbar"
import BASE_URL from "./api"
function Orders() {

  const [orders, setOrders] = useState([])

  const token = localStorage.getItem("token")
  const user = JSON.parse(localStorage.getItem("user"))

  const getOrders = async () => {
    try {
      const res = await fetch(`${BASE_URL}/orders`)
      const data = await res.json()

      const userOrders = data.filter(
        (item) => item.userEmail === user?.email
      )

      setOrders(userOrders)

    } catch (err) {
      console.log("Error fetching orders:", err)
    }
  }

  useEffect(() => {
    if (token && user?.email) {
      getOrders()
    }
  }, [])

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 p-6">
        <div className="max-w-6xl mx-auto">

          {/* 🔒 NOT LOGGED IN STATE */}
          {!token ? (
            <div className="bg-white rounded-3xl shadow-sm p-10 flex flex-col items-center justify-center text-center">

              <div className="w-32 h-32 flex items-center justify-center rounded-full bg-gray-100 text-6xl">
                📦
              </div>

              <h1 className="text-3xl font-bold text-gray-800 mt-8">
                Login to view your orders
              </h1>

              <p className="text-gray-500 mt-3 max-w-sm">
                You need to be logged in to see your order history.
              </p>

              <Link to="/login" className="w-full max-w-xs">
                <button className="w-full mt-8 bg-yellow-400 hover:bg-yellow-500 text-black py-4 rounded-2xl font-semibold text-lg transition">
                  Login
                </button>
              </Link>

              <Link
                to="/"
                className="mt-5 text-blue-600 hover:text-blue-700 font-medium"
              >
                Continue Shopping
              </Link>

            </div>
          ) : (

            <>
              {/* HEADER */}
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">
                  My Orders
                </h1>
                <p className="text-gray-500 mt-1">
                  View all your ordered products
                </p>
              </div>

              {/* EMPTY STATE */}
              {orders.length === 0 ? (
                <div className="bg-white rounded-3xl shadow-sm p-10 text-center">
                  <h1 className="text-2xl font-bold text-gray-700">
                    No Orders Yet 😢
                  </h1>
                  <p className="text-gray-500 mt-3">
                    You haven’t placed any orders yet
                  </p>
                </div>
              ) : (

                <div className="space-y-6">

                  {orders.map((item) => (
                    <div
                      key={item._id}
                      className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden"
                    >

                      {/* TOP */}
                      <div className="p-6 border-b flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

                        <div>
                          <h1 className="text-xl font-bold text-gray-800">
                            Order #{item._id.slice(-6)}
                          </h1>

                          <p className="text-gray-500 text-sm mt-1">
                            {new Date(item.createdAt).toLocaleDateString()}
                          </p>
                        </div>

                        <div className="flex flex-col items-start lg:items-end gap-3">

                          <h1 className="text-3xl font-bold text-green-600">
                            ₹{item.totalPrice}
                          </h1>

                          <span className={`px-4 py-2 rounded-full text-sm font-semibold capitalize
                            ${
                              item.status === "pending"
                                ? "bg-yellow-100 text-yellow-700"
                                : item.status === "shipped"
                                ? "bg-blue-100 text-blue-700"
                                : item.status === "delivered"
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                            }`}>
                            {item.status}
                            
                          </span>

                          <p className="text-green-600 font-semibold">
  Payment: {item.paymentStatus}
</p>

                        </div>
                      </div>

                      {/* PRODUCTS */}
                      <div className="p-6">

                        <h1 className="font-bold text-lg text-gray-800 mb-5">
                          Ordered Products
                        </h1>

                        <div className="space-y-4">

                          {item.products?.map((product, index) => (
                            <div
                              key={index}
                              className="flex items-center justify-between bg-gray-50 rounded-2xl p-4"
                            >

                              <div className="flex items-center gap-4">

                                <img
                                  src={product.imageURL}
                                  className="w-16 h-16 object-contain bg-white rounded-xl p-2"
                                />

                                <div>
                                  <h1 className="font-semibold text-gray-800">
                                    {product.name}
                                  </h1>
                                  <p className="text-sm text-gray-500">
                                    Quantity: {product.quantity}
                                  </p>
                                </div>

                              </div>

                              <h1 className="font-bold text-green-600 text-lg">
                                ₹{(product.offerPrice || product.price) * product.quantity}
                              </h1>

                            </div>
                          ))}

                        </div>

                      </div>

                    </div>
                  ))}

                </div>
              )}
            </>
          )}

        </div>
      </div>
    </>
  )
}

export default Orders