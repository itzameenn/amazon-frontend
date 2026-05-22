import { useState, useEffect } from "react"
import { Navigate, useNavigate } from "react-router-dom";

function ManageCategories() {
  const navigate = useNavigate()

  const [categories, setCategories] = useState([]);

  const getCategories = async () => {
    let res = await fetch("http://localhost:7788/categories");
    let data = await res.json();
    setCategories(data);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Nink delete aakanaada?")) return
    await fetch(`http://localhost:7788/categories/${id}`, {
      method: "DELETE"
    })

    getCategories()
  }

  useEffect(() => {
    getCategories();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Manage Categories</h1>

      <div className="space-y-4">
        {categories.map((item) => (
          <div
            key={item._id}
            className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border hover:shadow-md transition"
          >
            <p className="text-gray-800 font-medium">
              {item.category}
            </p>

            <div className="flex gap-3">
              {/* Edit */}
              <button
              onClick={() => navigate(`/admin/edit-category/${item._id}`)}
              className="px-4 py-1.5 text-sm rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition">
                Edit
              </button>

              {/* Delete */}
              <button
              onClick={()=> handleDelete(item._id)}
              className="px-4 py-1.5 text-sm rounded-lg bg-red-500 text-white hover:bg-red-600 transition">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ManageCategories