import { lemma } from "../../schema/builders";

export default lemma({
  "label": "lem:sg-ker-eq-bot-iff",
  "title": "Injective exactly when the kernel is trivial",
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
