import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Ramsey theory",
  label: "chap:04-ramsey-theory",
  tabLabel: "4",
  sections: [
    section({"title": "Overview", "label": "sec:04-ramsey-theory-overview", "blocks": ["04-ramsey-theory-overview"]}),
    section({"title": "Monochromatic structures", "label": "sec:04-ramsey-theory-colourings", "blocks": ["nar-colourings-1", "thm-hales-jewett", "prf-hales-jewett", "nar-colourings-2", "ex-tic-tac-toe", "nar-colourings-3", "thm-van-der-waerden", "prf-van-der-waerden", "nar-colourings-4", "ex-vdw-nine", "nar-colourings-5", "thm-rado-selection", "prf-rado-selection", "nar-colourings-6", "ex-colouring-compactness", "nar-colourings-7", "guide-colourings"]}),
    section({"title": "Idempotent ultrafilters and Hindman’s theorem", "label": "sec:04-ramsey-theory-ultrafilters", "blocks": ["nar-ultrafilters-1", "thm-hindman", "prf-hindman", "nar-ultrafilters-2", "guide-ultrafilters"]}),
    section({"title": "Modules", "label": "sec:04-ramsey-theory-modules", "blocks": ["04-ramsey-theory-modules"]}),
  ],
});
