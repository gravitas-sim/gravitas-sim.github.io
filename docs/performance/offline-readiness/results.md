### Times (seconds from the start of the navigation; median, lowest to highest)

| Scenario | Profile | N | Usable | Installed | Activated | Ready offline | Ready minus usable | Idle complete |
| --- | --- | ---: | --- | --- | --- | --- | --- | --- |
| S0 | healthy | 7 | 0.4 (0.4 to 0.8) | n/a | n/a | n/a | n/a | n/a |
| S0 | low-end-laptop | 5 | 3.2 (3.0 to 3.4) | n/a | n/a | n/a | n/a | n/a |
| S0 | mid-range-phone | 3 | 8.8 (8.6 to 8.9) | n/a | n/a | n/a | n/a | n/a |
| S1 | healthy | 7 | 0.4 (0.4 to 0.5) | 2.4 (2.3 to 3.0) | 2.4 (2.3 to 3.0) | 2.5 (2.3 to 3.1) | 2.0 (1.9 to 2.5) | 2.9 (2.8 to 3.7) |
| S1 | low-end-laptop | 5 | 3.3 (3.2 to 3.4) | 22.5 (22.2 to 22.9) | 22.6 (22.2 to 22.9) | 22.9 (22.5 to 23.3) | 19.6 (19.2 to 20.0) | 28.8 (27.9 to 30.6) |
| S1 | mid-range-phone | 3 | 8.7 (8.6 to 8.7) | 80.2 (79.9 to 80.4) | 80.2 (79.9 to 80.4) | 80.2 (80.1 to 80.4) | 71.5 (71.5 to 71.7) | 93.5 (93.4 to 93.9) |
| S1 | classroom-80 | 3 | 4.2 (4.1 to 4.2) | 40.7 (40.6 to 41.0) | 40.7 (40.6 to 41.0) | 41.0 (40.9 to 41.4) | 36.8 (36.7 to 37.4) | 49.0 (48.8 to 50.7) |
| S2 | healthy | 7 | 0.4 (0.3 to 0.5) | 2.1 (2.0 to 2.7) | 2.1 (2.0 to 2.7) | 2.2 (2.1 to 2.8) | 1.9 (1.8 to 2.3) | n/a |
| S2 | low-end-laptop | 5 | 3.3 (3.2 to 3.8) | 22.7 (22.2 to 23.2) | 22.7 (22.2 to 23.2) | 22.8 (22.6 to 23.5) | 19.5 (19.2 to 20.1) | n/a |
| S2 | mid-range-phone | 3 | 8.8 (8.8 to 8.8) | 80.2 (80.1 to 80.6) | 80.2 (80.1 to 80.6) | 80.2 (80.1 to 80.6) | 71.4 (71.3 to 71.8) | n/a |

### The first-visit install on the wire (S1; compressed body bytes of the worker's own requests)

| Profile | N | Core requests / body kB | Optional requests / body kB | Install body kB (core + optional) | Response headers kB | Idle tier requests / body kB | Requests the page itself made (first visit, all tiers) |
| --- | ---: | --- | --- | --- | --- | --- | --- |
| healthy | 7 | 939 / 4,781 | 133 / 912 | 5,693 (5,693 to 5,693) | 288 | 233 / 1,754 | 174 (174 to 174) |
| low-end-laptop | 5 | 939 / 4,781 | 133 / 912 | 5,693 (5,693 to 5,693) | 288 | 233 / 1,754 | 179 (179 to 179) |
| mid-range-phone | 3 | 939 / 4,781 | 133 / 912 | 5,693 (5,693 to 5,693) | 288 | 233 / 1,754 | 179 (179 to 179) |
| classroom-80 | 3 | 939 / 4,781 | 133 / 912 | 5,693 (5,693 to 5,693) | 288 | 233 / 1,754 | 179 (179 to 179) |

### Request rate of the install, by tier (S1; requests per second, median over runs)

