import { createRouter, createWebHistory } from "vue-router";
import Index from "../views/Index.vue";
import Login from "../views/Auth/Login.vue";
import Register from "../views/Auth/Register.vue";
import { getToken, getUserData, removeToken, removeUserData } from "../utils/auth";
import MainAuth from "../views/Auth/MainAuth.vue";

import MainUser from "../views/User/MainUser.vue";
import Home from "../views/User/Home.vue";
import UserProfile from "../views/User/Profile/Profile.vue"
import Product from "../views/User/Product/Product.vue";

import MainAdmin from "../views/Admin/MainAdmin.vue";
import Dashboard from "../views/Admin/Dashboard.vue";
import Users from "../views/Admin/Users/Users.vue";
import Products from "../views/Admin/Products/Products.vue";
import Carts from "../views/Admin/Carts/Carts.vue";
import Invoices from "../views/Admin/Invoices/Invoices.vue";
import AdminProfile from "../views/Admin/Profile/Profile.vue";




const routes = [
    {
        path: "/",
        name : "Index",
        component: Index
    },
    {
        path: "/auth",
        name: "MainAuth",
        component: MainAuth,
        children: 
        [
            {
                path: "login",
                name: "Login",
                component: Login
            },
            {
                path: "register",
                name: "Register",
                component: Register
            }
        ]
    },
    {
        path: "/user",
        name: "MainUser",
        component: MainUser,
        meta: { requireAuth: true, roles: 'user' },
        children: 
        [
            {
                path: "home",
                name: "Home",
                component: Home,
                meta: { requireAuth: true, roles: 'user' },
            },
            {
                path: "profile",
                name: "UserProfile",
                component: UserProfile,
                meta: { requireAuth: true, roles: 'user' },
            },
            {
                path: "products",
                name: "Product",
                component: Product,
                meta: { requireAuth: true, roles: 'user' },
            }
        ]
    },
    {
        path: "/admin",
        name: "MainAdmin",
        component: MainAdmin,
        meta: { requireAuth: true, roles: 'admin' },
        children: 
        [
            {
                path: "dashboard",
                name: "Dashboard",
                component: Dashboard,
                meta: { requireAuth: true, roles: 'admin' },
            },
            {
                path: "profile",
                name: "Profile",
                component: AdminProfile,
                meta: { requireAuth: true, roles: 'admin' },
            },
            {
                path: "users",
                name: "Users",
                component: Users,
                meta: { requireAuth: true, roles: 'admin' },
            },
            {
                path: "products",
                name: "Products",
                component: Products,
                meta: { requireAuth: true, roles: 'admin' },
            },
            {
                path: "carts",
                name: "Carts",
                component: Carts,
                meta: { requireAuth: true, roles: 'admin' },
            },
            {
                path: "invoices",
                name: "Invoices",
                component: Invoices,
                meta: { requireAuth: true, roles: 'admin' },
            }
        ]
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

router.beforeEach(async (to, from) => {
  const token = getToken()
  const userData = getUserData()

  if (to.meta.requireAuth && !token) {
    return { name: 'Login' } 
  }

  if(to.meta.requireAuth && userData?.user_role != to.meta.roles) {
    removeToken()
    removeUserData()
    return { name: 'Login' }
  }

  return true;
});

export default router