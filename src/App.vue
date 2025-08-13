<template>
  <div id="app">
    <Navbar/>
    <Toast/>
    <router-view></router-view>
  </div>
</template>

<script>
import Toast from 'primevue/toast';
import Navbar from './components/Navbar/Navbar.vue';
export default {
    components: {
        Navbar,
        Toast
    }
}
</script>