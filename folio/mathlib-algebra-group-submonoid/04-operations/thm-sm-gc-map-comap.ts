import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:sm-gc-map-comap",
  "title": "Image and inverse image",
  "uses": [
    "def:sm-submonoid"
  ],
  "lean": {
    "ref": "mathlib:Submonoid.gc_map_comap",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