| Profile | Tier | Requests | Span (s) | Mean req/s | Peak req/s in any 1 s | Peak concurrent |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| healthy | core | 939 | 1.7 | 567.9 | 515 | 3 |
| healthy | optional | 133 | 0.2 | 724 | 133 | 3 |
| healthy | idle | 233 | 0.4 | 526.8 | 233 | 6 |
| low-end-laptop | core | 939 | 15.5 | 60.7 | 66 | 3 |
| low-end-laptop | optional | 133 | 2.2 | 60.9 | 66 | 3 |
| low-end-laptop | idle | 233 | 2.8 | 83.5 | 108 | 6 |
| mid-range-phone | core | 939 | 58.2 | 16.1 | 21 | 3 |
| mid-range-phone | optional | 133 | 8.2 | 16.2 | 19 | 3 |
| mid-range-phone | idle | 233 | 12.8 | 18.2 | 30 | 6 |
| classroom-80 | core | 939 | 27.9 | 33.7 | 36 | 3 |
| classroom-80 | optional | 133 | 4.0 | 33.5 | 36 | 3 |
| classroom-80 | idle | 233 | 4.4 | 53 | 60 | 6 |

### Warm revisit and warm offline reopen (S1)

| Profile | Online revisit: requests to the server (median) | Online revisit usable (s) | Offline reopen usable (s), HTTP cache off | Requests that reached the server offline |
| --- | ---: | --- | --- | ---: |
| healthy | 0 | 0.5 (0.4 to 0.5) | 0.5 (0.5 to 0.6) | 0, 0, 0, 0, 0, 0, 0 |
| low-end-laptop | 0 | 2.4 (2.3 to 2.4) | 2.2 (2.1 to 2.3) | 0, 0, 0, 0, 0 |
| mid-range-phone | 0 | 2.7 (2.6 to 3.6) | 2.6 (2.6 to 3.7) | 0, 0, 0 |
| classroom-80 | 0 | 2.3 (2.2 to 2.4) | 2.0 (2.0 to 2.1) | 0, 0, 0 |

### Offline at the first instant `ready` holds (S2)

| Profile | N | Opened offline | Reopen usable (s) | Cut after `ready` (ms) | Requests that reached the server |
| --- | ---: | ---: | --- | --- | --- |
| healthy | 7 | 7 of 7 | 0.5 (0.5 to 0.8) | 0 (0 to 0) | 0, 0, 0, 0, 0, 0, 0 |
| low-end-laptop | 5 | 5 of 5 | 2.8 (2.3 to 3.2) | 0 (0 to 0) | 0, 2, 0, 0, 0 |
| mid-range-phone | 3 | 3 of 3 | 2.7 (2.6 to 3.3) | 0 (0 to 0) | 6, 6, 6 |

### Upgrade from the prior worker (S3)

| Profile | N | Update found with the manifest fresh in the HTTP cache | Check to `installed` (s) | Core / optional requests | Install body kB | Conditional requests | Accept to usable on the new version (s) | Page loads after accept |
| --- | ---: | --- | --- | --- | --- | ---: | --- | --- |
| healthy | 5 | false, false, false, false, false | 2.2 (1.9 to 2.7) | 939 / 133 | 5,693 (5,693 to 5,693) | 0 | 1.6 (1.5 to 1.7) | 1, 1, 1, 1, 1 |
| low-end-laptop | 5 | false, false, false, false, false | 17.8 (17.6 to 18.2) | 939 / 133 | 5,693 (5,693 to 5,693) | 0 | 3.8 (3.6 to 3.9) | 1, 1, 1, 1, 1 |
| mid-range-phone | 3 | false, false, false | 67.0 (66.8 to 67.3) | 939 / 133 | 5,693 (5,693 to 5,693) | 0 | 7.5 (7.1 to 8.2) | 1, 1, 1 |

### One transient 503 (S4 core, S5 optional, S6 core during an upgrade)

