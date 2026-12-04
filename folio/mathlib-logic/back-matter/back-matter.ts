import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Open problems and references",
  label: "chap:logic-back-matter",
  tabLabel: "07",
  sections: [
    section({"title": "Open problems", "label": "sec:logic-open-problems", "blocks": ["open-problems"]}),
    section({"title": "References", "label": "sec:logic-references", "blocks": ["references"]}),
  ],
});
