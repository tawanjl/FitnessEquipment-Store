import { useRef } from "react";
export default function () {

  // อ้างอิงถึง container ที่ต้องการ scroll
  const containerRef = useRef<HTMLDivElement>(null);

  const handleNext = () => {
    if (containerRef.current) {
      const width = containerRef.current.getBoundingClientRect().width;
      containerRef.current.scrollLeft += width;
    }
  };

  const handlePrev = () => {
    if (containerRef.current) {
      const width = containerRef.current.getBoundingClientRect().width;
      containerRef.current.scrollLeft -= width;
    }
  };


  return (
    <div>
      <section className="product">
        <h2 className="product-category">สินค้าขายดี | Calisthenics</h2>
        <button className="pre-btn" onClick={handlePrev}>
          <img src="./src/assets/arrow.png" alt="" />
        </button>
        <button className="nxt-btn">
          <img src="./src/assets/arrow.png" alt="" onClick={handleNext} />
        </button>
        <div className="product-container">
          <div className="product-card">
            <div className="product-image">
              <span className="discount-tag">50% off</span>
              <img
                src="./src/assets/weightvest2.jpg"
                className="product-thumb"
                alt=""
              />
              <button className="card-btn">add to wishlist</button>
            </div>
            <div className="product-info">
              <h2 className="product-brand">XSPEED Weight Vest V1</h2>
              <p className="product-short-description">
                ชุดถ่วงน้ำหนัก สามารถถ่วงน้ำหนักได้ถึง 15kg
              </p>
              <span className="price">฿445</span>
              <span className="actual-price">฿890</span>
            </div>
          </div>
          <div className="product-card">
            <div className="product-image">
              <span className="discount-tag">50% off</span>
              <img
                src="./src/assets/thenxhalfbar.jpg"
                className="product-thumb"
                alt=""
              />
              <button className="card-btn">add to wishlist</button>
            </div>
            <div className="product-info">
              <h2 className="product-brand">THENX HALF BAR</h2>
              <p className="product-short-description">
                บาร์เดี่ยวดึงข้อสำหรับทำFront lever
              </p>
              <span className="price">฿4950</span>
              <span className="actual-price">฿5500</span>
            </div>
          </div>

          <div className="product-card">
            <div className="product-image">
              <span className="discount-tag">15% off</span>
              <img
                src="./src/assets/paralettesbar.jpg"
                className="product-thumb"
                alt=""
              />
              <button className="card-btn">add to wishlist</button>
            </div>
            <div className="product-info">
              <h2 className="product-brand">Thenx Metal Parallettes</h2>
              <p className="product-short-description">
                Parallettes bar สำหรับฝึกทำ Front Lever{" "}
              </p>
              <span className="price">฿2975</span>
              <span className="actual-price">฿3500</span>
            </div>
          </div>

          <div className="product-card">
            <div className="product-image">
              <span className="discount-tag">15% off</span>
              <img
                src="./src/assets/thenxparallettes.jpg"
                className="product-thumb"
                alt=""
              />
              <button className="card-btn">add to wishlist</button>
            </div>
            <div className="product-info">
              <h2 className="product-brand">Thenx Parallettes small bar</h2>
              <p className="product-short-description">
                Thenx Parrallettes bar สำหรับฝึกวิดพื้น
              </p>
              <span className="price">฿1020</span>
              <span className="actual-price">฿1200</span>
            </div>
          </div>

          <div className="product-card">
            <div className="product-image">
              <span className="discount-tag">10% off</span>
              <img
                src="./src/assets/thenx_resistance_band_green2.jpg"
                className="product-thumb"
                alt=""
              />
              <button className="card-btn">add to wishlist</button>
            </div>
            <div className="product-info">
              <h2 className="product-brand">
                Green Resistance Band | 50-125LB
              </h2>
              <p className="product-short-description">
                ยางยืดแรงต้านสีเขียว 50-125LB
              </p>
              <span className="price">฿630</span>
              <span className="actual-price">฿700</span>
            </div>
          </div>

          <div className="product-card">
            <div className="product-image">
              <span className="discount-tag">10% off</span>
              <img
                src="./src/assets/thenx_resistance_band_black2.jpg"
                className="product-thumb"
                alt=""
              />
              <button className="card-btn">add to wishlist</button>
            </div>
            <div className="product-info">
              <h2 className="product-brand">Black Resistance Band | 30-60LB</h2>
              <p className="product-short-description">
                ยางยืดแรงต้านสีดำ 30-60LB
              </p>
              <span className="price">฿630</span>
              <span className="actual-price">฿700</span>
            </div>
          </div>

          <div className="product-card">
            <div className="product-image">
              <span className="discount-tag">10% off</span>
              <img
                src="./src/assets/thenx_resistance_band_purple2.jpg"
                className="product-thumb"
                alt=""
              />
              <button className="card-btn">add to wishlist</button>
            </div>
            <div className="product-info">
              <h2 className="product-brand">
                Purple Resistance Band | 40-80LB
              </h2>
              <p className="product-short-description">
                ยางยืดแรงต้านสีม่วง 40-80LB
              </p>
              <span className="price">฿630</span>
              <span className="actual-price">฿700</span>
            </div>
          </div>

          <div className="product-card">
            <div className="product-image">
              <span className="discount-tag">10% off</span>
              <img
                src="./src/assets/thenx_resistance_band_red2.jpg"
                className="product-thumb"
                alt=""
              />
              <button className="card-btn">add to wishlist</button>
            </div>
            <div className="product-info">
              <h2 className="product-brand">Red Resistance Band | 10-35LB</h2>
              <p className="product-short-description">
                ยางยืดแรงต้านสีแดง | 10-35LB
              </p>
              <span className="price">฿630</span>
              <span className="actual-price">฿700</span>
            </div>
          </div>
        </div>
      </section>

      
    </div>
  );
}


