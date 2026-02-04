import { useRef } from 'react';

export default function UseRef() {
  // GIẢI THÍCH: useRef tạo ra một tham chiếu bền vững không làm render lại component khi thay đổi.
  // Thường dùng để truy cập trực tiếp vào phần tử DOM (như ô input).
  const inputRef = useRef();

  return (
    <div>
      <h3>4. useRef</h3>
      <input ref={inputRef} placeholder="Click nút để focus..." />
      <button onClick={() => inputRef.current.focus()}>Focus Input</button>
    </div>
  );
}