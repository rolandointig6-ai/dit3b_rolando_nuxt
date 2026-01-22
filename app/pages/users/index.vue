<template>
  <v-container>
    <v-card title="Student & Staff Directory">
      <v-data-table :items="users">
        <template v-slot:item.role="{ value }">
          <v-chip :color="value === 'Admin' ? 'deep-purple' : 'grey'" size="small">
            {{ value }}
          </v-chip>
        </template>
        <template v-slot:item.actions>
          <v-btn icon="mdi-email-outline" variant="text" size="small"></v-btn>
          <v-btn icon="mdi-pencil" variant="text" size="small"></v-btn>
        </template>
      </v-data-table>
    </v-card>
  </v-container>
</template>

<script setup>
const users = [
  { name: 'John Doe', email: 'john@college.edu', role: 'Student', department: 'CS' },
  { name: 'Prof. Smith', email: 'smith@college.edu', role: 'Admin', department: 'Engineering' },
  { name: 'Jane Roe', email: 'jane@college.edu', role: 'Student', department: 'Arts' },
]
</script>