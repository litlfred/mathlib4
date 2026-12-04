import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Open problems and references",
  label: "chap:geometry-back-matter",
  tabLabel: "5",
  sections: [
    section({"title": "Open problems", "label": "sec:geometry-open-problems", "blocks": ["open-problems"]}),
    section({"title": "References", "label": "sec:geometry-references", "blocks": ["references"]}),
  ],
});
