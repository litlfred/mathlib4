import { definition } from "../../schema/builders";

export default definition({
  "label": "def:sg-normal",
  "title": "Normal subgroup",
  "uses": [
    "def:sg-subgroup"
  ],
  "lean": {
    "ref": "mathlib:Subgroup.Normal",
    "validation": "external"
  }
});
