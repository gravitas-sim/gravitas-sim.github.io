// The mission lab's pack for Node callers (the tests and tools). The lab's Worker
// reads the sidecar (js/mission/labPack.js); a process that imports the lab's
// core or reference cases directly gives the same pack from the module, which
// tests/missionPackSidecar.test.js holds equal to the sidecar.

import { PACK, DATA } from '../js/data/ephemeris/solarSystem2025.js';
import { usePack } from '../js/mission/labPack.js';

usePack({ pack: PACK, data: DATA });
