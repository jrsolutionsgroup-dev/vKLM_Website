const { M, S, intro, P, L, T, W, N, TIP, C, K, O, R, pre, exam } = require('../lib');

// Questions written with the long-form lessons (Phase 2). They are marked so the course loader can keep the
// old position-based ids of the original questions working (see lib/courses.js).
// (static requires: the Cloudflare bundler cannot follow a require() with a variable path)
const L1 = require('../vfr/l1-systems'), L2 = require('../vfr/l2-speeds'), L3 = require('../vfr/l3-performance');
const L4 = require('../vfr/l4-normal'), L5 = require('../vfr/l5-emergencies'), L6 = require('../vfr/l6-navigation');
const lessonQuestions = l => l.questions.map(q => Object.assign(q, { lesson: true }));

module.exports = {
  order: 1,
  id: 'se-vfr',
  track: 'se',
  title: 'VFR Rating',
  short: 'VFR',
  aircraft: 'DA40 NG',
  icon: 'fa-plane',
  description: 'Fly the Diamond DA40 NG safely by day under visual flight rules: systems, speeds, the circuit, navigation and emergencies.',
  documents: ['da40', 'syllabus'],
  topics: {
    sys: 'Aircraft and systems',
    spd: 'Speeds and limitations',
    perf: 'Mass, balance and performance',
    norm: 'Normal procedures and the circuit',
    emer: 'Emergencies',
    nav: 'Flight preparation and navigation',
  },
  modules: [
    L1.module,
    L2.module,
    L3.module,
    L4.module,
    L5.module,
    L6.module,
  ],
  questions: [
    ...lessonQuestions(L1),
    ...lessonQuestions(L2),
    ...lessonQuestions(L3),
    ...lessonQuestions(L4),
    ...lessonQuestions(L5),
    ...lessonQuestions(L6),
    // Aircraft and systems
    pre('sys', 'Which engine powers the DA40 NG?', ['Austro Engine E4-A (AE300) turbocharged diesel', 'Lycoming IO-360 petrol engine', 'Rotax 912 iS', 'Continental CD-155 with a mixture lever'], 'The AE300 is a 2-litre, 4-cylinder, liquid-cooled turbocharged diesel with FADEC.'),
    pre('sys', 'How do you steer the DA40 NG on the ground?', ['Differential braking and rudder; the nose wheel castors freely', 'With nose wheel steering through the rudder pedals', 'With a tiller', 'With aileron into the turn'], 'The nose wheel is free-castering; there is no nose wheel steering.'),
    pre('sys', 'At what rate does the transfer pump move fuel from AUX to MAIN?', ['About 1 US gal per minute', 'About 45 US gal per hour', 'About 5 US gal per minute', 'About 1 US gal per hour'], 'About 1 US gal/min (60 US gal/h). In EMERGENCY the return flow moves about 45 US gal/h.'),
    exam('sys', 'What does the fuel valve position EMERGENCY do?', ['It feeds the engine directly from the AUX tank', 'It shuts off all fuel to the engine', 'It runs both electric fuel pumps', 'It feeds the engine from both tanks at once'], 'Switch back to NORMAL before the AUX tank is empty, or the engine stops.'),
    exam('sys', 'What is the maximum continuous power of the AE300?', ['92% LOAD at 2 100 RPM', '100% LOAD at 2 300 RPM', '75% LOAD at 2 000 RPM', '88% LOAD at 2 200 RPM'], '100% is take-off power for max 5 minutes; 92% is maximum continuous.'),
    exam('sys', 'How long do the ECU backup batteries keep ECU B running if alternator and main battery are lost?', ['At least 30 minutes', 'At least 10 minutes', 'At least 90 minutes', 'Until the fuel runs out'], 'Two 12 V ECU backup batteries supply ECU B for at least 30 minutes.'),
    exam('sys', 'The fuel quantity indication shows 14 US gal in a long range tank. What do you do?', ['Measure with the dipstick or plan with 14 US gal', 'Assume the tank is full with 19.5 US gal', 'Assume the indication has failed', 'Transfer fuel until it shows less'], 'The indication shows at most 14 US gal per tank.'),
    exam('sys', 'When is it allowed to select ECU A or ECU B manually?', ['During the before take-off test or in an emergency', 'In cruise to save fuel', 'Whenever the engine runs rough on the ground', 'Never'], 'Never fly with the VOTER on ECU A or ECU B except in an emergency.'),
    // Speeds and limitations
    pre('spd', 'What is vNE of the DA40 NG?', ['172 KIAS', '130 KIAS', '188 KIAS', '151 KIAS'], 'vNE (red line) is 172 KIAS. vNO is 130 KIAS.'),
    pre('spd', 'What is the maximum speed with flaps in the LDG position?', ['98 KIAS', '110 KIAS', '88 KIAS', '113 KIAS'], 'vFE LDG is 98 KIAS; vFE T/O is 110 KIAS.'),
    pre('spd', 'What is the maximum bank angle allowed in the DA40 NG?', ['60°', '45°', '30°', '90°'], 'Steep turns, lazy eights and chandelles are allowed up to 60° of bank.'),
    exam('spd', 'What is vO above 1 180 kg?', ['113 KIAS', '101 KIAS', '108 KIAS', '130 KIAS'], 'vO is 101 up to 1 080 kg, 108 up to 1 180 kg and 113 above.'),
    exam('spd', 'What is the maximum operating altitude of the DA40 NG?', ['16 400 ft', '18 000 ft', '10 000 ft', '25 000 ft'], 'Maximum operating altitude is 16 400 ft pressure altitude.'),
    exam('spd', 'What is the maximum demonstrated crosswind?', ['25 kt', '15 kt', '20 kt', '33 kt'], '25 kt was flown safely in certification. It is not a limitation.'),
    exam('spd', 'What is the positive load factor limit with flaps extended?', ['+2.0 g', '+3.8 g', '+1.5 g', '+4.4 g'], 'Flaps T/O or LDG: +2.0 / 0 g. Flaps up: +3.8 / -1.52 g.'),
    exam('spd', 'What does the yellow arc on the airspeed indicator (130-172 KIAS) mean?', ['Fly in smooth air only', 'Flaps may be extended', 'Normal operating range', 'Never exceed'], 'Above vNO (130) only in smooth air, with caution.'),
    // Mass, balance and performance
    pre('perf', 'What is the maximum landing mass of the standard DA40 NG?', ['1 216 kg', '1 280 kg', '1 200 kg', '1 310 kg'], 'A landing above 1 216 kg is an abnormal procedure on the standard aircraft.'),
    pre('perf', 'Why do you check the CG with take-off fuel and with zero fuel?', ['Burning fuel moves the CG', 'Fuel has no effect on the CG', 'The AFM only allows zero fuel calculations', 'To find the landing distance'], 'Fuel lies close to the forward limit, so burning it moves the CG.'),
    exam('perf', 'What is the aft CG limit of the DA40 NG?', ['2.53 m aft of the datum', '2.40 m aft of the datum', '2.46 m aft of the datum', '2.63 m aft of the datum'], 'The aft limit is 2.53 m at all masses.'),
    exam('perf', 'The take-off is on dry grass of 5-10 cm. What is the correction to the ground roll?', ['+30%', '+10%', '+45%', '+50%'], 'Dry grass up to 5 cm +10%, 5-10 cm +30%, 25 cm +45%.'),
    exam('perf', 'What is the landing distance correction for a wet paved runway?', ['+15%', '+5%', '+30%', 'No correction'], 'A wet paved runway adds 15% to the landing distance.'),
    exam('perf', 'Total mass 1 150 kg, total moment 2 806 kgm. Is the CG within limits (forward limit about 2.42 m)?', ['Yes, the CG is 2.44 m', 'No, the CG is 2.53 m', 'No, the CG is 2.38 m', 'Yes, the CG is 2.60 m'], '2 806 / 1 150 = 2.44 m: between about 2.42 and 2.53 m.'),
    exam('perf', 'How much longer is the take-off ground roll for each 1% uphill slope?', ['+15%', '+5%', '+9%', '+25%'], 'Uphill slope: ground roll +15% for every 1%.'),
    // Normal procedures and the circuit
    pre('norm', 'At what speed do you rotate in a normal take-off at maximum mass?', ['67 KIAS', '56 KIAS', '72 KIAS', '77 KIAS'], 'vR with flaps T/O is 67 KIAS at 1 280 kg (56-65 when lighter).'),
    pre('norm', 'What must happen during the ECU test?', ['Both ECU FAIL cautions come on and are off at the end', 'The engine stops for a moment', 'The propeller feathers', 'Only ECU A FAIL comes on'], 'If the cautions do not come on, or one stays on, terminate the flight preparation.'),
    pre('norm', 'What is the final approach speed with flaps LDG at maximum mass?', ['77 KIAS', '72 KIAS', '88 KIAS', '66 KIAS'], 'Approach speeds with flaps LDG are 66-77 KIAS from 940 to 1 280 kg.'),
    exam('norm', 'Which downwind check item is most important on the DA40 NG?', ['Fuel pumps ON and enough fuel in the MAIN tank', 'Carburettor heat ON', 'Mixture rich', 'Landing gear down'], 'The DA40 NG has fixed gear, no mixture and no carb heat. Never skip fuel pumps ON.'),
    exam('norm', 'What is the minimum speed in a go-around with flaps T/O?', ['72 KIAS', '66 KIAS', '88 KIAS', '60 KIAS'], 'Go-around: POWER MAX, 72 KIAS, flaps T/O; at a safe height 88 KIAS and flaps UP.'),
    exam('norm', 'What do you do before shutting the engine down?', ['Run at most 10% LOAD for 1 minute', 'Run at 50% LOAD for 2 minutes', 'Set the fuel valve to OFF', 'Shut it down immediately after landing'], 'The turbocharger needs a cool-down. Taxi time at low power counts.'),
    exam('norm', 'Available power check: what must the RPM stabilise at?', ['2 200-2 300 RPM', '1 800-1 900 RPM', '2 400-2 500 RPM', '2 100 RPM exactly'], 'MAX for 10 s: RPM 2 200-2 300 and LOAD 88-100%.'),
    exam('norm', 'What is the maximum cranking time of the starter?', ['10 seconds', '30 seconds', '2 minutes', '60 seconds'], 'Wait 60 seconds between attempts in the cold.'),
    // Emergencies
    pre('emer', 'What are the first two items after an engine failure in flight?', ['Airspeed 88 KIAS, flaps UP', 'Fuel valve OFF, ENGINE MASTER OFF', 'Mayday call, transponder 7700', 'POWER MAX, VOTER ECU B'], 'Fly first: 88 KIAS best glide and flaps UP.'),
    pre('emer', 'How far can you glide from 3 000 ft above the ground?', ['About 4.8 NM', 'About 1.6 NM', 'About 9.7 NM', 'About 3 NM'], '1.59 NM per 1 000 ft x 3 = about 4.8 NM (no wind).'),
    pre('emer', 'What is the first action in an unintentional spin?', ['POWER IDLE, ailerons neutral, full opposite rudder, stick forward - together', 'Pull the stick fully aft', 'Full power and aileron against the spin', 'Flaps LDG'], 'Steps 1-4 immediately and at the same time.'),
    exam('emer', 'What is the maximum altitude for an immediate engine restart?', ['16 400 ft', '10 000 ft', '18 000 ft', '13 000 ft'], '16 400 ft immediate, 10 000 ft within 2 minutes.'),
    exam('emer', 'Engine fire in flight, a landing area is within reach. What do you do with the fuel valve and power?', ['Fuel valve OFF, POWER MAX', 'Fuel valve EMERGENCY, POWER IDLE', 'Fuel valve NORMAL, POWER MAX', 'Leave everything and land'], 'POWER MAX uses the fuel left in the lines after the fuel valve is closed.'),
    exam('emer', 'What does a stopped (not windmilling) propeller after an engine failure indicate?', ['A major mechanical failure', 'A normal shutdown', 'An ECU failure', 'An empty MAIN tank'], 'The propeller keeps windmilling in all expected conditions.'),
    exam('emer', 'ECU A and ECU B FAIL come on together with rough running. What is the procedure?', ['POWER IDLE for 1 s, then slowly forward to max 1 975 RPM', 'ENGINE MASTER OFF immediately', 'Fuel valve OFF', 'Select ECU A and full power'], 'The engine then gives up to about 65% LOAD. Land at the next suitable airfield.'),
    exam('emer', 'The FUEL PRESS warning stays on after fuel valve NORMAL and fuel pumps ON. Next step?', ['Fuel valve EMERGENCY, fuel pumps OFF', 'ENGINE MASTER OFF', 'VOTER ECU B', 'Alternate air OPEN'], 'If it still stays on: expect an engine failure.'),
    // Flight preparation and navigation
    pre('nav', 'When should you start transferring fuel from AUX to MAIN (typical practice)?', ['After about 5 US gal is used from MAIN', 'Only when FUEL LOW shows', 'Before engine start', 'Only on the ground'], 'Transfer early rather than late; never let the MAIN tank run low.'),
    pre('nav', 'What does a 3° descent need, as a rule of thumb?', ['About 300 ft per NM', 'About 100 ft per NM', 'About 1 000 ft per NM', 'About 500 ft per NM'], '3° is about 300 ft per nautical mile.'),
    exam('nav', 'What is the typical VFR day final reserve?', ['30 minutes at cruise power, about 3.5 US gal', '45 minutes, about 5 US gal', '10 minutes', '1 hour'], 'IFR (typical) is 45 minutes plus the fuel to the alternate.'),
    exam('nav', 'Why can uncoordinated flight be a problem with low fuel in the MAIN tank?', ['It can cause FUEL LOW and fuel starvation', 'It increases the stall speed by 20 kt', 'It switches off the transfer pump', 'It has no effect'], 'The fuel indication is calibrated for level, coordinated flight.'),
    exam('nav', 'Which typical personal minimum applies for solo VFR?', ['Cloud base at least 2 000 ft and visibility at least 8 km', 'Cloud base at least 500 ft', 'Visibility at least 1 500 m', 'Crosswind up to 25 kt'], 'Typical: cloud base 2 000 ft, visibility 8 km, crosswind max 15 kt.'),
    exam('nav', 'Fuel flow at 92% LOAD in the climb?', ['About 8.3 US gal/h', 'About 6.6 US gal/h', 'About 4.0 US gal/h', 'About 12 US gal/h'], '92%: 8.3 US gal/h; 75%: 6.6; 60%: 5.1.'),
  ],
};
