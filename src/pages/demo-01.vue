<script setup lang="ts">
import { ref } from 'wevu'
import { Group01, Group01SlotA, Group01SlotB, Group01SlotC, Group01SlotD, Group01SlotE } from '../blocks/group-01'
import { Group02, Group02SlotA, Group02SlotB, Group02SlotC, Group02SlotD, Group02SlotE } from '../blocks/group-02'
import { Group03, Group03SlotA, Group03SlotB, Group03SlotC, Group03SlotD, Group03SlotE } from '../blocks/group-03'

const marker = 'DEMO_PAGE_01_V0'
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
    <Group01 v-model="selected0" :default-expanded="true">
      <Group01SlotA>
        <Group01SlotB>Group01 Action ({{ selected0 }})</Group01SlotB>
      </Group01SlotA>
      <Group01SlotC>
        <Group01SlotD
          v-for="option in options0"
          :key="option.value"
          :value="option.value"
        >
          <Group01SlotE :value="option.value">*</Group01SlotE>
          <text>{{ option.label }}</text>
        </Group01SlotD>
      </Group01SlotC>
    </Group01>

    <Group02 v-model="selected1" :default-expanded="true">
      <Group02SlotA>
        <Group02SlotB>Group02 Action ({{ selected1 }})</Group02SlotB>
      </Group02SlotA>
      <Group02SlotC>
        <Group02SlotD
          v-for="option in options1"
          :key="option.value"
          :value="option.value"
        >
          <Group02SlotE :value="option.value">*</Group02SlotE>
          <text>{{ option.label }}</text>
        </Group02SlotD>
      </Group02SlotC>
    </Group02>

    <Group03 v-model="selected2" :default-expanded="true">
      <Group03SlotA>
        <Group03SlotB>Group03 Action ({{ selected2 }})</Group03SlotB>
      </Group03SlotA>
      <Group03SlotC>
        <Group03SlotD
          v-for="option in options2"
          :key="option.value"
          :value="option.value"
        >
          <Group03SlotE :value="option.value">*</Group03SlotE>
          <text>{{ option.label }}</text>
        </Group03SlotD>
      </Group03SlotC>
    </Group03>
  </view>
</template>
