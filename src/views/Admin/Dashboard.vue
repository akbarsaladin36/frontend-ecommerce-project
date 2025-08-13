<template>
    <div>
        <div class="mt-5">
            <h2 class="text-3xl font-bold text-gray-900">Dashboard</h2>
        </div>

        <div class="grid grid-cols-4 mt-8">
            <div class="border w-80 rounded-md">
                <div class="text-center mt-5">
                    <h3 class="text-2xl font-bold">
                        Users
                    </h3>
                </div>
            </div>
            <div class="border w-80 rounded-md">
                <div class="text-center mt-5">
                    <h3 class="text-2xl font-bold">
                        Products
                    </h3>
                </div>
            </div>
            <div class="border w-80 rounded-md">
                <div class="text-center mt-5">
                    <h3 class="text-2xl font-bold">
                        Carts
                    </h3>
                </div>
            </div>
            <div class="border w-80 rounded-md">
                <div class="text-center mt-5">
                    <h3 class="text-2xl font-bold">
                        Invoices
                    </h3>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { getToken, getUserData } from '../../utils/auth';

export default {
    name: 'Dashboard',
    data() {
        return {
            activePage: 'dashboard'
        }
    },
    mounted() {
        this.$parent.activePage = this.activePage
    }
}
</script>