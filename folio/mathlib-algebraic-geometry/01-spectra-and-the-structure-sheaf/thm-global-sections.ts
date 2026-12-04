import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:global-sections",
  "title": "Global sections of the structure sheaf",
  "uses": [
    "def:prime-spectrum"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.StructureSheaf.globalSectionsIso",
    "validation": "external"
  },
  "proofs": [
    "prf:global-sections"
  ],
  "tags": [
    "key-result"
  ]
});
