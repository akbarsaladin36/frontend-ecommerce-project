<template>
    <div class="mt-5 flex items-center justify-center p-4">
        <div class="w-full max-w-md">
            <h1 class="text-2xl font-bold text-center mb-8">Register</h1>
            <form @submit.prevent="handleRegister" method="POST" class="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
                <div class="mb-4">
                    <label class="block text-gray-700 text-sm font-bold mb-2" for="username">
                        Username
                    </label>
                    <input 
                        v-model="registerForm.username"
                        class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" 
                        id="username" 
                        type="text" 
                        placeholder="Username">
                </div>
                <div class="mb-4">
                    <label class="block text-gray-700 text-sm font-bold mb-2" for="email">
                        E-mail
                    </label>
                    <input 
                        v-model="registerForm.email"
                        class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" 
                        id="email" 
                        type="email" 
                        placeholder="E-mail">
                </div>
                <div class="mb-6">
                    <label class="block text-gray-700 text-sm font-bold mb-2" for="password">
                        Password
                    </label>
                    <input 
                        v-model="registerForm.password"
                        class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" 
                        id="password" 
                        type="password" 
                        placeholder="Password">
                </div>
                <div class="flex items-center justify-between">
                    <button 
                        class="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full" 
                        type="submit">
                        Register 
                        <span v-if="isLoading" class="spinner-border spinner-border-sm ml-2"></span>
                    </button>
                </div>
            </form>
            <p class="text-center text-gray-500 text-xs">
                Anda sudah join? Silakan <router-link to="/auth/login" class="text-blue-500 hover:text-blue-800">login</router-link>
            </p>
        </div>
    </div>
</template>

<script>
import { ref } from 'vue';
import axiosApi from '../../utils';
import { push } from 'notivue';

export default {
    name: "Register",
    data() {
        return {
            registerForm: {
                username: '',
                email: '',
                password: ''
            },
            isLoading: ref(false)
        }
    },
    methods: {
        clearFormValue() {
            this.registerForm.username = '';
            this.registerForm.email = '';
            this.registerForm.password = '';
        },
        handleRegister() {
            this.isLoading = true
            const data = {
                username: this.registerForm.username,
                email: this.registerForm.email,
                password: this.registerForm.password
            }
            axiosApi.post("/auth/register", data)
            .then((response) => {
                this.isLoading = false
                this.clearFormValue()
                push.success({
                    title: 'Message sent',
                    message: 'Your message has been successfully sent.'
                })
                this.$router.push({ path: '/auth/login' })
            })
            .catch((error) => {
                console.error(error)
                this.clearFormValue()
            })
        }
    }
}
</script>