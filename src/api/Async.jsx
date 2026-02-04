const URL = "https://jsonplaceholder.typicode.com/posts";

export default function AsyncAction() {
    const handleAction = async (method) => {
        try {
            const path = (method === 'PUT' || method === 'DELETE') ? `${URL}/1` : URL;
            const res = await fetch(path, {
                method,
                headers: (method === 'POST' || method === 'PUT') ? { 'Content-Type': 'application/json' } : {},
                body: (method === 'POST' || method === 'PUT') ? JSON.stringify({ title: 'Async ' + method }) : null
            });
            const data = await res.json();
            console.log(`Async ${method}:`, data);
        } catch (err) {
            console.log("Lỗi Async:", err);
        }
    };

    return (
        <div style={{ marginBottom: '10px' }}>
            <h4>8. API với Async/Await</h4>
            <button onClick={() => handleAction('GET')}>Read</button>
            <button onClick={() => handleAction('POST')}>Create</button>
            <button onClick={() => handleAction('PUT')}>Update</button>
            <button onClick={() => handleAction('DELETE')}>Delete</button>
        </div>
    );
}