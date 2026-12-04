import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Beyond the library, and references",
  label: "chap:back-matter",
  tabLabel: "4",
  sections: [
    section({"title": "What the library does not yet contain", "label": "sec:open-problems", "blocks": ["open-problems"]}),
    section({"title": "References", "label": "sec:references", "blocks": ["references"]}),
  ],
});
