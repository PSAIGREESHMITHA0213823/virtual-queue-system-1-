// import axios from "axios";

// export default axios.create({
//   baseURL: "http://localhost:5000"
// });
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000"  // ✅ backend URL
});

export default API;