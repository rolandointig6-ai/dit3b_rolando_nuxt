<template>
  <v-container>
    <v-card title="Ticket Inventory Control">
      <template v-slot:text>
        <v-text-field v-model="search" label="Search Event" prepend-inner-icon="mdi-magnify" variant="outlined" hide-details single-line></v-text-field>
      </template>

      <v-data-table :headers="headers" :items="inventory" :search="search">
        <template v-slot:item.stock="{ value }">
          <v-progress-linear :model-value="value" :color="value < 20 ? 'red' : 'green'" height="10" rounded></v-progress-linear>
          <span class="text-caption">{{ value }}% Remaining</span>
        </template>
      </v-data-table>
    </v-card>
  </v-container>
</template>

<script setup>
const search = ref('')
const headers = [
  { title: 'Event Name', key: 'name' },
  { title: 'Total Tickets', key: 'total' },
  { title: 'Sold', key: 'sold' },
  { title: 'Inventory Level', key: 'stock' },
]
const inventory = [
  { name: 'Annual Tech Hackathon', total: 100, sold: 45, stock: 55 },
  { name: 'Basketball Finals', total: 500, sold: 480, stock: 4 },
  { name: 'Winter Gala', total: 200, sold: 150, stock: 25 },
  { name: 'Career Fair', total: 300, sold: 100, stock: 66 },
  { name: 'Freshmen Mixer', total: 150, sold: 145, stock: 3 },
]
</script>