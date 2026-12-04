import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Substructures and elementary maps",
  label: "chap:03-substructures-and-elementary-maps",
  tabLabel: "3",
  sections: [
    section({"title": "Overview", "label": "sec:03-substructures-and-elementary-maps-overview", "blocks": ["03-substructures-and-elementary-maps-overview"]}),
    section({"title": "Substructures and quotients", "label": "sec:03-substructures-and-elementary-maps-substructures", "blocks": ["nar-substructures-1", "guide-substructures"]}),
    section({"title": "Elementary maps and substructures", "label": "sec:03-substructures-and-elementary-maps-elementary", "blocks": ["nar-elementary-1", "thm-tarski-vaught", "prf-tarski-vaught", "nar-elementary-2", "guide-elementary"]}),
    section({"title": "Ultraproducts", "label": "sec:03-substructures-and-elementary-maps-ultraproducts", "blocks": ["nar-ultraproducts-1", "thm-los", "prf-los", "nar-ultraproducts-2", "ex-hyperreals", "nar-ultraproducts-3", "guide-ultraproducts"]}),
    section({"title": "Direct limits and Fraïssé limits", "label": "sec:03-substructures-and-elementary-maps-fraisse", "blocks": ["nar-fraisse-1", "thm-fraisse-unique", "prf-fraisse-unique", "nar-fraisse-2", "ex-rationals-fraisse", "nar-fraisse-3", "guide-fraisse"]}),
    section({"title": "Modules", "label": "sec:03-substructures-and-elementary-maps-modules", "blocks": ["03-substructures-and-elementary-maps-modules"]}),
  ],
});
