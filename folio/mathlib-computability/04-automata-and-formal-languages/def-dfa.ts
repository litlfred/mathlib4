import { definition } from "../../schema/builders";

export default definition({
  "label": "def:dfa",
  "title": "deterministic finite automaton",
  "defines": [
    "dfa"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:DFA",
    "validation": "external"
  }
});
