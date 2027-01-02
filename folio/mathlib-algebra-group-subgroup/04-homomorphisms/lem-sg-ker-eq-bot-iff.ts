import { lemma } from "../../schema/builders";

export default lemma({
  "label": "lem:sg-ker-eq-bot-iff",
  "title": "Kernel and injectivity",
  "uses": [
    "def:sg-ker"
  ],
  "lean": {
    "ref": "mathlib:MonoidHom.ker_eq_bot_iff",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
