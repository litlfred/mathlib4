import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:inscribed-angle",
  "uses": [
    "thm:inscribed-angle"
  ],
  "lean": {
    "ref": "mathlib:EuclideanGeometry.Cospherical.two_zsmul_oangle_eq",
    "validation": "external"
  },
  "of": "thm:inscribed-angle"
});
