import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Encodings and primitive recursion",
  label: "chap:01-encodings-and-primitive-recursion",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-encodings-and-primitive-recursion-overview", "blocks": ["01-encodings-and-primitive-recursion-overview"]}),
    section({"title": "Encodings of data", "label": "sec:01-encodings-and-primitive-recursion-encodings", "blocks": ["nar-encodings-1", "ex-binary-encoding", "nar-encodings-2", "guide-encodings"]}),
    section({"title": "Primitive recursive functions", "label": "sec:01-encodings-and-primitive-recursion-primrec", "blocks": ["nar-primrec-1", "def-primrec", "nar-primrec-2", "thm-prim-iff", "nar-primrec-3", "thm-strong-rec", "nar-primrec-4", "guide-primrec"]}),
    section({"title": "Ackermann’s function", "label": "sec:01-encodings-and-primitive-recursion-ackermann", "blocks": ["nar-ackermann-1", "thm-ack-dominates", "nar-ackermann-2", "thm-ack-not-primrec", "nar-ackermann-3", "ex-ackermann-values", "nar-ackermann-4", "thm-ack-computable", "nar-ackermann-5", "guide-ackermann"]}),
    section({"title": "Modules", "label": "sec:01-encodings-and-primitive-recursion-modules", "blocks": ["01-encodings-and-primitive-recursion-modules"]}),
  ],
});
