import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:sm-gc-map-comap",
  "uses": [
    "thm:sm-gc-map-comap"
  ],
  "lean": {
    "ref": "mathlib:Submonoid.gc_map_comap",
    "validation": "external"
  },
  "of": "thm:sm-gc-map-comap"
});
