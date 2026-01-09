<template>
  <div class="max-w-4xl mx-auto py-12 px-4">
    <div class="space-y-12">
      <!-- Header -->
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-5xl font-black text-white tracking-tighter uppercase">
            User Profile
          </h1>
          <p class="text-slate-400 mt-3 text-lg font-medium">
            Manage your identity and authentication security.
          </p>
        </div>
        <NuxtLink
          to="/"
          class="p-4 bg-slate-900 border border-slate-700 rounded-2xl text-slate-400 hover:text-white transition-all shadow-xl hover:scale-105"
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
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
        </NuxtLink>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- Sidebar/Info -->
        <div class="md:col-span-1 space-y-6">
          <div
            class="bg-slate-900/60 border border-slate-800 rounded-3xl p-8 flex flex-col items-center text-center shadow-2xl"
          >
            <div
              class="w-24 h-24 rounded-full bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center text-white text-4xl font-black shadow-2xl shadow-red-500/20 mb-6"
            >
              {{
                (form.firstName?.[0] || user?.email?.[0] || "U").toUpperCase()
              }}
            </div>
            <h2 class="text-2xl font-bold text-white">
              {{ form.username || "Unidentified Node" }}
            </h2>
            <p class="text-slate-500 text-sm font-medium mt-1">
              {{ user?.email }}
            </p>

            <div class="w-full h-px bg-slate-800 my-8"></div>

            <div class="w-full space-y-4 text-left">
              <div class="flex items-center justify-between text-xs">
                <span class="text-slate-500 font-bold uppercase tracking-widest"
                  >Account Status</span
                >
                <span
                  class="text-green-500 font-black uppercase tracking-widest"
                  >Active</span
                >
              </div>
              <div class="flex items-center justify-between text-xs">
                <span class="text-slate-500 font-bold uppercase tracking-widest"
                  >Registration</span
                >
                <span class="text-slate-300 font-medium">{{
                  new Date(user?.createdAt).toLocaleDateString()
                }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Settings Form -->
        <div class="md:col-span-2">
          <div
            class="bg-slate-900/60 border border-slate-800 rounded-3xl p-8 shadow-2xl"
          >
            <form @submit.prevent="handleUpdateProfile" class="space-y-8">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div class="space-y-2">
                  <label
                    class="text-[10px] font-black text-slate-500 uppercase tracking-widest block pl-2"
                    >Unique Username</label
                  >
                  <input
                    v-model="form.username"
                    type="text"
                    placeholder="Enter username"
                    class="w-full px-5 py-4 bg-slate-800/50 border border-slate-700 rounded-2xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-red-500/50 font-bold transition-all"
                  />
                </div>
                <div class="space-y-2">
                  <label
                    class="text-[10px] font-black text-slate-500 uppercase tracking-widest block pl-2"
                    >Email Identity</label
                  >
                  <input
                    v-model="form.email"
                    type="email"
                    required
                    class="w-full px-5 py-4 bg-slate-800/50 border border-slate-700 rounded-2xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-red-500/50 font-bold transition-all"
                  />
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div class="space-y-2">
                  <label
                    class="text-[10px] font-black text-slate-500 uppercase tracking-widest block pl-2"
                    >First Name</label
                  >
                  <input
                    v-model="form.firstName"
                    type="text"
                    placeholder="Enter first name"
                    class="w-full px-5 py-4 bg-slate-800/50 border border-slate-700 rounded-2xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-red-500/50 font-bold transition-all"
                  />
                </div>
                <div class="space-y-2">
                  <label
                    class="text-[10px] font-black text-slate-500 uppercase tracking-widest block pl-2"
                    >Last Name</label
                  >
                  <input
                    v-model="form.lastName"
                    type="text"
                    placeholder="Enter last name"
                    class="w-full px-5 py-4 bg-slate-800/50 border border-slate-700 rounded-2xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-red-500/50 font-bold transition-all"
                  />
                </div>
              </div>

              <div class="pt-6">
                <button
                  type="submit"
                  :disabled="loading"
                  class="w-full py-5 bg-red-600 hover:bg-red-700 text-white font-black uppercase tracking-[0.2em] rounded-2xl shadow-2xl shadow-red-600/20 disabled:opacity-50 transition-all flex items-center justify-center gap-3"
                >
                  <svg
                    v-if="loading"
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
                  Commit Modifications
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "default" });

const { user } = useAuth();
const toast = useToast();
const loading = ref(false);

const form = ref({
  username: user.value?.username || "",
  email: user.value?.email || "",
  firstName: user.value?.firstName || "",
  lastName: user.value?.lastName || "",
});

const handleUpdateProfile = async () => {
  loading.value = true;
  try {
    const { data, error } = await useFetch("/api/auth/profile", {
      method: "PUT",
      body: form.value,
    });

    if (error.value)
      throw new Error(error.value.data?.message || "Profile update failed");

    // Hydrate the user state in useAuth manually
    const { setUser } = useAuth();
    setUser({ ...user.value, ...form.value });

    toast.add({
      title: "Success",
      description: "Profile metadata synchronized",
      color: "success",
    });
  } catch (error: any) {
    toast.add({
      title: "Sync Error",
      description: error.message,
      color: "error",
    });
  } finally {
    loading.value = false;
  }
};
</script>
