<template>
  <div class="space-y-12">
    <!-- Header Section -->
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
      <div>
        <h1 class="text-5xl font-black text-white tracking-tighter">
          {{ selectedCategoryId ? selectedCategoryName : "All Links" }}
        </h1>
        <p class="text-slate-400 mt-3 text-lg font-medium">
          <template v-if="searchQuery">
            Found {{ filteredLinks.length }} matches for "{{ searchQuery }}"
          </template>
          <template v-else>
            {{ links.length }} curated resources in this collection
          </template>
        </p>
      </div>

      <div class="flex items-center gap-4">
        <div
          class="flex bg-slate-800/80 backdrop-blur-md p-1.5 rounded-2xl border border-slate-700/50 shadow-xl"
        >
          <button
            @click="viewMode = 'grid'"
            :class="[
              'px-5 py-2.5 rounded-xl transition-all duration-300 flex items-center gap-2 font-bold text-sm',
              viewMode === 'grid'
                ? 'bg-red-600 text-white shadow-lg shadow-red-600/20'
                : 'text-slate-500 hover:text-slate-300',
            ]"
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
                d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
              />
            </svg>
            Grid
          </button>
          <button
            @click="viewMode = 'list'"
            :class="[
              'px-5 py-2.5 rounded-xl transition-all duration-300 flex items-center gap-2 font-bold text-sm',
              viewMode === 'list'
                ? 'bg-red-600 text-white shadow-lg shadow-red-600/20'
                : 'text-slate-500 hover:text-slate-300',
            ]"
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
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
            List
          </button>
        </div>

        <div class="relative group">
          <select
            v-model="sortBy"
            class="pl-4 pr-10 py-3.5 bg-slate-800/80 backdrop-blur-md border border-slate-700/50 rounded-2xl text-white text-sm font-bold focus:outline-none focus:ring-2 focus:ring-red-500/50 appearance-none cursor-pointer hover:bg-slate-800 transition-all shadow-xl"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="alpha">Alphabetical</option>
          </select>
          <svg
            class="w-4 h-4 text-slate-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none transition-transform group-hover:translate-y-[-40%]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
    </div>

    <!-- Main Content Area -->
    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
      <!-- Add New Quick Card (Always First) -->
      <button
        @click="openAddLinkModal"
        class="group relative bg-slate-900/40 border-2 border-dashed border-slate-700/50 rounded-3xl p-8 hover:bg-slate-800/40 hover:border-red-500/50 transition-all duration-500 flex flex-col items-center justify-center text-center min-h-[320px] shadow-2xl overflow-hidden"
      >
        <div
          class="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        ></div>
        <div
          class="w-20 h-20 rounded-3xl bg-slate-800/80 group-hover:bg-red-500/10 flex items-center justify-center mb-6 transition-all duration-500 shadow-xl group-hover:scale-110 group-hover:rotate-3"
        >
          <svg
            class="w-10 h-10 text-slate-500 group-hover:text-red-500 transition-colors"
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
        </div>
        <h3
          class="text-2xl font-black text-white mb-2 tracking-tight group-hover:text-red-400 transition-colors"
        >
          Add New Link
        </h3>
        <p
          class="text-sm text-slate-500 font-medium group-hover:text-slate-400"
        >
          Expand your digital library
        </p>
      </button>

      <!-- Loading State -->
      <template v-if="linksLoading">
        <div
          class="h-[320px] bg-slate-800/40 rounded-3xl animate-pulse border border-slate-700/30"
          v-for="i in 5"
          :key="'skeleton' + i"
        ></div>
      </template>

      <!-- Links Grid -->
      <template v-else>
        <div
          v-for="link in filteredLinks"
          :key="link.id"
          class="group relative bg-slate-900/60 border border-slate-800/50 rounded-3xl p-6 hover:bg-slate-800/60 hover:border-red-500/40 hover:shadow-2xl hover:shadow-red-500/5 transition-all duration-500 flex flex-col h-full overflow-hidden"
        >
          <div
            class="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-2"
          >
            <button
              @click="openEditLink(link)"
              class="p-2.5 bg-slate-800/80 backdrop-blur-md rounded-xl text-slate-400 hover:text-blue-400 hover:shadow-lg transition-all"
              title="Edit Link"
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
                  d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                />
              </svg>
            </button>
            <button
              @click="handleDeleteLink(link.id)"
              class="p-2.5 bg-slate-800/80 backdrop-blur-md rounded-xl text-slate-400 hover:text-red-400 hover:shadow-lg transition-all"
              title="Delete Link"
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
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </div>

          <div class="flex items-start gap-5 mb-6">
            <div
              class="w-16 h-16 rounded-2xl bg-slate-800/50 overflow-hidden shrink-0 border border-slate-700/50 shadow-inner group-hover:scale-105 transition-transform duration-500"
            >
              <img
                v-if="link.imageUrl"
                :src="link.imageUrl"
                class="w-full h-full object-cover"
                @error="(e) => (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(link.title)}&background=random&color=fff&bold=true`"
              />
              <div
                v-else
                class="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-700 to-slate-800 text-slate-400 text-2xl font-black"
              >
                {{ link.title[0] }}
              </div>
            </div>
            <div class="flex-1 min-w-0 pt-1">
              <h3
                class="text-xl font-bold text-white mb-2 truncate group-hover:text-red-400 transition-colors duration-300"
              >
                {{ link.title }}
              </h3>
              <div
                class="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-800/80 text-[10px] font-black text-slate-400 uppercase tracking-widest border border-slate-700/30 group-hover:border-red-500/20 group-hover:text-red-300 transition-all"
              >
                {{ link.category?.name || "Uncategorized" }}
              </div>
            </div>
          </div>

          <p
            class="text-sm text-slate-400/80 line-clamp-3 mb-8 flex-1 italic leading-relaxed group-hover:text-slate-300 transition-colors"
          >
            {{
              link.description ||
              "Synthesizing information... No description provided for this node."
            }}
          </p>

          <a
            :href="link.url"
            target="_blank"
            class="w-full py-3.5 bg-slate-800 hover:bg-red-600 text-white text-sm font-black rounded-2xl transition-all duration-500 flex items-center justify-center gap-3 border border-slate-700/50 hover:border-red-500/50 shadow-lg group-hover:shadow-red-600/20"
          >
            LAUNCH RESOURCE
            <svg
              class="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </div>
      </template>
    </div>

    <!-- Link Modal (Add/Edit) -->
    <div
      v-if="showAddLink"
      class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
      @click.self="closeLinkModal"
    >
      <div
        class="w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-[32px] shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-500"
      >
        <div
          class="p-8 border-b border-slate-800 flex items-center justify-between bg-slate-900/50"
        >
          <div>
            <h3
              class="text-3xl font-black text-white tracking-widest uppercase"
            >
              {{ editingLink ? "Modify Data" : "Store Link" }}
            </h3>
            <p
              class="text-xs text-slate-500 mt-2 font-black uppercase tracking-[0.2em]"
            >
              {{
                editingLink
                  ? "Update existing registry and metadata"
                  : "Ingest new information into the collection"
              }}
            </p>
          </div>
          <button
            @click="closeLinkModal"
            class="p-3 hover:bg-slate-800 rounded-2xl text-slate-500 hover:text-white transition-all"
          >
            <svg
              class="w-6 h-6"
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

        <form @submit.prevent="handleLinkSubmit" class="p-8 space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="space-y-2">
              <label
                class="text-[10px] font-black text-slate-500 uppercase tracking-widest block pl-2"
                >Node Title *</label
              >
              <input
                v-model="linkForm.title"
                type="text"
                placeholder="e.g., Nuxt Documentation"
                required
                class="w-full px-5 py-4 bg-slate-800/50 border border-slate-700 rounded-2xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-red-500/50 font-bold transition-all"
              />
            </div>
            <div class="space-y-2">
              <label
                class="text-[10px] font-black text-slate-500 uppercase tracking-widest block pl-2"
                >Classification *</label
              >
              <div class="relative">
                <select
                  v-model="linkForm.categoryId"
                  required
                  class="w-full px-5 py-4 bg-slate-800/50 border border-slate-700 rounded-2xl text-white appearance-none focus:outline-none focus:ring-2 focus:ring-red-500/50 font-bold transition-all"
                >
                  <option value="" disabled>Select Classification</option>
                  <option
                    v-for="cat in categories"
                    :key="cat.id"
                    :value="cat.id"
                  >
                    {{ cat.name }}
                  </option>
                </select>
                <svg
                  class="w-4 h-4 text-slate-500 absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div class="space-y-2">
            <label
              class="text-[10px] font-black text-slate-500 uppercase tracking-widest block pl-2"
              >Remote URL *</label
            >
            <input
              v-model="linkForm.url"
              type="url"
              placeholder="https://example.com"
              required
              class="w-full px-5 py-4 bg-slate-800/50 border border-slate-700 rounded-2xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-red-500/50 font-bold transition-all"
            />
          </div>

          <div class="space-y-2">
            <label
              class="text-[10px] font-black text-slate-500 uppercase tracking-widest block pl-2"
              >Abstract / Description</label
            >
            <textarea
              v-model="linkForm.description"
              rows="3"
              placeholder="Summarize the resource's purpose..."
              class="w-full px-5 py-4 bg-slate-800/50 border border-slate-700 rounded-2xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-red-500/50 font-bold transition-all resize-none"
            ></textarea>
          </div>

          <div class="space-y-2">
            <label
              class="text-[10px] font-black text-slate-500 uppercase tracking-widest block pl-2"
              >Thumbnail URL Override</label
            >
            <input
              v-model="linkForm.imageUrl"
              type="url"
              placeholder="https://image-server.com/icon.png"
              class="w-full px-5 py-4 bg-slate-800/50 border border-slate-700 rounded-2xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-red-500/50 font-bold transition-all"
            />
          </div>

          <div class="flex items-center gap-4 pt-6">
            <button
              type="button"
              @click="closeLinkModal"
              class="flex-1 px-8 py-4 border-2 border-slate-800 text-slate-400 font-black uppercase tracking-widest rounded-2xl hover:bg-slate-800 hover:text-white transition-all"
            >
              Abord Operation
            </button>
            <button
              type="submit"
              :disabled="addingLink"
              class="flex-1 px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-black uppercase tracking-widest rounded-2xl shadow-2xl shadow-red-600/20 disabled:opacity-50 transition-all flex items-center justify-center gap-3"
            >
              <svg
                v-if="addingLink"
                class="animate-spin w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  class="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  stroke-width="4"
                ></circle>
                <path
                  class="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              {{ editingLink ? "COMMIT CHANGES" : "EXECUTE STORAGE" }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "default" });

