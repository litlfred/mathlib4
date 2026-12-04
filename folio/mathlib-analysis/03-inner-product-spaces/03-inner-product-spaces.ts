import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Inner product spaces",
  label: "chap:03-inner-product-spaces",
  tabLabel: "3",
  sections: [
    section({"title": "Overview", "label": "sec:03-inner-product-spaces-overview", "blocks": ["03-inner-product-spaces-overview"]}),
    section({"title": "Inner products, norms and orthogonality", "label": "sec:03-inner-product-spaces-basic", "blocks": ["nar-basic-1", "def-inner-product-space", "nar-basic-2", "thm-cauchy-schwarz-inner", "prf-cauchy-schwarz-inner", "nar-basic-3", "guide-basic"]}),
    section({"title": "Projections and the Riesz representation", "label": "sec:03-inner-product-spaces-projection", "blocks": ["nar-projection-1", "thm-projection", "nar-projection-2", "ex-projection-line", "nar-projection-3", "thm-riesz", "nar-projection-4", "guide-projection"]}),
    section({"title": "Self-adjoint operators and spectral theory", "label": "sec:03-inner-product-spaces-spectral", "blocks": ["guide-spectral"]}),
    section({"title": "Harmonic functions and the Laplacian", "label": "sec:03-inner-product-spaces-harmonic", "blocks": ["guide-harmonic"]}),
    section({"title": "Modules", "label": "sec:03-inner-product-spaces-modules", "blocks": ["03-inner-product-spaces-modules"]}),
  ],
});
