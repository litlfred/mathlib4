import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Modules",
  label: "chap:06-modules",
  tabLabel: "6",
  sections: [
    section({"title": "Overview", "label": "sec:06-modules-overview", "blocks": ["06-modules-overview"]}),
    section({"title": "Modules", "label": "sec:06-modules-module", "blocks": ["nar-module-1", "def-module", "nar-module-2", "lem-smul-add", "nar-module-3", "ex-abelian-groups", "nar-module-4", "guide-module"]}),
    section({"title": "Submodules and their lattice", "label": "sec:06-modules-submodule", "blocks": ["guide-submodule"]}),
    section({"title": "Linear maps and equivalences", "label": "sec:06-modules-linmap", "blocks": ["guide-linmap"]}),
    section({"title": "Exact sequences, the five lemma and colimits of modules", "label": "sec:06-modules-exact", "blocks": ["guide-exact"]}),
    section({"title": "Direct sums", "label": "sec:06-modules-directsum", "blocks": ["guide-directsum"]}),
    section({"title": "Torsion, presentations and localized modules", "label": "sec:06-modules-struct", "blocks": ["guide-struct"]}),
    section({"title": "Lattices in real vector spaces", "label": "sec:06-modules-zlattice", "blocks": ["guide-zlattice"]}),
    section({"title": "Modules", "label": "sec:06-modules-modules", "blocks": ["06-modules-modules"]}),
  ],
});
