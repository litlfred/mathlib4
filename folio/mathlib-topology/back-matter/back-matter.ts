import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Open problems and references",
  label: "chap:topology-back-matter",
  tabLabel: "16",
  sections: [
    section({"title": "Open problems", "label": "sec:topology-open-problems", "blocks": ["open-problems"]}),
    section({"title": "References", "label": "sec:topology-references", "blocks": ["references"]}),
  ],
});
