---
name: open-flight-trials
description: Help a paper-flight maker record real launch attempts, diagnose a fold or trim problem and compare two Open Flight recipes in metres or seconds.
---

Start from the exact recipe or the printed model and edition. If the maker has lost it, identify the model, sheet size and changes, and label missing details. Use the launch and experiment returned by `make_flyer`. For an unclear fold, retrieve the original step with `get_fold`.

Set a question that the maker can answer with their materials. A whole-sheet dart can compare two winglet depths. A maple spinner can compare fall time from the same release height. Choose distance in metres or elapsed time in seconds. Use one room, release point, paper stock and launcher, change one physical variable, and alternate A and B. Three attempts per condition is a short starting experiment. Keep misses.

Have the maker save a short note or a printed table. Include model revision, recipe, material, setup, one changed variable, trial order and observations. Record a measured zero as 0. Use null only for an unsuccessful launch without a measurement. Ask about missing measurements. Do not fill them with guesses. If the user wants to keep all numbers on their device, calculate in the conversation or use the local server. Explain that a hosted comparison processes the numbers transiently.

Call `compare_flights` with the two recipes, units and actual inputs. Report the median among measured attempts and the number of failed unmeasured attempts together. Show the direction of the difference and the number of observations. If either series has zero measured attempts, there is no numeric comparison. If several settings or launch conditions changed, describe an association. Say which condition to repeat.

When translating a catalog caveat, say that Open Flight has informal build experience and no measured flight record for this configuration. The history of every individual attempt is unknown. A reported launch is evidence for that build on that occasion. Keep simulated examples identified, and preserve contrary results. Use the matching catalog trim table if available. Choose one correction at a time. A new print or an altered keel is a new configuration. If someone wants to share a classroom outcome, identify the optional sharing tool only when the server advertises it. Get explicit permission for its specific aggregate action and leave out student details. The standard release stores no outcomes.
