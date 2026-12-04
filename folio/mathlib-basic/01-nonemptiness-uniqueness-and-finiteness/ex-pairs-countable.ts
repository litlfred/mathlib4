import { example } from "../../schema/builders";

export default example({
  "label": "ex:pairs-countable",
  "title": "Pairs of natural numbers",
  "interprets": "thm:countable-injective",
  "uses": [
    "thm:countable-injective"
  ]
});
