<script setup lang="ts">
import { ref } from 'wevu'
import { Group11, Group11SlotA, Group11SlotB, Group11SlotC, Group11SlotD, Group11SlotE } from '../blocks/group-11'
import { Group12, Group12SlotA, Group12SlotB, Group12SlotC, Group12SlotD, Group12SlotE } from '../blocks/group-12'
import { Group13, Group13SlotA, Group13SlotB, Group13SlotC, Group13SlotD, Group13SlotE } from '../blocks/group-13'

const marker = 'DEMO_PAGE_11_V0'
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
    <Group11 v-model="selected0" :default-expanded="true">
      <Group11SlotA>
        <Group11SlotB>Group11 Action ({{ selected0 }})</Group11SlotB>
      </Group11SlotA>
      <Group11SlotC>
        <Group11SlotD
          v-for="option in options0"
          :key="option.value"
          :value="option.value"
        >
          <Group11SlotE :value="option.value">*</Group11SlotE>
          <text>{{ option.label }}</text>
        </Group11SlotD>
      </Group11SlotC>
    </Group11>

    <Group12 v-model="selected1" :default-expanded="true">
      <Group12SlotA>
        <Group12SlotB>Group12 Action ({{ selected1 }})</Group12SlotB>
      </Group12SlotA>
      <Group12SlotC>
        <Group12SlotD
          v-for="option in options1"
          :key="option.value"
          :value="option.value"
        >
          <Group12SlotE :value="option.value">*</Group12SlotE>
          <text>{{ option.label }}</text>
        </Group12SlotD>
      </Group12SlotC>
    </Group12>

    <Group13 v-model="selected2" :default-expanded="true">
      <Group13SlotA>
        <Group13SlotB>Group13 Action ({{ selected2 }})</Group13SlotB>
      </Group13SlotA>
      <Group13SlotC>
        <Group13SlotD
          v-for="option in options2"
          :key="option.value"
          :value="option.value"
        >
          <Group13SlotE :value="option.value">*</Group13SlotE>
          <text>{{ option.label }}</text>
        </Group13SlotD>
      </Group13SlotC>
    </Group13>
  </view>
</template>
