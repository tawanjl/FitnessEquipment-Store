

export default function AboutPage() {
  return (
    <div>
     
  <div className="bg-nav-black text-white text-sm">
    <div className="mx-auto max-w-7xl px-4 py-2 flex items-center justify-between">
      <p className="font-medium">Thita Finess — อุปกรณ์ออกกำลังกายคุณภาพสำหรับทุกบ้านและยิม</p>
      <a href="#contact" className="underline underline-offset-4 hover:text-brand-100">ติดต่อเรา</a>
    </div>
  </div>

 
  <header className="bg-white border-b border-gray-200">
    <div className="mx-auto max-w-7xl px-4 py-5 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center text-white font-black">TFE</div>
        <div>
          <h1 className="text-xl font-extrabold tracking-tight">ThiTa Fitness</h1>
          <p className="text-xs text-gray-500">About Us</p>
        </div>
      </div>
      <nav className="hidden md:flex items-center gap-6 text-sm">
        <a href="#mission" className="hover:text-brand-700">พันธกิจ</a>
        <a href="#why-us" className="hover:text-brand-700">ทำไมต้องเรา</a>
        <a href="#timeline" className="hover:text-brand-700">เส้นทาง</a>
        <a href="#team" className="hover:text-brand-700">ทีมงาน</a>
        <a href="#sustainability" className="hover:text-brand-700">ความยั่งยืน</a>
        <a href="#faq" className="hover:text-brand-700">คำถามที่พบบ่อย</a>
      </nav>
    </div>
  </header>

  <section className="relative overflow-hidden bg-radial-[at_25%_25%] from-white via-brand-50 to-white">
    <div className="mx-auto max-w-7xl px-4 py-20 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <span
          className="inline-flex items-center gap-2 text-xs font-semibold text-brand-700 bg-brand-100 rounded-full px-3 py-1">
          <span className="w-1.5 h-1.5 bg-brand-700 rounded-full"></span>
          กว่า 250,000+ ชิ้น ส่งถึงลูกค้าแล้ว
        </span>
        <h2 className="mt-4 text-4xl md:text-5xl font-extrabold leading-tight">
          เราสร้างแรงบันดาลใจให้คุณ <span className="text-brand-700">เริ่มและรักษา</span> วิถีชีวิตที่แข็งแรง
        </h2>
        <p className="mt-4 text-gray-600 text-lg">ตั้งแต่ดัมเบลล์ เสื่อโยคะ จนถึงลู่วิ่งและเครื่องปั่นจักรยาน
          เราคัดสรรอุปกรณ์ออกกำลังกายมาตรฐานสากล พร้อมคำแนะนำการใช้งานจริงจากผู้เชี่ยวชาญ
          เพื่อผลลัพธ์ที่วัดได้ในงบประมาณที่คุมได้</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#contact"
            className="px-5 py-3 rounded-xl bg-black text-white font-semibold shadow hover:bg-gray-600">พูดคุยกับเรา</a>
          <a href="#values"
            className="px-5 py-3 rounded-xl border border-gray-300 text-gray-700 font-semibold hover:bg-gray-100">ค่านิยมของเรา</a>
        </div>
        <div className="mt-8 grid grid-cols-3 gap-6 text-center">
          <div>
            <p className="text-3xl font-extrabold text-gray-900">10+</p>
            <p className="text-xs text-gray-500">ปีบนเส้นทางฟิตเนส</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-gray-900">4.8/5</p>
            <p className="text-xs text-gray-500">คะแนนรีวิวเฉลี่ย</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-gray-900">98%</p>
            <p className="text-xs text-gray-500">ส่งตรงเวลา</p>
          </div>
        </div>
      </div>
      <div className="relative">
        <div className="aspect-[4/3] rounded-3xl bg-white shadow-xl border border-gray-200 p-4 grid grid-cols-3 gap-4">
      
          <img src="./src/assets/dumbell1.jpg" alt="ดัมเบลล์"
            className="rounded-2xl object-cover w-full h-full shadow-sm hover:scale-105 transition" />

          <img src="./src/assets/yoga1.jpg" alt="เสื่อโยคะ"
            className="rounded-2xl object-cover w-full h-full shadow-sm hover:scale-105 transition" />

          <img src="./src/assets/run1.jpg" alt="ลู่วิ่ง"
            className="rounded-2xl object-cover w-full h-full shadow-sm hover:scale-105 transition" />

          <img src="./src/assets/bicycle1.jpg" alt="จักรยาน"
            className="rounded-2xl object-cover w-full h-full shadow-sm hover:scale-105 transition" />

          <img src="./src/assets/smith1.jpg" alt="สมิทแมชชีน"
            className="rounded-2xl object-cover w-full h-full shadow-sm hover:scale-105 transition" />

          <img src="./src/assets/plate2.jpg" alt="แร็คดัมเบลล์"
            className="rounded-2xl object-cover w-full h-full shadow-sm hover:scale-105 transition" />
        </div>
        <div className="absolute -bottom-6 -right-6 bg-white border border-gray-200 rounded-2xl shadow p-4 w-60">
          <p className="text-xs text-gray-500">การรับประกัน</p>
          <p className="text-sm font-semibold">อุปกรณ์หลักรับประกัน 2 ปี* และมีอะไหล่พร้อม</p>
        </div>
      </div>
    </div>
  </section>

 
  <section id="mission" className="mx-auto max-w-7xl px-4 py-16">
    <div className="grid md:grid-cols-2 gap-10 items-start">
      <div>
        <h3 className="text-2xl font-bold">พันธกิจของเรา</h3>
        <p className="mt-3 text-gray-600">เราเชื่อว่าการออกกำลังกายที่ดีเริ่มจากเครื่องมือที่เหมาะสม FitPro Gear
          จึงมุ่งมั่นคัดเลือกอุปกรณ์ที่ทนทาน ปลอดภัย และคุ้มค่า เพื่อให้ทุกคน—ไม่ว่าจะเป็นมือใหม่ คนรักสุขภาพ
          หรือเจ้าของยิม—สามารถเข้าถึงคุณภาพระดับมืออาชีพได้</p>
        <ul className="mt-4 space-y-3 text-gray-700">
          <li className="flex gap-3"><span
              className="mt-1 inline-block w-2.5 h-2.5 rounded-full bg-brand-600"></span>รับประกันคุณภาพและความปลอดภัยตามมาตรฐานสากล
          </li>
          <li className="flex gap-3"><span
              className="mt-1 inline-block w-2.5 h-2.5 rounded-full bg-brand-600"></span>ให้คำปรึกษาเลือกอุปกรณ์ให้เหมาะกับเป้าหมายและพื้นที่
          </li>
          <li className="flex gap-3"><span
              className="mt-1 inline-block w-2.5 h-2.5 rounded-full bg-brand-600"></span>บริการหลังการขายและอะไหล่พร้อมตลอดอายุการใช้งาน
          </li>
        </ul>
      </div>
      <div>
        <h3 className="text-2xl font-bold">เรื่องราวของเรา</h3>
        <p className="mt-3 text-gray-600">เริ่มจากโกดังเล็ก ๆ และความหลงใหลในฟิตเนส
          วันนี้เราขยายสู่ศูนย์กระจายสินค้าหลายแห่ง พร้อมทีมผู้เชี่ยวชาญด้านผลิตภัณฑ์ วิศวกรช่าง
          และทีมซัพพอร์ตที่เข้าใจลูกค้าจริง ๆ
          เราทำงานร่วมกับโรงงานพันธมิตรทั่วโลกเพื่อยกระดับมาตรฐานอุปกรณ์ในราคาที่เข้าถึงได้</p>
        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="p-4 bg-white border border-gray-200 rounded-xl shadow-sm">
            <p className="text-xs text-gray-500">ลูกค้าธุรกิจ</p>
            <p className="text-lg font-semibold">กว่า 500+ ยิม/โรงแรม/องค์กร</p>
          </div>
          <div className="p-4 bg-white border border-gray-200 rounded-xl shadow-sm">
            <p className="text-xs text-gray-500">ครัวเรือน</p>
            <p className="text-lg font-semibold">กว่า 50,000 ครอบครัวในไทย</p>
          </div>
        </div>
      </div>
    </div>
  </section>


  <section id="why-us" className="bg-white border-y border-gray-200">
    <div className="mx-auto max-w-7xl px-4 py-16">
      <h3 className="text-2xl font-bold">ทำไมต้อง ThiTa Fitness</h3>
      <div className="mt-8 grid md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl border border-gray-200 shadow-sm bg-gradient-to-b from-white to-gray-50">
          <h4 className="font-semibold">คุณภาพที่พิสูจน์ได้</h4>
          <p className="mt-2 text-gray-600">ทดสอบโหลด การสั่น และการกัดกร่อน ผ่านมาตรฐานโรงงาน พร้อมรายงานคุณภาพแต่ละล็อต
          </p>
          <ul className="mt-3 text-sm text-gray-700 list-disc list-inside space-y-1">
            <li>เหล็กกล้าและยางพรีเมียม</li>
            <li>พื้นโฟม/ยางกันกระแทกไม่มีกลิ่นฉุน</li>
            <li>รับรอง RoHS/REACH บางรายการ</li>
          </ul>
        </div>
        <div className="p-6 rounded-2xl border border-gray-200 shadow-sm bg-gradient-to-b from-white to-gray-50">
          <h4 className="font-semibold">บริการครบวงจร</h4>
          <p className="mt-2 text-gray-600">ตั้งแต่วัดพื้นที่ ออกแบบเลย์เอาต์ ติดตั้ง ไปจนถึงบำรุงรักษา เราดูแลให้</p>
          <ul className="mt-3 text-sm text-gray-700 list-disc list-inside space-y-1">
            <li>คู่มือภาษาไทย+วิดีโอ</li>
            <li>ติดตั้งหน้างานโดยทีมช่าง</li>
            <li>อะไหล่พร้อม + ศูนย์ซ่อม</li>
          </ul>
        </div>
        <div className="p-6 rounded-2xl border border-gray-200 shadow-sm bg-gradient-to-b from-white to-gray-50">
          <h4 className="font-semibold">ราคาโปร่งใส คุ้มค่า</h4>
          <p className="mt-2 text-gray-600">เปรียบเทียบได้ชัดเจน ไม่มีบวกแอบแฝง มีโปรแกรม B2B สำหรับยิมและองค์กร</p>
          <ul className="mt-3 text-sm text-gray-700 list-disc list-inside space-y-1">
            <li>ผ่อนชำระ 0%* บางธนาคาร</li>
            <li>ส่วนลดล็อตใหญ่</li>
            <li>รับซื้อคืนบางรุ่น</li>
          </ul>
        </div>
      </div>

      <div id="values" className="mt-12 grid md:grid-cols-4 gap-6">
        <div className="p-5 rounded-xl bg-white border border-gray-200">
          <p className="text-sm font-semibold">ความซื่อสัตย์</p>
          <p className="text-sm text-gray-600 mt-1">ข้อมูลตรงไปตรงมา ระบุสเปกตามจริง</p>
        </div>
        <div className="p-5 rounded-xl bg-white border border-gray-200">
          <p className="text-sm font-semibold">ความปลอดภัย</p>
          <p className="text-sm text-gray-600 mt-1">ผ่าน QC ทุกชิ้นก่อนส่งมอบ</p>
        </div>
        <div className="p-5 rounded-xl bg-white border border-gray-200">
          <p className="text-sm font-semibold">การเข้าถึง</p>
          <p className="text-sm text-gray-600 mt-1">ราคาที่จับต้องได้ พร้อมแนะนำทางเลือก</p>
        </div>
        <div className="p-5 rounded-xl bg-white border border-gray-200">
          <p className="text-sm font-semibold">ความยั่งยืน</p>
          <p className="text-sm text-gray-600 mt-1">ลดการใช้พลาสติก ใช้วัสดุรีไซเคิลเมื่อเป็นไปได้</p>
        </div>
      </div>
    </div>
  </section>

  
  <section id="timeline" className="mx-auto max-w-7xl px-4 py-16">
    <h3 className="text-2xl font-bold">เส้นทางการเติบโต</h3>
    <ol className="mt-8 relative border-s border-gray-200 space-y-8 ps-6">
      <li>
        <div className="absolute -left-1.5 w-3 h-3 bg-brand-600 rounded-full"></div>
        <p className="text-sm text-gray-500">2015</p>
        <p className="font-semibold">ก่อตั้งบริษัท</p>
        <p className="text-gray-600">เริ่มจำหน่ายอุปกรณ์พื้นฐานและรับติดตั้งในกรุงเทพฯ</p>
      </li>
      <li>
        <div className="absolute -left-1.5 w-3 h-3 bg-brand-600 rounded-full"></div>
        <p className="text-sm text-gray-500">2018</p>
        <p className="font-semibold">เปิดช่องทางออนไลน์เต็มรูปแบบ</p>
        <p className="text-gray-600">ระบบคลังสินค้าและการชำระเงินรองรับทั่วประเทศ</p>
      </li>
      <li>
        <div className="absolute -left-1.5 w-3 h-3 bg-brand-600 rounded-full"></div>
        <p className="text-sm text-gray-500">2021</p>
        <p className="font-semibold">ขยายไลน์สินค้าเชิงพาณิชย์</p>
        <p className="text-gray-600">นำเข้าเครื่องคาร์ดิโอเกรดยิมและเครื่องเวทเชิงวิศวกรรม</p>
      </li>
      <li>
        <div className="absolute -left-1.5 w-3 h-3 bg-brand-600 rounded-full"></div>
        <p className="text-sm text-gray-500">2024</p>
        <p className="font-semibold">ศูนย์ซ่อมและอะไหล่</p>
        <p className="text-gray-600">สร้างศูนย์บริการมาตรฐาน พร้อมสต็อกอะไหล่</p>
      </li>
    </ol>
  </section>

  <section id="team" className="bg-white border-y border-gray-200">
    <div className="mx-auto max-w-7xl px-4 py-16">
      <div className="flex items-end justify-between gap-6">
        <div>
          <h3 className="text-2xl font-bold">ทีมงานของเรา</h3>
          <p className="text-gray-600 mt-2">ทีมผู้เชี่ยวชาญด้านฟิตเนส วิศวกร และทีมซัพพอร์ตที่พร้อมดูแล</p>
        </div>
        <a href="#careers" className="text-sm font-semibold text-brand-700 hover:underline">ร่วมงานกับเรา</a>
      </div>

      <div className="mt-8 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
  
        <div className="p-5 bg-white border border-gray-200 rounded-2xl shadow-sm">
          <img src="./src/assets/ceo.jpg" alt="นพดล สุขภาพดี" className="h-40 w-full object-cover rounded-xl shadow-sm" />
          <p className="mt-4 font-semibold">นพดล สุขภาพดี</p>
          <p className="text-sm text-gray-500">ผู้ก่อตั้ง & CEO</p>
          <p className="text-sm text-gray-600 mt-2">ประสบการณ์ 12 ปีด้านฟิตเนสและซัพพลายเชน</p>
        </div>

        <div className="p-5 bg-white border border-gray-200 rounded-2xl shadow-sm">
          <img src="./src/assets/sam.jpg" alt="ศิรินาฎ ฟิตแอนด์โฟกัส"
            className="h-40 w-full object-cover rounded-xl shadow-sm" />
          <p className="mt-4 font-semibold">ศิรินาฎ ฟิตแอนด์โฟกัส</p>
          <p className="text-sm text-gray-500">หัวหน้าฝ่ายผลิตภัณฑ์</p>
          <p className="text-sm text-gray-600 mt-2">คัดเลือกทดสอบสินค้าและพัฒนาเอกสารการใช้งาน</p>
        </div>

        <div className="p-5 bg-white border border-gray-200 rounded-2xl shadow-sm">
          <img src="./src/assets/engineer.jpg" alt="ชานนท์ พลังดี"
            className="h-40 w-full object-cover rounded-xl shadow-sm" />
          <p className="mt-4 font-semibold">ชานนท์ พลังดี</p>
          <p className="text-sm text-gray-500">วิศวกรบริการ</p>
          <p className="text-sm text-gray-600 mt-2">ติดตั้ง ตรวจเช็ก และบำรุงรักษาอุปกรณ์</p>
        </div>

        <div className="p-5 bg-white border border-gray-200 rounded-2xl shadow-sm">
          <img src="./src/assets/trainer.jpg" alt="ปภาวิน เฮลท์กาย"
            className="h-40 w-full object-cover rounded-xl shadow-sm" />
          <p className="mt-4 font-semibold">ปภาวิน เฮลท์กาย</p>
          <p className="text-sm text-gray-500">ที่ปรึกษาฟิตเนส</p>
          <p className="text-sm text-gray-600 mt-2">วางแผนโปรแกรมอุปกรณ์ให้เหมาะกับเป้าหมาย</p>
        </div>
      </div>
      </div>
  </section>

  <section className="mx-auto max-w-7xl px-4 py-16">
    <h3 className="text-2xl font-bold">มาตรฐาน & พันธมิตร</h3>
    <div className="mt-6 grid md:grid-cols-2 gap-6">
      <div className="p-6 bg-white border border-gray-200 rounded-2xl shadow-sm">
        <p className="font-semibold">มาตรฐาน/การรับรอง</p>
        <ul className="mt-3 text-sm text-gray-700 space-y-1 list-disc list-inside">
          <li>ระบบบริหารคุณภาพภายใน (QC Lot-by-Lot)</li>
          <li>เอกสารคู่มือไทย/อังกฤษ</li>
          <li>บางสินค้ามีการทดสอบตามมาตรฐาน EN/ASTM</li>
        </ul>
      </div>
      <div className="p-6 bg-white border border-gray-200 rounded-2xl shadow-sm">
        <p className="font-semibold">พันธมิตร/ซัพพลายเออร์</p>
        <p className="text-sm text-gray-600 mt-1">ร่วมมือกับโรงงานและแบรนด์ที่ยึดมั่นเรื่องความปลอดภัยและจริยธรรม</p>
        <div className="mt-4 grid grid-cols-3 gap-3">
          <div className="h-14 bg-gray-100 rounded-lg overflow-hidden">
            <img src="./src/assets/logo4.jpg" alt="โลโก้ A" className="w-full h-full object-cover" />
          </div>
          <div className="h-14 bg-gray-100 rounded-lg overflow-hidden">
            <img src="./src/assets/logo5.jpg" alt="โลโก้ B" className="w-full h-full object-cover" />
          </div>
          <div className="h-14 bg-gray-100 rounded-lg overflow-hidden">
            <img src="./src/assets/logo6.jpg" alt="โลโก้ C" className="w-full h-full object-cover" />
          </div>
        </div>


      </div>
    </div>
  </section>

  
  <section id="sustainability" className="bg-white border-y border-gray-200">
    <div className="mx-auto max-w-7xl px-4 py-16">
      <h3 className="text-2xl font-bold">ความยั่งยืนที่เรายึดถือ</h3>
      <div className="mt-6 grid md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl border border-gray-200 bg-gradient-to-b from-white to-gray-50">
          <p className="font-semibold">บรรจุภัณฑ์เป็นมิตร</p>
          <p className="text-gray-600 mt-2">ลดพลาสติกครั้งเดียวทิ้ง เพิ่มวัสดุรีไซเคิลในแพ็กเกจจิ้ง</p>
        </div>
        <div className="p-6 rounded-2xl border border-gray-200 bg-gradient-to-b from-white to-gray-50">
          <p className="font-semibold">สินค้าซ่อมได้</p>
          <p className="text-gray-600 mt-2">มีอะไหล่และคู่มือซ่อม เพิ่มอายุการใช้งาน ลดขยะ</p>
        </div>
        <div className="p-6 rounded-2xl border border-gray-200 bg-gradient-to-b from-white to-gray-50">
          <p className="font-semibold">โลจิสติกส์ชาญฉลาด</p>
          <p className="text-gray-600 mt-2">วางแผนเส้นทางลดระยะทางและการปล่อยคาร์บอน</p>
        </div>
      </div>
    </div>
  </section>


  <section className="mx-auto max-w-7xl px-4 py-16">
    <div className="flex items-end justify-between">
      <h3 className="text-2xl font-bold">เสียงจากลูกค้า</h3>
      <a href="#" className="text-sm text-brand-700 hover:underline">อ่านรีวิวทั้งหมด</a>
    </div>
    <div className="mt-6 grid md:grid-cols-3 gap-6">
      <figure className="p-6 bg-white border border-gray-200 rounded-2xl shadow-sm">
        <blockquote className="text-gray-700">“ลู่วิ่งเงียบกว่าที่คิดมาก การติดตั้งเรียบร้อย ทีมงานให้คำแนะนำดี”
        </blockquote>
        <figcaption className="mt-4 text-sm text-gray-500">— คุณกิตติ, เจ้าของฟิตเนสย่านบางนา</figcaption>
      </figure>
      <figure className="p-6 bg-white border border-gray-200 rounded-2xl shadow-sm">
        <blockquote className="text-gray-700">“ดัมเบลล์ยางกลิ่นไม่แรง จับถนัดมือ ส่งไวครับ”</blockquote>
        <figcaption className="mt-4 text-sm text-gray-500">— คุณภาคิน, ลูกค้าบ้าน</figcaption>
      </figure>
      <figure className="p-6 bg-white border border-gray-200 rounded-2xl shadow-sm">
        <blockquote className="text-gray-700">“บริการหลังการขายตอบไวและแก้ปัญหาได้จริง”</blockquote>
        <figcaption className="mt-4 text-sm text-gray-500">— โรงแรม GreenStay</figcaption>
      </figure>
    </div>
  </section>

  <section id="faq" className="bg-white border-y border-gray-200">
    <div className="mx-auto max-w-7xl px-4 py-16">
      <h3 className="text-2xl font-bold">คำถามที่พบบ่อย</h3>
      <div className="mt-6 grid md:grid-cols-2 gap-6">
        <details className="p-5 rounded-xl border border-gray-200 bg-white open:shadow-sm" open>
          <summary className="font-semibold cursor-pointer">มีการรับประกันอย่างไร?</summary>
          <p className="mt-2 text-gray-600">สินค้าเครื่องจักรส่วนใหญ่รับประกัน 1–2 ปี อะไหล่พร้อมในไทย เงื่อนไขตามรุ่นสินค้า
          </p>
        </details>
        <details className="p-5 rounded-xl border border-gray-200 bg-white">
          <summary className="font-semibold cursor-pointer">จัดส่งทั่วประเทศหรือไม่?</summary>
          <p className="mt-2 text-gray-600">จัดส่งทั่วประเทศ และมีบริการติดตั้งในหลายจังหวัดหลัก ตรวจสอบคิวช่างล่วงหน้า</p>
        </details>
        <details className="p-5 rounded-xl border border-gray-200 bg-white">
          <summary className="font-semibold cursor-pointer">มีบริการ B2B สำหรับยิม/องค์กร?</summary>
          <p className="mt-2 text-gray-600">มี โปรแกรมราคาพิเศษ บริการออกแบบเลย์เอาต์ และสัญญาบำรุงรักษา</p>
        </details>
        <details className="p-5 rounded-xl border border-gray-200 bg-white">
          <summary className="font-semibold cursor-pointer">ทดลองสินค้าได้ที่ไหน?</summary>
          <p className="mt-2 text-gray-600">สามารถนัดหมายเข้าชมโชว์รูมหรือขอวิดีโอเดโมออนไลน์</p>
        </details>
      </div>
    </div>
  </section>

  
  <section id="contact" className="mx-auto max-w-7xl px-4 py-16">
    <div className="grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h3 className="text-2xl font-bold">ติดต่อเรา</h3>
        <p className="mt-2 text-gray-600">ต้องการคำแนะนำเลือกอุปกรณ์ให้คุ้มสุด? ทิ้งข้อมูลไว้ ทีมงานจะติดต่อกลับภายใน 1
          วันทำการ</p>
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <a href="tel:020000000"
            className="px-5 py-3 rounded-xl bg-black text-white font-semibold shadow hover:bg-gray-800">โทร
            02-000-0000</a>
          <a href="mailto:support@fitprogear.co"
            className="px-5 py-3 rounded-xl border border-gray-300 text-gray-700 font-semibold hover:bg-gray-100">support@thitafit.co.th</a>
        </div>
        <p className="mt-4 text-xs text-gray-500">*เวลาทำการ จ.-ส. 9:30–18:00 น.</p>
      </div>
      <form className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-600">ชื่อ</label>
            <input type="text"
              className="mt-1 w-full rounded-xl border-gray-300 focus:border-brand-600 focus:ring-brand-600"
              placeholder="ชื่อจริง" />
          </div>
          <div>
            <label className="text-sm text-gray-600">นามสกุล</label>
            <input type="text"
              className="mt-1 w-full rounded-xl border-gray-300 focus:border-brand-600 focus:ring-brand-600"
              placeholder="นามสกุล" />
          </div>
          <div className="sm:col-span-2">
            <label className="text-sm text-gray-600">อีเมล</label>
            <input type="email"
              className="mt-1 w-full rounded-xl border-gray-300 focus:border-brand-600 focus:ring-brand-600"
              placeholder="you@example.com" />
          </div>
          <div className="sm:col-span-2">
            <label className="text-sm text-gray-600">ข้อความ</label>
            <textarea 
              className="mt-1 w-full rounded-xl border-gray-300 focus:border-brand-600 focus:ring-brand-600"
              placeholder="เล่าเป้าหมาย พื้นที่ งบประมาณคร่าว ๆ"></textarea>
          </div>
        </div>
        <button type="button"
          className="mt-4 w-full py-3 rounded-xl bg-black text-white font-semibold hover:bg-gray-800">ส่งข้อความ</button>
        <p className="mt-3 text-xs text-gray-500">เมื่อส่งข้อความ แปลว่าคุณยอมรับ <a href="#"
            className="underline">นโยบายความเป็นส่วนตัว</a></p>
      </form>
    </div>
  </section>
    </div>
  )
}
