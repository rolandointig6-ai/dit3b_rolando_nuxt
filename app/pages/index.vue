<script setup>
// This forces the very first page to be Login
definePageMeta({
  middleware: [
    function (to, from) {
      return navigateTo('/login')
    },
  ],
})
</script>