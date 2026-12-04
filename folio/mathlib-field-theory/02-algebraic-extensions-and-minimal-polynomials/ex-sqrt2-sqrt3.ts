import { example } from "../../schema/builders";

export default example({
  "label": "ex:sqrt2-sqrt3",
  "title": "A primitive element for $\\mathbb{Q}(\\sqrt2, \\sqrt3)$",
  "interprets": "thm:primitive-element",
  "uses": [
    "thm:primitive-element"
  ]
});
