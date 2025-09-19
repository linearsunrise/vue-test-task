<template>
  <component
    :is="computedComponent"
    :value="value"
    @update="$emit('update', $event)"
  />
</template>

<script lang="ts" setup>
import { computed } from "vue";

import { ComputedPasswordRecordComponent } from "./constants";

import type {
  PasswordRecordComponentEmits,
  PasswordRecordComponentProps,
} from "./types";

defineEmits<PasswordRecordComponentEmits>();

const { value } = defineProps<PasswordRecordComponentProps>();

const computedComponent = computed(() => {
  return ComputedPasswordRecordComponent[value.type]();
});
</script>
