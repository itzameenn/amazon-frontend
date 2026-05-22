import React, { useEffect, useState } from "react"
import { Link } from "react-router-dom"

function Banner({ products, banners }) {
  const items = banners?.map(item => item.product) || []
  const [index, setIndex] = useState(0) 

  useEffect(() => {
    if (!items.length) return

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [items.length])

  return (
<div>
  {items.length > 0 && (
    <div className="w-full flex justify-center mt-6 px-4">

      {/* 🔥 CENTERED CONTAINER (this fixes left-right length feel) */}
      <div className="w-full max-w-5xl overflow-hidden rounded-3xl shadow-2xl bg-gradient-to-br from-gray-950 via-gray-900 to-black">

        {/* SLIDER */}
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {items.map((item, i) => (
            <div
              key={i}
              className="min-w-full flex items-center justify-between px-6 md:px-10 py-10 relative"
            >

              {/* glow effects */}
              <div className="absolute w-64 h-64 bg-purple-500/20 blur-3xl rounded-full -top-20 -left-20" />
              <div className="absolute w-64 h-64 bg-blue-500/20 blur-3xl rounded-full -bottom-20 -right-20" />

              {/* TEXT */}
              <div className="z-10 text-white w-1/2 space-y-3">

                <span className="text-xs tracking-widest text-yellow-400 uppercase">
                  Featured Deal
                </span>

                <h2 className="text-2xl md:text-3xl font-bold leading-tight">
                  {item.name}
                </h2>

                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1 rounded-full border border-white/20">
                    {item.offerPrice ? (
  <>
    <span className="text-yellow-400 font-bold">
      ₹ {item.offerPrice}
    </span>
    <span className="text-gray-300 line-through text-sm ml-2">
      ₹ {item.price}
    </span>
  </>
) : (
  <span className="text-yellow-400 font-bold">
    ₹ {item.price}
  </span>
)}
                </div>

                <p className="text-gray-300 text-sm">
                  Premium product with limited stock. Don’t miss out.
                </p>

                <Link to={`/ProductPage/${item._id}`}>
                <button className="mt-2 px-5 py-2 bg-yellow-400 text-black rounded-xl font-semibold hover:scale-105 transition">
                  Shop Now
                </button>
                </Link>
              </div>

              {/* IMAGE */}
              <div className="w-1/2 flex justify-center">
                <div className="relative">

                  <div className="absolute inset-0 bg-white/10 blur-2xl rounded-3xl scale-110" />

                  <Link to={`/ProductPage/${item._id}`}>
                  <img
                    src={item.imageURL}
                    alt={item.name}
                    className="relative w-52 h-52 md:w-64 md:h-64 object-cover rounded-2xl shadow-2xl"
                  />
                  </Link>
                  
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* DOTS */}
        <div className="flex justify-center gap-2 pb-4">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-6 bg-yellow-400" : "w-2 bg-white/30"
              }`}
            />
          ))}
        </div>

      </div>

    </div>

  )}

<div className="max-w-7xl mx-auto mt-8 px-4">

  <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-6">
    Products
  </h2>

  {/* GRID */}
  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">

    {products?.map((item) => (

      <div
        key={item._id}
        className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition duration-300 overflow-hidden group"
      >

        {/* IMAGE */}
        <Link to={`/ProductPage/${item._id}`}>
        <div className="h-48 bg-gray-50 flex items-center justify-center p-4">
          <img
            src={item.imageURL}
            alt={item.name}
            className="h-full object-contain group-hover:scale-105 transition duration-300"
          />
        </div>
        </Link>

        {/* CONTENT */}
        <div className="p-4 space-y-2">

          <h3 className="text-sm font-medium text-gray-800 line-clamp-2">
            <Link to={`/ProductPage/${item._id}`}>
            {item.name}
            </Link>
          </h3>

          <p className="text-xs text-gray-500">
            Free Delivery
          </p>

          {item.offerPrice ? (
  <>
    <p className="text-green-600 font-semibold">
      ₹ {item.offerPrice}
    </p>

    <p className="text-gray-500 line-through text-sm">
      ₹ {item.price}
    </p>
  </>
) : (
  <p className="text-lg font-semibold text-gray-900">
    ₹ {item.price}
  </p>
)}

          {/* 🔥 UPDATED BUTTON (more modern + eye-catching) */}
          <Link to={`/ProductPage/${item._id}`}>
          <button className="w-full mt-2 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-black text-sm font-semibold shadow-sm hover:shadow-md hover:from-amber-500 hover:to-yellow-600 active:scale-[0.98] transition">
            Buy Now
          </button>
          </Link>

        </div>

      </div>

    ))}

  </div>
</div>
</div>
  )
}

export default Banner