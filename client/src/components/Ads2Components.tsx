import { Link } from "react-router-dom";

export default function Ads2Components() {
  return (
    <div className="mt-4">
      <h1 className="text-4xl text-center mb-4">เลือกสิ่งที่ใช่สำหรับตัวคุณ</h1>
      <div className="container-type mt-2">
        <div className="box">
          <img src="./src/assets/weighttype.jpg" alt="Shop Tops" />
          <div className="overlay">
            <h2>สายWeight Training สำหรับสร้างกล้ามเนื้อให้ใหญ่</h2>
            <Link to='/products' className="btn-choose">SHOP WEIGHT</Link>
          </div>
        </div>

        <div className="box">
          <img src="./src/assets/calisthenicstype.jpg" alt="Shop Bottoms" />
          <div className="overlay">
            <h2>
              สายCalisthenics
              ออกกำลังกายด้วยน้ำหนักตัวเพื่อให้ร่างกายแข็งแรงยิ่งขึ้น
            </h2>
            <Link to='/products' className="btn-choose">SHOP CALISTHENICS</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
