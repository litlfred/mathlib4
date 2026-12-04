import { lemma } from "../../schema/builders";

export default lemma({
  "label": "lem:leibniz",
  "title": "The bracket acts as a derivation",
  "uses": [
    "def:lie-ring"
  ],
  "lean": {
    "ref": "mathlib:leibniz_lie",
    "validation": "external"
  }
});
