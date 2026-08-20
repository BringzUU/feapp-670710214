import Hello from './components/Hello';
import Header from './components/Header';
import MovieList from './components/MovieList';
import Footer from './components/Footer';
import Greeting from './components/Greeting';
import Card from './components/Card';
import ProfileCard from './components/ProfileCard';
import './App.css';

// ข้อมูลสำหรับ props + map() (หัวข้อที่ 7)
const students = [
  { id: 1, name: 'ฝน', year: 3 },
  { id: 2, name: 'เต้ย', year: 2 },
  { id: 3, name: 'มายด์', year: 4 },
];

// ข้อมูลสำหรับ Lab ProfileCard (หัวข้อที่ 8) — อย่างน้อย 3 คน
const members = [
  {
    id: 1,
    name: 'สมหญิง ใจดี',
    nickname: 'ฝน',
    major: 'เทคโนโลยีสารสนเทศ',
    favorites: ['ชาเขียว', 'แมว'],
  },
  {
    id: 2,
    name: 'สมชาย รักเรียน',
    nickname: 'เต้ย',
    major: 'วิทยาการคอมพิวเตอร์',
    favorites: ['ฟุตบอล', 'กาแฟ', 'เกม'],
  },
  {
    id: 3,
    name: 'มานี ตั้งใจดี',
    nickname: 'มายด์',
    // ไม่ส่ง major มา เพื่อทดสอบค่า default 'ยังไม่ระบุสาขา'
    favorites: ['อ่านหนังสือ', 'วาดรูป'],
  },
];

function App() {
  const namee = 'Sirichai';
  const yearr = 2026;
  return (
    <div className="container">
      <h1>520 341 — Week 4: React Components & Props Demo</h1>

      <section>
        <h2>งานแรก</h2>
      <h1>สวัสดี {namee}!</h1>
      <p>ปีนี้คือปี {yearr} อีก 4 ปีจะเป็นปี {yearr + 4}</p>
      <p>ตอนนี้เวลา {new Date().toLocaleTimeString('th-TH')}</p>
      </section>

      <section>
        <h2>งานสอง</h2>
      <Header />
      <MovieList />
      <Footer />
      </section>

      {/* 1) Component ธรรมดา เรียกซ้ำได้หลายครั้ง */}
      <section>
        <h2>1. Component พื้นฐาน (Hello)</h2>
        <Hello />
        <Hello />
        <Hello />
      </section>

      {/* 2) Props ชนิดต่าง ๆ + destructuring + ค่า default */}
      <section>
        <h2>2. Props (string / number / ค่า default)</h2>
        <Greeting name="ฝน" year={3} />
        <Greeting name="เต้ย" year={2} />
        <Greeting />
        {/* ไม่ส่ง props เลย -> ใช้ค่า default ทั้งคู่ */}
      </section>

      {/* 3) props.children */}
      <section>
        <h2>3. props.children (Card)</h2>
        <Card title="ประกาศ">
          <p>
            สัปดาห์หน้าเรียนเรื่อง <b>State & Forms</b>
          </p>
          <p>อย่าลืม push การบ้านขึ้น GitHub!</p>
        </Card>
      </section>

      {/* 4) map() + key เพื่อ render รายการจาก array */}
      <section>
        <h2>4. map() + key</h2>
        <div className="card-row">
          {students.map((s) => (
            <Greeting key={s.id} name={s.name} year={s.year} />
          ))}
        </div>
      </section>

      {/* 5) Lab: ProfileCard */}
      <section>
        <h2>5. Lab: ProfileCard</h2>
        <div className="card-row">
          {members.map((m) => (
            <ProfileCard
              key={m.id}
              name={m.name}
              nickname={m.nickname}
              major={m.major}
              favorites={m.favorites}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
