import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:noether-normalization",
  "uses": [
    "thm:noether-normalization"
  ],
  "lean": {
    "ref": "mathlib:exists_finite_inj_algHom_of_fg",
    "validation": "external"
  },
  "of": "thm:noether-normalization"
});
