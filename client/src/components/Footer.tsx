export default function Footer() {
  return (
    <div>
      <section id="about" className="bg-white py-12">
        <div className="container mx-auto px-4">
          <h4 className="text-xl font-semibold mb-3">เกี่ยวกับ ThiTaFitness</h4>
          <p className="text-gray-600">
            เราเป็นร้านออนไลน์จำหน่ายอุปกรณ์ออกกำลังกายที่มุ่งเน้นคุณภาพและบริการลูกค้า
            ให้คุณเริ่มต้นหรือยกระดับการออกกำลังกายได้อย่างมั่นใจ
          </p>
        </div>
      </section>
      <footer className="bg-nav-black text-gray-300">
        <div className="mx-auto max-w-7xl px-4 py-12 grid md:grid-cols-4 gap-8">
          <div>
            <div className="w-12 h-12 rounded-xl bg-black flex items-center justify-center text-white font-black">
              TFE
            </div>
            <p className="mt-3 text-sm">
              ยกระดับสุขภาพด้วยอุปกรณ์ที่เชื่อถือได้
            </p>
          </div>
          <div>
            <p className="font-semibold text-white">หมวดหมู่</p>
            <ul className="mt-3 space-y-1 text-sm">
              <li>
                <a href="#" className="hover:underline">
                  คาร์ดิโอ
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  เวทเทรนนิง
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  โยคะ & พิลาทิส
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  เสื่อ/พื้นยาง
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-white">บริการ</p>
            <ul className="mt-3 space-y-1 text-sm">
              <li>ออกแบบเลย์เอาต์ยิม</li>
              <li>บริการติดตั้ง</li>
              <li>สัญญาบำรุงรักษา</li>
              <li>โครงการ B2B</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-white">ติดตามเรา</p>
            <ul className="mt-3 space-y-1 text-sm">
              <li>
                <a href="#" className="hover:underline">
                  Facebook
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  YouTube
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  LINE
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white">
          <div className="mx-auto max-w-7xl px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400">
            <p>
              © <span id="year"></span> ThiTa Fitness Equipment. สงวนลิขสิทธิ์.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:underline">
                นโยบายความเป็นส่วนตัว
              </a>
              <a href="#" className="hover:underline">
                เงื่อนไขการใช้งาน
              </a>
              <a href="#" className="hover:underline">
                การรับประกันสินค้า
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
