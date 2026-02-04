import UseState from './hook/useState';
import UseEffect from './hook/useEffect';
import UseReducer from './hook/useReducer';
import UseRef from './hook/useRef';
import UseMemo from './hook/useMemo';
import UseCallback from './hook/useCallback';

import FetchAction from './api/Fetch';
import AsyncAction from './api/Async';
import AxiosAction from './api/Axios';

function App() {
  return (
    <div >
      <h1>BÀI TẬP HOOKS & API INTERACTIVE</h1>
      <hr />
      <UseState /> <hr />
      <UseEffect /> <hr />
      <UseReducer /> <hr />
      <UseRef /> <hr />
      <UseMemo /> <hr />
      <UseCallback /> <hr />

      <div>
        <FetchAction />
        <AsyncAction />
        <AxiosAction />
      </div>
      <p><i>* Nhấn nút và kiểm tra Console (F12)</i></p>
    </div >
  );
}
export default App;