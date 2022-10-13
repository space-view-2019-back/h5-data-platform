/**
 * 时间戳差转换成天时分
 * time 时间戳差
 */
export const timestampdiffConversion = (time: number): string => {
  if (isNaN(time) || time === 0) return "0";
  //计算相差天数
  time = Math.abs(time);
  let days = Math.floor(time / (24 * 3600 * 1000));
  var leave1 = time % (24 * 3600 * 1000);
  //计算相差小时数
  var hours = Math.floor(leave1 / (3600 * 1000));
  //计算相差分钟数
  var leave2 = leave1 % (3600 * 1000);
  var minutes = Math.floor(leave2 / (60 * 1000));
  //计算相差秒数
  // var leave3 = leave2 % (60 * 1000);
  // var seconds = Math.round(leave3 / 1000);
  return days + "d" + hours + "h" + minutes + "m";
};
