import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:sg-gc-map-comap",
  "title": "Image and inverse image are adjoint",
  "uses": [
    "def:sg-subgroup"
  ],
  "lean": {
    "ref": "mathlib:Subgroup.gc_map_comap",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
