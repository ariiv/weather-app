import { ref, watch, Ref } from 'vue'

export function useToggle(
  modelValue: Ref<boolean>,
  emit: (e: 'update:modelValue', value: boolean) => void
) {
  const localValue = ref(modelValue.value)

  watch(modelValue, (val) => {
    localValue.value = val
  })

  watch(localValue, (val) => {
    emit('update:modelValue', val)
  })

  return localValue
}
