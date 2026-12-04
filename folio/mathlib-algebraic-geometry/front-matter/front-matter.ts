import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Front matter",
  label: "chap:front-matter",
  tabLabel: "FM",
  sections: [
    section({"title": "Abstract", "label": "sec:algebraic-geometry-abstract", "blocks": ["abstract"]}),
    section({"title": "Introduction", "label": "sec:introduction", "blocks": ["introduction"]}),
  ],
});
