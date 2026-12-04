import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Tensor products",
  label: "chap:06-tensor-products",
  tabLabel: "6",
  sections: [
    section({"title": "Overview", "label": "sec:06-tensor-products-overview", "blocks": ["06-tensor-products-overview"]}),
    section({"title": "Tensor products of modules", "label": "sec:06-tensor-products-tensor", "blocks": ["nar-tensor-1", "def-tensor-product", "nar-tensor-2", "thm-tensor-universal", "prf-tensor-universal", "nar-tensor-3", "ex-base-change", "nar-tensor-4", "thm-tensor-dimension", "prf-tensor-dimension", "nar-tensor-5", "ex-matrices", "nar-tensor-6", "guide-tensor"]}),
    section({"title": "Multilinear maps and tensor powers", "label": "sec:06-tensor-products-multilinear", "blocks": ["nar-multilinear-1", "nar-multilinear-2", "guide-multilinear"]}),
    section({"title": "Modules", "label": "sec:06-tensor-products-modules", "blocks": ["06-tensor-products-modules"]}),
  ],
});
