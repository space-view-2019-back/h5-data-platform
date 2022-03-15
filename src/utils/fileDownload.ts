import xss from "xss";

// iframe下载，单个或批量下载文件路径
export function downloadFileByPath(path: string, fileName?: string) {
  const iframe = document.createElement("iframe");
  iframe.style.display = "none";
  iframe.style.height = "0";
  iframe.src = xss(path);
  document.body.appendChild(iframe);
  iframe.remove();
}

// 隐藏链接下载，单个文BLOB文件流或者文件路径
// 备注：隐藏链接批量下载会被浏览器拦截
export function downloadFileByBlob(path: string, fileName?: string) {
  const a = document.createElement("a");
  console.log(path);
  path = xss(path);
  console.log(path);
  // fileName = xss(fileName);
  a.href = path;
  // a.download = fileName;
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();
  a.remove();
}
