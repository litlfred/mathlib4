import { definition } from "../../schema/builders";

export default definition({
  "label": "def:ga-equidecomp",
  "title": "Equidecomposition",
  "defines": [
    "equidecomposition"
  ],
  "uses": [
    "def:ga-mul-action"
  ],
  "lean": {
    "ref": "mathlib:Equidecomp",
    "validation": "external"
  }
});
