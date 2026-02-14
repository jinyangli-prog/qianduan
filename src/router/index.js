import { createRouter, createWebHashHistory } from "vue-router";

const routes = [
  {
    path: "/login",
    name: "login",
    component: () => import("@/view/login.vue"),
  },
  // 将匹配所有内容并将其放在 `route.params.pathMatch` 下
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    component: () => import("@/view/404.vue"),
  },
  // 将匹配以 `/user-` 开头的所有内容，并将其放在 `route.params.afterUser` 下
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});
export default router;
