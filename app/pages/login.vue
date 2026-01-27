<script setup>
definePageMeta({ layout: false })
const router = useRouter()

const email = ref('')
const password = ref('')
const loading = ref(false)

const handleLogin = () => {
  loading.value = true
  
  setTimeout(() => {
    localStorage.setItem('isLoggedIn', 'true')
    router.push('/events') 
    loading.value = false
  }, 1000)
}
</script>

<template>
  <v-app>
    <v-container fluid class="fill-height bg-indigo-lighten-5">
      <v-row align="center" justify="center">
        <v-col cols="12" sm="8" md="4">
          <v-card class="elevation-12 rounded-xl pa-8 text-center">
            <h1 class="text-h4 font-weight-black mb-2 text-indigo-darken-4">EVENTS SYSTEM</h1>
            
            <p class="mb-8 text-subtitle-1 text-grey-darken-1 font-italic">
              Streamlining your experiences, one event at a time.
            </p>
            
            <v-text-field 
              v-model="email" 
              label="Email Address" 
              variant="outlined" 
              rounded="lg" 
              prepend-inner-icon="mdi-email-outline"
            />
            <v-text-field 
              v-model="password" 
              label="Password" 
              type="password" 
              variant="outlined" 
              rounded="lg" 
              prepend-inner-icon="mdi-lock-outline"
            />
            
            <v-btn 
              block 
              color="indigo-darken-4" 
              size="x-large" 
              rounded="lg" 
              :loading="loading" 
              @click="handleLogin"
              class="mt-4"
            >
              SIGN IN
            </v-btn>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </v-app>
</template>