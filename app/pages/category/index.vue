<template>
  <v-container>
    <div class="d-flex justify-space-between align-center mb-6">
      <h1 class="text-h4">Event Categories</h1>
      <v-btn color="primary" prepend-icon="mdi-plus">New Category</v-btn>
    </div>

    <v-row>
      <v-col v-for="cat in categories" :key="cat.name" cols="12" md="4">
        <v-card border>
          <v-card-item :prepend-icon="cat.icon">
            <v-card-title>{{ cat.name }}</v-card-title>
          </v-card-item>
          <v-card-text>Total Events: {{ cat.count }}</v-card-text>
          <v-divider></v-divider>
          <v-card-actions>
            <v-btn variant="text" color="blue">Edit</v-btn>
            <v-spacer></v-spacer>
            <v-btn variant="text" color="red">Delete</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
const categories = [
  { name: 'Sports', icon: 'mdi-basketball', count: 12 },
  { name: 'Academic', icon: 'mdi-school', count: 8 },
  { name: 'Social', icon: 'mdi-party-popper', count: 15 },
]
</script>