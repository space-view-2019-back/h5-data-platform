
import { useStore } from "vuex";
import { toRefs, computed, reactive } from 'vue';

export default function () {

  const store = useStore();
  const map = computed(() => store.state.mapOptions.map);
  const state = reactive({
    map,
  });

  return {
    ...toRefs(state),
  }

}