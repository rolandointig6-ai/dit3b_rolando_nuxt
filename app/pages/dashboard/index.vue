<template>
  <v-container>
    <h1 class="text-h4 mb-6">College Event Analytics</h1>
    <v-row>
      <v-col v-for="stat in stats" :key="stat.title" cols="12" sm="6" md="3">
        <v-card :color="stat.color" theme="dark" variant="elevated">
          <v-card-text>
            <div class="text-overline">{{ stat.title }}</div>
            <div class="text-h4 font-weight-bold">{{ stat.value }}</div>
            <v-icon :icon="stat.icon" class="mt-2" size="large"></v-icon>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-card class="mt-8" title="Recent Booking Activity">
      <v-list lines="two">
        <v-list-item
          v-for="i in 3"
          :key="i"
          prepend-avatar="https://randomuser.me/api/portraits/men/1.jpg"
          title="Student Booking"
          subtitle="Purchased 2 tickets for 'Basketball Finals'"
        >
          <template v-slot:append>
            <v-btn icon="mdi-eye" variant="text"></v-btn>
          </template>
        </v-list-item>
      </v-list>
    </v-card>
  </v-container>
</template>

<script setup>
const stats = [
  { title: 'Total Revenue', value: '$4,250', icon: 'mdi-currency-usd', color: 'success' },
  { title: 'Active Events', value: '5', icon: 'mdi-calendar-check', color: 'primary' },
  { title: 'New Users', value: '128', icon: 'mdi-account-group', color: 'info' },
  { title: 'Sold Out', value: '2', icon: 'mdi-alert-circle', color: 'error' },
]
</script>