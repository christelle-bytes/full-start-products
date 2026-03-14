<script setup>
import { onMounted, ref, watch } from 'vue';

const Products = ref([]);

const search = ref('')
const limit = ref()
const page = ref()
const category = ref('')

const name = ref('')
const price = ref('')
const newCategory = ref('')
const editId = ref(null)

async function fetchProd() {
  try {
    let url;
    if (page.value === undefined || limit.value === undefined) {
      url = `http://localhost:4000/api/products`
    } else {
      url = `http://localhost:4000/api/products?page=${page.value}&limit=${limit.value}&search=${search.value}&category=${category.value}`
    }
    const res = await fetch(url)
    const data = await res.json()
    Products.value = data.data
  } catch (error) {
    console.error('erreur fetch:', error);
  }
}

onMounted(() => { fetchProd() })
watch([page, limit, search, category], () => { fetchProd() })

async function addProd() {
  try {
    await fetch("http://localhost:4000/api/products", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: name.value, price: price.value, category: newCategory.value })
    })
    fetchProd()
    name.value = ''
    price.value = ''
    newCategory.value = ""
  } catch (error) {
    console.error("erreur d'ajout:", error);
  }
}

async function deleteProd(id) {
  try {
    await fetch(`http://localhost:4000/api/products/${id}`, { method: "DELETE" })
    fetchProd()
  } catch (error) {
    console.error("erreur de suppresion :", error);
  }
}

function modifie(product) {
  name.value = product.name
  price.value = product.price
  newCategory.value = product.category
  editId.value = product._id
}

