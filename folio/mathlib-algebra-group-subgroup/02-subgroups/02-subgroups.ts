import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Subgroups and normal subgroups",
  label: "chap:sg-subgroups",
  tabLabel: "2",
  sections: [
    section({"title": "Subgroups", "label": "sec:sg-subgroups", "blocks": ["sg-def-1", "def-sg-subgroup", "sg-def-2"]}),
    section({"title": "Normal subgroups", "label": "sec:sg-normal", "blocks": ["sg-def-2b", "def-sg-normal", "sg-def-3"]}),
  ],
});
