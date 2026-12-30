<script>
export default {
  name: "FooBar",
  data() {
    return {
      msg: "Hello this is <FooBar>",
    };
  },
};
</script>

<template>
  <p class="demo">
    {{ msg }}
  </p>
</template>
