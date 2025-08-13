<template>
    <div class="mt-5">
        <h2 class="text-3xl font-bold text-gray-900">Users</h2>
        <div class="mt-5">
            <DataTable :value="filteredUsers" showGridlines :paginator="true" :rows="5" class="">
                <div class="mb-5 flex justify-between">
                    <InputText v-model="searchKeyword" placeholder="Keyword search.." aria-label="Keyword search.." class="border rounded py-1"/>
                    <Button label="New User" severity="info" @click.prevent="showCreateModal()"></Button>
                </div>
                <Column field="no" header="No" :rowNumber="true"></Column>
                <Column field="user_email" header="Email"></Column>
                <Column header="Nama Lengkap">
                    <template #body="slotProps">
                        {{ slotProps.data.user_first_name }} {{ slotProps.data.user_last_name }}
                    </template>
                </Column>
                <Column header="Status">
                    <template #body="{ data }">
                        {{ data.user_status_cd == "active" ? "Aktif" : "Non-Aktif" }}
                    </template>
                </Column>
                <Column header="Role">
                    <template #body="{ data }">
                        {{ data.user_role == "admin" ? "Admin" : "User" }}
                    </template>
                </Column>
                <Column header="Action">
                    <template #body="slotProps">
                        <div>
                            <ButtonGroup>
                                <Button label="Edit" severity="success" icon="pi pi-pencil" @click.prevent="showEditModal(slotProps.data.user_username)"></Button>
                                <Button label="Process" severity="secondary" icon="pi pi-cog" @click.prevent="showEditStatusModal(slotProps.data.user_username)"></Button>
                                <Button label="Delete" severity="danger" icon="pi pi-trash" @click.prevent="handleDeleteUser(slotProps.data.user_username)"></Button>
                            </ButtonGroup>
                        </div>
                    </template>
                </Column>
            </DataTable>
        </div>

        <!-- Create User Modal -->
        <Dialog v-model:visible="createModalVisible" modal header="Create User" :style="{ width: '90rem' }">
            <form @submit.prevent="handleCreateUser" method="post">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div class="space-y-4">
                        <div class="flex items-center gap-4 mb-6">
                            <label for="username" class="w-24">Username</label>
                            <InputText type="text" name="username" v-model="createUserForm.username" class="flex-auto" autocomplete="off" />
                        </div>
                        <div class="flex items-center gap-4 mb-6">
                            <label for="password" class="w-24">Password</label>
                            <InputText type="password" name="password" v-model="createUserForm.password" class="flex-auto" autocomplete="off" />
                        </div>
                        <div class="flex items-center gap-4 mb-6">
                            <label for="confirmPassword" class="w-24">Confirm Password</label>
                            <InputText type="password" name="confirmPassword" v-model="createUserForm.confirmPassword" class="flex-auto" autocomplete="off" />
                        </div>
                        <div class="flex items-center gap-4 mb-6">
                            <label for="address" class="w-24">Address</label>
                            <Textarea rows="5" cols="65" name="address" v-model="createUserForm.address" />
                        </div>
                    </div>
                    <div class="space-y-4">
                        <div class="flex items-center gap-4 mb-6">
                            <label for="email" class="w-24">Email</label>
                            <InputText type="email" name="email" v-model="createUserForm.email" class="flex-auto" autocomplete="off" />
                        </div>
                        <div class="flex items-center gap-4 mb-6">
                            <label for="first_name" class="w-24">First Name</label>
                            <InputText type="text" name="first_name" v-model="createUserForm.first_name" class="flex-auto" autocomplete="off" />
                        </div>
                        <div class="flex items-center gap-4 mb-6">
                            <label for="last_name" class="w-24">Last Name</label>
                            <InputText type="text" name="last_name" v-model="createUserForm.last_name" class="flex-auto" autocomplete="off" />
                        </div>
                        <div class="flex items-center gap-4 mb-6">
                            <label for="username" class="w-24">Phone Number</label>
                            <InputText type="text" name="phone_number" v-model="createUserForm.phone_number" class="flex-auto" autocomplete="off" />
                        </div>
                    </div>
                </div>
                <div class="flex justify-end gap-2">
                    <Button type="button" label="Cancel" severity="secondary" @click="createModalVisible = false"></Button>
                    <Button type="submit" label="Create" :loading="isLoading"></Button>
                </div>
            </form>
        </Dialog>

        <!-- End of Create User Modal -->

        <!-- Edit User Modal -->
        <Dialog v-model:visible="editModalVisible" modal header="Edit User" :style="{ width: '90rem' }">
            <form @submit.prevent="handleUpdateUser">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div class="space-y-4">
                        <div class="flex items-center gap-4 mb-6">
                            <label for="first_name" class="w-24">First Name</label>
                            <InputText type="text" name="first_name" v-model="editUserForm.first_name" class="flex-auto" autocomplete="off" />
                        </div>
                        <div class="flex items-center gap-4 mb-6">
                            <label for="last_name" class="w-24">Last Name</label>
                            <InputText type="text" name="last_name" v-model="editUserForm.last_name" class="flex-auto" autocomplete="off" />
                        </div>
                        <div class="flex items-center gap-4 mb-6">
                            <label for="username" class="w-24">Phone Number</label>
                            <InputText type="text" name="phone_number" v-model="editUserForm.phone_number" class="flex-auto" autocomplete="off" />
                        </div>
                    </div>
                    <div class="space-y-4">
                        <div class="flex gap-4 mb-6">
                            <label for="address" class="w-24">Address</label>
                            <Textarea rows="5" cols="100"  name="address" v-model="editUserForm.address"/>
                        </div>
                    </div>
                </div>
                <div class="flex justify-end gap-2">
                    <Button type="button" label="Cancel" severity="secondary" @click="editModalVisible = false"></Button>
                    <Button type="submit" label="Update"></Button>
                </div>
            </form>
        </Dialog>
        <!-- End of Edit User Modal -->

        <!-- Edit User Status Modal -->
        <Dialog v-model:visible="editModalStatusVisible" modal header="Edit Status User" :style="{ width: '30rem' }">
            <form @submit.prevent="handleUpdateUserStatus">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div class="space-y-4">
                        <div class="flex items-center gap-4 mb-6">
                            <label for="status_cd" class="w-24">Status</label>
                            <Select v-model="editUserStatusForm.status_cd" name="status_cd" :options="listStatus" optionLabel="name" optionValue="value" placeholder="Pilih Status"></Select>
                        </div>
                    </div>
                </div>
                <div class="flex justify-end gap-2">
                    <Button type="button" label="Cancel" severity="secondary" @click="editModalStatusVisible = false"></Button>
                    <Button type="submit" label="Update" :loading="isLoadingUpdateStatus"></Button>
                </div>
            </form>
        </Dialog>
        <!-- End of Edit User Modal -->

    </div>
