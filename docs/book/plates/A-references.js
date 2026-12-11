import localizedCopy from "../../assets/copy/book/plates/A-references.json?v=7724033ed62a" with { type: "json" }
// Sources shared by the airplane plates A1–A8. Cite and link; never reproduce third-party diagrams.
// Reuse status per evidence/2026-11-25-book-orientation/02-references.md §3.
// Editor: confirm the Torres and Mueller DOI and the Polhamus NTRS record before print.
const glenn = (page, label, note) => ({
  label: 'NASA Glenn Research Center · Beginner’s Guide to Aeronautics: ' + label,
  url: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/' + page + '/',
  note,
})
export const references = {
  forces: glenn('four-forces-on-an-airplane', 'Four forces on an airplane', localizedCopy["references.forces.2"]),
  cg: glenn('aircraft-center-of-gravity', 'Aircraft center of gravity', localizedCopy["references.cg.2"]),
  elevator: glenn('aircraft-elevator-interactive', 'Aircraft elevator', localizedCopy["references.elevator.2"]),
  gliders: glenn('gliders', 'Gliders', localizedCopy["references.gliders.2"]),
  wing: glenn('wing-geometry', 'Wing geometry', localizedCopy["references.wing.2"]),
  rotations: glenn('aircraft-rotations', 'Aircraft rotations', localizedCopy["references.rotations.2"]),
  exploratorium: {
    label: 'Exploratorium · Paper Airplanes, page 2',
    url: 'https://annex.exploratorium.edu/exploring/paper/airplanes2.html',
    note: localizedCopy["references.exploratorium.note"],
  },
  ristroph: {
    label: 'Li, Goodwill, Wang and Ristroph (2022), Centre of mass location, flight modes, stability and dynamic modelling of gliders, Journal of Fluid Mechanics 937, A6',
    url: 'https://www.cambridge.org/core/journals/journal-of-fluid-mechanics/article/centre-of-mass-location-flight-modes-stability-and-dynamic-modelling-of-gliders/D4983A693B836A364D19C95B4D5FFC3B',
    note: localizedCopy["references.ristroph.note"],
  },
  torres: {
    label: 'G. E. Torres and T. J. Mueller (2004), Low-aspect-ratio wing aerodynamics at low Reynolds numbers, AIAA Journal 42(5)',
    url: 'https://doi.org/10.2514/1.439',
    note: localizedCopy["references.torres.note"],
  },
  polhamus: {
    label: 'E. C. Polhamus (1966), A concept of the vortex lift of sharp-edge delta wings based on a leading-edge-suction analogy, NASA TN D-3767',
    url: 'https://ntrs.nasa.gov/citations/19670003842',
    note: localizedCopy["references.polhamus.note"],
  },
}
