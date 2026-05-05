<template>
  <div class="bg-gray-950 text-white">

    <section
      class="grid md:grid-cols-2 gap-10 items-center max-w-7xl mx-auto px-6 py-20"
    >
      <div>
        <h2 class="text-5xl font-bold leading-tight">
          Discover recipes that
          <span class="text-yellow-400">make everyone love your food</span>
        </h2>
        <p class="text-gray-400 mt-6">
          Explore delicious, easy-to-make recipes from around the world. Whether
          you're a beginner or a chef, we’ve got something for you.
        </p>
        <div class="mt-8 flex gap-4">
          <button
            @click="browseRecipes"
            class="bg-yellow-500 px-6 py-3 rounded-xl hover:bg-yellow-400 transition duration-300 shadow-lg hover:shadow-yellow-500/30"
          >
            Browse Recipes
          </button>
        </div>
      </div>

      <div>
        <img
          src="https://images.unsplash.com/photo-1490645935967-10de6ba17061"
          class="rounded-2xl shadow-xl hover:scale-105 hover:rotate-1 transition duration-500"
        />
      </div>
    </section>

    <section class="text-center py-12 border-t border-gray-800">
      <p class="text-gray-500">Loved by food lovers worldwide</p>
      <div class="flex justify-center gap-10 mt-6 text-gray-400">
        <span>Italian</span>
        <span>Asian</span>
        <span>Desserts</span>
        <span>Healthy</span>
      </div>
    </section>


    <section class="py-20 px-6 max-w-7xl mx-auto">
      <h2 class="text-3xl font-bold text-center">Explore Recipes</h2>

      <div class="grid md:grid-cols-3 gap-8 mt-12">
        <div
          class="bg-gray-900 p-6 rounded-2xl hover:scale-105 hover:shadow-2xl transition"
        >
          <img src="https://img.icons8.com/fluency/48/salad.png" />
          <h3 class="mt-4 text-xl font-semibold">Healthy Meals</h3>
          <p class="text-gray-400 mt-2">
            Nutritious and delicious recipes to keep you fit and energized.
          </p>
        </div>

        <div
          class="bg-gray-900 p-6 rounded-2xl hover:scale-105 hover:shadow-2xl transition"
        >
          <img src="https://img.icons8.com/fluency/48/hamburger.png" />
          <h3 class="mt-4 text-xl font-semibold">Fast Food</h3>
          <p class="text-gray-400 mt-2">
            Quick and tasty meals perfect for busy days.
          </p>
        </div>

        <div
          class="bg-gray-900 p-6 rounded-2xl hover:scale-105 hover:shadow-2xl transition"
        >
          <img src="https://img.icons8.com/fluency/48/cake.png" />
          <h3 class="mt-4 text-xl font-semibold">Desserts</h3>
          <p class="text-gray-400 mt-2">
            Sweet treats and desserts to satisfy your cravings.
          </p>
        </div>
      </div>
    </section>


    <section class="py-20 bg-gray-900">
      <h2 class="text-3xl font-bold text-center">Popular Recipes</h2>

      <div class="grid md:grid-cols-3 gap-8 mt-12 px-6 max-w-7xl mx-auto">
        <div v-for="product in someproducts" :key="product.id" @click="viewProduct(product)" class="group ">
          <img
            :src="product.image"
            class="rounded-2xl group-hover:scale-105 transition"
          />
          <p class="mt-3 text-gray-300">{{ product.name }}</p>
        </div>

  

     
      </div>
    </section>


    <section class="py-20 px-6 max-w-5xl mx-auto">
      <h2 class="text-3xl font-bold text-center">What our users say</h2>

      <div class="grid md:grid-cols-2 gap-8 mt-12">
        <div class="bg-gray-900 p-6 rounded-2xl">
          <p class="text-gray-300">
            I tried many recipes and they all turned out amazing!
          </p>
          <span class="block mt-4 text-yellow-400">— Mariam</span>
        </div>

        <div class="bg-gray-900 p-6 rounded-2xl">
          <p class="text-gray-300">
            Simple instructions and delicious results every time.
          </p>
          <span class="block mt-4 text-yellow-400">— Ahmed</span>
        </div>
      </div>
    </section>


    <section class="py-20 bg-gray-900">
      <h2 class="text-3xl font-bold text-center">Recipe Plans</h2>

      <div class="grid md:grid-cols-3 gap-8 mt-12 px-6 max-w-6xl mx-auto">
        <div class="bg-gray-800 p-6 rounded-2xl text-center">
          <h3>Free</h3>
          <p class="text-3xl mt-4">$0</p>
        </div>

        <div
          class="bg-yellow-500 text-black p-6 rounded-2xl text-center scale-105"
        >
          <h3>Premium</h3>
          <p class="text-3xl mt-4">$10</p>
        </div>

        <div class="bg-gray-800 p-6 rounded-2xl text-center">
          <h3>Pro Chef</h3>
          <p class="text-3xl mt-4">$25</p>
        </div>
      </div>
    </section>


    <section class="py-20 px-6 max-w-xl mx-auto text-center">
      <h2 class="text-3xl font-bold">Share your recipe</h2>
      <p class="text-gray-400 mt-3">Got a delicious recipe? Send it to us!</p>

      <form class="mt-8 flex flex-col gap-4">
        <input
          type="text"
          placeholder="Recipe Name"
          class="p-3 rounded bg-gray-900 border border-gray-700"
        />
        <input
          type="text"
          placeholder="Ingredients"
          class="p-3 rounded bg-gray-900 border border-gray-700"
        />
        <textarea
          placeholder="Steps"
          class="p-3 rounded bg-gray-900 border border-gray-700"
        ></textarea>

        <button
          class="bg-yellow-500 py-3 rounded-xl hover:bg-yellow-400 transition duration-300"
        >
          Submit Recipe
        </button>
      </form>
    </section>


    <footer class="text-center py-8 border-t border-gray-800 text-gray-400">
      © 2026 FineSweet Recipes
    </footer>
  </div>
</template>

<script>
import {getProducts} from "../services/productservice.js";
export default {
  name: "Home",
  data() {
    return {
        products: [],
        someproducts:[]
    };
  },
  methods: {
    browseRecipes() {
      this.$router.push("/products");
    },
    viewProduct(product) {
      this.$router.push(`/products/${product.id}`);
    }

  },
     async created() {
        try {
           
            const res = await getProducts()
        
            this.products = res.data
            this.someproducts=res.data.slice(0,3)
            console.log(this.someproducts)
        }
        catch (err) {
       
            console.log(err)
        }
    },
};
</script>

<style scoped></style>
