import { example } from "../../schema/builders";

export default example({
  "label": "ex:even-a",
  "title": "An automaton counting $a$’s modulo two",
  "interprets": "thm:regular-compl",
  "uses": [
    "thm:regular-compl"
  ]
});
