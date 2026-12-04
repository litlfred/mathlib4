import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:normal-fixed-point",
  "uses": [
    "thm:normal-fixed-point"
  ],
  "lean": {
    "ref": "mathlib:Ordinal.nfp_fp",
    "validation": "external"
  },
  "of": "thm:normal-fixed-point"
});
