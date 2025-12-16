// import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import AdminProductsPage from "./pages/AdminProductsPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrdersPage from "./pages/OrdersPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import "./style.css";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import ReportsPage from "./pages/reportPage";



import { useNavigate, Routes, Route, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "./store/auth.slice";

export default function App() {
  const navigate = useNavigate()
  const dispatch = useDispatch();
  const { username } = useSelector((state: any) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/')
  };

  return (
    <>
      <nav className="bg-nav-black shadow sticky top-0 z-50 text-white p-4 relative flex justify-between items-center">
        {/* ซ้าย */}
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-3">
            <div className="bg-nav-black text-white font-bold rounded-full w-10 h-10 flex items-center justify-center">
              TFE
            </div>
            <div>
              <h1 className="text-lg font-semibold">ThiTaFitness Equipment</h1>
              <p className="text-xs text-gray-500">อุปกรณ์ออกกำลังกายคุณภาพ</p>
            </div>
          </Link>
        </div>

        {/* กลาง */}
        <div className="hidden md:flex items-center gap-6 absolute left-1/2 transform -translate-x-1/2">
          <Link to="/products">สินค้า</Link>
          <Link to="/cart">ตะกร้า</Link>
          <Link to="/checkout">ชำระเงิน</Link>
          <Link to="/orders">ออเดอร์</Link>
          <Link to="/admin/products">จัดการสินค้า</Link>
          <Link to="/contact">รายงานปัญหา</Link>
          <Link to="/report">ปัญหาลูกค้า</Link>
        </div>

        {/* ขวา */}
        <div className="flex items-center gap-4">
          {username ? (
            <>
              <span className="font-semibold">สวัสดี, {username}</span>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded"
              >
                ออกจากระบบ
              </button>
            </>
          ) : (
            <>
              <Link to="/register">สมัครสมาชิก</Link>
              <Link to="/login">เข้าสู่ระบบ</Link>
            </>
          )}
        </div>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/admin/products" element={<AdminProductsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/report" element={<ReportsPage />} />
      </Routes>
    </>
  );
}
