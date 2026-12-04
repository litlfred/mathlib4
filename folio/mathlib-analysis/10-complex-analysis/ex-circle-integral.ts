import { example } from "../../schema/builders";

export default example({
  "label": "ex:circle-integral",
  "title": "The integral of $1/z$",
  "interprets": "thm:cauchy-integral",
  "uses": [
    "thm:cauchy-integral"
  ]
});
