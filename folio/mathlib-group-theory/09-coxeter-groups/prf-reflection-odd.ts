import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:reflection-odd",
  "uses": [
    "thm:reflection-odd"
  ],
  "lean": {
    "ref": "mathlib:CoxeterSystem.IsReflection.odd_length",
    "validation": "external"
  },
  "of": "thm:reflection-odd"
});
