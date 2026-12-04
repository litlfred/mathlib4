import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:tietze",
  "title": "The Tietze extension theorem",
  "uses": [
    "thm:urysohn"
  ],
  "lean": {
    "ref": "mathlib:ContinuousMap.exists_extension",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
