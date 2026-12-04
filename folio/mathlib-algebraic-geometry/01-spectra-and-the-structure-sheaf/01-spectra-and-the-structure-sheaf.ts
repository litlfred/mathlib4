import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Spectra and the structure sheaf",
  label: "chap:01-spectra-and-the-structure-sheaf",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-spectra-and-the-structure-sheaf-overview", "blocks": ["01-spectra-and-the-structure-sheaf-overview"]}),
    section({"title": "The spectrum of a ring and its structure sheaf", "label": "sec:01-spectra-and-the-structure-sheaf-spectra", "blocks": ["nar-spectra-1", "def-prime-spectrum", "nar-spectra-2", "thm-global-sections", "prf-global-sections", "nar-spectra-3", "thm-stalk", "prf-stalk", "nar-spectra-4", "thm-gamma-spec", "prf-gamma-spec", "nar-spectra-5", "thm-spec-fully-faithful", "prf-spec-fully-faithful", "nar-spectra-6", "def-affine-scheme", "nar-spectra-7", "thm-affine-equivalence", "prf-affine-equivalence", "nar-spectra-8", "ex-spec-z", "nar-spectra-9", "ex-affine-line", "nar-spectra-10", "guide-spectra"]}),
    section({"title": "Projective spectra", "label": "sec:01-spectra-and-the-structure-sheaf-projective", "blocks": ["nar-projective-1", "thm-proj-proper", "prf-proj-proper", "nar-projective-2", "guide-projective"]}),
    section({"title": "Modules", "label": "sec:01-spectra-and-the-structure-sheaf-modules", "blocks": ["01-spectra-and-the-structure-sheaf-modules"]}),
  ],
});
