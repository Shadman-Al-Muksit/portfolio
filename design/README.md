# Portfolio design handoff

Open the [interactive handoff](handoff.html) to try the control states and access the editable Figma screens and prototype flows. After installing the frontend dependencies, the handoff uses the same local font files as the site.

Open [the clickable wireframe](wireframes/prototype.html) in a browser and choose 390 px or 1440 px. Follow **See my work**, open **ProductStat Commerce**, then choose **Discuss a project**. Each of the four SVG wireframes in the same folder can also be imported into Figma.

## Typography, color, and spacing

DM Serif Text provides headlines and the italic accent. DM Sans is used for body text, controls and captions. The page pairs warm ivory `#FAF7F1` with ink `#24251F`, burnt orange `#A33B20`, and a dark green contact section `#26352E`. Work images sit on pale sage and clay to distinguish them from the surrounding page.

At desktop size, the 1,216 px content area holds an introduction and portrait side by side. At 390 px, the page has 20 px side gutters and puts the headline, description and inquiry link before the photograph. The work and service sections become single columns at 640 px. Case-study prose is limited to 68 characters per line by width in `ch` units.

## Interaction states

| Interaction | Behavior |
| --- | --- |
| First visit | The headline and actions settle into place, followed by the photographic print. The mobile sequence is shorter. |
| Work previews | Hover or keyboard focus lifts the evidence slightly. Supporting browsers carry the image into its case study during navigation. |
| ProductStat example | Click an event or use the arrow keys within the radio group. The two reported amounts update together. An explanation describes the underlying transaction. |
| Contact | The primary action opens the visitor’s email app with a subject and three prompts. The address stays visible, and the copy action announces success or explains how to copy manually. |
| Keyboard and touch | Focus gets an offset outline. The mobile menu uses a native disclosure; Escape closes it and restores focus. |
| Reduced motion | Scrolling and transitions are immediate. Every control and evidence panel remains available. |

## Usability exercise

Give a first-time visitor the mobile portfolio. Ask them to name one service, find an example relevant to a shop, and start an inquiry. Observe where they pause and stop before sending the email. The automated wireframe walkthrough found a scroll-target issue on the work link; the corrected prototype brings the selected work heading into view.
