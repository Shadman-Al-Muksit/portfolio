---
title: "Salmonella AMR data quality"
question: "Which fields are complete enough to support an analysis?"
category: "Research data"
summary: "A field-by-field audit of public Salmonella records shows which comparisons the available metadata can support."
image: "/images/work/salmonella.webp"
imageAlt: "Horizontal bars show host missing from about 94 percent of records and source type missing from about 58 percent. Other fields have smaller gaps."
imageCaption: "Missing values before imputation. Host has the largest gap, followed by source type."
mobileImage: "/images/work/salmonella-detail.webp"
mobileCaption: "Host is missing from 93.7% of these samples, source type from 58.1%, and country from 0.4%. Source: the project’s field-level audit."
sourceUrl: "https://github.com/Shadman-Al-Muksit/salmonella-genomic-amr-preprocessing"
sourceLabel: "View the study on GitHub"
---

## My contribution

My antimicrobial resistance research project focused on preparing existing NCBI surveillance records for analysis. I worked with AI assistance on source discovery, preprocessing, analysis, figures and writing. The frozen snapshot, audit tables and executed notebook make it possible to inspect the work.

## Reading the evidence

Among 9,975 retained BioSamples, roughly 93.7% lacked a host and 58.1% lacked a source type. Country was missing from about 0.4%. An analysis that requires a known host would therefore start with only about six in every hundred records. Having a country recorded for most samples does not recover the missing host information.

The snapshot contains 142,338 antibiotic test observations. A BioSample can appear in many of those rows. Counting every test row as a separate sample would substantially overstate the size of the cohort.

One cleaning decision was to keep a missing test result unknown. Filling an empty result with “susceptible” would have invented an observation. I also counted distinct samples separately from test rows, so a sample with several tests only counts once in the metadata audit.

## Checking the preprocessing output

The project also checks whether processing the source in batches changes the cleaned output. Batches of 500, 5,000 and 25,000 rows produced matching output checksums for the full snapshot. On the recorded workstation, the largest batch took less time and used more peak memory.

![Two bar charts show transformation time falling and peak memory rising as the batch size increases.](/images/work/salmonella-benchmark.webp)

*Each batch size was timed once on a shared workstation. The comparison covers the parsing step.*

These findings describe the selected surveillance records. Estimating population prevalence would require a sampling design that supports that question.
