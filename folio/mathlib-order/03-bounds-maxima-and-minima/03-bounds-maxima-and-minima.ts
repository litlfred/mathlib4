import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Bounds, maxima and minima",
  label: "chap:03-bounds-maxima-and-minima",
  tabLabel: "3",
  sections: [
    section({"title": "Overview", "label": "sec:03-bounds-maxima-and-minima-overview", "blocks": ["03-bounds-maxima-and-minima-overview"]}),
    section({"title": "Bounds, suprema, maxima and minima", "label": "sec:03-bounds-maxima-and-minima-bounds", "blocks": ["nar-bounds-1", "thm-lub-unique", "prf-lub-unique", "nar-bounds-2", "ex-sup-open-interval", "nar-bounds-3", "ex-maximal-not-greatest", "nar-bounds-4", "guide-bounds"]}),
    section({"title": "Directed and cofinal sets", "label": "sec:03-bounds-maxima-and-minima-directed", "blocks": ["nar-directed-1", "guide-directed"]}),
    section({"title": "Modules", "label": "sec:03-bounds-maxima-and-minima-modules", "blocks": ["03-bounds-maxima-and-minima-modules"]}),
  ],
});
