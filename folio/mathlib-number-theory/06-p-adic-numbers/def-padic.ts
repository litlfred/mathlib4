import { definition } from "../../schema/builders";

export default definition({
  "label": "def:padic",
  "title": "p-adic numbers",
  "defines": [
    "padic"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:Padic",
    "validation": "external"
  }
});
