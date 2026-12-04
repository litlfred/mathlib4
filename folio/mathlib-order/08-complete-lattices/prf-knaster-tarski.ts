import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:knaster-tarski",
  "uses": [
    "thm:knaster-tarski"
  ],
  "lean": {
    "ref": "mathlib:OrderHom.isLeast_lfp_le",
    "validation": "external"
  },
  "of": "thm:knaster-tarski"
});
