<script setup lang="ts">
import { ref } from 'wevu'
import { Group10, Group10SlotA, Group10SlotB, Group10SlotC, Group10SlotD, Group10SlotE } from '../blocks/group-10'
import { Group11, Group11SlotA, Group11SlotB, Group11SlotC, Group11SlotD, Group11SlotE } from '../blocks/group-11'
import { Group12, Group12SlotA, Group12SlotB, Group12SlotC, Group12SlotD, Group12SlotE } from '../blocks/group-12'

const marker = 'DEMO_PAGE_10_V0'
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
    <Group10 v-model="selected0" :default-expanded="true">
      <Group10SlotA>
        <Group10SlotB>Group10 Action ({{ selected0 }})</Group10SlotB>
      </Group10SlotA>
      <Group10SlotC>
        <Group10SlotD
          v-for="option in options0"
          :key="option.value"
          :value="option.value"
        >
          <Group10SlotE :value="option.value">*</Group10SlotE>
          <text>{{ option.label }}</text>
        </Group10SlotD>
      </Group10SlotC>
    </Group10>

    <Group11 v-model="selected1" :default-expanded="true">
      <Group11SlotA>
        <Group11SlotB>Group11 Action ({{ selected1 }})</Group11SlotB>
      </Group11SlotA>
      <Group11SlotC>
        <Group11SlotD
          v-for="option in options1"
          :key="option.value"
          :value="option.value"
        >
          <Group11SlotE :value="option.value">*</Group11SlotE>
          <text>{{ option.label }}</text>
        </Group11SlotD>
      </Group11SlotC>
    </Group11>

    <Group12 v-model="selected2" :default-expanded="true">
      <Group12SlotA>
        <Group12SlotB>Group12 Action ({{ selected2 }})</Group12SlotB>
      </Group12SlotA>
      <Group12SlotC>
        <Group12SlotD
          v-for="option in options2"
          :key="option.value"
          :value="option.value"
        >
          <Group12SlotE :value="option.value">*</Group12SlotE>
          <text>{{ option.label }}</text>
        </Group12SlotD>
      </Group12SlotC>
    </Group12>
  </view>
</template>
