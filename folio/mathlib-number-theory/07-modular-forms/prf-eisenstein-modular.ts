import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:eisenstein-modular",
  "uses": [
    "thm:eisenstein-modular"
  ],
  "lean": {
    "ref": "mathlib:ModularForm.eisensteinSeriesMF",
    "validation": "external"
  },
  "of": "thm:eisenstein-modular"
});
