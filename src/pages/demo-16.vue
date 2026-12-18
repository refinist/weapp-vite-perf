<script setup lang="ts">
import { ref } from 'wevu'
import { Group16, Group16SlotA, Group16SlotB, Group16SlotC, Group16SlotD, Group16SlotE } from '../blocks/group-16'
import { Group17, Group17SlotA, Group17SlotB, Group17SlotC, Group17SlotD, Group17SlotE } from '../blocks/group-17'
import { Group18, Group18SlotA, Group18SlotB, Group18SlotC, Group18SlotD, Group18SlotE } from '../blocks/group-18'

const marker = 'DEMO_PAGE_16_V0'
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
    <Group16 v-model="selected0" :default-expanded="true">
      <Group16SlotA>
        <Group16SlotB>Group16 Action ({{ selected0 }})</Group16SlotB>
      </Group16SlotA>
      <Group16SlotC>
        <Group16SlotD
          v-for="option in options0"
          :key="option.value"
          :value="option.value"
        >
          <Group16SlotE :value="option.value">*</Group16SlotE>
          <text>{{ option.label }}</text>
        </Group16SlotD>
      </Group16SlotC>
    </Group16>

    <Group17 v-model="selected1" :default-expanded="true">
      <Group17SlotA>
        <Group17SlotB>Group17 Action ({{ selected1 }})</Group17SlotB>
      </Group17SlotA>
      <Group17SlotC>
        <Group17SlotD
          v-for="option in options1"
          :key="option.value"
          :value="option.value"
        >
          <Group17SlotE :value="option.value">*</Group17SlotE>
          <text>{{ option.label }}</text>
        </Group17SlotD>
      </Group17SlotC>
    </Group17>

    <Group18 v-model="selected2" :default-expanded="true">
      <Group18SlotA>
        <Group18SlotB>Group18 Action ({{ selected2 }})</Group18SlotB>
      </Group18SlotA>
      <Group18SlotC>
        <Group18SlotD
          v-for="option in options2"
          :key="option.value"
          :value="option.value"
        >
          <Group18SlotE :value="option.value">*</Group18SlotE>
          <text>{{ option.label }}</text>
        </Group18SlotD>
      </Group18SlotC>
    </Group18>
  </view>
</template>
