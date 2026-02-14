<template>
  <div id="app">
    <!-- 手机注册表单 -->
    <div class="login-container" v-show="!isCameraActive">
      <el-form
        ref="registerForm"
        :model="registerForm"
        :rules="registerRules"
        label-position="left"
        label-width="0px"
        class="login-form"
      >
        <h3 class="title">用户注册</h3>

        <el-form-item prop="nickname">
          <el-input
            v-model="registerForm.nickname"
            placeholder="请输入你的昵称"
          ></el-input>
        </el-form-item>
        <el-form-item prop="userPhone">
          <el-input
            v-model="registerForm.userPhone"
            placeholder="请输入手机号码"
          ></el-input>
        </el-form-item>
        <el-form-item prop="userEmail">
          <el-input
            v-model="registerForm.userEmail"
            type="text"
            placeholder="请输入邮箱账户"
          ></el-input>
        </el-form-item>

        <el-form-item>
          <div class="button-group">
            <el-button
              class="custom-button"
              @click="initCamera('registerRules')"
              >打开摄像头</el-button
            >
            <el-button
              class="custom-button face-button"
              @click="goPasswordLogin"
              >返回登录</el-button
            >
          </div>
        </el-form-item>
      </el-form>
    </div>

    <!-- 人脸注册页 -->
    <div class="face-login-container" v-show="isCameraActive">
      <!--显示视频流-->
      <div class="video-wrapper" v-show="!capturedImage">
        <video ref="video" autoplay></video>
        <canvas ref="canvas" style="display: none"></canvas>
        <div class="tip-text">请正对摄像头，保持光线充足</div>
      </div>
      <!--显示图片  v-show=""-->
      <div class="video-wrapper" v-show="capturedImage">
        <img :src="capturedImage" alt="Captured Face Image" />
        <div class="tip-text">已拍照，确认注册？</div>
      </div>
      <div class="button-group">
        <el-button
          class="custom-button"
          @click="resetVideo"
          v-if="capturedImage"
          >重拍</el-button
        >
        <el-button class="custom-button" @click="capture" v-if="!capturedImage"
          >拍照</el-button
        >
        <el-button class="custom-button face-button" @click="register"
          >注册账号</el-button
        >
      </div>
    </div>
  </div>
</template>

<style scoped></style>
<script setup>
new Vue({
  el: "#app",
  data: {
    isCameraActive: false, //控制div（注册页面，人脸注册）显示的变量，控制摄像头的打开状态
    capturedImage: null, //人脸照片
    loading: false, //状态

    registerForm: {
      //传到后端去的js对象(dto),
      userPhone: "",
      userEmail: "",
      baseImage: "",
      bickname: "",
    },

    registerRules: {
      //校准规则
      userPhone: [
        { required: true, message: "请输入手机号码", trigger: "blur" },
      ],
      nickname: [
        { required: true, message: "请输入你的昵称", trigger: "blur" },
      ],
      userEmail: [
        { required: true, message: "请输入邮箱账号", trigger: "blur" },
      ],
    },
  },
  methods: {
    initCamera() {
      //获取DOM组件中registerForm这个对象的值，valid的值为true
      this.$refs.registerForm.validate((valid) => {
        if (valid) {
          this.loading = true; //打开摄像头的状态检测 true，
          if (this.isCameraActive) return; //如果摄像头为打开状态，就直接结束当前状态（打开摄像头这个操作）
          //如果没有打开摄像头，就打开摄像头，并且设置video格式（视频格式）
          navigator.mediaDevices
            .getUserMedia({ video: true })
            .then((stream) => {
              //打开成功，就写入到stream流中
              this.$refs.video.srcObject = stream; //将视频流存入video.srcObject中
              this.isCameraActive = true; //摄像头状态修改为打开
            })
            .catch((err) => {
              //摄像头打开失败时
              console.error("摄像头访问错误:", err);
              this.$message.error("无法访问摄像头，请允许摄像头权限"); //界面提示信息
            });
        } else {
          //如果检测到输入框没有输入完整信息，就提示
          this.$message.error("请填写完整信息");
        }
      });
    },

    //拍照按钮
    capture() {
      //初始化画布
      const canvas = this.$refs.canvas;
      //初始化视频流
      const video = this.$refs.video;
      //初始化画布的宽度和高度
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      //获取画布的2D视频视频（2d画面）
      const context = canvas.getContext("2d");
      //根据画布的宽度和长度，显示实际图片画面宽度和高度
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      //将视频流转换为BASE64编码
      const userFace = canvas.toDataURL("image/jpeg");
      //将视频流存
      this.capturedImage = userFace;
      //将视频流某一帧存入到js对象中，传到后端服务器
      this.registerForm.baseImage = userFace.split(",")[1];
      //获取srcObject中保存的视频流数据
      const stream = this.$refs.video.srcObject;
      if (stream) {
        //暂停视频流，关闭摄像头
        stream.getTracks().forEach((track) => track.stop());
        this.$refs.video.srcObject = null; //清空
      }
      this.$message.success("拍照成功");
    },

    register() {
      axios({
        method: "POST",
        url: "/api/user/register",
        data: JSON.stringify(this.registerForm),
        headers: { "Content-Type": "application/json" },
      })
        .then((res) => {
          //response自定义变量
          if (res.data.code === 200) {
            this.$message.success(res.data.msg);
            setTimeout(() => {
              window.location.href = "http://127.0.0.1:8080/login";
            }, 1000);
          } else {
            this.$message.error(res.data.msg);
          }
        })
        .catch(() => {
          this.$message.error("服务器错误，请稍后重试！");
        });
    },
    //返回到登录页面
    goPasswordLogin() {
      window.location.href = "http://127.0.0.1:8080/login";
    },

    resetVideo() {
      this.capturedImage = null;
      this.registerForm.baseImage = ""; //js对象
      this.isCameraActive = false;
      this.initCamera();
    },
  },
  beforeDestroy() {
    const stream = this.$refs.video?.srcObject;
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
    }
  },
});
</script>
