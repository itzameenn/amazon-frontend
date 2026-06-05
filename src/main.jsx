import "./Style.css"
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Register from './Register'
import { Route,Routes,BrowserRouter } from 'react-router-dom'
import Login from './Login'
import Home from './Home'
import AddCategory from './AddCategory'
import AddProduct from './AddProduct'
import CategoryDetails from './CategoryDetails'
import ProductPage from './ProductPage'
import AdminPanel from './AdminPanel'
import { Navigate } from "react-router-dom"
import ManageCategories from './ManageCategories'
import ManageProducts from './ManageProducts'
import EditCategory from './EditCategory'
import EditProduct from './EditProduct'
import ManageBanners from './ManageBanners'
import TempPage from "./TempPage"
import Cart from "./Cart"
import OrderSuccess from "./OrderSuccess"
import Checkout from "./Checkout"
import ScrollToTop from "./ScrollToTop"
import ManageOrders from "./ManageOrders"
import Orders from "./Orders"
import Wishlist from "./Wishlist"

const user = JSON.parse(localStorage.getItem("user"))
const isAdmin = user?.role === "admin"

createRoot(document.getElementById('root')).render(
  <StrictMode>
<BrowserRouter>

  <ScrollToTop />

<Routes>

  <Route path='/register' element={<Register/>}/>
  <Route path='/login' element={<Login/>}/>
  <Route path='/' element={<Home/>}/>
  <Route path='/CategoryDetails/:id' element={<CategoryDetails/>}/>
  <Route path='/ProductPage/:id' element={<ProductPage/>}/>
  <Route path="/about" element={<TempPage/>}/>
  <Route path="/contact" element={<TempPage/>}/>
  <Route path="/cart" element={<Cart/>}/>
  <Route path="/success" element={<OrderSuccess/>}/>
  <Route path="/checkout" element={<Checkout/>}/>
  <Route path="/orders" element={<Orders/>}/>
  <Route path="/wishlist" element={<Wishlist/>}/>


  <Route path='/admin' element={isAdmin ? <AdminPanel /> : <Navigate to="/" />}>
    <Route index element={<Navigate to="add-category" />} />
    <Route path='add-category' element={<AddCategory/>}/>
    <Route path='manage-categories' element={<ManageCategories/>}/>
    <Route path='add-product' element={<AddProduct/>}/>
    <Route path='manage-products' element={<ManageProducts/>}/>
    <Route path='manage-banners' element={<ManageBanners/>}/>
    <Route path='manage-orders' element={<ManageOrders/>}/>

    <Route path='edit-category/:id' element={<EditCategory/>} />
    <Route path='edit-product/:id' element={<EditProduct/>} />
  </Route>

</Routes>
</BrowserRouter>
  </StrictMode>,
)