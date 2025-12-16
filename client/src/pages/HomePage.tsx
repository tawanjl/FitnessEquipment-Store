import Ads2Components from '../components/Ads2Components';
import AdsComponent from '../components/AdsComponent';
import CalisthenicsProductComp from '../components/CalisthenicsProductComp';
import Footer from '../components/Footer';
import WeightProductsComp from '../components/WeightProductsComp';
import '../style.css'
import ProductsPage from './ProductsPage';

export default function HomePage() {
  return (
    <div>
      <div className="hero">
        <img src="./src/assets/sam.jpg" alt="" />
        <div className="content">
          <p>THITAFITNESS</p>
          <h1>เข้าร่วมชุมชนของเราที่มีผู้รักการออกกำลังกายหลายล้านคนเหมือนคุณ!</h1>      
        </div>
      </div>

      <CalisthenicsProductComp />
      <AdsComponent/>
      <WeightProductsComp />
      <Ads2Components/>

      
      <ProductsPage />

      <Footer />
    </div>

  );
}
