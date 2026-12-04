import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:goursat",
  "uses": [
    "thm:goursat"
  ],
  "lean": {
    "ref": "mathlib:Subgroup.goursat",
    "validation": "external"
  },
  "of": "thm:goursat"
});
