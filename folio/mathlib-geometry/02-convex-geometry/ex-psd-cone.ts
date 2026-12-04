import { example } from "../../schema/builders";

export default example({
  "label": "ex:psd-cone",
  "title": "The cone of positive semidefinite matrices",
  "interprets": "thm:cone-tensor",
  "uses": [
    "thm:cone-tensor"
  ]
});
