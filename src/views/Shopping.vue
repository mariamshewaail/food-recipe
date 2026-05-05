<template>
  <div
    class="bg-gray-950 text-white min-h-screen flex gap-4 flex-wrap items-center justify-center py-12"
  >
    <div v-if="isloading" class="text-2xl font-bold text-yellow-400">
      <div class="flex flex-col justify-center items-center gap-4">
        <div
          class="size-20 border-b-4 border-blue-600 rounded-full animate-spin"
        ></div>
        <p>Products Is Loading ....</p>
      </div>
    </div>
    <div
      v-else
      @click="gotoproductdetails(product.id)"
      v-for="product in products"
      :key="product.id"
      class="card v-for bg-base-100 w-96 shadow-sm"
    >
      <div class="card-body">
        <h2 class="card-title">{{ product.name }}</h2>
        <p>{{ product.description }}</p>
      </div>
      <figure>
        <img :src="product.image" alt="Shoes" />
      </figure>
    </div>
  </div>
</template>

<script>
import { getProducts } from "../services/productservice.js";
export default {
  name: "Shopping",
  data() {
    return {
      products: [],
      isloading: true,
    };
  },

  async created() {
    try {
      const res = await getProducts();
this.isloading = false;
      this.products = res.data;
    } catch (err) {
        this.isloading = false;
      console.log(err);
    }
  },
  methods: {
    gotoproductdetails(id) {
      this.$router.push(`/products/${id}`);
    },
  },
};
</script>

<style scoped></style>
