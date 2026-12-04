import { example } from "../../schema/builders";

export default example({
  "label": "ex:sine-unbounded",
  "title": "Sine is unbounded on $\\mathbb{C}$",
  "interprets": "thm:liouville",
  "uses": [
    "thm:liouville"
  ]
});
