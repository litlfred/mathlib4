import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Open problems and references",
  label: "chap:dynamics-back-matter",
  tabLabel: "03",
  sections: [
    section({"title": "Open problems", "label": "sec:dynamics-open-problems", "blocks": ["open-problems"]}),
    section({"title": "References", "label": "sec:dynamics-references", "blocks": ["references"]}),
  ],
});
