import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:partrec-to-tm2",
  "uses": [
    "thm:partrec-to-tm2"
  ],
  "lean": {
    "ref": "mathlib:Turing.PartrecToTM2.tr_eval",
    "validation": "external"
  },
  "of": "thm:partrec-to-tm2"
});
