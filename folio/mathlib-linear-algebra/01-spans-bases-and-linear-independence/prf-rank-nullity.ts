import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:rank-nullity",
  "uses": [
    "thm:rank-nullity"
  ],
  "lean": {
    "ref": "mathlib:LinearMap.finrank_range_add_finrank_ker",
    "validation": "external"
  },
  "of": "thm:rank-nullity"
});
