import { example } from "../../schema/builders";

export default example({
  "label": "ex:sup-open-interval",
  "title": "A supremum that is not a maximum",
  "interprets": "thm:lub-unique",
  "uses": [
    "thm:lub-unique"
  ]
});
