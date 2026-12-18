<script setup lang="ts">
import { useSlotConsumer } from '../../shared/context'

const props = defineProps<{
  value?: string
  customClass?: string
}>()

const { status, isSelected, isExpanded, onTap } = useSlotConsumer('slot-e', { value: () => props.value })
</script>

<template>
  <view
    class="block-box"
    :class="[props.customClass, isSelected ? 'block-row--active' : '', isExpanded ? 'is-open' : '']"
    data-node="group-02-slot-e"
    :data-status="status"
  >
    <slot />
  </view>
</template>