async function updateProd() {
  try {
    await fetch(`http://localhost:4000/api/products/${editId.value}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name.value, price: price.value, category: newCategory.value })
    })
    fetchProd()
    name.value = ''
    price.value = ''
    newCategory.value = ''
   
  } catch (error) {
    console.error("Erreur modification :", error)
  }
}
</script>

<template>
  <!-- Google Fonts import via link tag workaround -->
  <div class="min-h-screen bg-rose-50 font-sans px-4 py-10">

    <!-- En-tête -->
    <div class="text-center mb-10">
      <h1 class="text-4xl font-bold text-rose-400 tracking-widest uppercase" style="font-family: 'Playfair Display', serif; letter-spacing: 0.15em;">
        ✿ Boutique
      </h1>
      <p class="text-rose-300 text-sm mt-1 tracking-widest uppercase">gestion des produits</p>
      <div class="mx-auto mt-3 h-px w-24bg-gradient-to-r from-transparent via-rose-300 to-transparent"></div>
    </div>

    <!-- Recherche -->
    <div class="max-w-2xl mx-auto mb-10 bg-white rounded-3xl shadow-sm border border-rose-100 px-6 py-5">
      <h2 class="text-rose-400 text-xs uppercase tracking-widest font-semibold mb-4">🔍suis je  Rechercher</h2>
      <div class="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          v-model="search"
          placeholder="Nom du produit..."
          class="flex-1 rounded-full border border-rose-200 bg-rose-50 px-5 py-2.5 text-sm text-rose-700 placeholder-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-300 transition"
        />
        <select
          v-model="category"
          class="rounded-full border border-rose-200 bg-rose-50 px-5 py-2.5 text-sm text-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-300 transition"
        >
          <option value="">Toutes catégories</option>
          <option value="electrique">Électrique</option>
          <option value="accessories">Accessoires</option>
          <option value="furnitures">Mobilier</option>
        </select>
      </div>
    </div>

    <!-- Formulaire Ajout / Modification -->
    <div class="max-w-2xl mx-auto mb-10 bg-white rounded-3xl shadow-sm border border-rose-100 px-6 py-6">
      <h2 class="text-rose-400 text-xs uppercase tracking-widest font-semibold mb-4">
        {{ editId ? '✏️ Modifier le produit' : '＋ Ajouter un produit' }}
      </h2>
      <form @submit.prevent="editId ? updateProd() : addProd()" class="flex flex-col gap-3">
        <input
          type="text"
          v-model="name"
          placeholder="Nom du produit"
          class="rounded-full border border-rose-200 bg-rose-50 px-5 py-2.5 text-sm text-rose-700 placeholder-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-300 transition"
        />
        <input
          type="number"
          v-model="price"
          placeholder="Prix (fr)"
          class="rounded-full border border-rose-200 bg-rose-50 px-5 py-2.5 text-sm text-rose-700 placeholder-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-300 transition"
        />
        <select
          v-model="newCategory"
          class="rounded-full border border-rose-200 bg-rose-50 px-5 py-2.5 text-sm text-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-300 transition"
        >
          <option value="">Choisir une catégorie</option>
          <option value="electrique">Électrique</option>
          <option value="accessories">Accessoires</option>
          <option value="furnitures">Mobilier</option>
        </select>
        <div class="flex gap-3">
          <button
            type="submit"
            class="flex-1 rounded-full py-2.5 text-sm font-semibold tracking-wide text-white transition-all duration-200"
            :class="editId
              ? 'bg-amber-400 hover:bg-amber-500 shadow-md shadow-amber-200'
              : 'bg-rose-400 hover:bg-rose-500 shadow-md shadow-rose-200'"
          >
            {{ editId ? '✔ Enregistrer' : '✦ Ajouter' }}
          </button>
          <button
            v-if="editId"
            type="button"
            @click="editId = null; name = ''; price = ''; newCategory = ''"
            class="px-5 rounded-full border border-rose-200 text-rose-400 text-sm hover:bg-rose-50 transition"
          >
            Annuler
          </button>
        </div>
      </form>
    </div>

    <!-- Liste des produits -->
    <div class="max-w-2xl mx-auto mb-10">
      <h2 class="text-rose-400 text-xs uppercase tracking-widest font-semibold mb-4 px-1">🛍 Produits</h2>
      <ul class="flex flex-col gap-3">
        <li
          v-for="product in Products"
          :key="product._id"
          class="bg-white border border-rose-100 rounded-2xl px-5 py-4 flex items-center justify-between shadow-sm hover:shadow-md hover:border-rose-200 transition-all duration-200"
        >
          <div>
            <span class="text-xs text-rose-300 font-mono">#{{  }}</span>
            <p class="text-rose-700 font-semibold text-sm mt-0.5">{{ product.name }}</p>
            <p class="text-rose-400 text-xs">{{ product.price }} fr · <span class="italic">{{ product.category }}</span></p>
          </div>
          <div class="flex gap-2">
            <button
              @click="modifie(product)"
              class="rounded-full border border-amber-300 text-amber-500 text-xs px-4 py-1.5 hover:bg-amber-50 transition"
            >
              ✏️ Modifier
            </button>
            <button
              @click="deleteProd(product._id)"
              class="rounded-full border border-rose-200 text-rose-400 text-xs px-4 py-1.5 hover:bg-rose-50 transition"
            >
              ✕
            </button>
          </div>
        </li>
        <li v-if="!Products || Products.length === 0" class="text-center text-rose-300 text-sm py-8 italic">
          Aucun produit trouvé ✿
        </li>
      </ul>
    </div>

    <!-- Pagination -->
    <div class="max-w-2xl mx-auto bg-white rounded-3xl border border-rose-100 shadow-sm px-6 py-5">
      <h2 class="text-rose-400 text-xs uppercase tracking-widest font-semibold mb-4">📄 Pagination</h2>
      <div class="flex items-center gap-4">
        <input
          type="number"
          v-model="page"
          placeholder="Page"
          class="w-24 rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-sm text-rose-700 placeholder-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-300 transition text-center"
        />
        <span class="text-rose-300 text-sm">/</span>
        <input
          type="number"
          v-model="limit"
          placeholder="Limite"
          class="w-24 rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-sm text-rose-700 placeholder-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-300 transition text-center"
        />
        <p class="text-rose-400 text-sm ml-2">
          <span v-if="page && limit">Page {{ page }} · {{ limit }} par page</span>
          <span v-else class="italic text-rose-200">non défini</span>
        </p>
      </div>
    </div>

    <!-- Footer -->
    <p class="text-center text-rose-200 text-xs mt-10 tracking-widest">✦ ✦ ✦</p>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600&display=swap');
</style>