</template>

<script>
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import ColumnGroup from 'primevue/columngroup'
import InputText from 'primevue/inputtext'
import Button from 'primevue/button'
import Dialog from 'primevue/dialog'
import { ButtonGroup } from 'primevue'
import Textarea from 'primevue/textarea'
import Select from 'primevue/select'
import axiosApi from "../../../utils"
export default {
    name: 'Users',
    components: {
        DataTable,
        Column,
        ColumnGroup,
        InputText,
        Button,
        Dialog,
        ButtonGroup,
        Textarea,
        Select
    },
    data() {
        return {
            users: [],
            searchKeyword: '',
            createModalVisible: false,
            editModalVisible: false,
            editModalStatusVisible: false,
            usernameParams: '',
            createUserForm: {
                username: '',
                password: '',
                confirmPassword: '',
                email: '',
                first_name: '',
                last_name: '',
                address: '',
                phone_number: ''
            },
            editUserForm: {
                username: '',
                first_name: '',
                last_name: '',
                address: '',
                phone_number: ''
            },
            editUserStatusForm: {
                username: '',
                status_cd: ''
            },
            listStatus : [
                { name: 'Aktif', value: 'active' },
                { name: 'Non Aktif', value: 'non-active'},
            ],
            isLoading: false,
            isLoadingUpdateStatus: false,
        }
    },
    methods: {
        getUsers() {
            axiosApi.get("/admin/users")
            .then((response) => {
                // console.log(response)
                this.users = response.data.data.map((item, i) => ({
                    ...item,
                    no: i + 1
                }))
            })
        },
        showCreateModal() {
            this.createModalVisible = true
        },  
        showEditModal(id) {
            this.editModalVisible = true
            axiosApi.get("/admin/users/detail-user/" + id)
            .then((response) => {
                this.editUserForm = {
                    username : response.data.data.user_username,
                    first_name: response.data.data.user_first_name,
                    last_name: response.data.data.user_last_name,
                    address: response.data.data.user_address,
                    phone_number: response.data.data.user_phone_number,
                }
            })
        },
        showEditStatusModal(id) {
            this.editModalStatusVisible = true
            axiosApi.get("/admin/users/detail-user/" + id)
            .then((response) => {
                this.editUserStatusForm = {
                    username : response.data.data.user_username,
                    status_cd: response.data.data.user_status_cd
                }
            })
        },
        handleCreateUser() {
            this.isLoading = true
            const data = {
                username: this.createUserForm.username,
                password: this.createUserForm.password,
                email: this.createUserForm.email,
                first_name: this.createUserForm.first_name,
                last_name: this.createUserForm.last_name,
                address: this.createUserForm.address,
                phone_number: this.createUserForm.phone_number
            }
            axiosApi.post("/admin/users", data)
            .then((response) => {
                this.isLoading = false
                this.createModalVisible = false
                this.$toast.add({ severity: 'success', summary: 'Sukses!', detail: 'A new user is succesfully created!', life: 3000 });
                this.getUsers()
                // this.$router.push({ path: "/admin/users" })
            })
            .catch((error) => {
                console.error(error)
            })
        },
        handleUpdateUser() {
            const username = this.editUserForm.username
            const data = {
                first_name: this.editUserForm.first_name,
                last_name: this.editUserForm.last_name,
                address: this.editUserForm.address,
                phone_number: this.editUserForm.phone_number,
            }
            axiosApi.patch("/admin/users/detail-user/" + username, data)
            .then((response) => {
                this.editModalVisible = false
                this.getUsers()
            })
            .catch((error) => {
                console.error(error)
            })
        },
        handleUpdateUserStatus() {
            this.isLoadingUpdateStatus = true
            const username = this.editUserStatusForm.username
            const data = {
                status_cd: this.editUserStatusForm.status_cd
            }
            axiosApi.patch("/admin/users/detail-user/status-user/" + username, data)
            .then((response) => {
                this.isLoadingUpdateStatus = false
                this.editModalStatusVisible = false
                this.getUsers()
            })
            .catch((error) => {
                console.error(error)
            })
        },
        handleDeleteUser(username) {
            axiosApi.delete("/admin/users/detail-user/" + username)
            .then((response) => {
                this.getUsers()
            })
            .catch((error) => {
                console.error(error)
            })
        }
    },
    created() {
        this.getUsers()
    },
    computed: {
        filteredUsers() {
            if (!this.searchKeyword) return this.users
            const keyword = this.searchKeyword.toLowerCase()
            return this.users.filter(user => {
                return (
                    (user.user_email && user.user_email.toLowerCase().includes(keyword)) ||
                    (user.user_first_name && user.user_first_name.toLowerCase().includes(keyword)) ||
                    (user.user_last_name && user.user_last_name.toLowerCase().includes(keyword)) 
                )
            });
        }
    },
}
</script>