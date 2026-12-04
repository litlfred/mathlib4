import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Open problems and references",
  label: "chap:condensed-back-matter",
  tabLabel: "04",
  sections: [
    section({"title": "Open problems", "label": "sec:condensed-open-problems", "blocks": ["open-problems"]}),
    section({"title": "References", "label": "sec:condensed-references", "blocks": ["references"]}),
  ],
});
