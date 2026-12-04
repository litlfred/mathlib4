import { definition } from "../../schema/builders";

export default definition({
  "label": "def:seq",
  "title": "Possibly infinite sequences",
  "defines": [
    "seq"
  ],
  "uses": [
    "def:list-perm"
  ],
  "lean": {
    "ref": "mathlib:Stream'.Seq",
    "validation": "external"
  }
});
