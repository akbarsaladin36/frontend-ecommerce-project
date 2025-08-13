<template>
    <div>
        <div class="mt-5">
            <h2 class="text-3xl font-bold text-gray-900">Carts</h2>
        </div>
        <div class="mt-5">
            <!-- <Toast/> -->
            <DataTable :value="filteredCarts" showGridlines :paginator="true" :rows="5" class="">
                <div class="mb-5 flex justify-between">
                    <InputText v-model="searchKeyword" placeholder="Keyword search.." aria-label="Keyword search.." class="border rounded py-1"/>
                    <Button label="New Carts" severity="info" @click.prevent="showCreateCartModal"></Button>
                </div>
                <Column field="no" header="No" :rowNumber="true"></Column>
                <Column field="product_code" header="Kode Produk">
                    <template #body="slotProps">
                        {{ slotProps.data.cart.product_code }}
                    </template>
                </Column>
                <Column field="product_name" header="Nama Produk"></Column>
                <Column header="Jumlah Yang Dibayar">
                    <template #body="slotProps">
                        {{ formatIDR(slotProps.data.cart.cart_price) }}
                    </template>
                </Column>
                <Column header="Quantity">
                    <template #body="slotProps">
                        {{ slotProps.data.cart.cart_quantity }}
                    </template>
                </Column>
                <Column header="Status">
                    <template #body="{ data }">
                        {{ data.cart.cart_status_cd == "paid" ? "Sudah Dibayar" : "Pending" }}
                    </template>
                </Column>
                <Column header="Action">
                    <template #body="slotProps">
                        <div>
                            <ButtonGroup>
                                <Button label="Edit" severity="success" icon="pi pi-pencil" @click.prevent="showUpdateCartModal(slotProps.data.cart.cart_code)" ></Button>
                                <Button label="Delete" severity="danger" icon="pi pi-trash" @click.prevent="handleDeleteCart(slotProps.data.cart.cart_code)"></Button>
                            </ButtonGroup>
                        </div>
                    </template>
                </Column>
                    <template #empty>
                        <div class="text-center">
                            <p class="mt-2 text-gray-600">Tidak ada data cart yang tersedia</p>
                        </div>
                 </template>
            </DataTable>
        </div>

        <!-- Create Cart Modal -->
        <Dialog v-model:visible="createCartsModalVisible" modal header="Create Cart" :style="{ width: '50rem' }">
            <form @submit.prevent="handleCreateCart">
                <div>
                    <div class="flex flex-col gap-2 mb-6">
                        <label for="product_code">Product</label>
                        <Select v-model="createCartsForm.product_code" name="product_code" :options="listProducts" optionLabel="name" optionValue="value" placeholder="Choose Product"></Select>
                    </div>
                    <div class="flex flex-col gap-2 mb-6">
                        <label for="cart_quantity">Cart Quantity</label>
                        <InputText type="text" name="cart_quantity" v-model="createCartsForm.cart_quantity" class="flex-auto" autocomplete="off" />
                    </div>
                    <div class="flex flex-col gap-2 mb-6">
                        <label for="cart_description">Cart Description</label>
                        <Textarea rows="5" cols="65" name="cart_description" v-model="createCartsForm.cart_description"></Textarea>
                    </div>
                </div>
                <div class="flex justify-end gap-2">
                    <Button type="button" label="Cancel" severity="secondary" @click="createCartsModalVisible = false"></Button>
                    <Button type="submit" label="Create" :loading="isCreateCartsLoading"></Button>
                </div>
            </form>
        </Dialog>
        <!-- End of Create Cart Modal -->

        <!-- Edit Cart Modal -->
        <Dialog v-model:visible="updateCartsModalVisible" modal header="Edit Cart" :style="{ width: '50rem' }">
            <form @submit.prevent="handleUpdateCart">
                <div>
                    <div class="flex flex-col gap-2 mb-6">
                        <label for="product_code">Product</label>
                        <Select v-model="updateCartsForm.product_code" name="product_code" :options="listProducts" optionLabel="name" optionValue="value" placeholder="Choose Product"></Select>
                    </div>
                    <div class="flex flex-col gap-2 mb-6">
                        <label for="cart_quantity">Cart Quantity</label>
                        <InputText type="text" name="cart_quantity" v-model="updateCartsForm.cart_quantity" class="flex-auto" autocomplete="off" />
                    </div>
                    <div class="flex flex-col gap-2 mb-6">
                        <label for="cart_description">Cart Description</label>
                        <Textarea rows="5" cols="65" name="cart_description" v-model="updateCartsForm.cart_description"></Textarea>
                    </div>
                </div>
                <div class="flex justify-end gap-2">
                    <Button type="button" label="Cancel" severity="secondary" @click="updateCartsModalVisible = false"></Button>
                    <Button type="submit" label="Update" :loading="isUpdateCartsLoading"></Button>
                </div>
            </form>
        </Dialog>
        <!-- End of Edit Cart Modal -->


    </div>
