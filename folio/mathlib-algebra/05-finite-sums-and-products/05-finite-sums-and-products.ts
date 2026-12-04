import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Finite sums and products",
  label: "chap:05-finite-sums-and-products",
  tabLabel: "5",
  sections: [
    section({"title": "Overview", "label": "sec:05-finite-sums-and-products-overview", "blocks": ["05-finite-sums-and-products-overview"]}),
    section({"title": "Key results", "label": "sec:05-finite-sums-and-products-key-results", "blocks": ["thm-gauss-sum", "prf-gauss-sum", "thm-geom-sum", "prf-geom-sum", "lem-prod-range-succ"]}),
    section({"title": "Examples", "label": "sec:05-finite-sums-and-products-examples", "blocks": ["ex-gauss-100", "ex-powers-of-two", "rem-gauss-history"]}),
    section({"title": "Modules", "label": "sec:05-finite-sums-and-products-modules", "blocks": ["05-finite-sums-and-products-modules"]}),
  ],
});
