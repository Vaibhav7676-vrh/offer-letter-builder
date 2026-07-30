import axios from "axios";


const api = axios.create({
  baseURL: "http://localhost:5001/api",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    console.log("============== REQUEST ==============");
    console.log("URL:", config.baseURL + config.url);
    console.log("Method:", config.method);
    console.log("Body:", config.data);

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log("Token Attached");
    } else {
      console.log("No Token");
    }

    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => {
    console.log("============== RESPONSE ==============");
    console.log(response.data);
    return response;
  },
  (error) => {
    console.log("============== ERROR ==============");
    console.log(error.response);

    return Promise.reject(error);
  }
);

export default api;