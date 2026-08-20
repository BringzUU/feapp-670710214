// props.children คือเนื้อหาที่แทรกไว้ระหว่างแท็กเปิด-ปิดของ <Card>...</Card>
function Card({ title, children }) {
  return (
    <div className="demo-card">
      <h3>{title}</h3>
      <div>{children}</div>
    </div>
  );
}

export default Card;
