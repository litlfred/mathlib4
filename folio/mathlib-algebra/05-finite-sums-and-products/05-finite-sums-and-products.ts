import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Finite sums and products",
  label: "chap:05-finite-sums-and-products",
  tabLabel: "5",
  sections: [
    section({"title": "Overview", "label": "sec:05-finite-sums-and-products-overview", "blocks": ["05-finite-sums-and-products-overview"]}),
    section({"title": "Finite sums and products", "label": "sec:05-finite-sums-and-products-bigops", "blocks": ["nar-bigops-1", "thm-gauss-sum", "prf-gauss-sum", "nar-bigops-2", "ex-gauss-100", "nar-bigops-3", "rem-gauss-history", "nar-bigops-4", "thm-geom-sum", "prf-geom-sum", "nar-bigops-5", "ex-powers-of-two", "nar-bigops-6", "lem-prod-range-succ", "nar-bigops-7", "guide-bigops"]}),
    section({"title": "Sums and products in rings and fields", "label": "sec:05-finite-sums-and-products-ring", "blocks": ["guide-ring"]}),
    section({"title": "Finitely supported sums", "label": "sec:05-finite-sums-and-products-finsupp", "blocks": ["guide-finsupp"]}),
    section({"title": "Modules", "label": "sec:05-finite-sums-and-products-modules", "blocks": ["05-finite-sums-and-products-modules"]}),
  ],
});
