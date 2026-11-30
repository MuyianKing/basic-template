<script setup>
import { BASE_URL } from '@app'
import avatar from '@img/user/avatar.png'
import { logout } from '@server/user'

// 用户名下拉菜单选择事件
const router = useRouter()
const user = useUserStore()

// 头像相对路径补接口根地址，与个人中心保持一致
const avatarUrl = computed(() => {
  const url = user.avatar
  if (!url) {
    return avatar
  }
  return url.startsWith('http') ? url : BASE_URL + url
})

function handleDown(command) {
  if (command === 'loginout') {
    logout()
  } else if (command === 'user') {
    router.push('/user/profile')
  }
}
</script>

<template>
  <el-dropdown class="user-name" trigger="click" @command="handleDown">
    <div class="el-dropdown-link inline-flex items-center cursor-pointer">
      <el-avatar :src="avatarUrl" />
      <div class="ml-2">
        <span>{{ user.nickname || user.username }}</span>
      </div>
    </div>
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item command="user">个人中心</el-dropdown-item>
        <el-dropdown-item command="loginout" divided>退出登录</el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<style scoped>
.el-dropdown-link {
  cursor: pointer;
}

.el-dropdown-menu__item {
  text-align: center;
}
</style>
