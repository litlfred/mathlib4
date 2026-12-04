import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Inner product spaces",
  label: "chap:03-inner-product-spaces",
  tabLabel: "3",
  sections: [
    section({"title": "Overview", "label": "sec:03-inner-product-spaces-overview", "blocks": ["03-inner-product-spaces-overview"]}),
    section({"title": "Definitions", "label": "sec:03-inner-product-spaces-definitions", "blocks": ["def-inner-product-space"]}),
    section({"title": "Key results", "label": "sec:03-inner-product-spaces-key-results", "blocks": ["thm-cauchy-schwarz-inner", "prf-cauchy-schwarz-inner", "thm-projection", "thm-riesz"]}),
    section({"title": "Examples", "label": "sec:03-inner-product-spaces-examples", "blocks": ["ex-projection-line"]}),
    section({"title": "Modules", "label": "sec:03-inner-product-spaces-modules", "blocks": ["03-inner-product-spaces-modules"]}),
  ],
});
