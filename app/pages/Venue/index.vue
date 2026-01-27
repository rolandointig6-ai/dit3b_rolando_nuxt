<script setup>
import { ref } from 'vue'

const dialog = ref(false)
const activeVenue = ref({ name: '', location: '' })

const openLocation = (venue) => {
  activeVenue.value = venue
  dialog.value = true // Opens the location view dialog
}

const venues = [
  { name: 'Smart Araneta Coliseum', location: 'Cubao, Quezon City' },
  { name: 'New Frontier Theater', location: 'Araneta City, QC' },
  { name: 'Mall of Asia Arena', location: 'Pasay City' },
  { name: 'PhilSports Arena', location: 'Pasig City' }
]
</script>

<template>
  <v-container>
    <h1 class="text-h4 font-weight-bold text-indigo-darken-4 mb-2">Partner Venues</h1>
    <p class="mb-8">Manage official locations for events.</p>

    <v-row>
      <v-col v-for="venue in venues" :key="venue.name" cols="12" md="6">
        <v-card class="pa-4 rounded-xl border" flat>
          <div class="d-flex align-center justify-space-between">
            <div class="d-flex align-center">
              <v-avatar color="grey-lighten-4" class="mr-4">
                <v-icon color="grey">mdi-map-marker</v-icon>
              </v-avatar>
              <div>
                <div class="font-weight-bold">{{ venue.name }}</div>
                <div class="text-caption text-grey">{{ venue.location }}</div>
              </div>
            </div>
            <v-btn icon="mdi-arrow-right" variant="tonal" color="indigo" @click="openLocation(venue)" />
          </div>
        </v-card>
      </v-col>
    </v-row>

    <v-dialog v-model="dialog" max-width="500">
      <v-card class="rounded-xl pa-4">
        <v-card-title class="d-flex justify-space-between align-center">
          <span class="text-h6">Location Details</span>
          <v-btn icon="mdi-close" variant="text" @click="dialog = false" />
        </v-card-title>
        <v-divider></v-divider>
        <v-card-text class="text-center pa-8">
          <v-icon size="80" color="indigo-lighten-1" class="mb-4">mdi-map-search</v-icon>
          <h2 class="text-h5 font-weight-bold mb-2">{{ activeVenue.name }}</h2>
          <p class="text-grey-darken-1">{{ activeVenue.location }}</p>
          <v-btn block color="indigo-darken-4" rounded="lg" class="mt-6" prepend-icon="mdi-google-maps">
            OPEN IN GOOGLE MAPS
          </v-btn>
        </v-card-text>
      </v-card>
    </v-dialog>
  </v-container>
</template>