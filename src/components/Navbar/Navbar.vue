<template>
    <div>
        <div class="navbar bg-base-100 shadow-sm">
            <div class="flex-1">
                <router-link to="/" class="btn btn-ghost text-xl">Ecommerce</router-link>
            </div>
            <div class="flex-none" v-if="userData?.user_role === 'user'">
                <ul class="menu menu-horizontal px-1">
                    <li><router-link to="#">Profile</router-link ></li>
                    <li><a href="javascript:void" @click.prevent="handleLogout">Logout</a></li>
                </ul>
            </div>
            <div class="flex-none" v-else-if="userData?.user_role === 'admin'">
                <ul class="menu menu-horizontal px-1">
                    <li><router-link to="/admin/profile">Profile</router-link ></li>
                    <li><a href="javascript:void" @click.prevent="handleLogout">Logout</a></li>
                </ul>
            </div>
            <div class="flex-none" v-else>
                <ul class="menu menu-horizontal px-1">
                    <li><router-link to="/auth/login">Login</router-link ></li>
                </ul>
            </div>
        </div>
    </div>
</template>

<script>
import { Avatar, Badge, InputText } from 'primevue';
import { getUserData, removeToken, removeUserData } from '../../utils/auth';
import Menubar from 'primevue/menubar';
export default {
    name: 'Navbar',
    components: {
        Menubar,
        Avatar, 
        Badge, 
        InputText
    },
    data() {
        return {
            userData: getUserData() || {}
        }
    },  
    methods: {
        handleLogout() {
            removeToken()
            removeUserData()
            this.userData = {}
            this.$router.push('/auth/login')
        }
    },
    watch: {
        $route() {
            this.userData = getUserData() || {}
        }
    }
}
</script>