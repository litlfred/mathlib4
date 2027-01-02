import { definition } from "../../schema/builders";

export default definition({
  "label": "def:sg-ker",
  "title": "Kernel of a homomorphism",
  "defines": [
    "kernel-subgroup"
  ],
  "uses": [
    "def:sg-subgroup"
  ],
  "lean": {
    "ref": "mathlib:MonoidHom.ker",
    "validation": "external"
  }
});
