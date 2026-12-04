import { example } from "../../schema/builders";

export default example({
  "label": "ex:rationals-dyadic",
  "title": "The dyadic rationals look like the rationals",
  "interprets": "thm:cantor-dense",
  "uses": [
    "thm:cantor-dense"
  ]
});
