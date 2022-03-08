import http from "@/utils/http";

/**
 * @param  {mobile} 有效手机号码
 * @param  {smsType} 登录type为1   注册新用户type为2
 */
export function sendSms({ mobile, smsType }) {
  return http.post("user/sendSms", { mobile, smsType });
}
