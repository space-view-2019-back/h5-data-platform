import http from "@/utils/http";
import qs from "qs";

const baseUrl = "http://192.168.10.106:7896/";

/**
 * 发送验证码
 * @param  {mobile} 有效手机号码
 * @param  {smsType} 登录type为1   注册新用户type为2
 */
export function sendSms({ mobile, type }) {
  return http.post(`${baseUrl}oauth/sendSms?${qs.stringify({ mobile, type })}`);
}

//注册
export function register(params) {
  return http.post(`${baseUrl}oauth/register`, JSON.stringify(params));
}

//短信验证码登录
export function smsLogin(params) {
  return http.post(`${baseUrl}oauth/token?${qs.stringify(params)}`);
}

//用户名登录
export function userLogin(params) {
  console.log(`${baseUrl}oauth/token?${qs.stringify(params)}`);
  return http.post(`${baseUrl}oauth/token?${qs.stringify(params)}`);
}
