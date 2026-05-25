import React from "react";
import { FolderPlus, PlusCircle, Layers, Package } from "lucide-react";
import { Link, Outlet, useLocation } from "react-router-dom";

export default function AdminPanel() {
  const location = useLocation();

  const linkStyle = (path) =>
    `flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200
     ${
       location.pathname.includes(path)
         ? "bg-yellow-400 text-black font-medium shadow"
         : "text-gray-300 hover:bg-gray-800 hover:text-white"
     }`;

  return (
    <div className="h-screen flex bg-gray-100">
      
      {/* Sidebar */}
      <aside className="w-64 bg-gray-950 text-white flex flex-col px-5 py-6 border-r border-gray-800">
        
        {/* Logo / Title */}
        <h1 className="text-2xl font-bold tracking-wide mb-10">
          Admin Panel
        </h1>

        {/* Navigation */}
        <nav className="space-y-3">
          <Link to="add-category" className={linkStyle("add-category")}>
            <FolderPlus size={20} />
            <span>Add Category</span>
          </Link>

          <Link to="add-product" className={linkStyle("add-product")}>
            <PlusCircle size={20} />
            <span>Add Product</span>
          </Link>

          <Link to="manage-categories" className={linkStyle("manage-categories")}>
            <Layers size={20} />
            <span>Manage Categories</span>
          </Link>

          <Link to="manage-products" className={linkStyle("manage-products")}>
            <Package size={20} />
            <span>Manage Products</span>
          </Link>

          <Link to="manage-banners" className={linkStyle("manage-banners")}>
            <Layers size={20} />
            <span>Manage Banners</span>
          </Link>

          <Link to="manage-orders" className={linkStyle("manage-orders")}>
            <Package size={20} />
            <span>Manage Orders</span>
          </Link>
        </nav>

        {/* Bottom (optional future space) */}
        <div className="mt-auto text-xs text-gray-500">
          © 2026 Admin
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-y-auto bg-gray-100">
        <Outlet />
      </main>
    </div>
  );
}