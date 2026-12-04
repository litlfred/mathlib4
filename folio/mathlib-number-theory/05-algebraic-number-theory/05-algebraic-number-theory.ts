import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Algebraic number theory",
  label: "chap:05-algebraic-number-theory",
  tabLabel: "5",
  sections: [
    section({"title": "Overview", "label": "sec:05-algebraic-number-theory-overview", "blocks": ["05-algebraic-number-theory-overview"]}),
    section({"title": "Number fields, embeddings and units", "label": "sec:05-algebraic-number-theory-number-fields", "blocks": ["nar-number-fields-1", "def-number-field", "nar-number-fields-2", "thm-minkowski-bound", "prf-minkowski-bound", "nar-number-fields-3", "ex-gaussian-class-number", "nar-number-fields-4", "thm-class-number-finite", "prf-class-number-finite", "nar-number-fields-5", "thm-hermite", "prf-hermite", "nar-number-fields-6", "thm-unit-theorem", "prf-unit-theorem", "nar-number-fields-7", "ex-units-sqrt-two", "nar-number-fields-8", "guide-number-fields"]}),
    section({"title": "Splitting of primes", "label": "sec:05-algebraic-number-theory-ramification", "blocks": ["nar-ramification-1", "thm-discriminant-gt-two", "prf-discriminant-gt-two", "nar-ramification-2", "guide-ramification"]}),
    section({"title": "Cyclotomic fields", "label": "sec:05-algebraic-number-theory-cyclotomic", "blocks": ["nar-cyclotomic-1", "guide-cyclotomic"]}),
    section({"title": "Completions, adeles and local fields", "label": "sec:05-algebraic-number-theory-adeles", "blocks": ["nar-adeles-1", "guide-adeles"]}),
    section({"title": "Modules", "label": "sec:05-algebraic-number-theory-modules", "blocks": ["05-algebraic-number-theory-modules"]}),
  ],
});
