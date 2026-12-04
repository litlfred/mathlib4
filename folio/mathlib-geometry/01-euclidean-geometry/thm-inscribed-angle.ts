import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:inscribed-angle",
  "title": "The inscribed angle theorem",
  "uses": [
    "def:cospherical"
  ],
  "lean": {
    "ref": "mathlib:EuclideanGeometry.Cospherical.two_zsmul_oangle_eq",
    "validation": "external"
  },
  "proofs": [
    "prf:inscribed-angle"
  ],
  "tags": [
    "key-result"
  ]
});
