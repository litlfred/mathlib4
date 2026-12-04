import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Rings and fields",
  label: "chap:04-rings-and-fields",
  tabLabel: "4",
  sections: [
    section({"title": "Overview", "label": "sec:04-rings-and-fields-overview", "blocks": ["04-rings-and-fields-overview"]}),
    section({"title": "Semirings and rings", "label": "sec:04-rings-and-fields-rings", "blocks": ["nar-rings-1", "def-ring", "nar-rings-2", "def-commutative-ring", "nar-rings-3", "def-field", "nar-rings-4", "def-ring-hom", "nar-rings-5", "thm-neg-mul-neg", "prf-neg-mul-neg", "nar-rings-6", "ex-matrix-signs", "nar-rings-7", "rem-rule-of-signs", "nar-rings-8", "guide-rings"]}),
    section({"title": "Subrings, subsemirings and quotient rings", "label": "sec:04-rings-and-fields-sub", "blocks": ["guide-sub"]}),
    section({"title": "Fields and Euclidean domains", "label": "sec:04-rings-and-fields-fields", "blocks": ["guide-fields"]}),
    section({"title": "Characteristic", "label": "sec:04-rings-and-fields-char", "blocks": ["guide-char"]}),
    section({"title": "Star rings and the centre", "label": "sec:04-rings-and-fields-star", "blocks": ["guide-star"]}),
    section({"title": "Specific rings and algebras", "label": "sec:04-rings-and-fields-special", "blocks": ["guide-special"]}),
    section({"title": "Continued fractions, discriminants and recurrences", "label": "sec:04-rings-and-fields-arith", "blocks": ["guide-arith"]}),
    section({"title": "Groups acting on rings", "label": "sec:04-rings-and-fields-ringact", "blocks": ["guide-ringact"]}),
    section({"title": "Modules", "label": "sec:04-rings-and-fields-modules", "blocks": ["04-rings-and-fields-modules"]}),
  ],
});
