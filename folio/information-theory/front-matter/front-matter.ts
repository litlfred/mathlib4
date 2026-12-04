import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Front matter",
  label: "chap:front-matter",
  tabLabel: "FM",
  sections: [
    section({"title": "Abstract", "label": "sec:abstract", "blocks": ["abstract"]}),
    section({"title": "Prologue", "label": "sec:prologue", "blocks": ["prologue"]}),
    section({"title": "Introduction", "label": "sec:introduction", "blocks": ["introduction"]}),
    section({"title": "Authors' note", "label": "sec:authors-note", "blocks": ["authors-note"]}),
  ],
});
