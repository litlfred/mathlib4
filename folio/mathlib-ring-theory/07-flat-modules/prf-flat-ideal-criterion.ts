import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:flat-ideal-criterion",
  "uses": [
    "thm:flat-ideal-criterion"
  ],
  "lean": {
    "ref": "mathlib:Module.Flat.iff_rTensor_injective",
    "validation": "external"
  },
  "of": "thm:flat-ideal-criterion"
});
