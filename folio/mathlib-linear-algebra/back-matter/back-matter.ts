import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Open problems and references",
  label: "chap:linear-algebra-back-matter",
  tabLabel: "10",
  sections: [
    section({"title": "Open problems", "label": "sec:linear-algebra-open-problems", "blocks": ["open-problems"]}),
    section({"title": "References", "label": "sec:linear-algebra-references", "blocks": ["references"]}),
  ],
});
