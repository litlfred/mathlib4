import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Fourier analysis, convolution and transforms",
  label: "chap:11-fourier-analysis-convolution-and-transforms",
  tabLabel: "11",
  sections: [
    section({"title": "Overview", "label": "sec:11-fourier-analysis-convolution-and-transforms-overview", "blocks": ["11-fourier-analysis-convolution-and-transforms-overview"]}),
    section({"title": "The Fourier transform", "label": "sec:11-fourier-analysis-convolution-and-transforms-fourier", "blocks": ["nar-fourier-1", "thm-riemann-lebesgue", "nar-fourier-2", "thm-parseval", "nar-fourier-3", "ex-sawtooth", "nar-fourier-4", "rem-basel", "nar-fourier-5", "guide-fourier"]}),
    section({"title": "Convolution", "label": "sec:11-fourier-analysis-convolution-and-transforms-convolution", "blocks": ["guide-convolution"]}),
    section({"title": "Schwartz functions and distributions", "label": "sec:11-fourier-analysis-convolution-and-transforms-distributions", "blocks": ["guide-distributions"]}),
    section({"title": "The Mellin transform", "label": "sec:11-fourier-analysis-convolution-and-transforms-mellin", "blocks": ["guide-mellin"]}),
    section({"title": "Modules", "label": "sec:11-fourier-analysis-convolution-and-transforms-modules", "blocks": ["11-fourier-analysis-convolution-and-transforms-modules"]}),
  ],
});
