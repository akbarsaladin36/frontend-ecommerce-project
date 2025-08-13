<template>
    <div>
        Homepage
    </div>
</template>

<script>
    import Navbar from '../components/Navbar/Navbar.vue';
    export default {
        name: "Index",
        components: {
            Navbar
        }
    }
</script>

<style>
    .text-justify {
        text-align: justify;
    }
    .hero-section {
        background: linear-gradient(135deg, #0d6efd 0%, #0b5ed7 100%);
    }
    .feature-icon {
        width: 60px;
        height: 60px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .product-card {
        transition: transform 0.3s ease;
    }
    
    .product-card:hover {
        transform: translateY(-5px);
    }
    
    .product-card .card-img-top {
        height: 200px;
        object-fit: cover;
    }
    
    .homepage {
        overflow-x: hidden;
    }
</style>