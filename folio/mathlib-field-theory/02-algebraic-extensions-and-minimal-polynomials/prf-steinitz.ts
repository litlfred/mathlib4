import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:steinitz",
  "uses": [
    "thm:steinitz"
  ],
  "lean": {
    "ref": "mathlib:IsAlgClosed.ringEquiv_of_equiv_of_char_eq",
    "validation": "external"
  },
  "of": "thm:steinitz"
});
