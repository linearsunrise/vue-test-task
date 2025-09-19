<template>
  <div class="passwords-form">
    <PasswordRecord
      v-for="(value, key) in store[LocalStorageKeys.Records]"
      :value="value"
      :key="key"
      @delete="deletePassword(value.id)"
      @update="updateRecord(key, $event)"
    />
    <a-button @click="createPassword">Создать</a-button>
  </div>
</template>

<script lang="ts" setup>
import { usePasswordStore } from "@/entities/password/model/password.store";
import { LocalStorageKeys } from "@/entities/password/model/types";
import PasswordRecord from "@/entities/password/ui/PasswordRecord.vue";

import { RecordType } from "./types";

const { store, updateRecord, addRecord, deleteRecord } = usePasswordStore();

const createPassword = () => {
  addRecord({
    id: crypto.randomUUID(),
    login: "",
    tags: [],
    type: RecordType.Local,
    password: "",
  });
};

const deletePassword = (id: string) => {
  deleteRecord(id);
};
</script>

<style lang="scss" scoped>
.passwords-form {
  display: flex;
  flex-direction: column;
}
</style>
