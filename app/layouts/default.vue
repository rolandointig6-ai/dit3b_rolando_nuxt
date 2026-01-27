<script setup>
const router = useRouter()

// Automatically send to login if they refresh and aren't logged in
onMounted(() => {
  if (process.client) {
    const auth = localStorage.getItem('isLoggedIn')
    if (!auth) {
      router.push('/login')
    }
  }
})

const handleLogout = () => {
  localStorage.removeItem('isLoggedIn')
  router.push('/login')
}
</script>

<template>
  <v-app>
    <v-navigation-drawer expand-on-hover rail permanent class="bg-indigo-darken-4">
      <v-list density="compact" nav>
        <v-list-item prepend-icon="mdi-calendar-check" title="Events" to="/events" />
        <v-list-item prepend-icon="mdi-ticket-confirmation" title="Tickets" to="/ticket" />
        <v-list-item prepend-icon="mdi-map-marker" title="Venues" to="/venue" />
        <v-list-item prepend-icon="mdi-account-group" title="Users" to="/users" />
        <v-list-item prepend-icon="mdi-logout" title="Logout" @click="handleLogout" />
      </v-list>
    </v-navigation-drawer>

    <v-app-bar flat class="border-b px-4">
      <v-app-bar-title class="font-weight-black text-indigo-darken-4">
        EVENT MANAGEMENT AND TICKETING SYSTEM
      </v-app-bar-title>
    </v-app-bar>

    <v-main class="bg-grey-lighten-4">
      <v-container fluid>
        <slot /> </v-container>
    </v-main>
  </v-app>
</template>