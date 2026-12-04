import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Polynomials in several variables",
  label: "chap:09-polynomials-in-several-variables",
  tabLabel: "9",
  sections: [
    section({"title": "Overview", "label": "sec:09-polynomials-in-several-variables-overview", "blocks": ["09-polynomials-in-several-variables-overview"]}),
    section({"title": "Polynomials in several variables", "label": "sec:09-polynomials-in-several-variables-mv", "blocks": ["nar-mv-1", "def-mv-polynomial", "nar-mv-2", "thm-mv-universal", "nar-mv-3", "ex-mv-eval", "nar-mv-4", "guide-mv"]}),
    section({"title": "Modules", "label": "sec:09-polynomials-in-several-variables-modules", "blocks": ["09-polynomials-in-several-variables-modules"]}),
  ],
});
