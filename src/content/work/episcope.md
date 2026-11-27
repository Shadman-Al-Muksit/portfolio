---
title: "EpiScope"
question: "How can someone move from a national overview to one district?"
category: "Data engineering"
summary: "A Bangladesh public-health teaching dashboard pairs a district map with weekly trends. Its release rules shape what a reader can infer from either view."
image: "/images/work/episcope.webp"
imageAlt: "EpiScope map of Bangladesh showing variation in synthetic disease encounters across districts."
mobileImage: "/images/work/episcope-detail.webp"
mobileCaption: "A close-up of the district map. Choosing a district in the project dashboard brings its weekly trend into view."
imageCaption: "The map locates a pattern across districts. The linked chart shows how the released counts change over time."
sourceUrl: "https://github.com/Shadman-Al-Muksit/episcope-bda"
sourceLabel: "View EpiScope on GitHub"
---

## My contribution

For a group assignment in big data analytics, I used Codex to turn the brief into a working prototype and kept the implementation and validation records in my project repository. Codex helped generate and review the data pipeline, analytical methods, dashboard and tests. The repository documents that assistance and the work prepared for the team.

## Reading the evidence

The district map combines public geographic boundaries with simulated encounters. Choosing a district links its map area to a weekly trend. The seasonal view below arranges the same kind of evidence by year and week. A darker band later in the year shows where the displayed simulation has higher weekly incidence.

![A heatmap arranges years down the left and weeks across the page, with darker greens concentrated in the later weeks.](/images/work/episcope-seasonality.webp)

*Select a week in the project dashboard to focus the linked views on an eight-week window around it.*

## A hidden count and a zero mean different things

Consider one district, disease and week. If three simulated cases occur there, the release withholds the value. Zero cases can be displayed as zero. A count of 17 is released as 15 because the exporter rounds larger positive counts down to a multiple of five. A blank district therefore cannot support the conclusion that nobody became ill.

The dashboard illustrates those tradeoffs with synthetic encounters. Its map and seasonal patterns cannot establish the actual disease burden in Bangladesh.
