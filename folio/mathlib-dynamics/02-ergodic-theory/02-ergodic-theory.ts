import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Ergodic theory",
  label: "chap:02-ergodic-theory",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-ergodic-theory-overview", "blocks": ["02-ergodic-theory-overview"]}),
    section({"title": "Measure-preserving and conservative maps", "label": "sec:02-ergodic-theory-measure-preserving", "blocks": ["nar-measure-preserving-1", "thm-poincare-recurrence", "prf-poincare-recurrence", "nar-measure-preserving-2", "ex-doubling-recurrence", "nar-measure-preserving-3", "guide-measure-preserving"]}),
    section({"title": "Ergodic maps and actions", "label": "sec:02-ergodic-theory-ergodic", "blocks": ["nar-ergodic-1", "def-ergodic", "nar-ergodic-2", "thm-ergodic-const", "prf-ergodic-const", "nar-ergodic-3", "thm-rotation-ergodic", "prf-rotation-ergodic", "nar-ergodic-4", "ex-rational-rotation", "nar-ergodic-5", "guide-ergodic"]}),
    section({"title": "Birkhoff averages and the ergodic theorems", "label": "sec:02-ergodic-theory-birkhoff", "blocks": ["nar-birkhoff-1", "thm-maximal-ergodic", "prf-maximal-ergodic", "nar-birkhoff-2", "thm-mean-ergodic", "prf-mean-ergodic", "nar-birkhoff-3", "guide-birkhoff"]}),
    section({"title": "Invariant measures", "label": "sec:02-ergodic-theory-invariant-measures", "blocks": ["nar-invariant-measures-1", "thm-krylov-bogolyubov", "prf-krylov-bogolyubov", "nar-invariant-measures-2", "thm-ergodic-extreme", "prf-ergodic-extreme", "nar-invariant-measures-3", "guide-invariant-measures"]}),
    section({"title": "Modules", "label": "sec:02-ergodic-theory-modules", "blocks": ["02-ergodic-theory-modules"]}),
  ],
});
