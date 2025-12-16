import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store";
import { createOrder } from "../store/orders.slice";
import { clearCart } from "../store/cart.slice";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";


export default function CheckoutPage() {
  const { items } = useSelector((s: RootState) => s.cart);
  const dispatch = useDispatch<any>();
  const [name, setName] = useState("");
  const [addr, setAddr] = useState("");
  const total = items.reduce((s, i) => s + Number(i.product.price) * i.qty, 0);
  const navigate = useNavigate();
  const onPay = async () => {
    if (!name || !addr) {
      alert("กรุณากรอกข้อมูลให้ครบถ้วน");
      return;
    }

    const payload = {
      customerName: name,
      address: addr,
      items: items.map((i) => ({
        productId: i.product.id,
        name: i.product.name,
        price: Number(i.product.price),
        qty: i.qty,
      })),
    };

    await dispatch(createOrder(payload));
    dispatch(clearCart());
    alert("✅ ชำระเงินสำเร็จ (จำลอง) และสร้างคำสั่งซื้อแล้ว");
    navigate("/orders");
  };

  return (
    <div>
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-10 flex items-center justify-center">
        <div className="w-full max-w-lg bg-white shadow-lg rounded-2xl p-6 space-y-5">
          <h2 className="flex items-center justify-center gap-2 text-3xl font-bold text-gray-800 mb-4">
            ชำระเงิน
          </h2>

          <div className="space-y-3">
            <div>
              <label className="block text-gray-700 mb-1 font-medium">
                ชื่อผู้รับ
              </label>
              <input
                className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                placeholder="กรอกชื่อผู้รับสินค้า"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1 font-medium">
                ที่อยู่จัดส่ง
              </label>
              <textarea
                className="border border-gray-300 rounded-lg p-2 w-full h-24 focus:ring-2 focus:ring-indigo-500 focus:outline-none resize-none"
                placeholder="กรอกที่อยู่สำหรับจัดส่ง"
                value={addr}
                onChange={(e) => setAddr(e.target.value)}
              />
            </div>
          </div>

          {/* รวมยอด */}
          <div className="flex items-center justify-between border-t pt-4 mt-4 text-lg font-semibold">
            <span className="text-gray-700">ยอดสุทธิ</span>
            <span className="text-blue-600">฿{total.toFixed(2)}</span>
          </div>

          {/* ปุ่มชำระเงิน */}
          <button
            onClick={onPay}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg shadow-md transition transform hover:scale-[1.02]"
          >
            ชำระเงิน
          </button>         
        </div>
      </div>
      <Footer />
    </div>
  );
}
