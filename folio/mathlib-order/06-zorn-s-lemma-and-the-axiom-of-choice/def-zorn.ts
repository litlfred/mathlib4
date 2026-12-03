import { definition } from "../../schema/builders";

export default definition({
  "label": "def:zorn",
  "title": "Zorn's lemma",
  "defines": [
    "zorn"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:zorn_le",
    "validation": "external"
  }
});
