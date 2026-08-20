// รับ props แบบ destructuring พร้อมค่า default เมื่อไม่ได้ส่ง year มา
function Greeting({ name = 'เพื่อนใหม่', year = 1 }) {
  return (
    <h3>
      สวัสดี {name}! คุณเรียนอยู่ชั้นปี {year}
    </h3>
  );
}

export default Greeting;
