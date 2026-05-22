import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import Navbar from './Navbar'

function CategoryDetails() {
  const { id } = useParams()

  const [product, setProduct] = useState([])

  const getproducts = async () => {
    try {
      let res = await fetch(`http://localhost:7788/products/category/${id}`)
      let data = await res.json()
      setProduct(data)
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    getproducts()
  }, [id])

  return (
<>
<Navbar/>
    
    <div className="min-h-screen bg-gray-50 px-6 py-10">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-3xl font-semibold text-gray-900 mb-8">
          Products
        </h1>

        {product.length === 0 ? (
          <p className="text-gray-500">Coming Soon</p>
        ) : (

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">

            {product.map((item) => (

              <div
                key={item._id}
                className="group bg-white rounded-2xl border border-gray-100 hover:shadow-lg transition overflow-hidden"
              >

                {/* IMAGE */}
                <Link to={`/ProductPage/${item._id}`}>
                <div className="h-52 bg-white flex items-center justify-center p-4">
                  <img
                    src={item.imageURL}
                    alt={item.name}
                    className="h-full object-contain transition group-hover:scale-105 duration-300"
                  />
                </div>
                </Link>

                {/* DETAILS */}
                <div className="p-4 space-y-2">

                  <h2 className="text-sm font-medium text-gray-800 line-clamp-2 group-hover:text-black">
                    <Link to={`/ProductPage/${item._id}`}>
                    {item.name}
                    </Link>
                  </h2>

                  <p className="text-xs text-gray-500">
                    Premium Quality Product
                  </p>

                  {item.offerPrice ? (
  <>
    <p className="text-green-600 font-semibold">
      ₹{item.offerPrice}
    </p>

    <p className="text-gray-500 line-through text-sm">
      ₹{item.price}
    </p>
  </>
) : (
  <p className="text-lg font-semibold text-gray-900">
    ₹{item.price}
  </p>
)}

                  {/* rating fake */}
                  <div className="text-yellow-500 text-xs">
                    ★★★★☆ <span className="text-gray-400">(1.2k)</span>
                  </div>

                  {/* 🔥 UPDATED BUTTON */}
                  <Link to={`/ProductPage/${item._id}`}>
                  <button className="w-full mt-2 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-black text-sm font-semibold shadow-sm hover:from-amber-500 hover:to-yellow-600 hover:shadow-md active:scale-[0.98] transition">
                    Buy Now
                  </button>
                  </Link>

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

export default CategoryDetails