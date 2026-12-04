import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:fraisse-unique",
  "uses": [
    "thm:fraisse-unique"
  ],
  "lean": {
    "ref": "mathlib:FirstOrder.Language.IsFraisseLimit.nonempty_equiv",
    "validation": "external"
  },
  "of": "thm:fraisse-unique"
});
