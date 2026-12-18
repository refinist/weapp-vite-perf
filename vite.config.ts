import { defineConfig } from 'weapp-vite/config'

const nativeSlotContext = process.env.NATIVE_SLOT_CONTEXT !== 'false'

export default defineConfig({
  weapp: {
    srcRoot: 'src',
    vue: {
      template: {
        scopedSlotsRequireProps: true,
        nativeSlotContext,
      },
    },
    wevu: {
      defaults: {
        component: {
          options: {
            virtualHost: true,
            styleIsolation: 'apply-shared',
          },
        },
      },
    },
  },
})
