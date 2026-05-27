import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [offerPrice, setOfferPrice] = useState("")
  const [imageURL, setImageURL] = useState("");
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([])
  const [ram, setRam] = useState("")
  const [storage, setStorage] = useState("")
  const [sizes, setSizes] = useState("")

  // FETCH SINGLE PRODUCT
  useEffect(() => {
    fetch(`http://localhost:7788/products/${id}`)    
      .then((res) => res.json())
      .then((data) => {
        setName(data.name);
        setPrice(data.price);
        setOfferPrice(data.offerPrice || "")
        setImageURL(data.imageURL);
        setCategory(data.category?._id || data.category);
        setRam(data.ram?.join(",") || "")
        setStorage(data.storage?.join(",") || "")
        setSizes(data.sizes?.join(",") || "")
      });
  }, [id]);

  useEffect(() => {
  fetch("http://localhost:7788/categories")
    .then(res => res.json())
    .then(data => setCategories(data));
}, []);

  // UPDATE PRODUCT
  const handleUpdate = async () => {

    if (offerPrice && Number(offerPrice) > Number(price)){
      alert("Paisa korkada")
      return
    }

    await fetch(`http://localhost:7788/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        price:Number(price),
        offerPrice:offerPrice ? Number(offerPrice) : undefined,
        imageURL,
        category,

        ram: ram ? ram.split(",") : [],
        storage: storage ? storage.split(",") : [],
        sizes: sizes ? sizes.split(",") : []
      }),
    });

    alert("Product update aayi!");
    navigate("/admin/manage-products");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">

      <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-md border">

        <h1 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          Edit Product
        </h1>

        {/* NAME */}
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Product Name"
          className="w-full px-4 py-2 border rounded-lg mb-3 focus:ring-2 focus:ring-blue-500"
        />

        {/* PRICE */}
        <input
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Price"
          className="w-full px-4 py-2 border rounded-lg mb-3 focus:ring-2 focus:ring-blue-500"
        />

        <input
          value={offerPrice}
          onChange={(e) => setOfferPrice(e.target.value)}
          placeholder="Offer Price"
          className="w-full px-4 py-2 border rounded-lg mb-3 focus:ring-2 focus:ring-blue-500"
        />

        {/* IMAGE */}
        <input
          value={imageURL}
          onChange={(e) => setImageURL(e.target.value)}
          placeholder="Image URL"
          className="w-full px-4 py-2 border rounded-lg mb-3 focus:ring-2 focus:ring-blue-500"
        />

<input
  value={ram}
  onChange={(e) => setRam(e.target.value)}
  placeholder="RAM (8GB,12GB)"
  className="w-full px-4 py-2 border rounded-lg mb-3 focus:ring-2 focus:ring-blue-500"
/>

<input
  value={storage}
  onChange={(e) => setStorage(e.target.value)}
  placeholder="Storage (128GB,256GB)"
  className="w-full px-4 py-2 border rounded-lg mb-3 focus:ring-2 focus:ring-blue-500"
/>

<input
  value={sizes}
  onChange={(e) => setSizes(e.target.value)}
  placeholder="Sizes (S,M,L or 28,30)"
  className="w-full px-4 py-2 border rounded-lg mb-3 focus:ring-2 focus:ring-blue-500"
/>

        <select
  value={category}
  onChange={(e) => setCategory(e.target.value)}
  className="w-full px-4 py-2 border rounded-lg mb-5"
>
  <option value="">Select Category</option>

  {categories.map((cat) => (
    <option key={cat._id} value={cat._id}>
      {cat.category}
    </option>
  ))}
</select>

        <button
          onClick={handleUpdate}
          className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700 transition"
        >
          Update Product
        </button>

      </div>
    </div>
  );
}

export default EditProduct; 