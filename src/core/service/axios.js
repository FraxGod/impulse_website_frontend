// import packages
import axios from 'axios';

// import lib
import { link } from '../config/index';
import { getAuthToken } from '../lib/localStorage'
import { env } from "../../core/service/envconfig";

// console.log( link.apiService.main," link.apiService.main")
axios.defaults.baseURL = link.apiService.main;
axios.defaults.headers.common['Authorization'] = getAuthToken();

export const setAuthorization = (token) => {
    axios.defaults.headers.common['Authorization'] ="Bearer "+ token;
}

export const removeAuthorization = () => {
    delete axios.defaults.headers.common["Authorization"];
}

export const handleResp = (respData, type = 'success') => {
    try {
        if (type == 'success' && respData && respData.data) {
            return respData.data
        } else if (type == 'error' && respData && respData.response && respData.response.data) {
            return respData.response.data
        } else {
            return {
                'status': 'FAILED',
                'message': 'Something went wrong'
            }
        }
    } catch (err) {
        return {
            'status': 'FAILED',
            'message': 'Something went wrong'
        }
    }
}

export default axios;


// axios.interceptors.response.use(
//   (res) => res,
//   async (err) => {
//     const originalRequest = err.config;

//     if (err.response && err.response.status === 401 && !originalRequest._retry) {
//       originalRequest._retry = true;

//       try {
//         const token = localStorage.getItem("user_token");

//        const refreshResponse = await axios.post(
//   `${env.apiHost}/users/refresh-token`,
//   {
//     token: token,
//   }
// );
//         if (refreshResponse.data?.status === true && refreshResponse.data?.token) {
//           localStorage.setItem("user_token", refreshResponse.data.token);
//           setAuthorization(refreshResponse.data.token);

//           originalRequest.headers["Authorization"] =
//             "Bearer " + refreshResponse.data.token;

//           return axios(originalRequest);
//         }
//       } catch (refreshError) {
//         localStorage.clear();
//         window.location.href = "/login";
//         return Promise.reject(refreshError);
//       }
//     }

//     if (err.response && err.response.status === 401) {
//       localStorage.clear();
//       window.location.href = "/login";
//     }

//     return Promise.reject(err);
//   }
// );

