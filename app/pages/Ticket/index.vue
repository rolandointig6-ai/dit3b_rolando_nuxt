<script setup>
import { ref } from 'vue'

const snackbar = ref(false)
const timeout = 3000

// This function runs when "BUY NOW" is clicked
const processPurchase = (eventName) => {
  // In a real app, you'd put payment logic here
  snackbar.value = true
}

const tickets = ref([
  { title: 'BINI VIP', price: 'P12000', img: 'https://ee7bpeqviqm.exactdn.com/wp-content/uploads/2025/10/Downloaded_Instagram_Image-3-2.jpeg?strip=all&lossy=1&ssl=1' },
  { title: 'PVL Finals', price: 'P500', img: 'https://pilipinomirror.com/wp-content/uploads/2024/08/PVL-11.jpg' },
  { title: 'PBA Finals', price: 'P12000', img: 'https://upload.wikimedia.org/wikipedia/en/5/5e/PBA_Finals_logo.png' }
])
</script>

<template>
  <v-container>
    <h1 class="text-h3 font-weight-bold mb-6">Tickets</h1>
    
    <v-row>
      <v-col v-for="ticket in tickets" :key="ticket.title" cols="12" md="4">
        <v-card class="rounded-xl elevation-4">
          <v-img :src="ticket.img" height="200" cover class="bg-grey-lighten-2"></v-img>
          <v-card-item>
            <v-card-title class="text-h5 font-weight-bold">{{ ticket.title }}</v-card-title>
            <v-card-subtitle class="text-indigo-darken-4 font-weight-black text-h6">
              {{ ticket.price }}
            </v-card-subtitle>
          </v-card-item>

          <v-card-actions class="pa-4">
            <v-btn 
              block 
              color="indigo-darken-4" 
              variant="flat" 
              size="large" 
              rounded="lg"
              @click="processPurchase(ticket.title)"
            >
              BUY NOW
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <v-snackbar
      v-model="snackbar"
      :timeout="timeout"
      color="success"
      location="bottom"
      rounded="pill"
    >
      <div class="text-center w-100">
        <v-icon start icon="mdi-check-circle"></v-icon>
        Your purchase has been successful!
      </div>
    </v-snackbar>
  </v-container>
</template>