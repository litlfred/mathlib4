import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Well-founded orders and well-orders",
  label: "chap:05-well-founded-orders-and-well-orders",
  tabLabel: "5",
  sections: [
    section({"title": "Overview", "label": "sec:05-well-founded-orders-and-well-orders-overview", "blocks": ["05-well-founded-orders-and-well-orders-overview"]}),
    section({"title": "Well-founded orders and well-orders", "label": "sec:05-well-founded-orders-and-well-orders-well-founded", "blocks": ["nar-well-founded-1", "thm-wf-no-descending", "prf-wf-no-descending", "nar-well-founded-2", "ex-integers-not-wf", "nar-well-founded-3", "thm-strict-mono-id-le", "prf-strict-mono-id-le", "nar-well-founded-4", "thm-well-order-comparison", "prf-well-order-comparison", "nar-well-founded-5", "thm-dickson", "prf-dickson", "nar-well-founded-6", "ex-dickson-lemma", "nar-well-founded-7", "guide-well-founded"]}),
    section({"title": "Successors, covers, grading and dimension", "label": "sec:05-well-founded-orders-and-well-orders-succ-pred", "blocks": ["nar-succ-pred-1", "guide-succ-pred"]}),
    section({"title": "Modules", "label": "sec:05-well-founded-orders-and-well-orders-modules", "blocks": ["05-well-founded-orders-and-well-orders-modules"]}),
  ],
});
