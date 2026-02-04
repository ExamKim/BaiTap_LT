import { useState, useCallback } from 'react';

export default function UseCallback() {
  const [count, setCount] = useState(0);

  // GIẢI THÍCH: useCallback dùng để ghi nhớ định nghĩa của một hàm.
  // Giúp tối ưu hiệu năng bằng cách không tạo lại hàm mới mỗi khi component render.
  const handleAlert = useCallback(() => {
    alert("Giá trị: " + count);
  }, [count]);

  return (
    <div>
      <h3>6. useCallback</h3>
      <button onClick={() => setCount(count + 1)}>Tăng: {count}</button>
      <button onClick={handleAlert}>Hiện thông báo</button>
    </div>
  );
}