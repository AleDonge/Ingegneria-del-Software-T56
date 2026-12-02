<script setup>
import { onMounted, ref } from 'vue'

const status = ref('Verifica in corso…')

onMounted(async () => {
  try {
    const response = await fetch('/api/v1/health')
    if (response.status === 503) {
      status.value = 'API raggiungibile; MongoDB non disponibile.'
    } else if (response.ok && (await response.json()).database === 'reachable') {
      status.value = 'API e MongoDB raggiungibili.'
    } else {
      status.value = 'Risposta inattesa dall’API.'
    }
  } catch {
    status.value = 'API non raggiungibile.'
  }
})
</script>

<template>
  <main>
    <h1>Facciamo Trento</h1>
    <p role="status">{{ status }}</p>
  </main>
</template>
