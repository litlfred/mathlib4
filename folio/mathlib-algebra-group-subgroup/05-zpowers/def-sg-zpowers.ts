import { definition } from "../../schema/builders";

export default definition({
  "label": "def:sg-zpowers",
  "title": "Subgroup of integer powers",
  "uses": [
    "def:sg-subgroup"
  ],
  "lean": {
    "ref": "mathlib:Subgroup.zpowers",
    "validation": "external"
  }
});
