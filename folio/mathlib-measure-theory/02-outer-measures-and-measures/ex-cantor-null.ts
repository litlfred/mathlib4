import { example } from "../../schema/builders";

export default example({
  "label": "ex:cantor-null",
  "title": "The Cantor set has measure zero",
  "interprets": "thm:lebesgue-interval",
  "uses": [
    "thm:lebesgue-interval"
  ]
});
