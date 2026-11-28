import { proposition } from "../../schema/builders";

export default proposition({
  "label": "prop:hamming-maps",
  "title": "Maps applied letter by letter",
  "uses": [
    "def:hamming-dist"
  ],
  "lean": {
    "ref": "mathlib:hammingDist_comp",
    "validation": "external"
  }
});
