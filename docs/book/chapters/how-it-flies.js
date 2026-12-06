import localizedCopy from "../../assets/copy/book/chapters/how-it-flies.json?v=b38fc8f0b44e" with { type: "json" }
// Chapter 2 · How flight works. One source for the chapter page (/how-it-flies/)
// and the book (One Sheet; spreads in packages/one-sheet/flatplan.json).
//
// Contract (read by render-chapter.js, the book templates and tests/one-sheet.test.js):
// - `text[lang]` holds every string a reader sees, in en, es and ru with the same keys.
// - Voices: `lead` and `tryIt` use the making voice (short, verb first, read aloud with a
//   child). `body` explains for co-reading. `grownUps` (key name kept for now) is the
//   go-deeper voice for any age: calm, specific and sourced.
// - `[[id]]` is a numbered note to `references`. `{{state}}` is an evidence chip
//   (estimate, not-yet-measured, measured, concept, render, photograph).
// - No exclamation marks. Spanish uses tú. Russian uses вы.
// - Facts checked on `asOf`. Spanish and Russian are drafts for a native editor (`review`).
const chapter = {
  id: 'how-it-flies',
  asOf: '2026-11-25',
  review: { en: 'editorial-draft', es: 'needs-native-review', ru: 'needs-native-review' },
  opener: {
    figure: 'forces',
    text: localizedCopy["chapter.opener.text"],
  },
  sections: [
    {
      id: 'four-forces',
      kind: 'explainer',
      figure: 'forces',
      text: localizedCopy["chapter.sections.four-forces.text"],
    },
    {
      id: 'lift',
      kind: 'explainer',
      figure: 'angle-of-attack',
      text: localizedCopy["chapter.sections.lift.text"],
    },
    {
      id: 'balance',
      kind: 'explainer',
      figure: 'balance',
      text: localizedCopy["chapter.sections.balance.text"],
    },
    {
      id: 'stability',
      kind: 'explainer',
      figure: 'dihedral',
      text: localizedCopy["chapter.sections.stability.text"],
    },
    {
      id: 'trim',
      kind: 'explainer',
      figure: null,
      text: localizedCopy["chapter.sections.trim.text"],
    },
    {
      id: 'fold-rescue',
      kind: 'explainer',
      figure: null,
      text: localizedCopy["chapter.sections.fold-rescue.text"],
    },
    {
      id: 'glide',
      kind: 'explainer',
      figure: 'glide',
      text: localizedCopy["chapter.sections.glide.text"],
    },
    {
      id: 'paper',
      kind: 'explainer',
      figure: null,
      text: localizedCopy["chapter.sections.paper.text"],
    },
    {
      id: 'spinning',
      kind: 'explainer',
      figure: null,
      image: { src: 'assets/objects/samara-study.png', ref: 'schaeffer-2024' },
      text: localizedCopy["chapter.sections.spinning.text"],
    },
    {
      id: 'numbers',
      kind: 'explainer',
      figure: 'reynolds',
      text: localizedCopy["chapter.sections.numbers.text"],
    },
  ],
  references: [
    { id: 'nasa-gliders', label: 'NASA Glenn Research Center, “Gliders”, Beginner’s Guide to Aeronautics', url: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/gliders/', reuse: 'public-domain-check-images', checked: '2026-11-25' },
    { id: 'nasa-forces', label: 'NASA Glenn Research Center, “Four Forces on an Airplane”, Beginner’s Guide to Aeronautics', url: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/four-forces-on-an-airplane/', reuse: 'public-domain-check-images', checked: '2026-11-25' },
    { id: 'nasa-lift', label: 'NASA Glenn Research Center, “What is Lift?”, Beginner’s Guide to Aeronautics', url: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/what-is-lift/', reuse: 'public-domain-check-images', checked: '2026-11-25' },
    { id: 'nasa-bernoulli', label: 'NASA Glenn Research Center, “Bernoulli and Newton”, Beginner’s Guide to Aeronautics', url: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/bernoulli-and-newton/', reuse: 'public-domain-check-images', checked: '2026-11-25' },
    { id: 'nasa-equal-transit', label: 'NASA Glenn Research Center, “Equal Transit Theory”, Beginner’s Guide to Aeronautics', url: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/foilw1/', reuse: 'public-domain-check-images', checked: '2026-11-25' },
    { id: 'nasm-flat', label: 'Smithsonian National Air and Space Museum, How Things Fly, “Paper airplanes don’t have the classic airfoil shape, so how do they fly?” (2011)', url: 'https://howthingsfly.si.edu/ask-an-explainer/paper-airplanes-dont-have-classic-airfoil-shape-so-how-do-they-fly', reuse: 'cite', checked: '2026-11-25' },
    { id: 'li-2022', label: 'Li, Goodwill, Wang and Ristroph, “Centre of mass location, flight modes, stability and dynamic modelling of gliders”, Journal of Fluid Mechanics 937, A6 (2022), doi:10.1017/jfm.2022.89', url: 'https://www.cambridge.org/core/journals/journal-of-fluid-mechanics/article/centre-of-mass-location-flight-modes-stability-and-dynamic-modelling-of-gliders/D4983A693B836A364D19C95B4D5FFC3B', reuse: 'cc-by-4.0', checked: '2026-11-25' },
    { id: 'nsf-gliders', label: 'US National Science Foundation, Science Matters, “Cool Science: Paper airplanes, insect wings and the future of tiny drones”', url: 'https://www.nsf.gov/science-matters/cool-science-paper-airplanes-insect-wings-future-tiny-drones', reuse: 'public-domain-check-images', checked: '2026-11-25' },
    { id: 'nasa-wing-geometry', label: 'NASA Glenn Research Center, “Wing Geometry Definitions”, Beginner’s Guide to Aeronautics', url: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/wing-geometry-interactive/', reuse: 'public-domain-check-images', checked: '2026-11-25' },
    { id: 'wired-collins-2018', label: 'WIRED, “How This Guy Folds and Flies World Record Paper Airplanes” with John Collins (2018), video', url: 'https://www.youtube.com/watch?v=3BNg4fDJC8A', reuse: 'cite', checked: '2026-11-25' },
    { id: 'wired-phoenix', label: 'WIRED, “How to Fold the ‘Phoenix’ Paper Airplane” with John Collins (2020), video', url: 'https://www.youtube.com/watch?v=2V55rc58cDg', reuse: 'cite', checked: '2026-11-25' },
    { id: 'nasa-ld', label: 'NASA Glenn Research Center, “Lift to Drag Ratio”, Beginner’s Guide to Aeronautics', url: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/lift-to-drag-ratio/', reuse: 'public-domain-check-images', checked: '2026-11-25' },
    { id: 'wired-level-up', label: 'WIRED, “Aerodynamics Explained by a World Record Paper Airplane Designer”, Level Up, with John Collins (2020), video', url: 'https://www.youtube.com/watch?v=3KqjRPV9_PY', reuse: 'cite', checked: '2026-11-25' },
    { id: 'k2-note', label: 'Open Flight, “K2 costa butterfly: why K1 does not fly and what changes”, research note, 25 November 2026 (docs/research/butterfly-k2-airframe.md in the source)', url: null, reuse: 'own-cc-by-sa-4.0', checked: '2026-11-25' },
    { id: 'lentink-2009', label: 'Lentink, Dickson, van Leeuwen and Dickinson, “Leading-edge vortices elevate lift of autorotating plant seeds”, Science 324 (2009) 1438–1440, doi:10.1126/science.1174196', url: 'https://doi.org/10.1126/science.1174196', reuse: 'cite', checked: '2026-11-25' },
    { id: 'schaeffer-2024', label: 'Schaeffer, Truman, Truscott and Dickerson, maple samara flight, Communications Biology (2024), Fig. 2', url: 'https://www.nature.com/articles/s42003-024-05913-3/figures/2', reuse: 'cc-by-4.0', checked: '2026-11-25' },
    { id: 'wagner-2021', label: 'Wagner, “Theoretical and Experimental Investigation into the flight of an X-Zylo”, arXiv:2102.02647 (2021)', url: 'https://arxiv.org/abs/2102.02647', reuse: 'cc-by-4.0', checked: '2026-11-25' },
    { id: 'jpl-ring', label: 'NASA Jet Propulsion Laboratory Education, “Make a Paper Glider”', url: 'https://www.jpl.nasa.gov/edu/resources/project/make-a-paper-glider/', reuse: 'public-domain-check-images', checked: '2026-11-25' },
    { id: 'nasa-reynolds', label: 'NASA Glenn Research Center, “Reynolds Number Interactive Simulator”, Beginner’s Guide to Aeronautics', url: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/spcal/', reuse: 'public-domain-check-images', checked: '2026-11-25' },
    { id: 'nasa-drag', label: 'NASA Glenn Research Center, “What is Drag?”, Beginner’s Guide to Aeronautics', url: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/what-is-drag/', reuse: 'public-domain-check-images', checked: '2026-11-25' },
    { id: 'nasa-boundary-layer', label: 'NASA Glenn Research Center, “Boundary Layer”, Beginner’s Guide to Aeronautics', url: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/boundary-layer/', reuse: 'public-domain-check-images', checked: '2026-11-25' },
    { id: 'nasa-cg', label: 'NASA Glenn Research Center, “Center of Gravity”, Beginner’s Guide to Aeronautics', url: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/center-of-gravity/', reuse: 'public-domain-check-images', checked: '2026-11-25' },
    { id: 'nasa-cp', label: 'NASA Glenn Research Center, “Center of Pressure”, Beginner’s Guide to Aeronautics', url: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/center-of-pressure/', reuse: 'public-domain-check-images', checked: '2026-11-25' },
    { id: 'nasa-rotations', label: 'NASA Glenn Research Center, “Aircraft Rotations”, Beginner’s Guide to Aeronautics', url: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/aircraft-rotations/', reuse: 'public-domain-check-images', checked: '2026-11-25' },
    { id: 'faa-glider', label: 'US Federal Aviation Administration, Glider Flying Handbook, FAA-H-8083-13A, chapter 3, “Glide Ratio” and figure 3-10, “Aspect ratio”', url: 'https://www.faa.gov/sites/faa.gov/files/Glider-Flying-Handbook.pdf', reuse: 'public-domain-check-images', checked: '2026-11-25' },
    { id: 'nihon-2017', label: 'Tokuhiro, Kawashima and Ohtake, “Measurement of aerodynamic characteristic of a model paper airplane” (in Japanese), Nihon University College of Science and Technology, proceedings of the 2017 academic lecture meeting, K3-57', url: 'https://www.cst.nihon-u.ac.jp/research/gakujutu/61/pdf/K3-57.pdf', reuse: 'cite', checked: '2026-11-25' },
    { id: 'nasa-shuttle-aero', label: 'NASA Langley Research Center, “The Aeronautics of the Space Shuttle” (2003, updated 2023)', url: 'https://www.nasa.gov/centers-and-facilities/langley/the-aeronautics-of-the-space-shuttle', reuse: 'public-domain-check-images', checked: '2026-11-25' },
    { id: 'nasa-tn-d7899', label: 'Edwards and colleagues, “Flight performance of a navigation, guidance, and control system concept for automatic approach and landing of the Space Shuttle orbiter”, NASA TN D-7899 (1975)', url: 'https://ntrs.nasa.gov/api/citations/19750008540/downloads/19750008540.pdf', reuse: 'public-domain-check-images', checked: '2026-11-25' },
    { id: 'wang-2005', label: 'Z. Jane Wang, “Dissecting insect flight”, Annual Review of Fluid Mechanics 37 (2005) 183–210, doi:10.1146/annurev.fluid.36.050802.121940', url: 'https://doi.org/10.1146/annurev.fluid.36.050802.121940', reuse: 'cite', checked: '2026-11-25' },
  ],
}

export default chapter
