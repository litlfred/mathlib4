import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:banach-fixed-point",
  "uses": [
    "thm:banach-fixed-point"
  ],
  "lean": {
    "ref": "mathlib:ContractingWith.exists_fixedPoint",
    "validation": "external"
  },
  "of": "thm:banach-fixed-point"
});
