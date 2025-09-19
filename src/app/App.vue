<template>
  <div class="app">
    <div class="app__wrapper">
      <PasswordsForm />
    </div>
  </div>
</template>

<script setup lang="ts">
import PasswordsForm from "@/widgets/PasswordsForm.vue";
import "./styles/reset.scss";
</script>

<style scoped lang="scss">
.app {
  display: flex;
  justify-content: center;

  height: 100vh;
  height: 100dvh;

  &__wrapper {
    display: flex;
    flex-direction: column;

    max-height: 100%;
  }
}
</style>
