import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:localization-eq",
  "uses": [
    "thm:localization-eq"
  ],
  "lean": {
    "ref": "mathlib:Localization.mk_eq_mk_iff'",
    "validation": "external"
  },
  "of": "thm:localization-eq"
});
