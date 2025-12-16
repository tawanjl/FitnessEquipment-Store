import { Link } from "react-router-dom";

export default function AdsComponent() {
  return (
    <div>
      <section className="bg-gradient-to-r from-white to-gray-50">
        <div className="container mx-auto px-4 py-12 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold">
              อุปกรณ์ออกกำลังกายคุณภาพ ราคาย่อมเยา
            </h2>
            <p className="mt-4 text-gray-600">
              เวทเทรนนิ่ง, คาร์ดิโอ, อุปกรณ์โยคะ และอุปกรณ์เสริม —
              เราคัดสรรมาแล้วเพื่อให้การออกกำลังกายของคุณมีประสิทธิภาพ
            </p>
            <div className="mt-6 flex gap-3">
              <Link
                to="/products"
                className="px-5 py-3 bg-black text-white rounded-md shadow hover:bg-gray-600"
              >
                ชมสินค้า
              </Link>
              <Link
                to="about"
                className="px-5 py-3 border rounded-md hover:bg-gray-100"
              >
                เรียนรู้เพิ่มเติม
              </Link>
            </div>
          </div>
          <div className="flex justify-center">
            <img
              src="./src/assets/wall1.jpg"
              alt="gym"
              className="w-full max-w-md rounded-lg shadow-xl"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
