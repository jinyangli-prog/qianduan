import { http } from "/src/utils/http.js"; // 使用命名导入

export function ulist(body) {
  return http.get("/user/users");
}
export function add(body) {
  return http.post("/user/add", body);
}
export function get(body) {
  return http.post("/user/get", JSON.stringify(body), {
    headers: {
      "Content-Type": "application/json", // 显式设置 Content-Type 为 JSON
    },
  });
}
