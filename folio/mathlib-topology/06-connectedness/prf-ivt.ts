import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:ivt",
  "uses": [
    "thm:ivt"
  ],
  "lean": {
    "ref": "mathlib:intermediate_value_Icc",
    "validation": "external"
  },
  "of": "thm:ivt"
});
