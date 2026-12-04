import { definition } from "../../schema/builders";

export default definition({
  "label": "def:connected-space",
  "title": "connected space",
  "defines": [
    "connected-space"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:ConnectedSpace",
    "validation": "external"
  }
});
