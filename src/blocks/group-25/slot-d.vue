<script setup lang="ts">
import { useSlotConsumer } from '../../shared/context'

const props = defineProps<{
  value?: string
  customClass?: string
}>()

const { status, isSelected, isExpanded, onTap } = useSlotConsumer('slot-d', { value: () => props.value })
</script>

<template>
  <view
    class="block-row"
    :class="[props.customClass, isSelected ? 'block-row--active' : '', isExpanded ? 'is-open' : '']"
    data-node="group-25-slot-d"
    :data-status="status"
    @tap="onTap"
  >
    <slot />
  </view>
</template>
