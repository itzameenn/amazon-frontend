import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { Heart, Share2 } from "lucide-react"
import Navbar from "./Navbar"

function ProductPage() {

  const { id } = useParams()

  const [details, setDetails] = useState(null)

  const [selectedRam, setSelectedRam] = useState("")
  const [selectedStorage, setSelectedStorage] = useState("")
  const [selectedSize, setSelectedSize] = useState("")

  const [liked, setLiked] = useState(false)

  const handleShare = async () => {
  const url = window.location.href

  if (navigator.share) {
    try {
      await navigator.share({
        title: details.name,
        text: "Check this product",
        url,
      })
    } catch (err) {
      console.log("Share cancelled")
    }
  } else {
    await navigator.clipboard.writeText(url)
    alert("Link copied!")
  }
}

  // GET PRODUCT
  const getDetails = async () => {

    try {

      let res = await fetch(`http://localhost:7788/products/${id}`)

      let data = await res.json()

      setDetails(data)

      // CHECK WISHLIST
      let wishlist =
        JSON.parse(localStorage.getItem("wishlist")) || []

      let exists = wishlist.find(
        (item) => item._id === data._id
      )

      setLiked(!!exists)

    } catch (err) {

      console.log(err)

    }

  }

  useEffect(() => {
    getDetails()
  }, [id])

  // ADD TO CART
  const addToCart = () => {

    let cart = JSON.parse(localStorage.getItem("cart")) || []

    let existingProduct = cart.find(
      (item) => item._id === details._id
    )

    if (existingProduct) {

      existingProduct.quantity += 1

    } else {

      cart.push({
        ...details,

        selectedRam,
        selectedStorage,
        selectedSize,

        quantity: 1
      })

    }

    localStorage.setItem("cart", JSON.stringify(cart))

    alert("Added to Cart")

  }

  // WISHLIST
  const toggleWishlist = () => {

    let wishlist =
      JSON.parse(localStorage.getItem("wishlist")) || []

    let exists = wishlist.find(
      (item) => item._id === details._id
    )

    if (exists) {

      let updatedWishlist = wishlist.filter(
        (item) => item._id !== details._id
      )

      localStorage.setItem(
        "wishlist",
        JSON.stringify(updatedWishlist)
      )

      setLiked(false)

    } else {

      wishlist.push(details)

      localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
      )

      setLiked(true)

    }

  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-50 px-4 py-10">

        {details && (

          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">

            {/* IMAGE */}
            <div className="lg:col-span-5">

              <div className="bg-white rounded-3xl p-6 shadow-sm relative flex items-center justify-center">

                {/* ICONS */}
                <div className="absolute top-5 right-5 flex flex-col gap-3">

                  {/* WISHLIST */}
                  <button
                    onClick={toggleWishlist}
                    className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg border transition duration-300
                    ${
                      liked
                        ? "bg-red-500 text-white border-red-500 scale-110"
                        : "bg-white text-gray-600 border-gray-200 hover:bg-red-50 hover:text-red-500"
                    }`}
                  >
                    <Heart
                      size={22}
                      fill={liked ? "white" : "none"}
                      className="transition"
                    />
                  </button>

                  {/* SHARE */}
<button
  onClick={handleShare}
  className="w-12 h-12 rounded-full bg-white text-blue-500 hover:bg-blue-50 border border-gray-200 shadow-lg flex items-center justify-center transition duration-300 hover:scale-105"
>
  <Share2 size={22} />
</button>

                </div>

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

                <span className="text-yellow-500">
                  ★★★★★
                </span>

                <span className="text-gray-500">
                  (1,200 reviews)
                </span>

              </div>

              {/* PRICE */}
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

              {/* RAM */}
              {details.ram?.length > 0 && (

                <div>

                  <h3 className="font-medium mb-3">
                    RAM
                  </h3>

                  <div className="flex gap-2 flex-wrap">

                    {details.ram.map((item) => (

                      <button
                        key={item}
                        onClick={() => setSelectedRam(item)}
                        className={`px-4 py-2 border rounded-xl transition
                        ${
                          selectedRam === item
                            ? "bg-black text-white border-black"
                            : "bg-white hover:border-black"
                        }`}
                      >
                        {item}
                      </button>

                    ))}

                  </div>

                </div>

              )}

              {/* STORAGE */}
              {details.storage?.length > 0 && (

                <div>

                  <h3 className="font-medium mb-3">
                    Storage
                  </h3>

                  <div className="flex gap-2 flex-wrap">

                    {details.storage.map((item) => (

                      <button
                        key={item}
                        onClick={() => setSelectedStorage(item)}
                        className={`px-4 py-2 border rounded-xl transition
                        ${
                          selectedStorage === item
                            ? "bg-black text-white border-black"
                            : "bg-white hover:border-black"
                        }`}
                      >
                        {item}
                      </button>

                    ))}

                  </div>

                </div>

              )}

              {/* SIZE */}
              {details.sizes?.length > 0 && (

                <div>

                  <h3 className="font-medium mb-3">
                    Size
                  </h3>

                  <div className="flex gap-3 flex-wrap">

                    {details.sizes.map((item) => (

                      <button
                        key={item}
                        onClick={() => setSelectedSize(item)}
                        className={`w-12 h-12 border rounded-full transition
                        ${
                          selectedSize === item
                            ? "bg-black text-white border-black"
                            : "bg-white hover:border-black"
                        }`}
                      >
                        {item}
                      </button>

                    ))}

                  </div>

                </div>

              )}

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
                  className="w-full mt-6 bg-gray-900 text-white py-3 rounded-2xl hover:bg-black transition"
                >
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