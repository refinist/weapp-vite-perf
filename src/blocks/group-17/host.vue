<script setup lang="ts">
import { useSlotProvider } from '../../shared/context'

const props = defineProps<{
  modelValue?: string
  locked?: boolean
  defaultExpanded?: boolean
  customClass?: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const { status } = useSlotProvider({
  groupId: 'group-17',
  modelValue: () => props.modelValue,
  locked: () => props.locked,
  defaultExpanded: props.defaultExpanded,
  onUpdate: (val) => emit('update:modelValue', val),
})
</script>

<template>
  <view
    class="block-box"
    :class="props.customClass"
    data-node="group-17-host"
    :data-status="status"
  >
    <slot />
  </view>
</template>
