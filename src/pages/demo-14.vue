<script setup lang="ts">
import { ref } from 'wevu'
import { Group14, Group14SlotA, Group14SlotB, Group14SlotC, Group14SlotD, Group14SlotE } from '../blocks/group-14'
import { Group15, Group15SlotA, Group15SlotB, Group15SlotC, Group15SlotD, Group15SlotE } from '../blocks/group-15'
import { Group16, Group16SlotA, Group16SlotB, Group16SlotC, Group16SlotD, Group16SlotE } from '../blocks/group-16'

const marker = 'DEMO_PAGE_14_V0'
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
    <Group14 v-model="selected0" :default-expanded="true">
      <Group14SlotA>
        <Group14SlotB>Group14 Action ({{ selected0 }})</Group14SlotB>
      </Group14SlotA>
      <Group14SlotC>
        <Group14SlotD
          v-for="option in options0"
          :key="option.value"
          :value="option.value"
        >
          <Group14SlotE :value="option.value">*</Group14SlotE>
          <text>{{ option.label }}</text>
        </Group14SlotD>
      </Group14SlotC>
    </Group14>

    <Group15 v-model="selected1" :default-expanded="true">
      <Group15SlotA>
        <Group15SlotB>Group15 Action ({{ selected1 }})</Group15SlotB>
      </Group15SlotA>
      <Group15SlotC>
        <Group15SlotD
          v-for="option in options1"
          :key="option.value"
          :value="option.value"
        >
          <Group15SlotE :value="option.value">*</Group15SlotE>
          <text>{{ option.label }}</text>
        </Group15SlotD>
      </Group15SlotC>
    </Group15>

    <Group16 v-model="selected2" :default-expanded="true">
      <Group16SlotA>
        <Group16SlotB>Group16 Action ({{ selected2 }})</Group16SlotB>
      </Group16SlotA>
      <Group16SlotC>
        <Group16SlotD
          v-for="option in options2"
          :key="option.value"
          :value="option.value"
        >
          <Group16SlotE :value="option.value">*</Group16SlotE>
          <text>{{ option.label }}</text>
        </Group16SlotD>
      </Group16SlotC>
    </Group16>
  </view>
</template>
