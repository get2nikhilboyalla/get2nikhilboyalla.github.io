---
title: NYC Mobility Lakehouse
summary: Ingests the full history of NYC taxi and for-hire trip records into a lakehouse, then cleans, validates and standardizes them with quarantine tables, quality rules and idempotent backfills.
status: building
order: 1
stack: [Apache Spark, Delta Lake, Python, Great Expectations, Airflow, Docker]
highlights:
  - Bad records are quarantined with the rule they broke, never silently dropped
  - Schema drift across years of NYC TLC files handled in one standardized model
  - Idempotent, partitioned loads, so any month can be re-run or backfilled safely
  - Every cleaning rule reported with how many records it caught
---

## The problem

New York City publishes every yellow taxi, green taxi and for-hire vehicle trip going back to 2009. It's one of the richest public datasets in the world, and one of the messiest: the file layout changed over the years, and the records include negative fares, zero-distance trips, drop-offs before pick-ups and physically impossible speeds.

Real company data looks like this. Analysts and models are only as good as the cleaning underneath them.

## What I'm building

1. **Ingest** the raw monthly trip files into a bronze layer, exactly as published, partitioned by service and month.
2. **Standardize** every year's layout into one silver schema, handling columns that were renamed, added or replaced (such as pickup coordinates giving way to taxi zone IDs).
3. **Validate** each record against explicit quality rules: valid timestamps, plausible distances, speeds and fares, known zones.
4. **Quarantine** records that fail, tagged with the rule they broke, so nothing disappears without a trace and every rule can be audited.
5. **Make loads idempotent**: re-running any month gives the same result, so backfills and fixes are safe.
6. **Report data quality** per month and rule, and publish the clean silver tables for the reporting and ML projects that build on them.

## Part of a larger platform

This is the first of three connected projects on NYC data. Its clean tables feed **NYC Mobility Analytics** (dimensional model and interactive report) and **NYC Demand Forecasting** (an ML model trained on the curated data).

## Status

In progress, December 2026. The design doc, architecture diagram and data-quality results will be published here and on GitHub as each stage lands.
