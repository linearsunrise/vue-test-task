const { propertyOrdering } = require("stylelint-semantic-groups");

module.exports = {
  plugins: ["stylelint-order"],
  extends: [
    "stylelint-config-standard-scss",
    "stylelint-config-standard-vue/scss",
  ],
  overrides: [
    {
      files: ["*.vue", "**/*.vue"],
    },
  ],
  rules: {
    /* optional by recommended */
    "order/order": [
      "custom-properties",
      "dollar-variables",
      "declarations",
      "at-rules", // <-- important, `@media` should go before `&:pseudo`
      "rules",
    ],
    /* the actual usage of this package */
    "order/properties-order": propertyOrdering,
    "declaration-empty-line-before": null,
    "declaration-block-no-redundant-longhand-properties": null,
    "selector-class-pattern": null,
  },
};