const toast = useToast();
const selectedCategoryId = inject<Ref<string | null>>("selectedCategoryId")!;
const categories = inject<Ref<any[]>>("categories")!;
const refreshSidebarCategories =
  inject<() => Promise<void>>("refreshCategories")!;
const searchQuery = inject<Ref<string>>("searchQuery")!;
const showAddLinkRequest = inject<Ref<number>>("showAddLinkRequest")!;

const showAddLink = ref(false);
const viewMode = ref<"grid" | "list">("grid");
const sortBy = ref("newest");
const addingLink = ref(false);

interface Link {
  id: string;
  title: string;
  url: string;
  description: string | null;
  imageUrl: string | null;
  categoryId: string;
  category?: { id: string; name: string };
  createdAt: string;
}

const {
  data: linksData,
  refresh: fetchLinks,
  pending: linksLoading,
} = await useFetch<Link[]>("/api/links", {
  params: computed(() => ({ categoryId: selectedCategoryId.value })),
  headers: useRequestHeaders(["cookie"]),
  key: "links_list",
});

const links = computed(() => linksData.value || []);

const editingLink = ref<Link | null>(null);
const linkForm = ref({
  title: "",
  url: "",
  description: "",
  imageUrl: "",
  categoryId: "",
});

const openAddLinkModal = () => {
  editingLink.value = null;
  linkForm.value = {
    title: "",
    url: "",
    description: "",
    imageUrl: "",
    categoryId: "",
  };
  showAddLink.value = true;
};

