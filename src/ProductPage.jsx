import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import Navbar from "./Navbar"

function ProductPage() {

  const { id } = useParams()
  const [details, setDetails] = useState(null)

  const addToCart = () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || []
    let existingProduct = cart.find((item) => item._id === details._id)

    if(existingProduct){
      existingProduct.quantity += 1
    }
    else{
      cart.push({
        ...details,
        quantity: 1
      })
    }

    localStorage.setItem("cart", JSON.stringify(cart))
    alert("Add aayi")
  }

  const getDetails = async () => {
    try {
      let res = await fetch(`http://localhost:7788/products/${id}`)
      let data = await res.json()
      setDetails(data)
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    getDetails()
  }, [id])

  return (
<>

<Navbar/>
    <div className="min-h-screen bg-gray-50 px-4 py-10">

      {details && (
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">

          {/* IMAGE */}
          <div className="lg:col-span-5">

            <div className="bg-white rounded-3xl p-6 shadow-sm flex items-center justify-center">
              <img
                src={details.imageURL}
                alt={details.name}
                className="h-[420px] object-contain transition duration-300 hover:scale-105"
              />
            </div>

          </div>

          {/* DETAILS */}
          <div className="lg:col-span-4 space-y-6">

            <div>
              <h1 className="text-3xl font-semibold text-gray-900 leading-tight">
                {details.name}
              </h1>

              <p className="text-sm text-gray-500 mt-2">
                Premium Quality Product
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm">
              <span className="text-yellow-500">★★★★★</span>
              <span className="text-gray-500">(1,200 reviews)</span>
            </div>

            <div className="border-t border-b py-4">
                {details.offerPrice ? (
  <>
    <p className="text-4xl font-bold text-green-600">
      ₹{details.offerPrice}
    </p>
    <p className="text-gray-500 line-through text-sm">
      ₹{details.price}
    </p>
  </>
) : (
  <p className="text-4xl font-bold text-gray-900">
    ₹{details.price}
  </p>
)}
              <p className="text-xs text-gray-500 mt-1">
                Inclusive of all taxes
              </p>
            </div>

            <p className="text-gray-600 text-sm leading-6">
              Experience premium quality with modern design and reliable performance.
              Built for users who want simplicity, durability, and speed in one product.
            </p>

            <ul className="text-sm text-gray-700 space-y-2">
              <li>✔ High durability build</li>
              <li>✔ Fast delivery available</li>
              <li>✔ Easy return & refund</li>
              <li>✔ Premium finish quality</li>
            </ul>

          </div>

          {/* BUY BOX */}
          <div className="lg:col-span-3">

            <div className="bg-white rounded-3xl shadow-sm p-6 sticky top-8 border border-gray-100">
                {details.offerPrice ? (
  <>
    <p className="text-3xl font-bold text-green-600">
      ₹{details.offerPrice}
    </p>
    <p className="text-gray-500 line-through text-sm">
      ₹{details.price}
    </p>
  </>
) : (
  <p className="text-3xl font-bold text-gray-900">
    ₹{details.price}
  </p>
)}

              <p className="text-sm text-green-600 mt-1 font-medium">
                In Stock
              </p>

              <p className="text-xs text-gray-500 mt-2">
                Free delivery in 2–3 days
              </p>

              <button
              onClick={addToCart}
              className="w-full mt-6 bg-gray-900 text-white py-3 rounded-2xl hover:bg-black transition">
                Add to Cart
              </button>

              <div className="mt-6 text-xs text-gray-500 space-y-2 border-t pt-4">
                <p>🔒 Secure transaction</p>
                <p>🚚 Fast shipping</p>
                <p>↩ Easy returns</p>
              </div>

            </div>

          </div>

        </div>
      )}

      {!details && (
        <div className="text-center text-gray-500 mt-20">
          Loading product...
        </div>
      )}

    </div>
</>
  )
}

export default ProductPage