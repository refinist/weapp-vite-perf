<script setup lang="ts">
import { ref } from 'wevu'
import { Group24, Group24SlotA, Group24SlotB, Group24SlotC, Group24SlotD, Group24SlotE } from '../blocks/group-24'
import { Group25, Group25SlotA, Group25SlotB, Group25SlotC, Group25SlotD, Group25SlotE } from '../blocks/group-25'
import { Group01, Group01SlotA, Group01SlotB, Group01SlotC, Group01SlotD, Group01SlotE } from '../blocks/group-01'

const marker = 'DEMO_PAGE_24_V0'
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
    <Group24 v-model="selected0" :default-expanded="true">
      <Group24SlotA>
        <Group24SlotB>Group24 Action ({{ selected0 }})</Group24SlotB>
      </Group24SlotA>
      <Group24SlotC>
        <Group24SlotD
          v-for="option in options0"
          :key="option.value"
          :value="option.value"
        >
          <Group24SlotE :value="option.value">*</Group24SlotE>
          <text>{{ option.label }}</text>
        </Group24SlotD>
      </Group24SlotC>
    </Group24>

    <Group25 v-model="selected1" :default-expanded="true">
      <Group25SlotA>
        <Group25SlotB>Group25 Action ({{ selected1 }})</Group25SlotB>
      </Group25SlotA>
      <Group25SlotC>
        <Group25SlotD
          v-for="option in options1"
          :key="option.value"
          :value="option.value"
        >
          <Group25SlotE :value="option.value">*</Group25SlotE>
          <text>{{ option.label }}</text>
        </Group25SlotD>
      </Group25SlotC>
    </Group25>

    <Group01 v-model="selected2" :default-expanded="true">
      <Group01SlotA>
        <Group01SlotB>Group01 Action ({{ selected2 }})</Group01SlotB>
      </Group01SlotA>
      <Group01SlotC>
        <Group01SlotD
          v-for="option in options2"
          :key="option.value"
          :value="option.value"
        >
          <Group01SlotE :value="option.value">*</Group01SlotE>
          <text>{{ option.label }}</text>
        </Group01SlotD>
      </Group01SlotC>
    </Group01>
  </view>
</template>
