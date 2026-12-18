<script setup lang="ts">
import { useSlotConsumer } from '../../shared/context'

const props = defineProps<{
  customClass?: string
}>()

const { status, isSelected, isExpanded, onTap } = useSlotConsumer('slot-a')
</script>

<template>
  <view
    class="block-box"
    :class="[props.customClass, isSelected ? 'block-row--active' : '', isExpanded ? 'is-open' : '']"
    data-node="group-06-slot-a"
    :data-status="status"
  >
    <slot />
  </view>
</template>
