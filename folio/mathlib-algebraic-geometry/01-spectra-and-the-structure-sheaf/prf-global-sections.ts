import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:global-sections",
  "uses": [
    "thm:global-sections"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.StructureSheaf.globalSectionsIso",
    "validation": "external"
  },
  "of": "thm:global-sections"
});
