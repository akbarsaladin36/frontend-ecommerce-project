<template>
    <div>
        <div class="grid grid-cols-[auto_1fr] min-h-screen">
            <!-- Kolom 1 -->
            <div class="p-4 w-64 border-r-1 border-gray-300">
                <Sidebar :activePage="activePage"/>
            </div>
            <!-- Kolom 2 -->
            <div class="p-4 ml-10">
                <router-view></router-view>
            </div>
        </div>
    </div>
</template>

<script>
// import Navbar from '../../components/Navbar/Navbar.vue';
import Sidebar from '../../components/Sidebar/Sidebar.vue';
export default {
    name: 'MainAdmin',
    components: {
        Sidebar
    },
    data() {
        return {
            activePage: ''
        }
    }
}
</script>