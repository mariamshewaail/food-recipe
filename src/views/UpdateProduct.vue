<template>
  <div
    class="min-h-screen bg-gray-950 flex items-center justify-center px-4 py-10"
  >
    <form
      @submit.prevent="update"
      class="w-full max-w-2xl bg-gray-900 p-8 rounded-2xl shadow-xl space-y-6"
    >
      <h2 class="text-3xl font-bold text-yellow-400 text-center">
        Update Recipe 🍽️
      </h2>

      <div>
        <input
          v-model="recipe.name"
          type="text"
          placeholder="Recipe Title"
          class="w-full p-3 rounded-xl bg-gray-800 border border-gray-700 text-white focus:border-yellow-400 outline-none"
          required
        />
      </div>

      <div>
        <input
          v-model="recipe.rating"
          type="text"
          placeholder="Recipe Description"
          class="w-full p-3 rounded-xl bg-gray-800 border border-gray-700 text-white focus:border-yellow-400 outline-none"
          required
        />
      </div>

      <div>
        <h3 class="text-white font-semibold mb-2">Instructions</h3>

        <div class="space-y-2">
          <input
            v-model="recipe.instructions[0]"
            type="text"
            :placeholder="'Step '"
            class="w-full p-3 rounded-xl bg-gray-800 border border-gray-700 text-white focus:border-yellow-400 outline-none"
            required
          />
          <input
            v-model="recipe.instructions[1]"
            type="text"
            :placeholder="'Step '"
            class="w-full p-3 rounded-xl bg-gray-800 border border-gray-700 text-white focus:border-yellow-400 outline-none"
          />
          <input
            v-model="recipe.instructions[2]"
            type="text"
            :placeholder="'Step '"
            class="w-full p-3 rounded-xl bg-gray-800 border border-gray-700 text-white focus:border-yellow-400 outline-none"
          />
        </div>
      </div>

      <div>
        <h3 class="text-white font-semibold mb-2">Ingredients</h3>

        <div class="space-y-2">
          <input
            v-model="recipe.ingredients[0]"
            type="text"
            :placeholder="'Ingredient '"
            class="w-full p-3 rounded-xl bg-gray-800 border border-gray-700 text-white focus:border-yellow-400 outline-none"
            required
          />
          <input
            v-model="recipe.ingredients[1]"
            type="text"
            :placeholder="'Ingredient '"
            class="w-full p-3 rounded-xl bg-gray-800 border border-gray-700 text-white focus:border-yellow-400 outline-none"
          />
          <input
            v-model="recipe.ingredients[2]"
            type="text"
            :placeholder="'Ingredient '"
            class="w-full p-3 rounded-xl bg-gray-800 border border-gray-700 text-white focus:border-yellow-400 outline-none"
          />
        </div>
      </div>

      <div>
        <input
          v-model="recipe.image"
          type="text"
          placeholder="Image URL"
          class="w-full p-3 rounded-xl bg-gray-800 border border-gray-700 text-white focus:border-yellow-400 outline-none"
          required
        />
      </div>

      <button
        type="submit"
        class="w-full bg-yellow-500 text-black font-semibold py-3 rounded-xl hover:bg-yellow-400 transition"
      >
        Submit Recipe
      </button>
    </form>
  </div>
</template>

<script>
import { getProductById, updateProduct } from "../services/productservice.js";
export default {
  name: "UpdateProduct",
  data() {
    return {
      recipe: {},
    };
  },
  async created() {
    try {
      const id = this.$route.params.id;
      const res = await getProductById(id);
      this.recipe = res.data;
      console.log(this.recipe);
    } catch (err) {
      console.log(err);
    }
  },
  methods: {
    update() {
      const id = this.$route.params.id;
      updateProduct(id, this.recipe);
      this.$router.push("/products");
    },
  },
};
</script>

<style scoped></style>
