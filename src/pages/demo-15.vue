<script setup lang="ts">
import { ref } from 'wevu'
import { Group15, Group15SlotA, Group15SlotB, Group15SlotC, Group15SlotD, Group15SlotE } from '../blocks/group-15'
import { Group16, Group16SlotA, Group16SlotB, Group16SlotC, Group16SlotD, Group16SlotE } from '../blocks/group-16'
import { Group17, Group17SlotA, Group17SlotB, Group17SlotC, Group17SlotD, Group17SlotE } from '../blocks/group-17'

const marker = 'DEMO_PAGE_15_V0'
const selected0 = ref('opt-1')
const selected1 = ref('opt-2')
const selected2 = ref('opt-1')

const options0 = ref([
  { value: 'opt-1', label: 'Alpha' },
  { value: 'opt-2', label: 'Beta' },
  { value: 'opt-3', label: 'Gamma' },
])
const options1 = ref([
  { value: 'opt-1', label: 'First' },
  { value: 'opt-2', label: 'Second' },
  { value: 'opt-3', label: 'Third' },
])
const options2 = ref([
  { value: 'opt-1', label: 'One' },
  { value: 'opt-2', label: 'Two' },
  { value: 'opt-3', label: 'Three' },
])
</script>

<template>
  <view class="bench-page">
    <text class="page-marker">{{ marker }}</text>
    <Group15 v-model="selected0" :default-expanded="true">
      <Group15SlotA>
        <Group15SlotB>Group15 Action ({{ selected0 }})</Group15SlotB>
      </Group15SlotA>
      <Group15SlotC>
        <Group15SlotD
          v-for="option in options0"
          :key="option.value"
          :value="option.value"
        >
          <Group15SlotE :value="option.value">*</Group15SlotE>
          <text>{{ option.label }}</text>
        </Group15SlotD>
      </Group15SlotC>
    </Group15>

    <Group16 v-model="selected1" :default-expanded="true">
      <Group16SlotA>
        <Group16SlotB>Group16 Action ({{ selected1 }})</Group16SlotB>
      </Group16SlotA>
      <Group16SlotC>
        <Group16SlotD
          v-for="option in options1"
          :key="option.value"
          :value="option.value"
        >
          <Group16SlotE :value="option.value">*</Group16SlotE>
          <text>{{ option.label }}</text>
        </Group16SlotD>
      </Group16SlotC>
    </Group16>

    <Group17 v-model="selected2" :default-expanded="true">
      <Group17SlotA>
        <Group17SlotB>Group17 Action ({{ selected2 }})</Group17SlotB>
      </Group17SlotA>
      <Group17SlotC>
        <Group17SlotD
          v-for="option in options2"
          :key="option.value"
          :value="option.value"
        >
          <Group17SlotE :value="option.value">*</Group17SlotE>
          <text>{{ option.label }}</text>
        </Group17SlotD>
      </Group17SlotC>
    </Group17>
  </view>
</template>
