import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:ss-gc-map-comap",
  "title": "Image and inverse image",
  "uses": [
    "def:ss-subsemigroup"
  ],
  "lean": {
    "ref": "mathlib:Subsemigroup.gc_map_comap",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
