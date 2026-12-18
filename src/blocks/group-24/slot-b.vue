<script setup lang="ts">
import { useSlotConsumer } from '../../shared/context'

const props = defineProps<{
  customClass?: string
}>()

const { status, isSelected, isExpanded, onTap } = useSlotConsumer('slot-b')
</script>

<template>
  <view
    class="block-action"
    :class="[props.customClass, isSelected ? 'block-row--active' : '', isExpanded ? 'is-open' : '']"
    data-node="group-24-slot-b"
    :data-status="status"
    @tap="onTap"
  >
    <slot />
  </view>
</template>
