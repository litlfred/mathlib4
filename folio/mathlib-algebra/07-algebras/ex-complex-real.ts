import { example } from "../../schema/builders";

export default example({
  "label": "ex:complex-real",
  "title": "$\\mathbb{C}$ as an $\\mathbb{R}$-algebra; matrices as an algebra",
  "interprets": "thm:algebra-commutes",
  "uses": [
    "thm:algebra-commutes"
  ]
});
