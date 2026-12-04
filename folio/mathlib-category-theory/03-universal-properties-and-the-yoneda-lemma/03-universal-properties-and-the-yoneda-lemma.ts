import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Universal properties and the Yoneda lemma",
  label: "chap:03-universal-properties-and-the-yoneda-lemma",
  tabLabel: "3",
  sections: [
    section({"title": "Overview", "label": "sec:03-universal-properties-and-the-yoneda-lemma-overview", "blocks": ["03-universal-properties-and-the-yoneda-lemma-overview"]}),
    section({"title": "The Yoneda lemma and representable functors", "label": "sec:03-universal-properties-and-the-yoneda-lemma-yoneda", "blocks": ["nar-yoneda-1", "def-yoneda", "nar-yoneda-2", "thm-yoneda-lemma", "prf-yoneda-lemma", "nar-yoneda-3", "cor-yoneda-embedding", "nar-yoneda-4", "ex-yoneda-product", "nar-yoneda-5", "rem-cayley", "nar-yoneda-6", "guide-yoneda"]}),
    section({"title": "Subobjects and subfunctors", "label": "sec:03-universal-properties-and-the-yoneda-lemma-subobjects", "blocks": ["guide-subobjects"]}),
    section({"title": "Generators and separators", "label": "sec:03-universal-properties-and-the-yoneda-lemma-generators", "blocks": ["guide-generators"]}),
    section({"title": "Modules", "label": "sec:03-universal-properties-and-the-yoneda-lemma-modules", "blocks": ["03-universal-properties-and-the-yoneda-lemma-modules"]}),
  ],
});
