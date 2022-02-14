
import { useStore } from "vuex";
import { computed } from 'vue';

export default function () {

  const store = useStore();
  const isLargeDisplay = computed(() => store.state.isLargeDisplay)

  return {
    isLargeDisplay,
  }

}