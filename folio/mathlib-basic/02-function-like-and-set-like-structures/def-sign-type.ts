import { definition } from "../../schema/builders";

export default definition({
  "label": "def:sign-type",
  "title": "The sign type",
  "defines": [
    "sign-type"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:SignType",
    "validation": "external"
  }
});
