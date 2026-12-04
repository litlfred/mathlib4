import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "The basic number systems",
  label: "chap:03-the-basic-number-systems",
  tabLabel: "3",
  sections: [
    section({"title": "Overview", "label": "sec:03-the-basic-number-systems-overview", "blocks": ["03-the-basic-number-systems-overview"]}),
    section({"title": "The real numbers", "label": "sec:03-the-basic-number-systems-reals", "blocks": ["nar-reals-1", "def-real", "nar-reals-2", "thm-real-lub", "prf-real-lub", "nar-reals-3", "ex-sqrt-two-sup", "nar-reals-4", "thm-archimedean-embedding", "prf-archimedean-embedding", "nar-reals-5", "ex-integers-in-reals", "nar-reals-6", "guide-reals"]}),
    section({"title": "Nonnegative and extended nonnegative reals", "label": "sec:03-the-basic-number-systems-extended", "blocks": ["nar-extended-1", "def-nnreal", "nar-extended-2", "def-ennreal", "nar-extended-3", "thm-top-mul", "prf-top-mul", "nar-extended-4", "ex-infinite-series", "nar-extended-5", "thm-to-real-add", "prf-to-real-add", "nar-extended-6", "guide-extended"]}),
    section({"title": "Conjugate exponents", "label": "sec:03-the-basic-number-systems-holder", "blocks": ["nar-holder-1", "def-holder-conjugate", "nar-holder-2", "thm-two-two", "prf-two-two", "nar-holder-3", "guide-holder"]}),
    section({"title": "The complex numbers", "label": "sec:03-the-basic-number-systems-complex", "blocks": ["nar-complex-1", "def-complex", "nar-complex-2", "thm-complex-ext", "prf-complex-ext", "nar-complex-3", "guide-complex"]}),
    section({"title": "Modules", "label": "sec:03-the-basic-number-systems-modules", "blocks": ["03-the-basic-number-systems-modules"]}),
  ],
});
