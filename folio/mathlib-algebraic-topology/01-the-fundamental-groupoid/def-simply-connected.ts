import { definition } from "../../schema/builders";

export default definition({
  "label": "def:simply-connected",
  "title": "Simply connected spaces",
  "defines": [
    "simply-connected"
  ],
  "uses": [
    "def:fundamental-groupoid"
  ],
  "lean": {
    "ref": "mathlib:SimplyConnectedSpace",
    "validation": "external"
  }
});
