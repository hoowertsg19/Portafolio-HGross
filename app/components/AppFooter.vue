<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <footer class="border-t border-border pb-24 pt-8 nav:pb-8">
    <div class="mx-auto flex max-w-7xl flex-col items-start gap-3 px-4 sm:flex-row sm:items-center sm:justify-between md:px-8">
      <p class="text-xs text-muted-foreground">
        &copy; {{ new Date().getFullYear() }} {{ t('footer.copyright') }}
      </p>
      <a
        href="https://github.com/hoowertsg19"
        target="_blank"
        rel="noopener noreferrer"
        class="text-xs text-muted-foreground underline underline-offset-4 decoration-border transition-colors duration-300 hover:text-foreground hover:decoration-foreground"
      >GitHub</a>
    </div>
  </footer>
</template>
