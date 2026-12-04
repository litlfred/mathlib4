import { example } from "../../schema/builders";

export default example({
  "label": "ex:two-squares",
  "title": "Primes as sums of two squares",
  "interprets": "thm:two-squares",
  "uses": [
    "thm:two-squares"
  ]
});
