import { definition } from "../../schema/builders";

export default definition({
  "label": "def:pw-smul-set",
  "title": "Scaling a subset",
  "defines": [
    "scaled-subset"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:Set.smulSet",
    "validation": "external"
  }
});
