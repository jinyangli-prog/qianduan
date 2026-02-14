<template>
  <el-result icon="warning" title="404" sub-title="页面不存在">
    <template #extra>
      <el-button type="primary">
        <router-link to="/">返回首页</router-link>
      </el-button>
    </template>
  </el-result>
</template>

<script setup></script>

<style scoped>
.el-result {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}
</style>
