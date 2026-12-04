import { example } from "../../schema/builders";

export default example({
  "label": "ex:pell-two",
  "title": "Solutions of $x^2 - 2y^2 = 1$",
  "interprets": "thm:pell",
  "uses": [
    "thm:pell"
  ]
});
