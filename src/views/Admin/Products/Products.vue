<template>
    <div>
        <div class="mt-5">
            <h2 class="text-3xl font-bold text-gray-900">Products</h2>
        </div>
        <div class="mt-5">
            <!-- <Toast/> -->
            <DataTable :value="filteredProducts" showGridlines :paginator="true" :rows="5" class="">
                <div class="mb-5 flex justify-between">
                    <InputText v-model="searchKeyword" placeholder="Keyword search.." aria-label="Keyword search.." class="border rounded py-1"/>
                    <Button label="New Product" severity="info" @click.prevent="showCreateProductModal(true)"></Button>
                </div>
                <Column field="no" header="No" :rowNumber="true"></Column>
                <Column field="product_code" header="Kode Produk"></Column>
                <Column field="product_name" header="Nama Produk"></Column>
                <Column header="Harga Produk">
                    <template #body="slotProps">
                        {{ formatIDR(slotProps.data.product_price) }}
                    </template>
                </Column>
                <Column header="Quantity">
                    <template #body="slotProps">
                        {{ slotProps.data.product_quantity }}
                    </template>
                </Column>
                <Column header="Status">
                    <!-- <template #body="{ data }">
                        {{ data.user_role == "admin" ? "Admin" : "User" }}
                    </template> -->
                    <template #body="{ data }">
                        {{ data.product_status_cd == "active" ? "Aktif" : "Non-Aktif" }}
                    </template>
                </Column>
                <Column header="Action">
                    <template #body="slotProps">
                        <div>
                            <ButtonGroup>
                                <Button label="Edit" severity="success" icon="pi pi-pencil" @click.prevent="showUpdateProductModal(slotProps.data.product_code)" ></Button>
                                <Button label="Delete" severity="danger" icon="pi pi-trash" @click.prevent="handleDeleteProduct(slotProps.data.product_code)"></Button>
                            </ButtonGroup>
                        </div>
                    </template>
                </Column>
            </DataTable>
        </div>
        
        <!-- Create Product Modal -->
        <Dialog v-model:visible="createProductModalVisible" modal header="Create Product" :style="{ width: '50rem' }">
            <form @submit.prevent="handleCreateProduct" method="post">
                <div class="mt-5">
                    <div class="flex items-center gap-4 mb-6">
                        <label for="product_name" class="w-50">Nama Produk</label>
                        <InputText type="text" name="product_name" v-model="createProductForm.product_name" class="flex-auto" autocomplete="off" />
                    </div>
                    <div class="flex items-center gap-4 mb-6">
                        <label for="product_price" class="w-50">Harga Produk</label>
                        <InputText type="text" name="product_price" v-model="createProductForm.product_price" class="flex-auto" autocomplete="off" />
                    </div>
                    <div class="flex items-center gap-4 mb-6">
                        <label for="product_quantity" class="w-50">Kuantitas Produk</label>
                        <InputText type="text" name="product_quantity" v-model="createProductForm.product_quantity" class="flex-auto" autocomplete="off" />
                    </div>
                    <div class="flex items-center gap-4 mb-6">
                        <label for="product_description" class="w-50">Deskripsi Produk</label>
                        <Textarea rows="5" cols="65" name="address" v-model="createProductForm.product_description"></Textarea>
                    </div>
                </div>
                <div class="flex justify-end gap-2">
                    <Button type="button" label="Cancel" severity="secondary" @click.prevent="showCreateProductModal(false)"></Button>
                    <Button type="submit" label="Create" :loading="isCreateProductLoading"></Button>
                </div>
            </form>
        </Dialog>

        <!-- Edit Product Modal -->
        <Dialog v-model:visible="updateProductModalVisible" modal header="Edit Product" :style="{ width: '50rem' }">
            <form @submit.prevent="handleUpdateProduct" method="post">
                <div class="mt-5">
                    <div class="flex items-center gap-4 mb-6">
                        <label for="product_name" class="w-50">Nama Produk</label>
                        <InputText type="text" name="product_name" v-model="updateProductForm.product_name" class="flex-auto" autocomplete="off" />
                    </div>
                    <div class="flex items-center gap-4 mb-6">
                        <label for="product_price" class="w-50">Harga Produk</label>
                        <InputText type="text" name="product_price" v-model="updateProductForm.product_price" class="flex-auto" autocomplete="off" />
                    </div>
                    <div class="flex items-center gap-4 mb-6">
                        <label for="product_quantity" class="w-50">Kuantitas Produk</label>
                        <InputText type="text" name="product_quantity" v-model="updateProductForm.product_quantity" class="flex-auto" autocomplete="off" />
                    </div>
                    <div class="flex items-center gap-4 mb-6">
                        <label for="product_description" class="w-50">Deskripsi Produk</label>
                        <Textarea rows="5" cols="65" name="address" v-model="updateProductForm.product_description"></Textarea>
                    </div>
                </div>
                <div class="flex justify-end gap-2">
                    <Button type="button" label="Cancel" severity="secondary" @click.prevent="updateProductModalVisible = false"></Button>
                    <Button type="submit" label="Update" :loading="isUpdateProductLoading"></Button>
                </div>
            </form>
        </Dialog>
    </div>
