import { useState, useEffect } from "react"

function AddProduct() {
  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [imageURL, setImageURL] = useState("")
  const [categories, setCategories] = useState([])
  const [category, setCategory] = useState("")
  const [offerPrice, setOfferPrice] = useState("")
  const [ram, setRam] = useState("")
  const [storage, setStorage] = useState("")
  const [sizes, setSizes] = useState("")

  const getcategories = async () => {
    let res = await fetch("http://localhost:7788/categories")
    let data = await res.json()
    setCategories(data)
  }

  useEffect(() => {
    getcategories()
  }, [])

  const add = async (e) => {
    e.preventDefault()

  if (offerPrice && Number(offerPrice) > Number(price)) {
    alert ("Paisa korkada")
    return
  }

    try {
      await fetch("http://localhost:7788/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, price: Number(price), offerPrice: offerPrice ? Number(offerPrice):undefined  , imageURL, category,
          ram: ram ? ram.split(",") : [],
          storage: storage ? storage.split(",") : [],
          sizes: sizes ? sizes.split(",") : []
         }),
      })

      alert("Product Added")
      setName("")
      setPrice("")
      setImageURL("")
      setCategory("")
      setOfferPrice("")
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <div className="h-full flex items-center justify-center">
      <form
        onSubmit={add}
        className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Add Product
        </h2>

        {/* Product Name */}
        <input
          onChange={(e) => setName(e.target.value)}
          value={name}
          type="text"
          placeholder="Product Name"
          required
          className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />

        {/* Price */}
        <input
          onChange={(e) => setPrice(e.target.value)}
          value={price}
          type="number"
          placeholder="Price"
          required
          className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />

        {/* Offer Price */}
        <input
          onChange={(e) => setOfferPrice(e.target.value)}
          value={offerPrice}
          type="number"
          placeholder="Offer Price (optional)"
          className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />

        {/* Image URL */}
        <input
          onChange={(e) => setImageURL(e.target.value)}
          value={imageURL}
          type="text"
          placeholder="Image URL"
          required
          className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />

<input
  onChange={(e) => setRam(e.target.value)}
  value={ram}
  type="text"
  placeholder="RAM (8GB,12GB)"
  className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-lg"
/>

<input
  onChange={(e) => setStorage(e.target.value)}
  value={storage}
  type="text"
  placeholder="Storage (128GB,256GB)"
  className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-lg"
/>

<input
  onChange={(e) => setSizes(e.target.value)}
  value={sizes}
  type="text"
  placeholder="Sizes (S,M,L or 28,30)"
  className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-lg"
/>

        {/* Category Dropdown */}
        <div className="mb-5">
          <label className="block mb-2 text-gray-700 font-medium">
            Category
          </label>

          <div className="relative">
            <select
              onChange={(e) => setCategory(e.target.value)}
              value={category}
              required
              className="w-full appearance-none px-4 py-3 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
            >
              <option value="" disabled hidden>
                Select Category
              </option>

              {categories.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.category}
                </option>
              ))}
            </select>

            {/* Custom Arrow */}
            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-gray-500">
              ▼
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-200"
        >
          Add Product
        </button>
      </form>
    </div>
  )
}

export default AddProduct