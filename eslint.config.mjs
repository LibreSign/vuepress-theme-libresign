import { vuepress } from "eslint-config-vuepress";

export default vuepress({
  typescript: false,
  vue: {
    overrides: {
      // VuePress 1 runs on Vue 2, which has no Composition API.
      "vue/component-api-style": ["error", ["options"]],
    },
  },
});
