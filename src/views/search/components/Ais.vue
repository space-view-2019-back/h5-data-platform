<template>
  <div :class="isLargeDisplay ? 'ais-pc' : 'ais-mobile'">
    <ais-ship />
    <ais-wind />
    <ais-track />
  </div>
</template>

<script>
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay';

import AisShip from './ais/AisShip.vue'
import AisWind from './ais/AisWind.vue'
import AisTrack from './ais/AisTrack.vue';
export default {
  components: { AisShip, AisWind, AisTrack },
  name: "Ais",
  setup() {
    const { isLargeDisplay } = useIsLargeDisplay()
    return {
      isLargeDisplay
    }
  },
};
</script>

<style lang="scss" scoped>
.ais-pc {
  border-radius: 12px;
  padding: 6px 4px;
  background-color: rgba(0, 0, 0, 0.3);
}
.ais-mobile {
  border-radius: 8px;
  padding: 1px 1px;
  background-color: rgba(0, 0, 0, 0.3);
}
</style>
