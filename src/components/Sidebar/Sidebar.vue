<template>
<div>
    <div>
        <ul class="menu menu-lg w-55"  v-if="userData?.user_role === 'user'">
            <li>
                <router-link to="/user/home" class="mt-3"><i class="bi bi-house"></i> Home</router-link>
            </li>
            <li>
                <router-link to="/user/products" class="mt-3"><i class="bi bi-shop"></i> Products</router-link>
            </li>
            <li>
                <router-link to="#" class="mt-3"><i class="bi bi-cart"></i> Carts</router-link>
            </li>
            <li>
                <router-link to="#" class="mt-3"><i class="bi bi-receipt"></i> Invoices</router-link>
            </li>
            <li>
                <router-link to="/user/profile" class="mt-3"><i class="bi bi-person"></i> Profile</router-link>
            </li>
            <li>
                <a href="javascript:void" @click.prevent="handleLogout" class="mt-3"><i class="bi bi-box-arrow-right"></i> Logout</a>
            </li>
        </ul>
        <ul class="menu menu-lg w-55"  v-else-if="userData?.user_role === 'admin'">
            <li>
                <router-link class="mt-3" to="/admin/dashboard"><i class="bi bi-house"></i> Dashboard</router-link>
            </li>
            <li>
                <router-link class="mt-3" to="/admin/users"><i class="bi bi-people"></i> Users</router-link>
            </li>
            <li>
                <router-link class="mt-3" to="/admin/products"><i class="bi bi-shop"></i> Products</router-link>
            </li>
            <li>
                <router-link class="mt-3" to="/admin/carts"><i class="bi bi-cart"></i> Carts</router-link>
            </li>
            <li>
                <router-link class="mt-3" to="/admin/invoices"><i class="bi bi-receipt"></i> Invoices</router-link>
            </li>
            <li>
                <router-link class="mt-3" to="/admin/profile"><i class="bi bi-person"></i> Profile</router-link>
            </li>
            <li>
                <a href="javascript:void" @click.prevent="handleLogout" class="mt-3"><i class="bi bi-box-arrow-right"></i> Logout</a>
            </li>
        </ul>
    </div>
</div>
</template>

<script>
import { getUserData, removeToken, removeUserData } from '../../utils/auth'

export default {
    name: "Sidebar",
    props: {
        activePage: {
            type: String,
            default: ''
        }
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
