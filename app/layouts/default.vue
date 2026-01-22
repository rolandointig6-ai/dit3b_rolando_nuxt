<template>
  <v-app>
    <v-navigation-drawer permanent color="grey-lighten-4">
      <v-list-item title="TicketTech" subtitle="College Admin"></v-list-item>
      <v-divider></v-divider>
      <v-list nav>
        <v-list-item prepend-icon="mdi-view-dashboard" title="Dashboard" to="/dashboard"></v-list-item>
        <v-list-item prepend-icon="mdi-shape" title="Category" to="/category"></v-list-item>
        <v-list-item prepend-icon="mdi-package-variant-closed" title="Inventory" to="/inventory"></v-list-item>
        <v-list-item prepend-icon="mdi-account-multiple" title="Users" to="/users"></v-list-item>
      </v-list>
    </v-navigation-drawer>
    <v-main>
      <NuxtPage />
    </v-main>
  </v-app>
</template>