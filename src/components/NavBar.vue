<template>
     <header class="flex justify-between items-center p-6   bg-gray-950 text-white w-full">
      <h1 class="text-2xl font-bold text-yellow-400">FineSweet</h1>
      <nav class="hidden md:flex gap-8 text-gray-300">
        <router-link to="/" class="hover:text-white transition">Home</router-link>
        <router-link to="/products" class="hover:text-white transition">Shop</router-link>
        <router-link to="/addProduct" class="hover:text-white transition">Add Product</router-link>
        <!-- <router-link to="/pricing" class="hover:text-white transition">Pricing</router-link> -->
      </nav>
      <button
        class="bg-yellow-500 px-4 py-2 rounded-xl hover:bg-yellow-400 transition duration-300 shadow-lg hover:shadow-yellow-500/30"
      >
        Get Started
      </button>
    </header>
</template>

<script>
    export default {
        name:"NavBar"
    }
</script>

<style scoped>

</style>