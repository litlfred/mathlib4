import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Universal properties and the Yoneda lemma",
  label: "chap:03-universal-properties-and-the-yoneda-lemma",
  tabLabel: "3",
  sections: [
    section({"title": "Overview", "label": "sec:03-universal-properties-and-the-yoneda-lemma-overview", "blocks": ["03-universal-properties-and-the-yoneda-lemma-overview"]}),
    section({"title": "Definitions", "label": "sec:03-universal-properties-and-the-yoneda-lemma-definitions", "blocks": ["def-yoneda"]}),
    section({"title": "Key results", "label": "sec:03-universal-properties-and-the-yoneda-lemma-key-results", "blocks": ["thm-yoneda-lemma", "prf-yoneda-lemma", "cor-yoneda-embedding"]}),
    section({"title": "Examples", "label": "sec:03-universal-properties-and-the-yoneda-lemma-examples", "blocks": ["ex-yoneda-product", "rem-cayley"]}),
    section({"title": "How the modules fit together", "label": "sec:03-universal-properties-and-the-yoneda-lemma-guide", "blocks": ["guide-yoneda", "guide-subobjects", "guide-generators"]}),
    section({"title": "Modules", "label": "sec:03-universal-properties-and-the-yoneda-lemma-modules", "blocks": ["03-universal-properties-and-the-yoneda-lemma-modules"]}),
  ],
});
