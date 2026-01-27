<script setup>
import { ref } from 'vue'

// Control the popup form
const dialog = ref(false)
const newUser = ref({ name: '', email: '', role: 'Staff' })

// Your list of users (starting with the ones from your screenshot)
const users = ref([
  { name: 'Rolando C Intig Jr.', email: 'rolandointig@eventhub.ph', role: 'Admin', status: 'Active' },
  { name: 'Hazen Aguelo', email: 'hazenaguelo@staff.ph', role: 'Editor', status: 'Active' },
  { name: 'Gienela Dizon', email: 'gie.eladizon@staff.ph', role: 'Staff', status: 'Active' }
])

// Function to add the new person to the list
const addUser = () => {
  if (newUser.value.name && newUser.value.email) {
    users.value.push({
      ...newUser.value,
      status: 'Active'
    })
    // Reset and close
    newUser.value = { name: '', email: '', role: 'Staff' }
    dialog.value = false
  }
}
</script>

<template>
  <v-container>
    <div class="d-flex justify-space-between align-center mb-6">
      <h1 class="text-h4 font-weight-black text-indigo-darken-4">User Management</h1>
      <v-btn color="indigo-darken-4" prepend-icon="mdi-account-plus" rounded="lg" @click="dialog = true">
        ADD NEW USER
      </v-btn>
    </div>

    <v-card class="rounded-xl border" flat>
      <v-table>
        <thead>
          <tr>
            <th class="text-indigo-darken-4 font-weight-bold">USER</th>
            <th class="text-indigo-darken-4 font-weight-bold">ROLE</th>
            <th class="text-indigo-darken-4 font-weight-bold">STATUS</th>
            <th class="text-indigo-darken-4 font-weight-bold text-center">ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user.email">
            <td>
              <div class="d-flex align-center py-2">
                <v-avatar color="indigo-lighten-4" size="40" class="mr-3 text-indigo-darken-4 font-weight-bold">
                  {{ user.name.charAt(0) }}
                </v-avatar>
                <div>
                  <div class="font-weight-bold">{{ user.name }}</div>
                  <div class="text-caption text-grey">{{ user.email }}</div>
                </div>
              </div>
            </td>
            <td><v-chip size="small" color="indigo-lighten-4">{{ user.role }}</v-chip></td>
            <td>
              <v-chip size="small" color="success" variant="flat">
                <v-icon start icon="mdi-circle" size="10"></v-icon> {{ user.status }}
              </v-chip>
            </td>
            <td class="text-center">
              <v-btn icon="mdi-pencil" variant="text" color="blue" density="comfortable"></v-btn>
              <v-btn icon="mdi-delete" variant="text" color="red" density="comfortable"></v-btn>
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>

    <v-dialog v-model="dialog" max-width="500">
      <v-card class="rounded-xl pa-4">
        <v-card-title class="text-h5 font-weight-bold">Add New Staff</v-card-title>
        <v-card-text>
          <v-text-field v-model="newUser.name" label="Full Name" variant="outlined" rounded="lg" />
          <v-text-field v-model="newUser.email" label="Email Address" variant="outlined" rounded="lg" />
          <v-select 
            v-model="newUser.role" 
            :items="['Admin', 'Editor', 'Staff']" 
            label="Assign Role" 
            variant="outlined" 
            rounded="lg" 
          />
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn variant="text" @click="dialog = false">Cancel</v-btn>
          <v-btn color="indigo-darken-4" variant="flat" rounded="lg" class="px-6" @click="addUser">
            ADD USER
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>