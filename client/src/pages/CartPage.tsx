import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store";
import { changeQty, removeFromCart } from "../store/cart.slice";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";


export default function CartPage() {
  const { items } = useSelector((s: RootState) => s.cart);
  const dispatch = useDispatch();
  const total = items.reduce((s, i) => s + Number(i.product.price) * i.qty, 0);

  return (
    <div>
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-10">
        <div className="max-w-5xl mx-auto px-4">
          {/* หัวข้อ */}
          <h2 className="flex items-center justify-center gap-2 text-3xl font-bold text-gray-800 mb-8">
            🛒 ตะกร้าสินค้า
          </h2>

          {items.length === 0 ? (
            <div className="text-center text-gray-500 py-20">
              <p className="text-lg">ตะกร้าของคุณว่างเปล่า</p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-md overflow-hidden">
              <table className="w-full text-sm md:text-base">
                <thead className="bg-gray-100 text-gray-700 uppercase text-xs md:text-sm border-b">
                  <tr>
                    <th className="p-3 text-left">สินค้า</th>
                    <th className="p-3 text-left">ราคา</th>
                    <th className="p-3 text-center">จำนวน</th>
                    <th className="p-3 text-center">ลบ</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((i) => (
                    <tr
                      key={i.product.id}
                      className="border-t hover:bg-gray-50 transition"
                    >
                      <td className="p-3 font-medium text-gray-800">
                        {i.product.name}
                      </td>
                      <td className="p-3 text-gray-600">
                        ฿{Number(i.product.price).toFixed(2)}
                      </td>
                      <td className="p-3 text-center">
                        <input
                          type="number"
                          min={1}
                          value={i.qty}
                          onChange={(e) =>
                            dispatch(
                              changeQty({
                                id: i.product.id,
                                qty: +e.target.value,
                              })
                            )
                          }
                          className="border border-gray-300 rounded-md w-20 text-center p-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </td>
                      <td className="p-3 text-center">
                        <button
                          className="bg-rose-600 hover:bg-rose-700 text-white px-3 py-1 rounded-md shadow-sm transition"
                          onClick={() => dispatch(removeFromCart(i.product.id))}
                        >
                          ลบ
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* รวมราคา */}
              <div className="flex flex-col md:flex-row justify-between items-center px-6 py-4 bg-gray-50 border-t mt-4">
                <div className="text-lg font-semibold text-gray-800">
                  รวมทั้งหมด:{" "}
                  <span className="text-blue-600">฿{total.toFixed(2)}</span>
                </div>
                <button className="mt-3 md:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md font-medium shadow-md transition">
                  <Link to="/checkout">ดำเนินการสั่งซื้อ</Link>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
