import http from '@/utils/http'

export const baseUrl = 'http://192.168.10.106:9033/search/datasets'
//请求影像数据集
export function getImageRecords (params) {
  return http.post(`${baseUrl}/search`,params)
}
// 请求下载地址
export function getloadImgurls (params) {
    return http.get(`${baseUrl}/downloadZip`,params)
}

//下载影像数据
export function downloadImg (url) {
  return http.get(url)
}

//请求数据集列表
export function getDataList () {
  return http.get(`${baseUrl}/list`)
}


