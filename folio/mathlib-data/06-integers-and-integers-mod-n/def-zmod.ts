import { definition } from "../../schema/builders";

export default definition({
  "label": "def:zmod",
  "title": "integers modulo n",
  "defines": [
    "zmod"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:ZMod",
    "validation": "external"
  }
});
