<template>
    <!-- <Navbar :userData="userData"/> -->
    <div class="mt-5">
        <router-view></router-view>
    </div>
</template>

<script>
import Navbar from '../../components/Navbar/Navbar.vue';
import { getToken } from '../../utils/auth';
export default {
    name: 'MainAuth',
    components: {
        Navbar
    },
    data() {
        return {
            userData: getToken()
        }
    },
    
}
</script>