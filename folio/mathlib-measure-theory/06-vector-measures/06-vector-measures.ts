import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Vector measures",
  label: "chap:06-vector-measures",
  tabLabel: "6",
  sections: [
    section({"title": "Overview", "label": "sec:06-vector-measures-overview", "blocks": ["06-vector-measures-overview"]}),
    section({"title": "Signed measures and their decompositions", "label": "sec:06-vector-measures-signed", "blocks": ["nar-signed-1", "thm-hahn", "prf-hahn", "nar-signed-2", "thm-jordan", "nar-signed-3", "ex-signed-density", "nar-signed-4", "guide-signed"]}),
    section({"title": "Variation and integration against vector measures", "label": "sec:06-vector-measures-variation", "blocks": ["nar-variation-1", "guide-variation"]}),
    section({"title": "Modules", "label": "sec:06-vector-measures-modules", "blocks": ["06-vector-measures-modules"]}),
  ],
});
