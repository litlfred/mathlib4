import { definition } from "../../schema/builders";

export default definition({
  "label": "def:list-perm",
  "title": "Permutations of lists",
  "defines": [
    "list-perm"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:List.Perm",
    "validation": "external"
  }
});
