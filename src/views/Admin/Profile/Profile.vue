<template>
    <div>
        <div class="mt-5">
            <h2 class="text-3xl font-bold text-gray-900">Profile</h2>
        </div>

        <div class="grid grid-cols-2 gap-6 mt-5">
            <div>
                <div class="border border-gray-300 p-5 rounded-md">
                    <h5 class="text-1xl font-bold text-gray-900 mb-6 underline">Detail Information</h5>
                    <form @submit.prevent="handleUpdateProfile">
                        <div class="flex flex-col gap-2 mb-6">
                            <label for="first_name">First Name</label>
                            <InputText type="text" name="first_name" v-model="updateProfile.first_name" class="flex-auto" autocomplete="off" />
                        </div>
                        <div class="flex flex-col gap-2 mb-6">
                            <label for="last_name">Last Name</label>
                            <InputText type="text" name="last_name" v-model="updateProfile.last_name" class="flex-auto" autocomplete="off" />
                        </div>
                        <div class="flex flex-col gap-2 mb-6">
                            <label for="phone_number">Phone Number</label>
                            <InputText type="text" name="phone_number" v-model="updateProfile.phone_number" class="flex-auto" autocomplete="off" />
                        </div>
                        <div class="flex flex-col gap-2 mb-6">
                            <label for="address">Address</label>
                            <Textarea rows="5" cols="65" name="address" v-model="updateProfile.address"></Textarea>
                        </div>
                        <Button type="submit" label="Update Profile" class="w-full mt-5" :loading="isUpdateProfileLoading"></Button>
                    </form>
                </div>
            </div>
            <div>
                <div class="border border-gray-300 p-5 rounded-md">
                    <h5 class="text-1xl font-bold text-gray-900 mb-6 underline">Balance Transaction Information</h5>
                    <form @submit.prevent="handleUpdateProfileBalanceTransaction">
                        <div class="flex flex-col gap-2 mb-6">
                            <label for="current_balance_transaction">Current Balance Transaction</label>
                            <InputText type="text" name="current_balance_transaction" v-model="updateBalanceTransaction.current_balance_transaction" class="flex-auto" autocomplete="off" disabled/>
                        </div>
                        <div class="flex flex-col gap-2 mb-6">
                            <label for="new_balance_transaction">New Balance Transaction</label>
                            <InputText type="text" name="new_balance_transaction" v-model="updateBalanceTransaction.new_balance_transaction" class="flex-auto" autocomplete="off" />
                        </div>
                        <Button type="submit" label="Update Balance" class="w-full" :loading="isUpdateProfileBalanceTransaction"></Button>
                    </form>
                    <h5 class="text-1xl font-bold text-gray-900 mb-6 mt-8 underline">Reset Password</h5>
                    <form @submit.prevent="">
                        <div class="flex flex-col gap-2 mb-6">
                            <label for="current_password">Current Password</label>
                            <InputText type="text" name="current_password" class="flex-auto" autocomplete="off"/>
                        </div>
                        <div class="flex flex-col gap-2 mb-6">
                            <label for="new_password">New Password</label>
                            <InputText type="text" name="new_password" class="flex-auto" autocomplete="off" />
                        </div>
                        <Button type="submit" label="Reset Password" class="w-full" :loading="isUpdateProfilePassword"></Button>
                    </form>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'
import Textarea from 'primevue/textarea'
import axiosApi from '../../../utils'
import { formatIDR } from '../../../utils/helper'
export default {
    name: 'Profile',
    components: {
        Button,
        InputText,
        Textarea
    },
    data() {
        return {
            activePage: 'profile',
            updateProfile: {
                first_name: '',
                last_name: '',
                address: '',
                phone_number: ''
            },
            updateProfilePassword: {
                current_password: '',
                new_password: '',
                confirm_password: ''
            },
            updateBalanceTransaction: {
                current_balance_transaction: '',
                new_balance_transaction: '',
            },
            isUpdateProfileLoading: false,
            isUpdateProfileBalanceTransaction: false,
            isUpdateProfilePassword: false,
        }
    },
    methods: {
        formatIDR,
        showProfileUser() {
            axiosApi.get("/admin/profile")
            .then((response) => {
                this.updateProfile = {
                    first_name: response.data.data.user_first_name,
                    last_name: response.data.data.user_last_name,
                    address: response.data.data.user_address,
                    phone_number: response.data.data.user_phone_number
                }
                this.updateBalanceTransaction = {
                    current_balance_transaction: formatIDR(response.data.data.user_balance_transaction_amount)
                }
            })
            .catch((error) => {
                this.$toast.add({ severity: 'error', summary: 'Gagal!', detail: error.response.data.message, life: 3000 });
            })
        },
        handleUpdateProfile() {
            this.isUpdateProfileLoading = true
            const data = {
                first_name: this.updateProfile.first_name,
                last_name: this.updateProfile.last_name,
                address: this.updateProfile.address,
                phone_number: this.updateProfile.phone_number
            }
            axiosApi.patch("/admin/profile", data)
            .then((response) => {
                this.isUpdateProfileLoading = false
                this.$toast.add({ severity: 'success', summary: 'Sukses!', detail: response.data.message, life: 3000 });
                this.showProfileUser()
            })
            .catch((error) => {
                this.$toast.add({ severity: 'error', summary: 'Gagal!', detail: error.response.data.message, life: 3000 });
            })
        },
        handleUpdateProfileBalanceTransaction() {
            this.isUpdateProfileBalanceTransaction = true
            const data = {
                balance_transaction: this.updateBalanceTransaction.new_balance_transaction
            }
            axiosApi.patch("/admin/profile/update-balance-transaction", data)
            .then((response) => {
                this.isUpdateProfileBalanceTransaction = false
                this.$toast.add({ severity: 'success', summary: 'Sukses!', detail: response.data.message, life: 3000 });
                this.showProfileUser()
            })
            .catch((error) => {
                this.$toast.add({ severity: 'error', summary: 'Gagal!', detail: error.response.data.message, life: 3000 });
            })
        }
    },
    created() {
        this.showProfileUser()
    },
    mounted() {
        this.$parent.activePage = this.activePage
    }
}
</script>