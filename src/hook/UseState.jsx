import { useState } from 'react';

export default function UseState() {
    // GIẢI THÍCH: useState dùng để khởi tạo và quản lý trạng thái (state) của component.
    // Khi giá trị count thay đổi, React sẽ tự động render lại giao diện.
    const [count, setCount] = useState(0);

    return (
        <div>
            <h3>1. useState</h3>
            <p>Giá trị hiện tại: {count}</p>
            <button onClick={() => setCount(count + 1)}>Tăng số</button>
        </div>
    );
}