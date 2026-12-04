import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Open problems and references",
  label: "chap:computability-back-matter",
  tabLabel: "06",
  sections: [
    section({"title": "Open problems", "label": "sec:computability-open-problems", "blocks": ["open-problems"]}),
    section({"title": "References", "label": "sec:computability-references", "blocks": ["references"]}),
  ],
});
