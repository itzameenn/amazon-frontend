import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditCategory() {
  const { id } = useParams();
  const [category, setCategory] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:7788/categories/${id}`)
      .then((res) => res.json())
      .then((data) => setCategory(data.category));
  }, [id]);

  const handleUpdate = async () => {
    await fetch(`http://localhost:7788/categories/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ category }),
    });

    alert("Category update aayi.. Poyi check!!");
    navigate("/admin/manage-categories");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-md border">
        <h1 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          Edit Category
        </h1>

        <label className="block text-sm font-medium text-gray-600 mb-2">
          Category Name
        </label>

        <input
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-5"
          placeholder="Enter category name"
        />

        <button
          onClick={handleUpdate}
          className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700 transition"
        >
          Update Cheyy
        </button>
      </div>
    </div>
  );
}

export default EditCategory;