</template>
<script>
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Button from 'primevue/button'
import Dialog from 'primevue/dialog'
import ColumnGroup from 'primevue/columngroup'
import InputText from 'primevue/inputtext'
import { ButtonGroup } from 'primevue'
import Textarea from 'primevue/textarea'
import Select from 'primevue/select'
import axiosApi from '../../../utils'
import { formatIDR } from '../../../utils/helper'
export default {
    name: "Carts",
    components: {
        DataTable,
        Column,
        Button,
        Dialog,
        ColumnGroup,
        InputText,
        ButtonGroup,
        Textarea,
        Select
    },
    data() {
        return {
            searchKeyword: '',
            carts: [],
            listProducts: [],
            createCartsForm: {
                product_code: '',
                cart_description: '',
                cart_quantity: 0
            },
            updateCartsForm: {
                cart_code: '',
                product_code: '',
                cart_description: '',
                cart_quantity: 0
            },
            createCartsModalVisible: false,
            updateCartsModalVisible: false,
            isCreateCartsLoading: false,
            isUpdateCartsLoading: false
        }
    },
    methods: {
        formatIDR,
        getAllCarts() {
            axiosApi.get("/admin/carts")
            .then((response) => {
                console.log(response.data.data)
                this.carts = response.data.data.map((item, i) => ({
                    ...item,
                    no: i + 1
                }))
            })
            .catch((error) => {
                console.error(error.message)
            })
        },
        showCreateCartModal() {
            this.createCartsModalVisible = true
            axiosApi.get("/admin/products")
            .then((response) => {
                this.listProducts = response.data.data.map((item, i) => ({
                    name: item.product_name,
                    value: item.product_code
                }))
            })
            .catch((error) => {
                console.error(error.message)
            })
        },
        handleCreateCart() {
            this.isCreateCartsLoading = true
            const data = {
                product_code: this.createCartsForm.product_code,
                cart_description: this.createCartsForm.cart_description,
                cart_quantity: this.createCartsForm.cart_quantity
            }
            axiosApi.post("/admin/carts", data)
            .then((response) => {
                this.isCreateCartsLoading = false
                this.createCartsModalVisible = false
                this.$toast.add({ severity: 'success', summary: 'Sukses!', detail: 'A cart is succesfully created!', life: 3000 });
                this.getAllCarts()
            })
            .catch((error) => {
                console.error(error.message)
            })
        },
        showUpdateCartModal(id) {
            // console.log(id)
            this.updateCartsModalVisible = true
            axiosApi.get("/admin/products")
            .then((response) => {
                this.listProducts = response.data.data.map((item, i) => ({
                    name: item.product_name,
                    value: item.product_code
                }))
            })
            axiosApi.get("/admin/carts/detail-cart/" + id)
            .then((response) => {
                // console.log(this.listProducts)
                this.updateCartsForm = {
                    cart_code: response.data.data.cart_code,
                    product_code: response.data.data.product_code,
                    cart_description: response.data.data.cart_description,
                    cart_quantity: response.data.data.cart_quantity
                }
            })
            .catch((error) => {
                console.error(error.message)
            })
        },
        handleUpdateCart() {
            this.isUpdateCartsLoading = true
            const cartCode = this.updateCartsForm.cart_code
            const data = {
                product_code: this.updateCartsForm.product_code,
                cart_description: this.updateCartsForm.cart_description,
                cart_quantity: this.updateCartsForm.cart_quantity
            }
            axiosApi.patch("/admin/carts/detail-cart/" + cartCode, data)
            .then((response) => {
                this.isUpdateCartsLoading = false
                this.updateCartsModalVisible = false
                this.$toast.add({ severity: 'success', summary: 'Sukses!', detail: 'A cart data is succesfully updated!', life: 3000 });
                this.getAllCarts()
            })
            .catch((error) => {
                console.error(error.message)
            })
        },
        handleDeleteCart(id) {
            axiosApi.delete("/admin/carts/detail-cart/" + id)
            .then((response) => {
                this.$toast.add({ severity: 'success', summary: 'Sukses!', detail: 'A cart data is succesfully deleted!', life: 3000 });
                this.getAllCarts()
            })
            .catch((error) => {
                console.error(error.message)
            })
        }
    },
    created() {
        this.getAllCarts()
    },
    computed: {
        filteredCarts() {
            if (!this.searchKeyword) return this.carts
            const keyword = this.searchKeyword.toLowerCase()
            return this.carts.filter(cart => {
                return (
                    (cart.cart.product_code && cart.cart.product_code.toLowerCase().includes(keyword)) ||
                    (cart.product_name && cart.product_name.toLowerCase().includes(keyword)) 
                )
            });
        }
    }

}
</script>