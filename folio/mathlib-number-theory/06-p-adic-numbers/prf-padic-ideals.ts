import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:padic-ideals",
  "uses": [
    "thm:padic-ideals"
  ],
  "lean": {
    "ref": "mathlib:PadicInt.ideal_eq_span_pow_p",
    "validation": "external"
  },
  "of": "thm:padic-ideals"
});
