import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Open problems and references",
  label: "chap:order-back-matter",
  tabLabel: "12",
  sections: [
    section({"title": "Open problems", "label": "sec:order-open-problems", "blocks": ["open-problems"]}),
    section({"title": "References", "label": "sec:order-references", "blocks": ["references"]}),
  ],
});
