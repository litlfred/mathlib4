import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Finite abelian groups",
  label: "chap:08-finite-abelian-groups",
  tabLabel: "8",
  sections: [
    section({"title": "Overview", "label": "sec:08-finite-abelian-groups-overview", "blocks": ["08-finite-abelian-groups-overview"]}),
    section({"title": "Structure and duality", "label": "sec:08-finite-abelian-groups-finite-abelian", "blocks": ["nar-finite-abelian-1", "thm-structure", "nar-finite-abelian-2", "ex-order-72", "nar-finite-abelian-3", "ex-units-15", "nar-finite-abelian-4", "thm-duality", "nar-finite-abelian-5", "guide-finite-abelian"]}),
    section({"title": "Modules", "label": "sec:08-finite-abelian-groups-modules", "blocks": ["08-finite-abelian-groups-modules"]}),
  ],
});
