import { example } from "../../schema/builders";

export default example({
  "label": "ex:bernstein",
  "title": "Bernstein approximation of $|x - 1/2|$",
  "interprets": "thm:weierstrass",
  "uses": [
    "thm:weierstrass"
  ]
});
