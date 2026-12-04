import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Algebraic extensions and minimal polynomials",
  label: "chap:02-algebraic-extensions-and-minimal-polynomials",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-algebraic-extensions-and-minimal-polynomials-overview", "blocks": ["02-algebraic-extensions-and-minimal-polynomials-overview"]}),
    section({"title": "Minimal polynomials and conjugates", "label": "sec:02-algebraic-extensions-and-minimal-polynomials-minpoly", "blocks": ["nar-minpoly-1", "def-minimal-polynomial", "nar-minpoly-2", "thm-minpoly-irreducible", "prf-minpoly-irreducible", "nar-minpoly-3", "thm-minpoly-dvd", "prf-minpoly-dvd", "nar-minpoly-4", "thm-primitive-element", "prf-primitive-element", "nar-minpoly-5", "ex-sqrt2-sqrt3", "nar-minpoly-6", "guide-minpoly"]}),
    section({"title": "Splitting fields", "label": "sec:02-algebraic-extensions-and-minimal-polynomials-splitting", "blocks": ["nar-splitting-1", "thm-splitting-field-unique", "prf-splitting-field-unique", "nar-splitting-2", "guide-splitting"]}),
    section({"title": "Algebraic closures and real closed fields", "label": "sec:02-algebraic-extensions-and-minimal-polynomials-closure", "blocks": ["nar-closure-1", "thm-algebraic-closure-exists", "prf-algebraic-closure-exists", "nar-closure-2", "thm-algebraic-closure-unique", "prf-algebraic-closure-unique", "nar-closure-3", "thm-steinitz", "prf-steinitz", "nar-closure-4", "ex-complex-closure", "nar-closure-5", "thm-ax-grothendieck", "prf-ax-grothendieck", "nar-closure-6", "guide-closure"]}),
    section({"title": "Modules", "label": "sec:02-algebraic-extensions-and-minimal-polynomials-modules", "blocks": ["02-algebraic-extensions-and-minimal-polynomials-modules"]}),
  ],
});
