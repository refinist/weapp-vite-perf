<script setup lang="ts">
import { ref } from 'wevu'
import { Group22, Group22SlotA, Group22SlotB, Group22SlotC, Group22SlotD, Group22SlotE } from '../blocks/group-22'
import { Group23, Group23SlotA, Group23SlotB, Group23SlotC, Group23SlotD, Group23SlotE } from '../blocks/group-23'
import { Group24, Group24SlotA, Group24SlotB, Group24SlotC, Group24SlotD, Group24SlotE } from '../blocks/group-24'

const marker = 'DEMO_PAGE_22_V0'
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
    <Group22 v-model="selected0" :default-expanded="true">
      <Group22SlotA>
        <Group22SlotB>Group22 Action ({{ selected0 }})</Group22SlotB>
      </Group22SlotA>
      <Group22SlotC>
        <Group22SlotD
          v-for="option in options0"
          :key="option.value"
          :value="option.value"
        >
          <Group22SlotE :value="option.value">*</Group22SlotE>
          <text>{{ option.label }}</text>
        </Group22SlotD>
      </Group22SlotC>
    </Group22>

    <Group23 v-model="selected1" :default-expanded="true">
      <Group23SlotA>
        <Group23SlotB>Group23 Action ({{ selected1 }})</Group23SlotB>
      </Group23SlotA>
      <Group23SlotC>
        <Group23SlotD
          v-for="option in options1"
          :key="option.value"
          :value="option.value"
        >
          <Group23SlotE :value="option.value">*</Group23SlotE>
          <text>{{ option.label }}</text>
        </Group23SlotD>
      </Group23SlotC>
    </Group23>

    <Group24 v-model="selected2" :default-expanded="true">
      <Group24SlotA>
        <Group24SlotB>Group24 Action ({{ selected2 }})</Group24SlotB>
      </Group24SlotA>
      <Group24SlotC>
        <Group24SlotD
          v-for="option in options2"
          :key="option.value"
          :value="option.value"
        >
          <Group24SlotE :value="option.value">*</Group24SlotE>
          <text>{{ option.label }}</text>
        </Group24SlotD>
      </Group24SlotC>
    </Group24>
  </view>
</template>
