<template>
    <div>
<a
  href="#"
  class="flex flex-col md:flex-row bg-gray-900 text-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 max-w-4xl mx-auto"
>

  <img
    class="w-full md:w-72 h-64 object-cover"
    :src="product.image"
    alt=""
  />

  <div class="flex flex-col justify-between p-6 w-full">
    
  
    <div>
      <h2 class="text-2xl font-bold text-yellow-400">
        {{ product.name }}
      </h2>

      <div class="flex items-center gap-3 mt-2 text-sm text-gray-400">
        ⭐ {{ product.rating }} )
        <span class="bg-yellow-500 text-black px-2 py-1 rounded text-xs">
          {{ product.difficulty }}
        </span>
      </div>
    </div>


  
    <div class="mt-4">
      <h3 class="text-lg font-semibold mb-2">Ingredients:</h3>
      <ul class="list-disc list-inside text-gray-400 text-sm max-h-24 overflow-auto">
        <li v-for="(item, i) in product.ingredients" :key="i">
          {{ item }}
        </li>
      </ul>
    </div>

  
    <div class="mt-4">
      <h3 class="text-lg font-semibold mb-2">Steps:</h3>
      <ol class="list-decimal list-inside text-gray-400 text-sm max-h-24 overflow-auto">
        <li v-for="(step, i) in product.instructions" :key="i">
          {{ step }}
        </li>
      </ol>
    </div>


    <div class="mt-6">
      <button
        class="bg-red-500 text-black px-6 py-2 rounded-xl hover:bg-red-400 transition"
        @click="deleteProductid(product.id)"
      >
        delete
      </button>
       <button
        class="bg-yellow-500 text-black px-6 py-2 rounded-xl hover:bg-yellow-400 transition ml-4"
        @click="updateProduct(product.id)"
      >
        update
      </button>
    </div>

  </div>
</a>

    </div>
</template>

<script>
import {getProductById} from "../services/productservice.js";
import {deleteProduct} from "../services/productservice.js";

    export default {
        name:"ProductDetails",
        data() {
            return {
                product:{}
            }
        },
       async created() {
            const id = this.$route.params.id;
            const res=await getProductById(id);
            this.product=res.data
            console.log(this.product)
         
        },
        methods:{
             updateProduct(id){
            this.$router.push(`/updateProduct/${id}`)
           
    },
           async deleteProductid(id){
            try{
            await deleteProduct(id);
            this.$router.push("/products")
              
            }
            catch(err){
                console.log(err)
            }}
        
        }}
        
</script>

<style scoped>

</style>