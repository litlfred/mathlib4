import { example } from "../../schema/builders";

export default example({
  "label": "ex:even-presburger",
  "title": "Definable subsets of the natural numbers",
  "interprets": "thm:presburger-semilinear",
  "uses": [
    "thm:presburger-semilinear"
  ]
});
