import { example } from "../../schema/builders";

export default example({
  "label": "ex:rotation",
  "title": "A rotation has no real eigenvalue",
  "interprets": "thm:eigenvalue-exists",
  "uses": [
    "thm:eigenvalue-exists"
  ]
});
