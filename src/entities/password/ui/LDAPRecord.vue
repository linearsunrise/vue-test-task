<template>
  <a-form-item class="form-item" name="tags">
    <a-input
      :value="value.tags.join('; ')"
      @update:value="value.tags = $event.split(/;\s?/gi)"
    />
  </a-form-item>
  <a-form-item class="form-item" name="type">
    <a-select v-model:value="value.type" @change="$emit('update', value)">
      <a-select-option
        v-for="(value, key) in options"
        :key="key"
        :value="value.value"
      >
        {{ value.label }}
      </a-select-option>
    </a-select>
  </a-form-item>
  <a-form-item
    class="form-item ldap-field__record-value"
    name="login"
    :rules="[{ required: true, message: '' }]"
  >
    <a-input v-model:value="value.login" required name="login" />
  </a-form-item>
  <DeleteOutlined @click="$emit('delete')" />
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
  &__record-value {
    grid-column: 3 / 5;
  }
}

.form-item {
  margin-bottom: 0;
}
</style>
