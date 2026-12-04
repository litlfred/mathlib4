import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Open problems and references",
  label: "chap:analysis-back-matter",
  tabLabel: "13",
  sections: [
    section({"title": "Open problems", "label": "sec:analysis-open-problems", "blocks": ["open-problems"]}),
    section({"title": "References", "label": "sec:analysis-references", "blocks": ["references"]}),
  ],
});
