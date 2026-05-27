import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { Heart, ShoppingCart } from "lucide-react"
import Navbar from "./Navbar"

function Wishlist() {

  const [wishlist, setWishlist] = useState([])

  useEffect(() => {

    let data =
      JSON.parse(localStorage.getItem("wishlist")) || []

    setWishlist(data)

  }, [])

  // REMOVE PRODUCT
  const removeWishlist = (id) => {

    let updatedWishlist = wishlist.filter(
      (item) => item._id !== id
    )

    setWishlist(updatedWishlist)

    localStorage.setItem(
      "wishlist",
      JSON.stringify(updatedWishlist)
    )

  }

  // ADD TO CART
  const addToCart = (product) => {

    let cart =
      JSON.parse(localStorage.getItem("cart")) || []

    let existingProduct = cart.find(
      (item) => item._id === product._id
    )

    if (existingProduct) {

      existingProduct.quantity += 1

    } else {

      cart.push({
        ...product,
        quantity: 1
      })

    }

    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    )

    alert("Added to Cart")

  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 px-4 py-8">

        <div className="max-w-7xl mx-auto">

          {/* TITLE */}
          <div className="flex items-center gap-3 mb-8">

            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
              <Heart
                className="text-red-500"
                fill="currentColor"
              />
            </div>

            <div>

              <h1 className="text-3xl font-bold text-gray-800">
                My Wishlist
              </h1>

              <p className="text-gray-500 text-sm">
                Your favourite products
              </p>

            </div>

          </div>

          {/* EMPTY */}
          {wishlist.length === 0 && (

            <div className="bg-white rounded-3xl shadow-sm p-14 text-center">

              <div className="text-7xl mb-5">
                ❤️
              </div>

              <h1 className="text-3xl font-bold text-gray-800">
                Wishlist is Empty
              </h1>

              <p className="text-gray-500 mt-3">
                Save products you like here
              </p>

              <Link to="/">

                <button className="mt-8 bg-black text-white px-8 py-3 rounded-2xl hover:bg-gray-800 transition">
                  Continue Shopping
                </button>

              </Link>

            </div>

          )}

          {/* PRODUCTS */}
          {wishlist.length > 0 && (

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

              {wishlist.map((item) => (

                <div
                  key={item._id}
                  className="bg-white rounded-3xl shadow-sm hover:shadow-xl transition overflow-hidden group"
                >

                  {/* IMAGE */}
                  <Link to={`/ProductPage/${item._id}`}>

                    <div className="bg-gray-50 p-6 relative overflow-hidden">

                      <img
                        src={item.imageURL}
                        alt={item.name}
                        className="h-64 w-full object-contain group-hover:scale-105 transition duration-300"
                      />

                      {/* HEART */}
                      <button
                        onClick={(e) => {
                          e.preventDefault()
                          removeWishlist(item._id)
                        }}
                        className="absolute top-4 right-4 w-11 h-11 rounded-full bg-red-500 text-white flex items-center justify-center shadow-lg hover:scale-110 transition"
                      >
                        <Heart
                          size={20}
                          fill="white"
                        />
                      </button>

                    </div>

                  </Link>

                  {/* CONTENT */}
                  <div className="p-5">

                    <Link to={`/ProductPage/${item._id}`}>

                      <h2 className="text-lg font-semibold text-gray-800 hover:text-black transition line-clamp-2">
                        {item.name}
                      </h2>

                    </Link>

                    {/* PRICE */}
                    <div className="mt-3">

                      {item.offerPrice ? (
                        <div className="flex items-center gap-2">

                          <p className="text-2xl font-bold text-green-600">
                            ₹{item.offerPrice}
                          </p>

                          <p className="text-sm text-gray-500 line-through">
                            ₹{item.price}
                          </p>

                        </div>
                      ) : (
                        <p className="text-2xl font-bold text-gray-900">
                          ₹{item.price}
                        </p>
                      )}

                    </div>

                    {/* BUTTON */}
                    <button
                      onClick={() => addToCart(item)}
                      className="w-full mt-5 bg-black text-white py-3 rounded-2xl hover:bg-gray-800 transition flex items-center justify-center gap-2 font-medium"
                    >
                      <ShoppingCart size={18} />
                      Add to Cart
                    </button>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

      </div>
    </>
  )
}

export default Wishlist