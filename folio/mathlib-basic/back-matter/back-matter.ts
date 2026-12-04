import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Open problems and references",
  label: "chap:basic-back-matter",
  tabLabel: "4",
  sections: [
    section({"title": "Open problems", "label": "sec:basic-open-problems", "blocks": ["open-problems"]}),
    section({"title": "References", "label": "sec:basic-references", "blocks": ["references"]}),
  ],
});
