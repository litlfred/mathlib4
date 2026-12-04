import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Lattices and semilattices",
  label: "chap:07-lattices-and-semilattices",
  tabLabel: "7",
  sections: [
    section({"title": "Overview", "label": "sec:07-lattices-and-semilattices-overview", "blocks": ["07-lattices-and-semilattices-overview"]}),
    section({"title": "Lattices and their elements", "label": "sec:07-lattices-and-semilattices-lattices", "blocks": ["nar-lattices-1", "def-lattice", "nar-lattices-2", "thm-diamond", "prf-diamond", "nar-lattices-3", "ex-n5-m3", "nar-lattices-4", "guide-lattices"]}),
    section({"title": "Linear extensions and composition series", "label": "sec:07-lattices-and-semilattices-extensions", "blocks": ["nar-extensions-1", "thm-szpilrajn", "prf-szpilrajn", "nar-extensions-2", "thm-jordan-holder", "prf-jordan-holder", "nar-extensions-3", "ex-subgroup-lattice", "nar-extensions-4", "guide-extensions"]}),
    section({"title": "Equivalence relations and partitions", "label": "sec:07-lattices-and-semilattices-partitions", "blocks": ["nar-partitions-1", "guide-partitions"]}),
    section({"title": "Modules", "label": "sec:07-lattices-and-semilattices-modules", "blocks": ["07-lattices-and-semilattices-modules"]}),
  ],
});
