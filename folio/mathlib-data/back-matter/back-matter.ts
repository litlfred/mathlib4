import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Open problems and references",
  label: "chap:data-back-matter",
  tabLabel: "12",
  sections: [
    section({"title": "Open problems", "label": "sec:data-open-problems", "blocks": ["open-problems"]}),
    section({"title": "References", "label": "sec:data-references", "blocks": ["references"]}),
  ],
});
