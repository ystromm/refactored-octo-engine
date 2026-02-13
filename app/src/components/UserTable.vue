<!-- A table of users -->
<script setup lang="ts">
import { ref, onMounted, watch } from "vue";
import { config } from "@/config";

interface User {
  id: string;
  name: string;
  email: string;
  telephone: string;
  address: string;
}

const users = ref<User[]>([]);
const limit = ref(10);
const offset = ref(0);
const total = ref(0);
const loading = ref(true);
const error = ref<string | null>(null);

async function fetchUsers() {
  loading.value = true;
  error.value = null;
  try {
    const params = new URLSearchParams({
      limit: String(limit.value),
      offset: String(offset.value),
    });
    const res = await fetch(`${config.apiBaseUrl}/digg/user?${params}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    users.value = data.users ?? [];
    total.value = data.total ?? 0;
  } catch (e) {
    error.value = e instanceof Error ? e.message : "Failed to load users";
  } finally {
    loading.value = false;
  }
}

onMounted(fetchUsers);
watch([offset, limit], fetchUsers);
</script>

<template>
  <p v-if="loading">Loading…</p>
  <p v-else-if="error" class="error">{{ error }}</p>
  <p v-else>
    {{ Math.floor(offset / limit) + 1 }} / {{ Math.ceil(total / limit) }}
    <button @click="offset -= limit" :disabled="offset <= 0">Previous</button>
    <button @click="offset += limit" :disabled="offset+limit >= total">Next</button>
  </p>
  <table>
    <thead>
      <tr>
        <th>Name</th>
        <th>Email</th>
        <th>Telephone</th>
        <th>Address</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="user in users" :key="user.id">
        <td>{{ user.name }}</td>
        <td>{{ user.email }}</td>
        <td>{{ user.telephone }}</td>
        <td>{{ user.address }}</td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
.error {
  color: #c00;
}
</style>
