import { useEffect, useState } from "react"

function ManageBanners() {

  const [products, setProducts] = useState([])
  const [banners, setBanners] = useState([])
  const [message, setMessage] = useState("")

  const getProducts = async () => {
    let res = await fetch("http://localhost:7788/products")
    let data = await res.json()
    setProducts(data)
  }

  const getBanners = async () => {
    let res = await fetch("http://localhost:7788/banners")
    let data = await res.json()
    setBanners(data)
  }

  const selected = banners.map(b => b.product)
  const remaining = products.filter(
    p => !selected.some(s => s?._id === p._id)
  )

  const addBanner = async (id) => {

if (banners.length >= 3) {
  alert("Mathiyada add akiye!!")
  return
}

    await fetch("http://localhost:7788/banners", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({product: id})
    })

    await getBanners()
    }

  const deleteBanner = async (bannerId) => {
    await fetch(`http://localhost:7788/banners/${bannerId}`, {
      method: "DELETE"
    })

    await getBanners()
    setMessage("Poyi ramanaa poyi..")
  }

  useEffect(()=> {
    if (!message) return
    const timer = setTimeout(() => setMessage(""),2000)
    return () => clearTimeout(timer)
  }, [message])

  useEffect(() => {
    getProducts()
    getBanners()
  }, [])

  return (
    <div className="p-6 max-w-6xl mx-auto">

      {message && (
        <div className="mb-4 p-3 bg-black text-white rounded-lg text-sm">
          {message}
        </div>
      )}

      {/* 🔥 Selected Banners */}
      <h2 className="text-2xl font-bold mb-4">Selected Banners</h2>

      <div className="grid md:grid-cols-3 gap-4 mb-10">
        {banners.map(b => (
          <div key={b._id} className="bg-white shadow rounded-xl p-4 border">

            <img
              src={b.product?.imageURL}
              alt=""
              className="h-40 w-full object-contain mb-2"
            />

            <p className="font-semibold text-sm mb-2">
              {b.product?.name}
            </p>

            <button
              onClick={() => deleteBanner(b._id)}
              className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
            >
              Remove
            </button>

          </div>
        ))}
      </div>

      {/* 🔥 All Products */}
      <h2 className="text-2xl font-bold mb-4">All Products</h2>

      <div className="grid md:grid-cols-4 gap-4">
        {remaining.map(item => (
          <div key={item._id} className="bg-white shadow rounded-xl p-4 border">

            <img
              src={item.imageURL}
              alt=""
              className="h-40 w-full object-contain mb-2"
            />

            <p className="text-sm font-medium mb-2">
              {item.name}
            </p>

            <button
              onClick={() => addBanner(item._id)}
              className="w-full bg-yellow-400 py-2 rounded-lg hover:bg-yellow-500"
            >
              Add
            </button>

          </div>
        ))}
      </div>

    </div>
  )
}

export default ManageBanners