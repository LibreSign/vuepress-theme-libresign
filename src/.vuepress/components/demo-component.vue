<script>
export default {
  name: "DemoComponent",
  data() {
    return {
      msg: "Hello this is <demo-component>",
    };
  },
};
</script>

<template>
  <p class="demo">
    {{ msg }}
  </p>
</template>
