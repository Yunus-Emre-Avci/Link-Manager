<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <UNotifications />
  </div>
</template>

<script setup lang="ts">
const colorMode = useColorMode();

// Force dark mode
onMounted(() => {
  colorMode.preference = "dark";
});
</script>
