<template>
    <div>
        <div class="mt-5">
            <h2 class="text-3xl font-bold text-gray-900">Invoices</h2>
        </div>

        <div class="mt-5">
            <!-- <Toast/> -->
            <DataTable :value="filteredInvoices" showGridlines :paginator="true" :rows="5" class="">
                <div class="mb-5 flex justify-between">
                    <InputText v-model="searchKeyword" placeholder="Keyword search.." aria-label="Keyword search.." class="border rounded py-1"/>
                    <Button label="New Invoice" severity="info" @click.prevent="showCreateInvoiceModal"></Button>
                </div>
                <Column field="no" header="No" :rowNumber="true"></Column>
                <Column field="invoice_no" header="No Invoice">
                    <template #body="slotProps">
                        {{ slotProps.data.invoice_no }}
                    </template>
                </Column>
                <Column header="Harga Invoice">
                    <template #body="slotProps">
                        {{ formatIDR(slotProps.data.invoice_price) }}
                    </template>
                </Column>
                <Column header="Status">
                    <template #body="{ data }">
                        {{ data.invoice_status_cd == "paid" ? "Sudah Dibayar" : data.invoice_status_cd == "paying" ? "Proses Bayar" : "Pending" }}
                    </template>
                </Column>
                <Column header="Action">
                    <template #body="slotProps">
                        <div>
                            <ButtonGroup>
                                <Button label="Process" severity="success" icon="pi pi-cart-plus" @click.prevent="showProcessInvoiceModal(slotProps.data.invoice_no)"></Button>
                                <Button label="Delete" severity="danger" icon="pi pi-trash" @click.prevent="handleDeleteInvoice(slotProps.data.invoice_no)"></Button>
                            </ButtonGroup>
                        </div>
                    </template>
                </Column>
            </DataTable>
        </div>

        <!-- Create Invoice Modal -->
        <Dialog v-model:visible="createInvoicesModalVisible" modal header="Create Invoice" :style="{ width: '50rem' }">
            <form @submit.prevent="handleCreateInvoice">
                <div>
                    <div class="flex flex-col gap-2 mb-6">
                        <label for="cart_code">Carts</label>
                        <Select v-model="createInvoicesForm.cart_code" name="cart_code" :options="listCarts" optionLabel="name" optionValue="value" placeholder="Choose Carts" @change="handleInvoiceFillChange"></Select>
                    </div>
                    <div class="flex flex-col gap-2 mb-6">
                        <label for="invoice_price">Invoice Price</label>
                        <InputText type="text" name="invoice_price" v-model="createInvoicesForm.invoice_price" class="flex-auto" autocomplete="off" />
                    </div>
                    <div class="flex flex-col gap-2 mb-6">
                        <label for="invoice_description">Invoice Description</label>
                        <Textarea rows="5" cols="65" name="invoice_description" v-model="createInvoicesForm.invoice_description"></Textarea>
                    </div>
                </div>
                <div class="flex justify-end gap-2">
                    <Button type="button" label="Cancel" severity="secondary" @click="closeCreateInvoiceModal"></Button>
                    <Button type="submit" label="Create" :loading="isCreateInvoicesLoading"></Button>
                </div>
            </form>
        </Dialog>
        <!-- End of Create Invoice Modal -->

        <!-- Process Invoice Modal -->
        <Dialog v-model:visible="processInvoicesModalVisible" modal header="Process Invoice" :style="{ width: '30rem' }">
            <form @submit.prevent="handleUpdateStatusInvoice">
                <div>
                    <div class="flex flex-col gap-2 mb-6">
                        <label for="invoice_status_cd">Status Invoice</label>
                        <Select v-model="updateInvoicesForm.invoice_status_cd" name="invoice_status_cd" :options="listInvoiceStatus" optionLabel="name" optionValue="value" placeholder="Pilih Status"></Select>
                    </div>
                </div>
                <div class="flex justify-end gap-2">
                    <Button type="button" label="Cancel" severity="secondary" @click.prevent="closeProcessInvoiceModal"></Button>
                    <Button type="submit" label="Update" :loading="isCreateInvoicesLoading"></Button>
                </div>
            </form>
        </Dialog>
        <!-- End of Process Invoice Modal -->

        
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
import { formatIDR } from '../../../utils/helper'
import axiosApi from '../../../utils'
export default {
    name: "Invoices",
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
            invoices: [],
            listCarts: [],
            listInvoiceStatus: [
                { name: "Pending", value: "pending" },
                { name: "Diproses Bayar", value: "paying" },
                { name: "Sudah Dibayar", value: "paid" },
            ],
            createInvoicesForm: {
                cart_code: '',
                invoice_price: '',
                invoice_description: ''
            },
            updateInvoicesForm: {
                invoice_no: '',
                invoice_status_cd : '',
            },
            createInvoicesModalVisible: false,
            processInvoicesModalVisible: false,
            isCreateInvoicesLoading: false,
            isUpdateInvoicesLoading: false
        }
    },
    methods: {
        formatIDR,
        getAllInvoices() {
            axiosApi.get("/admin/invoices")
            .then((response) => {
                this.invoices = response.data.data.map((item, i) => ({
                    ...item,
                    no: i + 1
                }))
            })
            .catch((error) => {
                console.error(error)
            })
        },
        showCreateInvoiceModal() {
            this.createInvoicesModalVisible = true
            axiosApi.get("/admin/carts")
            .then((response) => {
                this.listCarts = response.data.data.map((item, i) => ({
                    name: item.product_name,
                    value: item.cart.cart_code
                }))
            })
            .catch((error) => {
                console.error(error)
            })
        },
        closeCreateInvoiceModal() {
            this.createInvoicesModalVisible = false
            this.createInvoicesForm = {
                cart_code: '',
                invoice_price: '',
                invoice_description: ''
            }
        },
        handleInvoiceFillChange(event) {
            const selectedCart = this.listCarts.find(cart => cart.value === event.value);
            if (selectedCart) {
                axiosApi.get("/admin/carts/detail-cart/" + selectedCart.value)
                .then((response) => {
                    this.createInvoicesForm = {
                        cart_code: response.data.data.cart_code,
                        invoice_price: response.data.data.cart_price,
                        invoice_description: 'Paying cart for product ' + response.data.data.product_code  
                    }
                })
            }
        },
        handleCreateInvoice() {
            this.isCreateInvoicesLoading = true
            const data = {
                cart_code: this.createInvoicesForm.cart_code,
                invoice_price: this.createInvoicesForm.invoice_price,
                invoice_desc: this.createInvoicesForm.invoice_description
            }
            axiosApi.post("/admin/invoices", data)
            .then((response) => {
                this.isCreateInvoicesLoading = false
                this.createInvoicesModalVisible = false
                this.$toast.add({ severity: 'success', summary: 'Sukses!', detail: 'An invoice status are succesfully created!', life: 3000 });
                this.getAllInvoices()
            })
            .catch((error) => {
                console.error(error)
            })
        },
        showProcessInvoiceModal(invoice_no) {
            this.processInvoicesModalVisible = true
            axiosApi.get("/admin/invoices/detail-invoice/" + invoice_no)
            .then((response) => {
                this.updateInvoicesForm = {
                    invoice_no: response.data.data.invoice_no,
                    invoice_status_cd: response.data.data.invoice_status_cd
                }
            })
            .catch((error) => {
                console.error(error)
            })
        },
        closeProcessInvoiceModal() {
            this.processInvoicesModalVisible = false
        },
        handleUpdateStatusInvoice() {
            this.isUpdateInvoicesLoading = true
            const invoice_no = this.updateInvoicesForm.invoice_no
            const data = {
                invoice_status_cd: this.updateInvoicesForm.invoice_status_cd
            }
            axiosApi.patch("/admin/invoices/detail-invoice/" + invoice_no, data)
            .then((response) => {
                this.isUpdateInvoicesLoading = false
                this.processInvoicesModalVisible = false
                this.$toast.add({ severity: 'success', summary: 'Sukses!', detail: 'An invoice status are succesfully updated!', life: 3000 });
                this.getAllInvoices()
            })
            .catch((error) => {
                this.$toast.add({ severity: 'error', summary: 'Gagal!', detail: error.response.data.message, life: 3000 });
            })
        },
        handleDeleteInvoice(invoice_no) {
            axiosApi.delete("/admin/invoices/detail-invoice/" + invoice_no)
            .then((response) => {
                this.$toast.add({ severity: 'success', summary: 'Sukses!', detail: 'An invoice are succesfully deleted!', life: 3000 });
                this.getAllInvoices()
            })
            .catch((error) => {
                console.error(error)
                this.$toast.add({ severity: 'error', summary: 'Gagal!', detail: error.response.data.message, life: 3000 });
            })
        }
    },
    created() {
        this.getAllInvoices()
    },
    computed: {
        filteredInvoices() {
            if (!this.searchKeyword) return this.invoices
            const keyword = this.searchKeyword.toLowerCase()
            return this.invoices.filter(invoice => {
                return (
                    (invoice.invoice_no && invoice.invoice_no.toLowerCase().includes(keyword))
                )
            });
        }
    }
}
</script>