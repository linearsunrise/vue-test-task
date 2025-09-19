<template>
  <a-form
    action="return false"
    :model="form"
    autocomplete="off"
    class="password-record"
    validateTrigger="blur"
  >
    <component
      :is="computedComponent"
      :value="form"
      @update="$emit('update', $event)"
      @delete="$emit('delete')"
    />
  </a-form>
</template>

<script lang="ts" setup>
import { computed, reactive } from "vue";

import { ComputedPasswordRecordComponent } from "./constants";

import type {
  PasswordRecordComponentEmits,
  PasswordRecordComponentProps,
} from "./types";

defineEmits<PasswordRecordComponentEmits>();

const { value } = defineProps<PasswordRecordComponentProps>();

const form = reactive(value);

const computedComponent = computed(() => {
  return ComputedPasswordRecordComponent[value.type]();
});
</script>

<style scoped lang="scss">
.password-record {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr 16px;
  gap: 8px;
  align-items: flex-start;
}
</style>
