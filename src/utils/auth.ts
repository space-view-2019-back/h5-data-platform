const tokenKey = "token";

//储存数据到LocalStorage
export function setLocalStorage(key: string, value: string | {}) {
  if (typeof value !== "string") {
    return localStorage.setItem(key, JSON.stringify(value));
  } else {
    return localStorage.setItem(key, value);
  }
}

//从LocalStorage获取数据
export function getLocalStorage(key: string) {
  return localStorage.getItem(key);
}

// 移除localStorage数据
export function removeLocalStorage(key: string) {
  return localStorage.removeItem(key);
}

// 设置token
export function getToken() {
  return localStorage.getItem(tokenKey);
}

// 设置token
export function setToken(value: string) {
  return localStorage.setItem(tokenKey, value);
}

// 移除token
export function removeToken() {
  return localStorage.removeItem(tokenKey);
}
