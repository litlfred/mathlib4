import { proposition } from "../../schema/builders";

export default proposition({
  "label": "prop:adjunction-monad",
  "title": "Every adjunction gives a monad",
  "uses": [
    "def:monad",
    "def:adjunction"
  ],
  "lean": {
    "ref": "mathlib:CategoryTheory.Adjunction.toMonad",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
