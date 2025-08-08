<template>
  <v-select
    :label="label"
    :items="options"
    :model-value="modelValue"
    item-title="text"
    item-value="value"
    variant="plain"
    density="compact"
    hide-details
    :style="computedStyles"
    @update:modelValue="updateValue"
  />
</template>

<script>
export default {
  name: 'CustomSelect',
  props: {
    label: String,
    options: {
      type: Array,
      required: true
    },
    modelValue: [String, Number, null],
    isMobile: {
      type: Boolean,
      default: false
    }
  },
  emits: ['update:modelValue'],
computed: {
  computedStyles() {
    return {
      height: '30px',
      minHeight: '30px',
      fontSize: '13px',
      maxWidth: this.isMobile ? '100%' : '250px',
      width: this.isMobile ? '100%' : 'auto',
      '--v-input-control-height': '30px',
      '--v-input-padding-top': '2px',
      '--v-input-padding-bottom': '2px',
      borderRight: this.isMobile ? 'none' : '1px solid #ccc',
      borderBottom: this.isMobile ? '1px solid #ccc' : 'none',
      marginRight: this.isMobile ? '0' : '1rem',
      marginBottom: this.isMobile ? '1rem' : '0',
    }
  }
},
  methods: {
    updateValue(value) {
      this.$emit('update:modelValue', value)
    }
  }
}
</script>
