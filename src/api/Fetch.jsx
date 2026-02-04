const URL = "https://jsonplaceholder.typicode.com/posts";

export default function FetchAction() {
    const test = (method) => {
        const options = { method };
        if (method === 'POST' || method === 'PUT') {
            options.headers = { 'Content-Type': 'application/json' };
            options.body = JSON.stringify({ title: 'Fetch ' + method });
        }

        const path = (method === 'PUT' || method === 'DELETE') ? `${URL}/1` : URL;

        fetch(path, options)
            .then(res => res.json())
            .then(data => console.log(`Fetch ${method}:`, data))
            .catch(err => console.log("Lỗi:", err));
    };

    return (
        <div style={{ marginBottom: '10px' }}>
            <h4>7. API với Fetch (.then)</h4>
            <button onClick={() => test('GET')}>Read</button>
            <button onClick={() => test('POST')}>Create</button>
            <button onClick={() => test('PUT')}>Update</button>
            <button onClick={() => test('DELETE')}>Delete</button>
        </div>
    );
}