<template>
  <div class="ldap-field">
    <a-input
      :value="value.tags.join('; ')"
      @update:value="value.tags = $event.split(/;\s?/gi)"
    />
    <a-select v-model:value="value.type" @change="$emit('update', value)">
      <a-select-option
        v-for="(value, key) in options"
        :key="key"
        :value="value.value"
      >
        {{ value.label }}
      </a-select-option>
    </a-select>
    <a-input
      :value="value.login"
      @update:value="
        (event: string) => {
          value.login = event;
        }
      "
    />
    <DeleteOutlined @click="$emit('delete')" />
  </div>
</template>

<script lang="ts" setup>
import { DeleteOutlined } from "@ant-design/icons-vue";
import { watch } from "vue";

import { options } from "./constants";

import type {
  PasswordRecordComponentEmits,
  PasswordRecordComponentProps,
} from "./types";

const { value } = defineProps<PasswordRecordComponentProps>();

const emit = defineEmits<PasswordRecordComponentEmits>();

watch(
  () => value,
  (newValue) => {
    emit("update", newValue);
  },
  {
    deep: true,
  },
);
</script>

<style scoped lang="scss">
.ldap-field {
  display: grid;
  grid-template-columns: 1fr 1fr 2fr 16px;
}
</style>
