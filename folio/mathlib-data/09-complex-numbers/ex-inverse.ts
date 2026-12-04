import { example } from "../../schema/builders";

export default example({
  "label": "ex:inverse",
  "title": "Inverting a complex number",
  "interprets": "thm:mul-conj",
  "uses": [
    "thm:mul-conj"
  ]
});
