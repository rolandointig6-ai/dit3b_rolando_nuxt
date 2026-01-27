<template>
  <v-container>
    <v-row align="center" class="mb-6">
      <v-col cols="12" md="6"><h2 class="text-h4 font-weight-black">PH Events</h2></v-col>
      <v-col cols="12" md="6">
        <v-text-field v-model="search" label="Search..." variant="solo" hide-details rounded="lg" />
      </v-col>
    </v-row>

    <v-row>
      <v-col v-for="item in filteredEvents" :key="item.id" cols="12">
        <v-card border flat class="rounded-xl overflow-hidden shadow-sm">
          <v-row no-gutters>
            <v-col cols="12" sm="4">
              <v-img :src="item.image" height="200" cover />
            </v-col>
            <v-col cols="12" sm="8" class="pa-5">
              <div class="d-flex justify-space-between align-start">
                <div>
                  <div class="text-overline text-indigo font-weight-bold">{{ item.category }}</div>
                  <div class="text-h5 font-weight-bold">{{ item.name }}</div>
                  <div class="text-body-2 text-grey mb-4">{{ item.venue }}</div>
                </div>
                <v-chip :color="item.status === 'Live' ? 'red' : 'green'" variant="flat" size="small">{{ item.status }}</v-chip>
              </div>
              <v-btn color="indigo-darken-4" variant="flat" @click="openDetails(item)">View Details</v-btn>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>

    <v-dialog v-model="dialog" max-width="500">
      <v-card v-if="selectedEvent" class="rounded-xl">
        <v-img :src="selectedEvent.image" height="250" cover />
        <v-card-title>{{ selectedEvent.name }}</v-card-title>
        <v-card-text>Join the excitement at {{ selectedEvent.venue }}!</v-card-text>
        <v-card-actions><v-spacer /><v-btn @click="dialog = false">Close</v-btn></v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup>
import { ref, computed } from 'vue'
const search = ref('')
const dialog = ref(false)
const selectedEvent = ref(null)

const events = ref([
  { id: 1, name: 'BINI: Pantropiko Tour', category: 'Music', venue: 'New Frontier', status: 'Live', image: 'https://ee7bpeqviqm.exactdn.com/wp-content/uploads/2025/10/Downloaded_Instagram_Image-3-2.jpeg?strip=all&lossy=1&ssl=1' },
  { id: 2, name: 'PVL Finals', category: 'Sports', venue: 'Araneta', status: 'Scheduled', image: 'https://pilipinomirror.com/wp-content/uploads/2024/08/PVL-11.jpg' },
  { id: 3, name: 'PBA Finals', category: 'Sports', venue: 'Araneta', status: 'Scheduled', image: 'https://upload.wikimedia.org/wikipedia/en/5/5e/PBA_Finals_logo.png' }
])

const filteredEvents = computed(() => events.value.filter(e => e.name.toLowerCase().includes(search.value.toLowerCase())))
const openDetails = (item) => { selectedEvent.value = item; dialog.value = true; }
</script>