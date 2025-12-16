import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store";
import { fetchProducts } from "../store/products.slice";
import ProductCard from "../components/ProductCard";
import { FaDumbbell } from "react-icons/fa";




export default function ProductsPage() {
  const dispatch = useDispatch<any>();
  const { items, loading } = useSelector((s: RootState) => s.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div>
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-10">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="flex items-center justify-center text-3xl font-bold text-gray-800 mb-8 gap-2">
            <FaDumbbell className="" />
            สินค้าของเรา
          </h2>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 animate-pulse">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="h-64 bg-gray-200 rounded-xl shadow-inner"
                ></div>
              ))}
            </div>
          ) : items.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {items.map((p) => (
                <div
                  key={p.id}
                  className="transition-transform transform hover:-translate-y-1 hover:shadow-lg duration-200"
                >
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-gray-500 py-20">
              <p className="text-lg">ไม่พบสินค้า</p>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
