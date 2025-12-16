
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store";
import {
  addProduct,
  deleteProduct,
  fetchProducts,
  updateProduct,
} from "../store/products.slice";


export default function AdminProductsPage() {
  const dispatch = useDispatch<any>();
  const { items } = useSelector((s: RootState) => s.products);

  const [form, setForm] = useState({
    name: "",
    price: 0,
    inStock: true,
    description: "",
  });
  const [file, setFile] = useState<File | null>(null);
  const [editing, setEditing] = useState<any>(null);
  const [editFile, setEditFile] = useState<File | null>(null);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  async function uploadImage(f: File) {
    const url =
      import.meta.env.VITE_API_URL?.replace("/api", "") ||
      "http://localhost:4000";
    const fd = new FormData();
    fd.append("file", f);
    const res = await fetch(`${url}/api/products/upload`, {
      method: "POST",
      body: fd,
    });
    if (!res.ok) throw new Error(await res.text());
    return (await res.json()).url;
  }

  const onCreate = async () => {
    let imageUrl: string | undefined = undefined;
    if (file) imageUrl = await uploadImage(file);
    await dispatch(addProduct({ ...form, imageUrl } as any));
    setForm({ name: "", price: 0, inStock: true, description: "" });
    setFile(null);
  };

  const onOpenEdit = (p: any) => {
    setEditing(p);
    setEditFile(null);
  };

  const onSaveEdit = async () => {
   
    let imageUrl = editing.imageUrl;
    if (editFile) {
      imageUrl = await uploadImage(editFile);
    }
    
    const updated = {
      name: editing.name,
      price: editing.price,
      description: editing.description,
      inStock: editing.inStock,
      imageUrl,
    };
   
    await dispatch(updateProduct({ id: editing.id, data: updated }));
    setEditing(null);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 bg-white rounded-2xl shadow-sm">
      <h2 className="text-3xl font-bold mb-4 text-gray-800 border-b pb-2">
        จัดการสินค้า
      </h2>

      {/* ฟอร์มเพิ่มสินค้า */}
      <div className="space-y-3 max-w-md p-5 border rounded-xl bg-gray-50 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-700">เพิ่มสินค้าใหม่</h3>

        <input
          className="border rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-green-500"
          placeholder="ชื่อสินค้า"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          className="border rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-green-500"
          type="number"
          placeholder="ราคา"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: +e.target.value })}
        />

        <textarea
          className="border rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-green-500"
          placeholder="รายละเอียดสินค้า"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input
            type="checkbox"
            checked={form.inStock}
            onChange={(e) => setForm({ ...form, inStock: e.target.checked })}
            className="accent-blue-600"
          />
          มีสต็อก
        </label>

        <input
          type="file"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="text-sm text-gray-600"
        />

        <button
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg w-full transition"
          onClick={onCreate}
        >
          เพิ่มสินค้า
        </button>
      </div>

      {/* ตารางสินค้า */}
      <div className="overflow-x-auto shadow rounded-xl">
        <table className="w-full text-sm text-left border border-gray-200">
          <thead className="bg-gray-100 text-gray-700 uppercase text-sm">
            <tr>
              <th className="p-3">ชื่อ</th>
              <th className="p-3">ราคา</th>
              <th className="p-3">สต็อก</th>
              <th className="p-3">รูป</th>
              <th className="p-3 text-right">การจัดการ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {items.map((p) => (
              <tr
                key={p.id}
                className="hover:bg-gray-50 transition-colors duration-200"
              >
                <td className="p-3 font-medium text-gray-700">{p.name}</td>
                <td className="p-3 text-gray-800 font-semibold">
                  ฿{Number(p.price).toFixed(2)}
                </td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      p.inStock
                        ? "bg-green-100 text-green-700"
                        : "bg-rose-100 text-rose-700"
                    }`}
                  >
                    {p.inStock ? "พร้อมขาย" : "หมด"}
                  </span>
                </td>
                <td className="p-3">
                  {p.imageUrl && (
                    <img
                      src={`http://localhost:4000${p.imageUrl}`}
                      className="w-14 h-14 object-cover rounded-lg shadow-sm border"
                    />
                  )}
                </td>
                <td className="p-3 text-right space-x-2">
                  <button
                    className="px-3 py-1.5 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg text-sm transition"
                    onClick={() => onOpenEdit(p)}
                  >
                    แก้ไข
                  </button>
                  <button
                    className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-sm transition"
                    onClick={() => dispatch(deleteProduct(p.id))}
                  >
                    ลบ
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal แก้ไขสินค้า */}
      {editing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-2xl space-y-3 w-[380px] shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              แก้ไขสินค้า
            </h3>

            <input
              className="border rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={editing.name}
              onChange={(e) => setEditing({ ...editing, name: e.target.value })}
            />

            <input
              className="border rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="number"
              value={editing.price}
              onChange={(e) =>
                setEditing({ ...editing, price: +e.target.value })
              }
            />

            <textarea
              className="border rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={editing.description}
              onChange={(e) =>
                setEditing({ ...editing, description: e.target.value })
              }
            />

            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={editing.inStock}
                onChange={(e) =>
                  setEditing({ ...editing, inStock: e.target.checked })
                }
                className="accent-blue-600"
              />
              มีสต็อก
            </label>

            {editing.imageUrl && (
              <img
                src={`http://localhost:4000${editing.imageUrl}`}
                className="w-24 h-24 object-cover rounded-lg border shadow-sm mb-2"
              />
            )}

            <input
              type="file"
              onChange={(e) => setEditFile(e.target.files?.[0] || null)}
              className="text-sm text-gray-600"
            />

            <div className="flex justify-end gap-2 pt-2">
              <button
                className="px-3 py-1.5 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition"
                onClick={() => setEditing(null)}
              >
                ยกเลิก
              </button>
              <button
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
                onClick={onSaveEdit}
              >
                บันทึก
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