</template>

<script>
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Button from 'primevue/button'
import Dialog from 'primevue/dialog'
import ColumnGroup from 'primevue/columngroup'
import InputText from 'primevue/inputtext'
import { ButtonGroup, Toast } from 'primevue'
import Textarea from 'primevue/textarea'
import axiosApi from '../../../utils'
import { formatIDR } from '../../../utils/helper'
export default {
    name: "Products",
    components: {
        DataTable,
        Column,
        Button,
        Dialog,
        ColumnGroup,
        InputText,
        ButtonGroup,
        Textarea
    },
    data() {
        return {
            searchKeyword: '',
            products: [],
            createProductForm: {
                product_name: '',
                product_description: '',
                product_price: 0,
                product_quantity: 0
            },
            updateProductForm: {
                product_code: '',
                product_name: '',
                product_description: '',
                product_price: 0,
                product_quantity: 0
            },
            createProductModalVisible: false,
            updateProductModalVisible: false,
            isCreateProductLoading: false,
            isUpdateProductLoading: false
        }
    },
    methods: {
        formatIDR,
        getAllProducts() {
            axiosApi.get("/admin/products")
            .then((response) => {
                // console.log(response)
                this.products = response.data.data.map((item, i) => ({
                    ...item,
                    no: i + 1
                }))
            })
        },
        showCreateProductModal(bool) {
            this.createProductModalVisible = bool
        },
        showUpdateProductModal(id) {
            this.updateProductModalVisible = true
            axiosApi.get("/admin/products/detail-product/" + id)
            .then((response) => {
                this.updateProductForm = {
                    product_code: response.data.data.product_code,
                    product_name: response.data.data.product_name,
                    product_description: response.data.data.product_description,
                    product_price: response.data.data.product_price,
                    product_quantity: response.data.data.product_quantity
                }
            })
        },
        handleCreateProduct() {
            this.isCreateProductLoading = true
            const data = {
                product_name: this.createProductForm.product_name,
                product_description: this.createProductForm.product_description,
                product_price: this.createProductForm.product_price,
                product_quantity: this.createProductForm.product_quantity
            }
            axiosApi.post("/admin/products", data)
            .then((response) => {
                this.isCreateProductLoading = false
                this.createProductModalVisible = false
                this.$toast.add({ severity: 'success', summary: 'Sukses!', detail: 'A new product is succesfully created!', life: 3000 });
                this.getAllProducts()
            })
            .catch((error) => {
                console.error(error)
            })
        },
        handleUpdateProduct() {
            this.isUpdateProductLoading = true
            const productCode = this.updateProductForm.product_code
            const data = {
                product_name: this.updateProductForm.product_name,
                product_description: this.updateProductForm.product_description,
                product_price: this.updateProductForm.product_price,
                product_quantity: this.updateProductForm.product_quantity
            }
            axiosApi.patch("/admin/products/detail-product/" + productCode, data)
            .then((response) => {
                this.isUpdateProductLoading = false
                this.updateProductModalVisible = false
                this.$toast.add({ severity: 'success', summary: 'Sukses!', detail: 'A product is succesfully updated!', life: 3000 });
                this.getAllProducts()
            })
            .catch((error) => {
                console.error(error)
            })
        },
        handleDeleteProduct(id) {
            axiosApi.delete("/admin/products/detail-product/" + id)
            .then((response) => {
                this.$toast.add({ severity: 'success', summary: 'Sukses!', detail: 'A product is succesfully deleted!', life: 3000 });
                this.getAllProducts()
            })
        }
    },
    created() {
        this.getAllProducts()
    },
    computed: {
        filteredProducts() {
            if (!this.searchKeyword) return this.products
            const keyword = this.searchKeyword.toLowerCase()
            return this.products.filter(product => {
                return (
                    (product.product_code && product.product_code.toLowerCase().includes(keyword)) ||
                    (product.product_name && product.product_name.toLowerCase().includes(keyword)) 
                )
            });
        }
    }
}
</script>