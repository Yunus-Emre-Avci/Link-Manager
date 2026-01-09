<template>
  <div
    class="group relative bg-gray-900/50 backdrop-blur-lg border border-gray-700/50 rounded-xl overflow-hidden hover:border-blue-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10"
  >
    <!-- Image -->
    <div
      class="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 relative overflow-hidden"
    >
      <img
        v-if="link.imageUrl"
        :src="link.imageUrl"
        :alt="link.title"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <div v-else class="w-full h-full flex items-center justify-center">
        <Icon name="i-heroicons-play-circle" class="w-16 h-16 text-gray-600" />
      </div>

      <!-- Delete Button Overlay -->
      <button
        @click="handleDelete"
        class="absolute top-2 right-2 p-2 bg-red-500/90 hover:bg-red-600 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <Icon name="i-heroicons-trash" class="w-4 h-4" />
      </button>
    </div>

    <!-- Content -->
    <div class="p-5 space-y-3">
      <div>
        <h3
          class="font-semibold text-lg text-white line-clamp-1 group-hover:text-blue-400 transition-colors"
        >
          {{ link.title }}
        </h3>
        <p
          v-if="link.description"
          class="text-sm text-gray-400 line-clamp-2 mt-1"
        >
          {{ link.description }}
        </p>
      </div>

      <div class="flex items-center justify-between pt-2">
        <div class="flex items-center gap-2 text-xs text-gray-500">
          <Icon name="i-heroicons-folder" class="w-4 h-4" />
          <span>{{ link.category.name }}</span>
        </div>

        <a
          :href="link.url"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-lg text-sm font-medium transition-all"
          @click.stop
        >
          Visit
          <Icon name="i-heroicons-arrow-top-right-on-square" class="w-4 h-4" />
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Link {
  id: string;
  title: string;
  url: string;
  description: string | null;
  imageUrl: string | null;
  category: {
    id: string;
    name: string;
  };
}

const props = defineProps<{
  link: Link;
}>();

const emit = defineEmits<{
  delete: [id: string];
}>();

const handleDelete = () => {
  if (confirm(`Delete "${props.link.title}"?`)) {
    emit("delete", props.link.id);
  }
};
</script>
