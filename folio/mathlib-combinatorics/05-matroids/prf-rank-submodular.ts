import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:rank-submodular",
  "uses": [
    "thm:rank-submodular"
  ],
  "lean": {
    "ref": "mathlib:Matroid.eRk_inter_add_eRk_union_le",
    "validation": "external"
  },
  "of": "thm:rank-submodular"
});
