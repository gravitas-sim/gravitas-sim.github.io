// =============================================================================
// The mission lab's ephemeris pack, for Node callers
// -----------------------------------------------------------------------------
// The lab's Worker reads the sidecar (js/mission/labPack.js). A process that
// imports the lab's core or reference cases directly (the tests, the mission
// validation) gives the same pack from the module instead, which
// tests/missionPackSidecar.test.js holds equal to the sidecar.
// =============================================================================

import { PACK, DATA } from '../js/data/ephemeris/solarSystem2025.js';
import { usePack } from '../js/mission/labPack.js';

usePack({ pack: PACK, data: DATA });
