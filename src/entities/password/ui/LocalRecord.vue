<template>
  <a-form-item class="form-item" name="tags">
    <a-input
      :value="value.tags.map(({ text }) => text).join('; ')"
      @update:value="handleTagsUpdate"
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
    class="form-item"
    name="login"
    :rules="[{ required: true, message: '' }]"
  >
    <a-input v-model:value="value.login" required name="login" />
  </a-form-item>
  <a-form-item
    class="form-item"
    name="password"
    :rules="[{ required: true, message: '' }]"
  >
    <a-input-password
      v-model:value="value.password"
      autocomplete="password"
      required
    />
  </a-form-item>
  <DeleteOutlined @click="$emit('delete')" />
</template>

<script lang="ts" setup>
import { DeleteOutlined } from "@ant-design/icons-vue";
import { watch } from "vue";

import { passwordRecordSchema } from "@/shared/validation/password-record";

import { options } from "./constants";

import type {
  PasswordRecordComponentEmits,
  PasswordRecordComponentProps,
} from "./types";

const { value } = defineProps<PasswordRecordComponentProps>();

const emit = defineEmits<PasswordRecordComponentEmits>();

const handleTagsUpdate = (event: string) => {
  value.tags = event.split(/;\s?/gi).map((value) => ({ text: value }));
};

watch(
  () => value,
  (newValue) => {
    if (passwordRecordSchema.isValidSync(newValue)) {
      emit("update", newValue);
    }
  },
  {
    deep: true,
  },
);
</script>

<style scoped lang="scss">
.form-item {
  margin-bottom: 0;
}
</style>
