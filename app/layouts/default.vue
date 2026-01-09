<template>
  <div
    class="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white"
  >
    <!-- Top Bar -->
    <header
      class="fixed top-0 left-0 right-0 h-16 bg-slate-900/95 backdrop-blur-lg border-b border-slate-700/50 z-50"
    >
      <div class="h-full px-6 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <NuxtLink
            to="/"
            class="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center shadow-lg shadow-red-500/30 hover:scale-105 transition-transform"
          >
            <svg
              class="w-6 h-6 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"
              />
            </svg>
          </NuxtLink>
          <div>
            <h1 class="text-lg font-bold text-white leading-tight">LinkTube</h1>
            <p
              class="text-[10px] text-slate-500 uppercase tracking-widest font-bold"
            >
              Link Manager Pro
            </p>
          </div>
        </div>

        <!-- Search Bar -->
        <div class="flex-1 max-w-xl mx-8">
          <div class="relative">
            <svg
              class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              ></path>
            </svg>
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search your links or categories..."
              class="w-full pl-10 pr-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-transparent transition-all"
            />
          </div>
        </div>

        <div class="flex items-center gap-4">
          <NuxtLink
            to="/profile"
            class="flex items-center gap-3 group transition-all"
          >
            <div class="text-right hidden sm:block">
              <div
                class="text-sm font-medium text-white group-hover:text-red-400 transition-colors"
              >
                {{ user?.firstName || user?.email?.split("@")[0] || "User" }}
              </div>
            </div>
            <div
              class="w-10 h-10 rounded-full bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center text-white font-bold shadow-lg shadow-red-500/20 group-hover:scale-110 transition-transform"
            >
              {{
                (user?.firstName?.[0] || user?.email?.[0] || "U").toUpperCase()
              }}
            </div>
          </NuxtLink>
        </div>
      </div>
    </header>

    <!-- Sidebar -->
    <aside
      class="fixed left-0 top-16 w-72 h-[calc(100vh-4rem)] bg-slate-900/50 backdrop-blur-lg border-r border-slate-700/50 flex flex-col z-40"
    >
      <div class="flex-1 flex flex-col min-h-0 p-6 space-y-8">
        <!-- Main Menu Section -->
        <div class="space-y-2 shrink-0">
          <h2
            class="text-xs font-semibold text-slate-500 uppercase tracking-wider px-3 mb-3"
          >
            Main Menu
          </h2>

          <NuxtLink
            to="/"
            :class="[
              'w-full px-4 py-3 rounded-xl text-left transition-all duration-200 group flex items-center gap-3',
              $route.path === '/' && selectedCategoryId === null
                ? 'bg-gradient-to-r from-red-500/20 to-red-600/20 border border-red-500/50 shadow-lg shadow-red-500/20 text-white'
                : 'hover:bg-slate-800/50 border border-transparent text-slate-400 hover:text-white',
            ]"
            @click="selectCategory(null)"
          >
            <svg
              class="w-5 h-5 transition-colors"
              :class="
                $route.path === '/' && selectedCategoryId === null
                  ? 'text-red-400'
                  : 'text-slate-500 group-hover:text-slate-300'
              "
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
              />
            </svg>
            <span class="font-medium flex-1">Dashboard</span>
          </NuxtLink>

          <NuxtLink
            to="/profile"
            :class="[
              'w-full px-4 py-3 rounded-xl text-left transition-all duration-200 group flex items-center gap-3',
              $route.path === '/profile'
                ? 'bg-gradient-to-r from-red-500/20 to-red-600/20 border border-red-500/50 shadow-lg shadow-red-500/20 text-white'
                : 'hover:bg-slate-800/50 border border-transparent text-slate-400 hover:text-white',
            ]"
          >
            <svg
              class="w-5 h-5 transition-colors"
              :class="
                $route.path === '/profile'
                  ? 'text-red-400'
                  : 'text-slate-500 group-hover:text-slate-300'
              "
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
            <span class="font-medium flex-1">Profile Settings</span>
          </NuxtLink>
        </div>

        <!-- Categories Section -->
        <div class="flex flex-col flex-1 min-h-0 space-y-3 overflow-hidden">
          <div class="flex items-center justify-between px-3 shrink-0">
            <h2
              class="text-xs font-semibold text-slate-500 uppercase tracking-wider"
            >
              Categories
            </h2>
            <button
              @click="showAddCategory = true"
              class="p-1 hover:bg-slate-800 rounded text-slate-500 hover:text-white transition-colors"
            >
              <svg
                class="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 4v16m8-8H4"
                />
              </svg>
            </button>
          </div>

          <div
            class="flex-1 overflow-y-auto pr-2 -mr-2 space-y-1 custom-scrollbar"
          >
            <div v-if="categoriesLoading" class="space-y-2">
              <div
                class="h-12 w-full bg-slate-800/50 rounded-xl animate-pulse"
                v-for="i in 3"
                :key="i"
              ></div>
            </div>

            <div
              v-else-if="categories.length === 0"
              class="text-center py-12 px-4"
            >
              <div
                class="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-800/50 mb-3"
              >
                <svg
                  class="w-6 h-6 text-slate-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
                  />
                </svg>
              </div>
              <p class="text-xs text-slate-500 italic">No categories created</p>
            </div>

            <div
              v-for="category in categories"
              :key="category.id"
              class="group relative"
            >
              <button
                @click="selectCategory(category.id)"
                :class="[
                  'w-full px-4 py-3 rounded-xl text-left transition-all duration-200 group flex items-center justify-between',
                  selectedCategoryId === category.id
                    ? 'bg-gradient-to-r from-red-500/20 to-red-600/20 border border-red-500/50 shadow-lg shadow-red-500/20 text-white'
                    : 'hover:bg-slate-800/50 border border-transparent text-slate-400 hover:text-white',
                ]"
              >
                <div class="flex items-center gap-3 min-w-0">
                  <svg
                    class="w-5 h-5 shrink-0 transition-colors"
                    :class="
                      selectedCategoryId === category.id
                        ? 'text-red-400'
                        : 'text-slate-500 group-hover:text-slate-300'
                    "
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
                    />
                  </svg>
                  <span class="font-medium truncate">{{ category.name }}</span>
                </div>
                <div class="flex items-center gap-1 shrink-0">
                  <span
                    class="text-[10px] bg-slate-800/50 px-1.5 py-0.5 rounded text-slate-500"
                    v-if="category._count.links > 0"
                  >
                    {{ category._count.links }}
                  </span>
                  <div
                    class="flex opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <button
                      @click.stop="openEditCategory(category)"
                      class="p-1 hover:text-blue-400 transition-colors"
                    >
                      <svg
                        class="w-3.5 h-3.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                        />
                      </svg>
                    </button>
                    <button
                      @click.stop="deleteCategory(category.id)"
                      class="p-1 hover:text-red-400 transition-colors"
                    >
                      <svg
                        class="w-3.5 h-3.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="p-6 border-t border-slate-700/50 shrink-0 space-y-3">
        <button
          @click="openAddLinkModal"
          class="w-full py-3 px-4 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold rounded-xl shadow-lg shadow-red-500/30 transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2"
        >
          <svg
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 4v16m8-8H4"
            />
          </svg>
          Add New Link
        </button>
        <button
          @click="handleLogout"
          class="w-full px-4 py-2.5 text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-lg transition-colors flex items-center gap-3 text-sm font-medium"
        >
          <svg
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
            />
          </svg>
          Sign Out
        </button>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="ml-72 pt-16 min-h-screen">
      <div class="p-8 max-w-7xl mx-auto">
        <slot />
      </div>
    </main>

    <!-- Global Modals -->
    <div
      v-if="showAddCategory || editingCategory"
      class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
      @click.self="closeCategoryModal"
    >
      <div
        class="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200"
      >
        <div
          class="p-6 border-b border-slate-800 flex items-center justify-between"
        >
          <div>
            <h3 class="text-xl font-bold text-white">
              {{ editingCategory ? "Edit Category" : "New Category" }}
            </h3>
            <p
              class="text-xs text-slate-500 mt-1 uppercase tracking-widest font-black"
            >
              {{
                editingCategory
                  ? "Rename your collection"
                  : "Create a new collection"
              }}
            </p>
          </div>
          <button
            @click="closeCategoryModal"
            class="p-2 hover:bg-slate-800 rounded-xl text-slate-500"
          >
            <svg
              class="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <form @submit.prevent="handleCategorySubmit" class="p-6 space-y-4">
          <div class="space-y-2">
            <label
              class="text-xs font-black text-slate-500 uppercase tracking-widest block pl-1"
              >Name</label
            >
            <input
              v-model="categoryForm.name"
              type="text"
              placeholder="e.g., Development"
              required
              class="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-red-500/50 transition-all"
            />
          </div>
          <div class="flex items-center gap-3 pt-4">
            <button
              type="button"
              @click="closeCategoryModal"
              class="flex-1 px-4 py-3 border border-slate-700 text-slate-300 font-bold rounded-xl hover:bg-slate-800 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              :disabled="addingCategory"
              class="flex-1 px-4 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl shadow-lg shadow-red-500/20 disabled:opacity-50 transition-all"
            >
              {{ editingCategory ? "Save Changes" : "Create Category" }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { user, logout } = useAuth();
const toast = useToast();

const showAddCategory = ref(false);
const addingCategory = ref(false);
const selectedCategoryId = ref<string | null>(null);
const searchQuery = ref("");
const showAddLinkRequest = ref(0);

const openAddLinkModal = () => {
  showAddLinkRequest.value++;
};

interface Category {
  id: string;
  name: string;
  _count: {
    links: number;
  };
}

const {
  data: categoriesData,
  refresh: fetchCategories,
  pending: categoriesLoading,
} = await useFetch<Category[]>("/api/categories", {
  headers: useRequestHeaders(["cookie"]),
  key: "categories_list",
});

const categories = computed(() => categoriesData.value || []);

const editingCategory = ref<any | null>(null);
const categoryForm = ref({ name: "" });

const openEditCategory = (category: any) => {
  editingCategory.value = category;
  categoryForm.value = { name: category.name };
};

const closeCategoryModal = () => {
  showAddCategory.value = false;
  editingCategory.value = null;
  categoryForm.value = { name: "" };
};

const handleCategorySubmit = async () => {
  addingCategory.value = true;
  try {
    const url = editingCategory.value
      ? `/api/categories/${editingCategory.value.id}`
      : "/api/categories";
    const method = editingCategory.value ? "PUT" : "POST";
    const { error } = await useFetch(url, {
      method,
      body: { name: categoryForm.value.name },
    });
    if (error.value)
      throw new Error(error.value.data?.message || "Failed to save category");
    toast.add({
      title: "Success",
      description: "Category saved!",
      color: "success",
    });
    closeCategoryModal();
    await fetchCategories();
  } catch (error: any) {
    toast.add({ title: "Error", description: error.message, color: "error" });
  } finally {
    addingCategory.value = false;
  }
};

const deleteCategory = async (id: string) => {
  if (!confirm("Are you sure? This will delete all links in this category."))
    return;
  try {
    await useFetch(`/api/categories/${id}`, { method: "DELETE" });
    toast.add({
      title: "Success",
      description: "Category deleted",
      color: "success",
    });
    if (selectedCategoryId.value === id) selectedCategoryId.value = null;
    await fetchCategories();
  } catch (error) {
    toast.add({
      title: "Error",
      description: "Failed to delete category",
      color: "error",
    });
  }
};

const selectCategory = async (id: string | null) => {
  selectedCategoryId.value = id;
  if (useRoute().path !== "/") {
    await navigateTo("/");
  }
};

const handleLogout = async () => {
  await logout();
  toast.add({ title: "Success", description: "Logged out", color: "success" });
};

provide("selectedCategoryId", selectedCategoryId);
provide("categories", categories);
provide("refreshCategories", fetchCategories);
provide("searchQuery", searchQuery);
provide("showAddLinkRequest", showAddLinkRequest);
</script>

<style>
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #334155;
  border-radius: 10px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #ef4444;
}
</style>
