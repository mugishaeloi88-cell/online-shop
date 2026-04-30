import axios from "axios";

const intergrate = axios.create({
    baseURL: `${import.meta.env.VITE_APP_BASE_URL}/api`,
    headers: { ' content-type': 'application/json' },


});
export default intergrate;