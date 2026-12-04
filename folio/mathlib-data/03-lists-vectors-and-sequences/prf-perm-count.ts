import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:perm-count",
  "uses": [
    "thm:perm-count"
  ],
  "lean": {
    "ref": "mathlib:List.perm_iff_count",
    "validation": "external"
  },
  "of": "thm:perm-count"
});
