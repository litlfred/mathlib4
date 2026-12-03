import { definition } from "../../schema/builders";

export default definition({
  "label": "def:is-big-o",
  "title": "big O",
  "defines": [
    "is-big-o"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:Asymptotics.IsBigO",
    "validation": "external"
  }
});
