<template>
  <div class="login-container">
    <h2>欢迎登录</h2>
    <el-card class="box-card">
      <template #header>
        <span>用户登录</span>
      </template>
      <el-form
        :model="user"
        ref="loginForm"
        label-width="80px"
        @submit.prevent="onSubmit"
      >
        <el-form-item label="账户">
          <el-input
            type="text"
            v-model="user.username"
            placeholder="请输入用户名"
            clearable
          ></el-input>
        </el-form-item>
        <el-form-item label="密码">
          <el-input
            type="password"
            v-model="user.password"
            placeholder="请输入密码"
            show-password
            clearable
          ></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" native-type="submit">登 录</el-button>
        </el-form-item>

        <el-form-item>
          <el-button type="primary">注 册</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { reactive, ref } from "vue";
import { ElMessage } from "element-plus";

// 响应式用户数据
const user = reactive({
  username: "",
  password: "",
});

// 表单引用
const loginForm = ref(null);

// 登录提交方法
const onSubmit = () => {
  if (!user.username || !user.password) {
    ElMessage.warning("请填写账户和密码！");
    return;
  }
  // 这里可以添加登录逻辑（如调用接口）
  console.log("登录数据:", user);
};
</script>

<style scoped>
/* 玻璃态登录界面样式 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  position: relative;
}

/* 背景叠加：图片透明层 */
body::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: url("/static/image/1.jpeg") no-repeat center center;
  background-size: cover;
  opacity: 0.2;
  z-index: 1;
}

/* 动态光晕效果 */
body::after {
  content: "";
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(
    circle,
    rgba(255, 255, 255, 0.1) 0%,
    rgba(255, 255, 255, 0) 70%
  );
  animation: floating 15s infinite ease-in-out;
  z-index: 1;
  pointer-events: none;
}

@keyframes floating {
  0% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-10px) rotate(1deg);
  }
  100% {
    transform: translateY(0) rotate(0deg);
  }
}

.login-container {
  position: relative;
  z-index: 10;
  width: 400px;
  animation: fadeInUp 0.8s ease-out;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 卡片：玻璃态设计 */
.box-card {
  backdrop-filter: blur(12px);
  background-color: rgba(255, 255, 255, 0.25) !important;
  border: 1px solid rgba(255, 255, 255, 0.3) !important;
  border-radius: 15px !important;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
  overflow: hidden;
}

.box-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
}

/* 卡片头部样式 */
.el-card__header {
  background-color: rgba(255, 255, 255, 0.1) !important;
  border-bottom: 1px solid rgba(255, 255, 255, 0.3) !important;
  text-align: center;
  font-weight: 600;
  color: #ffffff;
  font-size: 1.2em;
  padding: 14px 0;
}

/* 表单标签颜色 */
.el-form-item__label {
  color: rgba(255, 255, 255, 0.9) !important;
  font-weight: 500;
}

/* 输入框样式 */
.el-input__inner {
  background-color: rgba(255, 255, 255, 0.2) !important;
  border: 1px solid rgba(255, 255, 255, 0.4) !important;
  color: white !important;
  border-radius: 8px !important;
  height: 40px;
  transition: all 0.3s ease;
}

.el-input__inner::placeholder {
  color: rgba(255, 255, 255, 0.6) !important;
}

.el-input__inner:hover {
  background-color: rgba(255, 255, 255, 0.35) !important;
  border-color: rgba(255, 255, 255, 0.6) !important;
  box-shadow: 0 0 15px rgba(255, 255, 255, 0.15);
}

.el-input__inner:focus {
  border-color: #ffffff !important;
  box-shadow: 0 0 20px rgba(255, 255, 255, 0.25);
}

/* 登录按钮 */
.el-button--primary {
  width: 100%;
  background-color: rgba(255, 255, 255, 0) !important; /* 完全透明 */
  border: 1px solid rgba(255, 255, 255, 0.4) !important; /* 设置边框颜色 */
  color: white !important;
  font-weight: 600;
  padding: 12px 0;
  border-radius: 8px !important;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(255, 255, 255, 0.1); /* 调整阴影颜色使其更柔和 */
}

.el-button--primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 7px 20px rgba(255, 255, 255, 0.2); /* 悬停时增加阴影的可见度 */
}

.el-button--primary:active {
  transform: translateY(0);
}

/* 标题 */
h2 {
  color: white;
  text-align: center;
  margin-bottom: 20px;
  font-weight: 600;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}
</style>
