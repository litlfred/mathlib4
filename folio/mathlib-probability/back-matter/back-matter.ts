import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Open problems and references",
  label: "chap:probability-back-matter",
  tabLabel: "07",
  sections: [
    section({"title": "Open problems", "label": "sec:probability-open-problems", "blocks": ["open-problems"]}),
    section({"title": "References", "label": "sec:probability-references", "blocks": ["references"]}),
  ],
});
