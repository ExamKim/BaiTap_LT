import { useReducer } from 'react';

export default function UseReducer() {
  // GIẢI THÍCH: useReducer là phương pháp quản lý state phức tạp thông qua các action.
  // Nó giúp tách biệt logic cập nhật dữ liệu ra khỏi giao diện.
  const [state, dispatch] = useReducer((s) => !s, false);

  return (
    <div>
      <h3>3. useReducer</h3>
      <p>Trạng thái: {state ? "BẬT" : "TẮT"}</p>
      <button onClick={dispatch}>Gạt công tắc</button>
    </div>
  );
}