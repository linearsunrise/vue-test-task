<template>
  <div class="passwords-form">
    <div class="passwords-form__head">
      <h2>Учётные записи</h2>
      <a-button @click="createPassword">
        <PlusOutlined />
      </a-button>
    </div>
    <div class="passwords-form__table-head">
      <span>Метки</span>
      <span>Тип записи</span>
      <span>Логин</span>
      <span>Пароль</span>
    </div>
    <PasswordRecord
      v-for="(value, key) in store[LocalStorageKeys.Records]"
      :value="value"
      :key="key"
      @delete="deletePassword(value.id)"
      @update="updateRecord(key, $event)"
    />
  </div>
</template>

<script lang="ts" setup>
import { PlusOutlined } from "@ant-design/icons-vue";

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
  gap: 8px;

  padding: 24px;

  &__head {
    display: flex;
    gap: 16px;
  }

  &__table-head {
    display: grid;
    grid-template-columns: repeat(4, 1fr) 16px;
    gap: 8px;
  }
}
</style>
