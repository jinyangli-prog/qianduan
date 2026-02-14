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
        @submit.native.prevent="onSubmit"
      >
        <el-form-item label="账户">
          <el-input
            v-model="user.account"
            type="text"
            @focus="hanlderFocus"
            @blur="hanlderBlur"
            placeholder="请输入手机或邮箱"
            clearable
          >
          </el-input>
        </el-form-item>
        <el-form-item label="密码">
          <el-input
            v-model="user.password"
            type="password"
            placeholder="请输入你的密码"
            show-password
            clearable
          >
          </el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" native-type="submit">登 录</el-button>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="faceLogin">人脸登录</el-button>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="goRegister">注 册</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>
<script setup>
import axios from "axios"; // 引入 axios 用于发送 HTTP 请求
</script>
<style scoped></style>
