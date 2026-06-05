import Navbar from "./Navbar"
import { Link } from "react-router-dom"
import { useState, useEffect } from "react"

function Checkout() {

  const [formData, setFormData] = useState({
    customerName: "",
    phone: "",
    email: "",

    house: "",
    city: "",
    state: "",
    pincode: "",
    country: ""
  })

  const [cart, setCart] = useState([])

  useEffect(() => {
    let data = JSON.parse(localStorage.getItem("cart")) || []
    setCart(data)
  }, [])

  let totalPrice = 0

  cart.forEach((item) => {
    totalPrice += (item.offerPrice || item.price) * item.quantity
  })

  const placeOrder = async () => {

  if (
  !formData.customerName ||
  !formData.phone ||
  !formData.email ||
  !formData.house ||
  !formData.city ||
  !formData.state ||
  !formData.pincode ||
  !formData.country
) {
  alert("Please fill all details")
  return
}

if (!/^[0-9]{10}$/.test(formData.phone)) {
  alert("Enter a valid 10-digit phone number")
  return
}

if (!/\S+@\S+\.\S+/.test(formData.email)) {
  alert("Enter a valid email")
  return
}
  
  const user = JSON.parse(localStorage.getItem("user"))

  const orderData = {

    userEmail: user.email,

    customerName: formData.customerName,
    phone: formData.phone,
    email: formData.email,

    address: {
      house: formData.house,
      city: formData.city,
      state: formData.state,
      pincode: formData.pincode,
      country: formData.country
    },

    products: cart,

    totalPrice: totalPrice + 20
  }

  try {

const res = await fetch("http://localhost:7788/api/payment/create-order", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    totalPrice: totalPrice + 20,
    customerName: formData.customerName,
    email: formData.email,
    phone: formData.phone
  })
})

const data = await res.json()

orderData.paymentStatus = "paid"
orderData.cashfreeOrderId = data.orderId

const cashfree = new window.Cashfree({
  mode: "sandbox"
})

localStorage.setItem("pendingOrder", JSON.stringify(orderData))

cashfree.checkout({
  paymentSessionId: data.paymentSessionId,
  returnUrl: "http://localhost:5173/success"
})

  } catch (err) {

    console.log(err)

  }

}

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 py-10 px-4">

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* LEFT SIDE */}
          <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm p-8">

            <h1 className="text-3xl font-bold text-gray-800 mb-8">
              Checkout
            </h1>

            {/* Contact */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Contact Details
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <input
                  type="text"
                  placeholder="Full Name"
                  value={formData.customerName}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      customerName: e.target.value
                    })
                  }
                  className="border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:border-yellow-400"
                />

                <input
                  type="text"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      phone: e.target.value
                    })
                  }
                  className="border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:border-yellow-400"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      email: e.target.value
                    })
                  }
                  className="border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:border-yellow-400 md:col-span-2"
                />

              </div>
            </div>

            {/* Address */}
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Shipping Address
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <input
                  type="text"
                  placeholder="House / Flat / Building"
                  value={formData.house}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      house: e.target.value
                    })
                  }
                  className="border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:border-yellow-400 md:col-span-2"
                />

                <input
                  type="text"
                  placeholder="City"
                  value={formData.city}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      city: e.target.value
                    })
                  }
                  className="border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:border-yellow-400"
                />

                <input
                  type="text"
                  placeholder="State"
                  value={formData.state}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      state: e.target.value
                    })
                  }
                  className="border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:border-yellow-400"
                />

                <input
                  type="text"
                  placeholder="Pincode"
                  value={formData.pincode}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      pincode: e.target.value
                    })
                  }
                  className="border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:border-yellow-400"
                />

                <input
                  type="text"
                  placeholder="Country"
                  value={formData.country}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      country: e.target.value
                    })
                  }
                  className="border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:border-yellow-400"
                />

              </div>
            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="bg-white rounded-3xl shadow-sm p-8 h-fit sticky top-24">

            <h1 className="text-2xl font-bold text-gray-800 mb-6">
              Order Summary
            </h1>

<div className="space-y-5">

  {
    cart.map((item) => (
      <div
        key={item._id}
        className="flex items-center justify-between border-b pb-4"
      >

        <div className="flex items-center gap-3">

          <img
            src={item.imageURL}
            alt={item.name}
            className="w-14 h-14 object-contain bg-gray-100 rounded-xl p-1"
          />

          <div>
            <h1 className="font-medium text-gray-800 text-sm">
              {item.name}
            </h1>

            <p className="text-xs text-gray-500">
              Qty: {item.quantity}
            </p>
          </div>

        </div>

        <h1 className="font-semibold text-green-600">
          ₹{(item.offerPrice || item.price) * item.quantity}
        </h1>

      </div>
    ))
  }

  <div className="flex justify-between text-gray-600 pt-2">
    <span>Delivery</span>

    <span className="text-green-600 font-medium">
      Free
    </span>
  </div>

  <div className="flex justify-between text-gray-600">
    <span>Platform Fee</span>

    <span>₹20</span>
  </div>

</div>

            <div className="border-t mt-6 pt-6 flex justify-between items-center">

              <h1 className="text-2xl font-bold text-gray-800">
                Total
              </h1>

              <h1 className="text-3xl font-bold text-green-600">
                ₹{totalPrice + 20}
              </h1>

            </div>

            <button
  onClick={placeOrder}
  className="w-full mt-8 bg-yellow-400 hover:bg-yellow-500 text-black py-4 rounded-2xl font-semibold text-lg transition"
>
  Place Order
</button>

            <p className="text-xs text-center text-gray-400 mt-4">
              Cash on Delivery Available
            </p>

          </div>

        </div>

      </div>
    </>
  )
}

export default Checkout