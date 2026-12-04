import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Monads",
  label: "chap:06-monads",
  tabLabel: "6",
  sections: [
    section({"title": "Overview", "label": "sec:06-monads-overview", "blocks": ["06-monads-overview"]}),
    section({"title": "Definitions", "label": "sec:06-monads-definitions", "blocks": ["def-monad"]}),
    section({"title": "Key results", "label": "sec:06-monads-key-results", "blocks": ["prop-adjunction-monad"]}),
    section({"title": "Examples", "label": "sec:06-monads-examples", "blocks": ["ex-list-monad"]}),
    section({"title": "How the modules fit together", "label": "sec:06-monads-guide", "blocks": ["guide-monads"]}),
    section({"title": "Modules", "label": "sec:06-monads-modules", "blocks": ["06-monads-modules"]}),
  ],
});
