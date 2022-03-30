import http from "@/utils/http";
import qs from "qs";
import globalVariable from "@/utils/globalVariable";

/**
 * 发送验证码
 * @param  {mobile} 有效手机号码
 * @param  {smsType} 登录type为1   注册新用户type为2
 */
interface SmsType {
  mobile: number | string;
  type: number | string;
}
export function sendSms({ mobile, type }: SmsType) {
  return http.post(
    `${globalVariable.baseUrl.dataPlatform}/oauth/sendSms?${qs.stringify({
      mobile,
      type,
    })}`
  );
}

/* 注册 */
interface RegisterType {
  mobile: string;
  smsCode: string;
  username: string;
  password: string;
}
export function register(params: RegisterType) {
  return http.post(
    `${globalVariable.baseUrl.dataPlatform}/oauth/register`,
    JSON.stringify(params)
  );
}

/* 短信验证码登录 */
interface SmsLoginType {
  mobile: string | number;
  smsCode: string | number;
  grant_type: string;
  client_id: string;
  client_secret: string;
}
export function smsLogin(params: SmsLoginType) {
  return http.post(
    `${globalVariable.baseUrl.dataPlatform}/oauth/token?${qs.stringify(params)}`
  );
}

/* 用户名登录 */
interface UserLoginType {
  mobile: string | number;
  password: string | number;
  grant_type: string;
  client_id: string;
  client_secret: string;
}
export function userLogin(params: UserLoginType) {
  return http.post(
    `${globalVariable.baseUrl.dataPlatform}/oauth/token?${qs.stringify(params)}`
  );
}

/* 用户名验证 */
interface CheckUserType {
  username: string;
}
export function checkUser(params: CheckUserType) {
  return http.post(
    `${globalVariable.baseUrl.dataPlatform}/oauth/checkUser?${qs.stringify(
      params
    )}`
  );
}

/*  */
interface CheckMobileType {
  mobile: string | string;
}
export function checkMobile(params: CheckMobileType) {
  return http.post(
    `${globalVariable.baseUrl.dataPlatform}/oauth/checkMobile?${qs.stringify(
      params
    )}`
  );
}
