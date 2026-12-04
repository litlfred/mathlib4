import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:nerve-quasicategory",
  "uses": [
    "thm:nerve-quasicategory"
  ],
  "lean": {
    "ref": "mathlib:CategoryTheory.Nerve.quasicategory",
    "validation": "external"
  },
  "of": "thm:nerve-quasicategory"
});
