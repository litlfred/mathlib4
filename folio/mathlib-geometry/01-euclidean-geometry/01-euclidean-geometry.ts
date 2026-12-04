import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Euclidean geometry",
  label: "chap:01-euclidean-geometry",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-euclidean-geometry-overview", "blocks": ["01-euclidean-geometry-overview"]}),
    section({"title": "Distances, angles and triangles", "label": "sec:01-euclidean-geometry-triangles", "blocks": ["nar-triangles-1", "thm-pythagoras", "prf-pythagoras", "nar-triangles-2", "ex-three-four-five", "nar-triangles-3", "thm-law-of-cosines", "prf-law-of-cosines", "nar-triangles-4", "thm-angle-sum", "prf-angle-sum", "nar-triangles-5", "thm-law-of-sines", "prf-law-of-sines", "nar-triangles-6", "thm-isosceles", "prf-isosceles", "nar-triangles-7", "ex-equilateral", "nar-triangles-8", "thm-stewart", "prf-stewart", "nar-triangles-9", "guide-triangles"]}),
    section({"title": "Spheres, circles and chords", "label": "sec:01-euclidean-geometry-circles", "blocks": ["nar-circles-1", "def-cospherical", "nar-circles-2", "thm-inscribed-angle", "prf-inscribed-angle", "nar-circles-3", "ex-thales", "nar-circles-4", "thm-extended-law-of-sines", "prf-extended-law-of-sines", "nar-circles-5", "thm-intersecting-chords", "prf-intersecting-chords", "nar-circles-6", "thm-ptolemy", "prf-ptolemy", "nar-circles-7", "ex-ptolemy-rectangle", "nar-circles-8", "guide-circles"]}),
    section({"title": "Centres of triangles and simplices", "label": "sec:01-euclidean-geometry-centres", "blocks": ["nar-centres-1", "thm-circumcentre", "prf-circumcentre", "nar-centres-2", "thm-euler-line", "prf-euler-line", "nar-centres-3", "ex-euler-line-equilateral", "nar-centres-4", "thm-nine-point-circle", "prf-nine-point-circle", "nar-centres-5", "guide-centres"]}),
    section({"title": "Inversion", "label": "sec:01-euclidean-geometry-inversion", "blocks": ["nar-inversion-1", "def-inversion", "nar-inversion-2", "thm-inversion-distance", "prf-inversion-distance", "nar-inversion-3", "thm-inversion-sphere", "prf-inversion-sphere", "nar-inversion-4", "ex-inversion-unit", "nar-inversion-5", "guide-inversion"]}),
    section({"title": "Modules", "label": "sec:01-euclidean-geometry-modules", "blocks": ["01-euclidean-geometry-modules"]}),
  ],
});
