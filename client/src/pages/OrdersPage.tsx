import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store";
import { deliverOrder, fetchOrders, shipOrder } from "../store/orders.slice";


export default function OrdersPage() {
  const dispatch = useDispatch<any>();
  const { list } = useSelector((s: RootState) => s.orders);
  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  return (
    <div className="p-6 max-w-6xl mx-auto bg-white rounded-2xl shadow-sm">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 border-b pb-2">
        คำสั่งซื้อ
      </h2>

      <div className="overflow-x-auto rounded-xl shadow">
        <table className="w-full text-sm text-left border border-gray-200">
          <thead className="bg-gray-100 text-gray-700 uppercase text-sm">
            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">ลูกค้า</th>
              <th className="p-3">ยอด</th>
              <th className="p-3">สถานะ</th>
              <th className="p-3 text-right">การจัดการ</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {list.map((o) => (
              <tr
                key={o.id}
                className="hover:bg-gray-50 transition-colors duration-200"
              >
                <td className="p-3 font-medium text-gray-700">{o.id}</td>
                <td className="p-3">{o.customerName}</td>
                <td className="p-3 text-gray-800 font-semibold">
                  ฿{Number(o.total).toFixed(2)}
                </td>
                <td className="p-3">
                  <span
                    className={
                      "px-2 py-1 rounded-full text-xs font-medium " +
                      (o.status === "PAID"
                        ? "bg-yellow-100 text-yellow-700"
                        : o.status === "SHIPPING"
                        ? "bg-blue-100 text-blue-700"
                        : o.status === "DELIVERED"
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-600")
                    }
                  >
                    {o.status}
                  </span>
                </td>
                <td className="p-3 text-right space-x-2">
                  <button
                    className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition"
                    onClick={() => dispatch(shipOrder(o.id))}
                  >
                    Ship
                  </button>
                  <button
                    className="px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm transition"
                    onClick={() => dispatch(deliverOrder(o.id))}
                  >
                    Deliver
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
