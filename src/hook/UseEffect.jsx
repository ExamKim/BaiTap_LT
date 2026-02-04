import { useState, useEffect } from 'react';

export default function UseEffect() {
  const [text, setText] = useState("");

  // GIẢI THÍCH: useEffect dùng để xử lý side effects (tác vụ phụ) sau khi render.
  // Ở đây dùng để cập nhật tiêu đề trang web mỗi khi biến 'text' thay đổi.
  useEffect(() => {
    document.title = text || "React App";
  }, [text]);

  return (
    <div>
      <h3>2. useEffect</h3>
      <input type="text" onChange={(e) => setText(e.target.value)} placeholder="Nhập để đổi title tab" />
    </div>
  );
}