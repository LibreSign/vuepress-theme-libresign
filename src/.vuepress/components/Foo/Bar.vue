<script>
export default {
  name: "FooBar",
  data() {
    return {
      msg: "Hello this is <Foo-Bar>",
    };
  },
};
</script>

<template>
  <p class="demo">
    {{ msg }}
  </p>
</template>
