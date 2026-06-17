import axios from "axios";
const notificationApi = axios.create({
    baseURL: "http://4.224.186.213/evaluation-services",
});

export default notificationApi;




