import { useEffect, useState } from "react"

function ManageOrders() {

  const [orders, setOrders] = useState([])

  const getOrders = async () => {

    const res = await fetch("http://localhost:7788/orders")

    const data = await res.json()

    setOrders(data)

  }

  const changeStatus = async (id, status) => {

    try {

      await fetch(`http://localhost:7788/orders/${id}`, {

        method: "PUT",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({ status })

      })

      getOrders()

    } catch (err) {

      console.log(err)

    }

  }

  useEffect(() => {
    getOrders()
  }, [])

  const pendingOrders = orders.filter(
    (item) => item.status === "pending"
  ).length

  const shippedOrders = orders.filter(
    (item) => item.status === "shipped"
  ).length

  const deliveredOrders = orders.filter(
    (item) => item.status === "delivered"
  ).length

  const cancelledOrders = orders.filter(
    (item) => item.status === "cancelled"
  ).length

  return (
    <div className="p-6">

      {/* TOP */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-8">

        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Manage Orders
          </h1>

          <p className="text-gray-500 mt-1">
            View and manage customer orders
          </p>
        </div>

        {/* STATUS BOXES */}
        <div className="flex flex-wrap gap-4">

          <div className="bg-white px-5 py-4 rounded-2xl shadow min-w-[120px]">
            <h1 className="text-sm text-gray-500">
              Total
            </h1>

            <p className="text-2xl font-bold text-yellow-500">
              {orders.length}
            </p>
          </div>

          <div className="bg-white px-5 py-4 rounded-2xl shadow min-w-[120px]">
            <h1 className="text-sm text-gray-500">
              Pending
            </h1>

            <p className="text-2xl font-bold text-yellow-600">
              {pendingOrders}
            </p>
          </div>

          <div className="bg-white px-5 py-4 rounded-2xl shadow min-w-[120px]">
            <h1 className="text-sm text-gray-500">
              Shipped
            </h1>

            <p className="text-2xl font-bold text-blue-600">
              {shippedOrders}
            </p>
          </div>

          <div className="bg-white px-5 py-4 rounded-2xl shadow min-w-[120px]">
            <h1 className="text-sm text-gray-500">
              Delivered
            </h1>

            <p className="text-2xl font-bold text-green-600">
              {deliveredOrders}
            </p>
          </div>

          <div className="bg-white px-5 py-4 rounded-2xl shadow min-w-[120px]">
            <h1 className="text-sm text-gray-500">
              Cancelled
            </h1>

            <p className="text-2xl font-bold text-red-600">
              {cancelledOrders}
            </p>
          </div>

        </div>

      </div>

      {/* ORDERS */}
      <div className="space-y-5">

        {
          orders.map((item) => (

            <div
              key={item._id}
              className="bg-white rounded-3xl shadow-sm border border-gray-100 p-5"
            >

              {/* TOP */}
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

                {/* LEFT */}
                <div>

                  <div className="flex items-center gap-3 flex-wrap">

                    <h1 className="text-xl font-bold text-gray-800">
                      {item.customerName}
                    </h1>

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold capitalize
                      ${
                        item.status === "pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : item.status === "shipped"
                          ? "bg-blue-100 text-blue-700"
                          : item.status === "delivered"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.status}
                    </span>

                  </div>

                  <div className="mt-3 space-y-1 text-sm text-gray-600">

                    <p>📧 {item.email}</p>

                    <p>📞 {item.phone}</p>

                    <p>💳 Payment: {item.paymentStatus}</p>
<p>🆔 {item.cashfreeOrderId}</p>

                    <p>
                      📍 {item.address?.city}, {item.address?.state}
                    </p>

                  </div>

                </div>

                {/* RIGHT */}
                <div className="flex flex-col items-start lg:items-end gap-3">

                  <h1 className="text-3xl font-bold text-green-600">
                    ₹{item.totalPrice}
                  </h1>

                  <select
                    value={item.status}
                    onChange={(e) =>
                      changeStatus(item._id, e.target.value)
                    }
                    className="border border-gray-300 px-4 py-2 rounded-xl outline-none focus:border-yellow-400"
                  >

                    <option value="pending">
                      Pending
                    </option>

                    <option value="shipped">
                      Shipped
                    </option>

                    <option value="delivered">
                      Delivered
                    </option>

                    <option value="cancelled">
                      Cancelled
                    </option>

                  </select>

                </div>

              </div>

              {/* PRODUCTS */}
              <div className="mt-5 border-t pt-5">

                <h1 className="font-semibold text-gray-800 mb-4">
                  Ordered Products ({item.products?.length})
                </h1>

                <div className="space-y-3">

                  {
                    item.products?.map((product, index) => (

                      <div
                        key={index}
                        className="flex items-center justify-between bg-gray-50 rounded-2xl p-3"
                      >

                        <div className="flex items-center gap-3">

                          <img
                            src={product.imageURL}
                            alt={product.name}
                            className="w-14 h-14 object-contain bg-white rounded-xl p-2"
                          />

                          <div>

                            <h1 className="font-medium text-gray-800">
                              {product.name}
                            </h1>

                            <p className="text-sm text-gray-500">
                              Qty: {product.quantity}
                            </p>

                          </div>

                        </div>

                        <h1 className="font-bold text-green-600">
                          ₹{(product.offerPrice || product.price) * product.quantity}
                        </h1>

                      </div>

                    ))
                  }

                </div>

              </div>

            </div>

          ))
        }

      </div>

    </div>
  )
}

export default ManageOrders