import { example } from "../../schema/builders";

export default example({
  "label": "ex:rotations",
  "title": "Composing rotations",
  "interprets": "thm:matrix-mul-assoc",
  "uses": [
    "thm:matrix-mul-assoc"
  ]
});
