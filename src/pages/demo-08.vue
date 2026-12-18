<script setup lang="ts">
import { ref } from 'wevu'
import { Group08, Group08SlotA, Group08SlotB, Group08SlotC, Group08SlotD, Group08SlotE } from '../blocks/group-08'
import { Group09, Group09SlotA, Group09SlotB, Group09SlotC, Group09SlotD, Group09SlotE } from '../blocks/group-09'
import { Group10, Group10SlotA, Group10SlotB, Group10SlotC, Group10SlotD, Group10SlotE } from '../blocks/group-10'

const marker = 'DEMO_PAGE_08_V0'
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
    <Group08 v-model="selected0" :default-expanded="true">
      <Group08SlotA>
        <Group08SlotB>Group08 Action ({{ selected0 }})</Group08SlotB>
      </Group08SlotA>
      <Group08SlotC>
        <Group08SlotD
          v-for="option in options0"
          :key="option.value"
          :value="option.value"
        >
          <Group08SlotE :value="option.value">*</Group08SlotE>
          <text>{{ option.label }}</text>
        </Group08SlotD>
      </Group08SlotC>
    </Group08>

    <Group09 v-model="selected1" :default-expanded="true">
      <Group09SlotA>
        <Group09SlotB>Group09 Action ({{ selected1 }})</Group09SlotB>
      </Group09SlotA>
      <Group09SlotC>
        <Group09SlotD
          v-for="option in options1"
          :key="option.value"
          :value="option.value"
        >
          <Group09SlotE :value="option.value">*</Group09SlotE>
          <text>{{ option.label }}</text>
        </Group09SlotD>
      </Group09SlotC>
    </Group09>

    <Group10 v-model="selected2" :default-expanded="true">
      <Group10SlotA>
        <Group10SlotB>Group10 Action ({{ selected2 }})</Group10SlotB>
      </Group10SlotA>
      <Group10SlotC>
        <Group10SlotD
          v-for="option in options2"
          :key="option.value"
          :value="option.value"
        >
          <Group10SlotE :value="option.value">*</Group10SlotE>
          <text>{{ option.label }}</text>
        </Group10SlotD>
      </Group10SlotC>
    </Group10>
  </view>
</template>
