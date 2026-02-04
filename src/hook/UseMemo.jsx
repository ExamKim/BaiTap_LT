import { useState, useMemo } from 'react';

export default function UseMemo() {
  const [n, setN] = useState(1);

  // GIẢI THÍCH: useMemo dùng để ghi nhớ (cache) kết quả của một phép tính toán.
  // Nó giúp tránh việc tính toán lại vô ích mỗi khi component render lại.
  const result = useMemo(() => {
    return n * 10;
  }, [n]);

  return (
    <div>
      <h3>5. useMemo</h3>
      <p>Kết quả {n} x 10 = {result}</p>
      <button onClick={() => setN(n + 1)}>Tăng n</button>
    </div>
  );
}