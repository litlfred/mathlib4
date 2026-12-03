import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Front matter",
  label: "chap:front-matter",
  tabLabel: "FM",
  sections: [
    section({"title": "Introduction", "label": "sec:introduction", "blocks": ["introduction"]}),
  ],
});
