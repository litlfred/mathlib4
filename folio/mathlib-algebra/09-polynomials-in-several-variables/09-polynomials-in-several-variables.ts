import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Polynomials in several variables",
  label: "chap:09-polynomials-in-several-variables",
  tabLabel: "9",
  sections: [
    section({"title": "Overview", "label": "sec:09-polynomials-in-several-variables-overview", "blocks": ["09-polynomials-in-several-variables-overview"]}),
    section({"title": "Definitions", "label": "sec:09-polynomials-in-several-variables-definitions", "blocks": ["def-mv-polynomial"]}),
    section({"title": "Key results", "label": "sec:09-polynomials-in-several-variables-key-results", "blocks": ["thm-mv-universal"]}),
    section({"title": "Examples", "label": "sec:09-polynomials-in-several-variables-examples", "blocks": ["ex-mv-eval"]}),
    section({"title": "Modules", "label": "sec:09-polynomials-in-several-variables-modules", "blocks": ["09-polynomials-in-several-variables-modules"]}),
  ],
});
