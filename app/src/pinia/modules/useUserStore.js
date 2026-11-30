import { defineStore } from 'pinia'

export default defineStore('user', {
  state: () => ({
    id: '',
    username: '',
    nickname: '',
    avatar: '',
    token: '',
  }),
  actions: {
    initUser(data) {
      if (data) {
        console.log(data)
        this.$patch(data)
      }
    },
    clearUser() {
      this.$reset()
    },
  },
  persist: {
    enabled: true,
  },
})
