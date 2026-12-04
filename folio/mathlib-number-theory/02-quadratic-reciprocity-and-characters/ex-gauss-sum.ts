import { example } from "../../schema/builders";

export default example({
  "label": "ex:gauss-sum",
  "title": "A Gauss sum modulo five",
  "interprets": "thm:gauss-sum-square",
  "uses": [
    "thm:gauss-sum-square"
  ]
});
