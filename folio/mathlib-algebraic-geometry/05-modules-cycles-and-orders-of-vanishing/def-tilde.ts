import { definition } from "../../schema/builders";

export default definition({
  "label": "def:tilde",
  "title": "The sheaf attached to a module",
  "defines": [
    "tilde"
  ],
  "uses": [
    "thm:global-sections"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.tilde",
    "validation": "external"
  }
});
