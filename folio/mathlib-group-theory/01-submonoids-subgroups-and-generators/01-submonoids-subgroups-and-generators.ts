import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Submonoids, subgroups and generators",
  label: "chap:01-submonoids-subgroups-and-generators",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-submonoids-subgroups-and-generators-overview", "blocks": ["01-submonoids-subgroups-and-generators-overview"]}),
    section({"title": "Subgroups, centres and centralisers", "label": "sec:01-submonoids-subgroups-and-generators-subgroups", "blocks": ["nar-subgroups-1", "def-subgroup", "nar-subgroups-2", "guide-subgroups"]}),
    section({"title": "Orders, exponents and generation", "label": "sec:01-submonoids-subgroups-and-generators-orders", "blocks": ["nar-orders-1", "thm-order-dvd-card", "nar-orders-2", "ex-orders-z12", "nar-orders-3", "guide-orders"]}),
    section({"title": "Archimedean groups and the Eckmann–Hilton argument", "label": "sec:01-submonoids-subgroups-and-generators-archimedean", "blocks": ["nar-archimedean-1", "thm-eckmann-hilton", "nar-archimedean-2", "ex-pi2", "nar-archimedean-3", "guide-archimedean"]}),
    section({"title": "Modules", "label": "sec:01-submonoids-subgroups-and-generators-modules", "blocks": ["01-submonoids-subgroups-and-generators-modules"]}),
  ],
});
