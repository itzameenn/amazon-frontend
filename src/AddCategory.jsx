import { useState } from "react"

function AddCategory() {
  const [category, setCategory] = useState("")

  const add = async (e) => {
    e.preventDefault()

    try {
      await fetch("http://localhost:7788/categories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ category }),
      })

      alert("Category Added")
      setCategory("")
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <div className="h-full flex items-center justify-center">
      <form
        onSubmit={add}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Add Category
        </h2>

        <input
          onChange={(e) => setCategory(e.target.value)}
          value={category}
          type="text"
          placeholder="Category Name"
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
        />
    
        <button
          type="submit"
          className="w-full mt-5 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-200"
        >
          Add Category
        </button>
      </form>
    </div>
  )
}

export default AddCategory