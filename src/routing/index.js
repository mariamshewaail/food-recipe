import { createRouter, createWebHistory } from "vue-router";

const Home = () => import("../views/Landing.vue");
import Shopping from "../views/Shopping.vue";
import ProductDetails from "../views/ProductDetails.vue";
import AddProduct from "../views/AddProduct.vue";
import UpdateProduct from "../views/UpdateProduct.vue";
import NotFound from "../views/NotFound.vue";

const routes = [
  { path: "/", component: Home, alias: "/home" },
  { path: "/products", component: Shopping },
  { path: "/products/:id", component: ProductDetails },
  { path: "/addProduct", component: AddProduct },
  { path: "/updateProduct/:id", component: UpdateProduct },
  {
    path: "/:pathMatch(.*)*",
    component: NotFound,
    meta: {
      hideNavBar: true,
    },
  },
];
const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;