const openEditLink = (link: Link) => {
  editingLink.value = link;
  linkForm.value = {
    title: link.title,
    url: link.url,
    description: link.description || "",
    imageUrl: link.imageUrl || "",
    categoryId: link.categoryId,
  };
  showAddLink.value = true;
};

const closeLinkModal = () => {
  showAddLink.value = false;
  editingLink.value = null;
};

const handleLinkSubmit = async () => {
  addingLink.value = true;
  try {
    const url = editingLink.value
      ? `/api/links/${editingLink.value.id}`
      : "/api/links";
    const method = editingLink.value ? "PUT" : "POST";

    const { error } = await useFetch(url, {
      method,
      body: linkForm.value,
    });

    if (error.value)
      throw new Error(
        error.value.data?.message || "Failed to process link request"
      );

    toast.add({
      title: "Success",
      description: editingLink.value
        ? "Node updated successfully"
        : "New node ingested into collection",
      color: "success",
    });

    closeLinkModal();
    await Promise.all([fetchLinks(), refreshSidebarCategories()]);
  } catch (error: any) {
    toast.add({
      title: "Operation Error",
      description: error.message,
      color: "error",
    });
  } finally {
    addingLink.value = false;
  }
};

const handleDeleteLink = async (id: string) => {
  if (!confirm("Irreversibly delete this node from the collection?")) return;
  try {
    const { error } = await useFetch(`/api/links/${id}`, { method: "DELETE" });
    if (error.value) throw new Error("Deletion protocol failed");
    toast.add({
      title: "Node Purged",
      description: "Resource has been removed from registry",
      color: "success",
    });
    await Promise.all([fetchLinks(), refreshSidebarCategories()]);
  } catch (error: any) {
    toast.add({
      title: "Purge Error",
      description: error.message,
      color: "error",
    });
  }
};

const selectedCategoryName = computed(() => {
  if (!selectedCategoryId.value) return "All Links";
  return (
    categories.value.find((c) => c.id === selectedCategoryId.value)?.name ||
    "Category"
  );
});

const filteredLinks = computed(() => {
  let result = [...links.value];
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase();
    result = result.filter(
      (l) =>
        l.title.toLowerCase().includes(q) || l.url.toLowerCase().includes(q)
    );
  }
  result.sort((a, b) => {
    if (sortBy.value === "alpha") return a.title.localeCompare(b.title);
    if (sortBy.value === "oldest")
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });
  return result;
});

watch(showAddLinkRequest, openAddLinkModal);
</script>
