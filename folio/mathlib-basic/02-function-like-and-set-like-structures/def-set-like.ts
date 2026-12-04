import { definition } from "../../schema/builders";

export default definition({
  "label": "def:set-like",
  "title": "Set-like types",
  "defines": [
    "set-like"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:SetLike",
    "validation": "external"
  }
});
