---
title: Graph Intelligence Platform
summary: Finds strongly connected components in a directed graph with ~69M edges using three engines, benchmarks them, and serves graph-based recommendations through a low-latency API.
status: building
order: 1
stack: [Apache Spark, GraphFrames, Neo4j GDS, Python, FastAPI, Docker]
highlights:
  - SCC computed three ways (Tarjan, Spark GraphFrames, Neo4j GDS) on the same data and benchmarked
  - Recommendations from personalized PageRank and node similarity, measured against a collaborative-filtering baseline
  - Top-k recommendations served over an API with measured p95 latency
---

## The problem

Large directed graphs, like who-follows-whom, which product pages link to which, or which accounts send money to which, hide structure you can't see in tables. A **strongly connected component** (SCC) is a group of nodes where every node can reach every other node by following edges. Finding SCCs is how you detect tightly knit communities, circular money flows and link farms, and it's a building block for graph recommendations.

I first ran into this in anti-money-laundering work, where an entity-relationship model surfaced hidden links between accounts. This project takes that idea to open data at scale.

## What I'm building

1. **Ingest** a large public directed graph from Stanford SNAP (soc-LiveJournal1: ~4.8M nodes, ~69M edges) into a bronze → silver Parquet layout, then clean out self-loops and duplicate edges.
2. **Compute SCCs three ways** and compare runtime, memory and operational effort:
   - single-node Tarjan's algorithm in Python, the baseline
   - distributed SCC with Spark GraphFrames
   - Neo4j Graph Data Science
3. **Analyze** the result: how big the giant component is and how component sizes are distributed.
4. **Recommend** related nodes using personalized PageRank and node similarity, evaluated with precision@k and recall@k against a collaborative-filtering baseline.
5. **Serve** top-k recommendations from a FastAPI endpoint and report p95 latency.

## Status

In progress, December 2026. Architecture, benchmarks and result charts will be published here and in the GitHub repo as each stage lands.
