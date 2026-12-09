### Times (seconds from the start of the navigation; median, lowest to highest)

| Scenario | Profile | N | Usable | Installed | Activated | Ready offline | Ready minus usable | Idle complete |
| --- | --- | ---: | --- | --- | --- | --- | --- | --- |

### The first-visit install on the wire (S1; compressed body bytes of the worker's own requests)

| Profile | N | Core requests / body kB | Optional requests / body kB | Install body kB (core + optional) | Response headers kB | Idle tier requests / body kB | Requests the page itself made (first visit, all tiers) |
| --- | ---: | --- | --- | --- | --- | --- | --- |

### Request rate of the install, by tier (S1; requests per second, median over runs)

| Profile | Tier | Requests | Span (s) | Mean req/s | Peak req/s in any 1 s | Peak concurrent |
| --- | --- | ---: | ---: | ---: | ---: | ---: |

### Warm revisit and warm offline reopen (S1)

| Profile | Online revisit: requests to the server (median) | Online revisit usable (s) | Offline reopen usable (s), HTTP cache off | Requests that reached the server offline |
| --- | ---: | --- | --- | ---: |

### Offline at the first instant `ready` holds (S2)

| Profile | N | Opened offline | Reopen usable (s) | Cut after `ready` (ms) | Requests that reached the server |
| --- | ---: | ---: | --- | --- | --- |

### Upgrade from the prior worker (S3)

| Profile | N | Update found with the manifest fresh in the HTTP cache | Check to `installed` (s) | Core / optional requests | Install body kB | Conditional requests | Accept to usable on the new version (s) | Page loads after accept |
| --- | ---: | --- | --- | --- | --- | ---: | --- | --- |
| healthy | 3 | true, true, true | 2.3 (2.3 to 2.3) | 939 / 133 | 5,693 (5,693 to 5,693) | 0 | 1.5 (1.5 to 1.6) | 1, 1, 1 |
| low-end-laptop | 3 | true, true, true | 17.9 (17.6 to 18.2) | 939 / 133 | 5,693 (5,693 to 5,693) | 0 | 3.6 (3.4 to 3.9) | 1, 1, 1 |

### One transient 503 (S4 core, S5 optional, S6 core during an upgrade)

| Scenario | Profile | N | Fault fired | Worker after the fault | Cache after the fault | Route usable that visit (s) | Recovery: clean visit reaches ready / waiting (s) | Recovery body kB | Failed attempt body kB | Failed attempt gave up at (s) |
| --- | --- | ---: | --- | --- | --- | --- | --- | --- | --- | --- |

### Verdicts (every criterion, every run)

| Scenario | Profile | N | Verdict as committed | Criteria missed in at least one run | Runs with a miss | Verdict counting only requests the reopened page made | Still missed |
| --- | --- | ---: | --- | --- | --- | --- | --- |
| S3 | healthy | 3 | **PASS** | none | none | **PASS** | none |
| S3 | low-end-laptop | 3 | **PASS** | none | none | **PASS** | none |
