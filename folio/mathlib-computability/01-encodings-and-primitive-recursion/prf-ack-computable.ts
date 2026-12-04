import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:ack-computable",
  "uses": [
    "thm:ack-computable"
  ],
  "lean": {
    "ref": "mathlib:computable₂_ack",
    "validation": "external"
  },
  "of": "thm:ack-computable"
});
