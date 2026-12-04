import { example } from "../../schema/builders";

export default example({
  "label": "ex:empty-functions",
  "title": "Functions out of an empty type",
  "interprets": "thm:empty-or-nonempty",
  "uses": [
    "thm:empty-or-nonempty"
  ]
});