| Scenario | Profile | N | Fault fired | Worker after the fault | Cache after the fault | Route usable that visit (s) | Recovery: clean visit reaches ready / waiting (s) | Recovery body kB | Failed attempt body kB | Failed attempt gave up at (s) |
| --- | --- | ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| S4 | healthy | 5 | 1, 1, 1, 1, 1 | 5 redundant, 0 activated | 0, 0, 0, 0, 0 cache(s) | 0.4 (0.4 to 0.6) | 2.2 (2.2 to 2.3) | 5,693 (5,693 to 5,693) | 4,757 (4,757 to 4,757) | 2.2 (2.0 to 2.9) |
| S4 | low-end-laptop | 5 | 1, 1, 1, 1, 1 | 5 redundant, 0 activated | 0, 0, 0, 0, 0 cache(s) | 3.0 (2.8 to 3.3) | 21.7 (20.3 to 22.2) | 5,693 (5,693 to 5,693) | 4,757 (4,757 to 4,757) | 26.2 (25.5 to 27.0) |
| S5 | healthy | 5 | 1, 1, 1, 1, 1 | 0 redundant, 5 activated | 1, 1, 1, 1, 1 cache(s) | 0.4 (0.4 to 0.6) | 0.2 (0.2 to 0.2) | 0 (0 to 0) | 5,685 (5,685 to 5,685) | n/a |
| S5 | low-end-laptop | 5 | 1, 1, 1, 1, 1 | 0 redundant, 5 activated | 1, 1, 1, 1, 1 cache(s) | 2.9 (2.9 to 3.2) | 0.4 (0.2 to 0.4) | 0 (0 to 0) | 5,685 (5,685 to 5,685) | n/a |
| S6 | healthy | 5 | 1, 1, 1, 1, 1 | old kept: 5 of 5 | 1, 1, 1, 1, 1 cache(s) | n/a | 2.1 (2.0 to 2.1) | 5,693 (5,693 to 5,693) | 4,757 (4,757 to 4,757) | not recorded |
| S6 | low-end-laptop | 5 | 1, 1, 1, 1, 1 | old kept: 5 of 5 | 1, 1, 1, 1, 1 cache(s) | n/a | 17.7 (17.6 to 17.9) | 5,693 (5,693 to 5,693) | 4,757 (4,757 to 4,757) | not recorded |

### Verdicts (every criterion, every run)

| Scenario | Profile | N | Verdict as committed | Criteria missed in at least one run | Runs with a miss | Verdict counting only requests the reopened page made | Still missed |
| --- | --- | ---: | --- | --- | --- | --- | --- |
| S1 | healthy | 7 | **FAIL** | C1.4 | 1, 2, 3, 4, 5, 6, 7 | **FAIL** | C1.4 |
| S1 | low-end-laptop | 5 | **FAIL** | C1.4 | 1, 2, 3, 4, 5 | **FAIL** | C1.4 |
| S1 | mid-range-phone | 3 | **FAIL** | C1.4 | 1, 2, 3 | **FAIL** | C1.4 |
| S1 | classroom-80 | 3 | **FAIL** | C1.4 | 1, 2, 3 | **FAIL** | C1.4 |
| S2 | healthy | 7 | **PASS** | none | none | **PASS** | none |
| S2 | low-end-laptop | 5 | **FAIL** | C2.1 | 2 | **PASS** | none |
| S2 | mid-range-phone | 3 | **FAIL** | C2.1 | 1, 2, 3 | **PASS** | none |
| S3 | healthy | 5 | **PASS** | none | none | **PASS** | none |
| S3 | low-end-laptop | 5 | **PASS** | none | none | **PASS** | none |
| S3 | mid-range-phone | 3 | **PASS** | none | none | **PASS** | none |
| S4 | healthy | 5 | **PASS** | none | none | **PASS** | none |
| S4 | low-end-laptop | 5 | **FAIL** | C4.5 | 5 | **PASS** | none |
| S5 | healthy | 5 | **PASS** | none | none | **PASS** | none |
| S5 | low-end-laptop | 5 | **FAIL** | C5.3 | 2 | **PASS** | none |
| S6 | healthy | 5 | **PASS** | none | none | **PASS** | none |
| S6 | low-end-laptop | 5 | **PASS** | none | none | **PASS** | none |
