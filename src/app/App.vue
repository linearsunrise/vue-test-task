<template>
  <div class="app">
    <PasswordsForm />
  </div>
</template>

<script setup lang="ts">
import PasswordsForm from "@/widgets/PasswordsForm.vue";
import "./styles/reset.scss";
</script>

<style scoped lang="scss">
.app {
  display: flex;

  height: 100vh;
  height: 100dvh;

  background-color: #2d2d2d;
}
</style>
