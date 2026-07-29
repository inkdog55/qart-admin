import axios from "axios";
import { Buffer } from 'buffer';
import moment from "moment";
export const baseURL = "https://qart.art:9443";

const client = axios.create({
  baseURL: baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const parseJwt = (token, index) => {
  const base64Payload = token.split('.')[index]; //value 0 -> header, 1 -> payload, 2 -> VERIFY SIGNATURE
  const payload = base64Payload === undefined ? '' : Buffer.from(base64Payload.toString(), 'base64').toString('utf8');
  const result = base64Payload === undefined ? {} : JSON.parse(payload.toString())
  return result;
};

// 요청 인터셉터
client.interceptors.request.use(function (config) {
  const token = localStorage.getItem("loginToken") ?? "";
  config.headers["x-access-token"] = token;

   // jwt 만료 시간 체크
      const exp = moment(parseJwt(config.headers['x-access-token'], 1)["exp"] * 1000).format("YYYY-MM-DD kk:mm:ss");
      if (moment(exp).isBefore(moment().format("YYYY-MM-DD kk:mm:ss"))) {
            localStorage.removeItem('QART_ACCESS');
            console.log(window.location.pathname)
              // alert("로그인 시간이 만료되었습니다.");
              window.location.href = `${window.location.protocol}//${window.location.host}/login`
              console.log(`${window.location.protocol}//${window.location.host}/login`)
              // 로그인 화면으로 이동
        }
      return config
});

  // 응답 인터셉터
  client.interceptors.response.use(
    function (response) {
    // 토큰 오류 처리
      if (response.data.message === 'Token validate' ||
      response.data.message === 'InvalidToken') {
        localStorage.removeItem('loginToken')
        alert('다시 로그인을 해주세요.')
        window.location.href = `${window.location.protocol}//${window.location.host}/login`
        return
      }
      return response
    },
    function (error) {
      if (error.response && error.response.status) {
        switch (error.response.status) {
          case 400:
            console.log('400 ERROR')
            return Promise.reject(error);
        case 500:
            console.log(error)
            return Promise.reject(error);
          default:
            return Promise.reject(error)
        }
      }
      return Promise.reject(error)
    }
  )

export default client;
