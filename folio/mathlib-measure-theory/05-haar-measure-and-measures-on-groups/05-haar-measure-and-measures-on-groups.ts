import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Haar measure and measures on groups",
  label: "chap:05-haar-measure-and-measures-on-groups",
  tabLabel: "5",
  sections: [
    section({"title": "Overview", "label": "sec:05-haar-measure-and-measures-on-groups-overview", "blocks": ["05-haar-measure-and-measures-on-groups-overview"]}),
    section({"title": "Invariant measures and integrals on groups", "label": "sec:05-haar-measure-and-measures-on-groups-invariant", "blocks": ["nar-invariant-1", "def-haar-measure", "nar-invariant-2", "thm-haar-invariance", "nar-invariant-3", "thm-haar-unique", "prf-haar-unique", "nar-invariant-4", "ex-circle-haar", "nar-invariant-5", "guide-invariant"]}),
    section({"title": "Convolution, fundamental domains and lattice points", "label": "sec:05-haar-measure-and-measures-on-groups-lattices", "blocks": ["nar-lattices-1", "thm-minkowski", "prf-minkowski", "nar-lattices-2", "guide-lattices"]}),
    section({"title": "Modules", "label": "sec:05-haar-measure-and-measures-on-groups-modules", "blocks": ["05-haar-measure-and-measures-on-groups-modules"]}),
  ],
});
