import { definition } from "../../schema/builders";

export default definition({
  "label": "def:ga-is-pretransitive",
  "title": "Pretransitive action",
  "defines": [
    "pretransitive-action"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:MulAction.IsPretransitive",
    "validation": "external"
  }
});
