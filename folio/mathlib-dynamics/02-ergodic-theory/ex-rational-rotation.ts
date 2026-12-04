import { example } from "../../schema/builders";

export default example({
  "label": "ex:rational-rotation",
  "title": "A rational rotation is not ergodic",
  "interprets": "thm:rotation-ergodic",
  "uses": [
    "thm:rotation-ergodic"
  ]
});
