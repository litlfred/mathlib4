import { example } from "../../schema/builders";

export default example({
  "label": "ex:power-set-of-nat",
  "title": "The power set of the natural numbers",
  "interprets": "thm:cantor",
  "uses": [
    "thm:cantor"
  ]
});
