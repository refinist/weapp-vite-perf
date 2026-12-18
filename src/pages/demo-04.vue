<script setup lang="ts">
import { ref } from 'wevu'
import { Group04, Group04SlotA, Group04SlotB, Group04SlotC, Group04SlotD, Group04SlotE } from '../blocks/group-04'
import { Group05, Group05SlotA, Group05SlotB, Group05SlotC, Group05SlotD, Group05SlotE } from '../blocks/group-05'
import { Group06, Group06SlotA, Group06SlotB, Group06SlotC, Group06SlotD, Group06SlotE } from '../blocks/group-06'

const marker = 'DEMO_PAGE_04_V0'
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
    <Group04 v-model="selected0" :default-expanded="true">
      <Group04SlotA>
        <Group04SlotB>Group04 Action ({{ selected0 }})</Group04SlotB>
      </Group04SlotA>
      <Group04SlotC>
        <Group04SlotD
          v-for="option in options0"
          :key="option.value"
          :value="option.value"
        >
          <Group04SlotE :value="option.value">*</Group04SlotE>
          <text>{{ option.label }}</text>
        </Group04SlotD>
      </Group04SlotC>
    </Group04>

    <Group05 v-model="selected1" :default-expanded="true">
      <Group05SlotA>
        <Group05SlotB>Group05 Action ({{ selected1 }})</Group05SlotB>
      </Group05SlotA>
      <Group05SlotC>
        <Group05SlotD
          v-for="option in options1"
          :key="option.value"
          :value="option.value"
        >
          <Group05SlotE :value="option.value">*</Group05SlotE>
          <text>{{ option.label }}</text>
        </Group05SlotD>
      </Group05SlotC>
    </Group05>

    <Group06 v-model="selected2" :default-expanded="true">
      <Group06SlotA>
        <Group06SlotB>Group06 Action ({{ selected2 }})</Group06SlotB>
      </Group06SlotA>
      <Group06SlotC>
        <Group06SlotD
          v-for="option in options2"
          :key="option.value"
          :value="option.value"
        >
          <Group06SlotE :value="option.value">*</Group06SlotE>
          <text>{{ option.label }}</text>
        </Group06SlotD>
      </Group06SlotC>
    </Group06>
  </view>
</template>
