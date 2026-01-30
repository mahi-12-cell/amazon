import axios from "axios";

const axiosInstance = axios.create({
  // baseURL: "http://127.0.0.1:5001/clone-e3571/us-central1/api",
  baseURL: "https://us-central1-clone-e3571.cloudfunctions.net/api"
});

export default axiosInstance; 
