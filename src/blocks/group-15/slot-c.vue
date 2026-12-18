<script setup lang="ts">
import { useSlotConsumer } from '../../shared/context'

const props = defineProps<{
  customClass?: string
}>()

const { status, isSelected, isExpanded, onTap } = useSlotConsumer('slot-c')
</script>

<template>
  <view
    class="block-box"
    :class="[props.customClass, isSelected ? 'block-row--active' : '', isExpanded ? 'is-open' : '']"
    data-node="group-15-slot-c"
    :data-status="status"
  >
    <slot />
  </view>
</template>
