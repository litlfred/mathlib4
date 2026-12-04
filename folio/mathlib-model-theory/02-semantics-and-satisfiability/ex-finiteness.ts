import { example } from "../../schema/builders";

export default example({
  "label": "ex:finiteness",
  "title": "Finiteness is not first-order",
  "interprets": "thm:compactness",
  "uses": [
    "thm:compactness"
  ]
});
