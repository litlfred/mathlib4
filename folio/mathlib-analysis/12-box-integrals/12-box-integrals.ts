import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Box integrals",
  label: "chap:12-box-integrals",
  tabLabel: "12",
  sections: [
    section({"title": "Overview", "label": "sec:12-box-integrals-overview", "blocks": ["12-box-integrals-overview"]}),
    section({"title": "Boxes, partitions and the box integral", "label": "sec:12-box-integrals-boxes", "blocks": ["nar-boxes-1", "thm-box-integrable", "nar-boxes-2", "thm-divergence", "nar-boxes-3", "ex-divergence-square", "nar-boxes-4", "guide-boxes"]}),
    section({"title": "Modules", "label": "sec:12-box-integrals-modules", "blocks": ["12-box-integrals-modules"]}),
  ],
});
