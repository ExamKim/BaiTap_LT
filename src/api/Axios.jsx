import axios from 'axios';
const URL = "https://jsonplaceholder.typicode.com/posts";

export default function AxiosAction() {
    const doAxios = async (type) => {
        try {
            let res;
            if (type === 'GET') res = await axios.get(URL + "/1");
            if (type === 'POST') res = await axios.post(URL, { title: 'Axios Post' });
            if (type === 'PUT') res = await axios.put(URL + "/1", { title: 'Axios Put' });
            if (type === 'DELETE') res = await axios.delete(URL + "/1");

            console.log(`Axios ${type}:`, res?.data || "Xong");
        } catch (err) {
            console.log("Lỗi Axios:", err);
        }
    };

    return (
        <div style={{ marginBottom: '10px' }}>
            <h4>9. API với Axios</h4>
            <button onClick={() => doAxios('GET')}>Read</button>
            <button onClick={() => doAxios('POST')}>Create</button>
            <button onClick={() => doAxios('PUT')}>Update</button>
            <button onClick={() => doAxios('DELETE')}>Delete</button>
        </div>
    );
}