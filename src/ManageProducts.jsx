import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function ManageProducts() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);

  const getProducts = async () => {
    let res = await fetch("http://localhost:7788/products");
    let data = await res.json();
    setProducts(data);
  };

  useEffect(() => {
    getProducts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    await fetch(`http://localhost:7788/products/${id}`, {
      method: "DELETE",
    });

    getProducts();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-2xl font-semibold mb-6">Manage Products</h1>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {products.map((item) => (
          <div
            key={item._id}
            className="bg-white rounded-2xl shadow-sm border hover:shadow-lg transition overflow-hidden"
          >

            {/* IMAGE */}
            <img
              src={item.imageURL}
              alt={item.name}
              className="h-44 w-full object-cover"
            />

            {/* CONTENT */}
            <div className="p-4">

              <h2 className="text-lg font-semibold text-gray-800">
                {item.name}
              </h2>

              {item.offerPrice ? (
  <>
    <p className="text-green-600 font-semibold mt-1">
      ₹{item.offerPrice}
    </p>

    <p className="text-gray-500 line-through text-sm">
      ₹{item.price}
    </p>
  </>
) : (
  <p className="text-blue-600 font-medium mt-1">
    ₹{item.price}
  </p>
)}

              <p className="text-sm text-gray-500 mt-1">
                {item.category?.category}
              </p>

              {/* BUTTONS */}
              <div className="flex gap-2 mt-4">

                <button
                  onClick={() =>
                    navigate(`/admin/edit-product/${item._id}`)
                  }
                  className="flex-1 bg-blue-500 text-white py-1.5 rounded-lg text-sm hover:bg-blue-600 transition"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(item._id)}
                  className="flex-1 bg-red-500 text-white py-1.5 rounded-lg text-sm hover:bg-red-600 transition"
                >
                  Delete
                </button>

              </div>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

export default ManageProducts;