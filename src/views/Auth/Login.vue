<template>
    <div class="mt-5 flex items-center justify-center p-4">
        <div class="w-full max-w-md">
            <h1 class="text-2xl font-bold text-center mb-8">Login</h1>
            <form @submit.prevent="handleLogin" method="POST" class="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
                <div class="mb-4">
                    <label class="block text-gray-700 text-sm font-bold mb-2" for="username">
                        Username
                    </label>
                    <input 
                        v-model="loginForm.username"
                        class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" 
                        id="username" 
                        type="text" 
                        placeholder="Username">
                </div>
                <div class="mb-6">
                    <label class="block text-gray-700 text-sm font-bold mb-2" for="password">
                        Password
                    </label>
                    <input 
                        v-model="loginForm.password"
                        class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" 
                        id="password" 
                        type="password" 
                        placeholder="Password">
                </div>
                <div class="flex items-center justify-between">
                    <button 
                        class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full" 
                        type="submit">
                        Login 
                        <span v-if="isLoading" class="loading loading-spinner loading-sm"></span>
                    </button>
                </div>
            </form>
            <p class="text-center text-gray-500 text-xs">
                Anda belum join? Silakan <router-link to="/auth/register" class="text-blue-500 hover:text-blue-800">register</router-link>
            </p>
        </div>
    </div>
    
</template>

<script>
import { ref } from 'vue';
import axiosApi from '../../utils';
import { setToken, setUserData } from '../../utils/auth';

export default {
    name: "Login",
    data() {
        return {
            loginForm: {
                username: '',
                password: ''
            },
            isLoading: ref(false)
        }
    },
    methods: {
        clearFormValue() {
            this.loginForm.username = '';
            this.loginForm.password = '';
        },
        handleLogin() {
            this.isLoading = true
            const data = {
                username: this.loginForm.username,
                password: this.loginForm.password
            }
            axiosApi.post("/auth/login", data)
            .then((response) => {
                this.isLoading = false
                const userData = {
                    user_uuid: response.data.data.user_uuid,
                    user_email: response.data.data.user_email,
                    user_username: response.data.data.user_username,
                    user_role: response.data.data.user_role
                }
                setToken(response.data.data.user_token)
                setUserData(userData)
                this.clearFormValue()
                if(userData.user_role == "admin") {
                    this.$router.push({ path: '/admin/dashboard' })
                } else {
                    this.$router.push({ path: '/user/home' })
                }
            })
            .catch((error) => {
                console.error(error)
                this.clearFormValue()
            })
        }
    }
}
</script>

<style>
    .responsive-login {
        width: 25%;
    }
</style>