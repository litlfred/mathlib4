import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:omega-nonempty",
  "uses": [
    "thm:omega-nonempty"
  ],
  "lean": {
    "ref": "mathlib:nonempty_omegaLimit",
    "validation": "external"
  },
  "of": "thm:omega-nonempty"
});
