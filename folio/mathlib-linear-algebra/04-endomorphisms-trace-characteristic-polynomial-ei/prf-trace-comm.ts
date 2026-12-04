import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:trace-comm",
  "uses": [
    "thm:trace-comm"
  ],
  "lean": {
    "ref": "mathlib:Matrix.trace_mul_comm",
    "validation": "external"
  },
  "of": "thm:trace-comm"
});
