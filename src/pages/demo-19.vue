<script setup lang="ts">
import { ref } from 'wevu'
import { Group19, Group19SlotA, Group19SlotB, Group19SlotC, Group19SlotD, Group19SlotE } from '../blocks/group-19'
import { Group20, Group20SlotA, Group20SlotB, Group20SlotC, Group20SlotD, Group20SlotE } from '../blocks/group-20'
import { Group21, Group21SlotA, Group21SlotB, Group21SlotC, Group21SlotD, Group21SlotE } from '../blocks/group-21'

const marker = 'DEMO_PAGE_19_V0'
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
    <Group19 v-model="selected0" :default-expanded="true">
      <Group19SlotA>
        <Group19SlotB>Group19 Action ({{ selected0 }})</Group19SlotB>
      </Group19SlotA>
      <Group19SlotC>
        <Group19SlotD
          v-for="option in options0"
          :key="option.value"
          :value="option.value"
        >
          <Group19SlotE :value="option.value">*</Group19SlotE>
          <text>{{ option.label }}</text>
        </Group19SlotD>
      </Group19SlotC>
    </Group19>

    <Group20 v-model="selected1" :default-expanded="true">
      <Group20SlotA>
        <Group20SlotB>Group20 Action ({{ selected1 }})</Group20SlotB>
      </Group20SlotA>
      <Group20SlotC>
        <Group20SlotD
          v-for="option in options1"
          :key="option.value"
          :value="option.value"
        >
          <Group20SlotE :value="option.value">*</Group20SlotE>
          <text>{{ option.label }}</text>
        </Group20SlotD>
      </Group20SlotC>
    </Group20>

    <Group21 v-model="selected2" :default-expanded="true">
      <Group21SlotA>
        <Group21SlotB>Group21 Action ({{ selected2 }})</Group21SlotB>
      </Group21SlotA>
      <Group21SlotC>
        <Group21SlotD
          v-for="option in options2"
          :key="option.value"
          :value="option.value"
        >
          <Group21SlotE :value="option.value">*</Group21SlotE>
          <text>{{ option.label }}</text>
        </Group21SlotD>
      </Group21SlotC>
    </Group21>
  </view>
</template>
