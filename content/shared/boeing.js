// Shared Boeing content (737, 747-400F, 777, 787). Source: the vKLM Boeing Pilot Handbooks (FCOM/FCTM based).
const { M, S, intro, P, L, T, W, N, TIP, C, K, O, R, pre, exam } = require('../lib');

const topics = {
  phil: 'Boeing philosophy and automation',
  ops: 'Normal operations and techniques',
  nnc: 'Non-normal operations and manoeuvres',
};

const modules = (p) => [
  M(`${p}-phil`, 'The Boeing way of flying', 'phil', 12, [
    S('Philosophy',
      intro('On a Boeing the pilot has the final authority. The control column gives feel, and the autothrottle moves the thrust levers so you can see and feel what it does.'),
      L('Key ideas', ['Control yoke (column) with feedback.', 'Back-driven thrust levers with the autothrottle.', 'Autoflight through the MCP; the FMC through the CDU for the route and performance.', 'The FMA on the PFD shows the active autothrottle, roll and pitch modes.']),
      C('MCP modes', [['LNAV', 'Lateral navigation along the FMC route'], ['VNAV', 'Vertical navigation on the FMC path and speed'], ['LVL CHG / FLCH', 'Climb or descend on a speed with thrust set'], ['V/S', 'Fixed vertical speed'], ['APP', 'Localizer and glideslope capture'], ['HDG SEL', 'Fly the selected heading']]),
      K('Which MCP mode climbs or descends on a selected speed while the thrust is set?', ['LVL CHG / FLCH', 'V/S', 'ALT HOLD', 'HDG SEL'], 'Speed on pitch, thrust fixed (climb or idle).'),
    ),
    S('Checklists and memory items',
      L('Non-normal checklists (NNC)', ['Some NNCs start with <b>memory items</b>: done from memory as soon as the flight path is under control.', 'Both pilots verify that all memory items are done before the reference steps start.', 'Fire, severe damage or limit exceedance: memory items as soon as the aircraft is under control - after take-off from about 400 ft AGL.']),
      K('When are memory items done after an engine fire on take-off?', ['When the aircraft is under control, from a safe altitude (min 400 ft AGL)', 'Immediately at V1', 'Only after landing', 'At 1 500 ft after clean-up'], 'Fly first, then memory items.'),
    ),
  ]),
  M(`${p}-ops`, 'Approach and landing techniques', 'ops', 14, [
    S('Approach speeds and the stabilised approach',
      L('Approach speed', ['A/T engaged: <b>VREF + 5</b>.', 'Manual thrust: VREF + 1/2 steady headwind + full gust; minimum +5, maximum +20.']),
      T(['Stabilised approach criterion', 'Value'], [['Gate', '1 000 ft AFE (IMC), 500 ft AFE (VMC)'], ['Speed', 'Within +10 / -5 kt'], ['Sink rate', 'Max 1 000 fpm'], ['Path', 'Within 1 dot']]),
      R('Test yourself', [['Manual thrust, VREF 140, wind 20 kt gusting 30 kt down the runway. Target?', 'VREF + 10 (half of 20) + 10 (gust) = 160 kt (max +20).'], ['A/T engaged, VREF 138. Target?', '143 kt (VREF + 5).']]),
      K('Manual thrust, steady headwind 10 kt, no gust. What is the wind additive?', ['+5 kt (half the headwind)', '+10 kt', '+20 kt', '0 kt'], 'Half the steady headwind plus the full gust, min 5, max 20.'),
    ),
    S('Profiles and rules of thumb',
      L('Numbers', ['300 ft per NM for a 3° path; plan the descent at 3 NM per 1 000 ft.', 'Glideslope from above: V/S -1 000 to -1 500 fpm, MCP altitude not below 1 000 ft AFE.', 'Visual pattern: 1 500 ft AFE, about 2 NM abeam, stabilised by 500 ft.', 'Reverse thrust: reduce from 60 kt to reverse idle by taxi speed.', 'Cold temperature altitude corrections at 0 °C and below.']),
      T(['Holding (ICAO)', 'Max speed'], [['Up to 14 000 ft', '230 kt'], ['Up to 20 000 ft', '240 kt'], ['Up to 34 000 ft', '265 kt'], ['Above 34 000 ft', 'M 0.83']]),
      K('You capture the glideslope from above. Which vertical speed do you use?', ['-1 000 to -1 500 fpm', '-500 fpm', '-3 000 fpm', '-2 500 fpm'], 'Set the MCP altitude not below 1 000 ft AFE.'),
    ),
  ]),
  M(`${p}-nnc`, 'Manoeuvres: windshear, terrain and upsets', 'nnc', 12, [
    S('Escape manoeuvres',
      T(['Situation', 'Recovery'], [['Windshear escape', 'TO/GA, max thrust, wings level, 15° initial pitch, speedbrakes in'], ['Terrain avoidance', 'A/P and A/T off, max thrust, wings level, 20° pitch, speedbrakes in'], ['Approach to stall (typical)', 'Reduce the angle of attack, max thrust as needed, wings level, then return to the flight path']]),
      O('Terrain avoidance (PULL UP)', ['Disengage A/P and A/T', 'Maximum thrust', 'Roll wings level', 'Pitch towards 20°', 'Speedbrakes retracted'], 'Respond to stick shaker or buffet by easing the pitch slightly.'),
      K('What is the initial pitch target in a windshear escape?', ['15°', '20°', '10°', '25°'], 'Terrain avoidance uses 20°.'),
    ),
    S('High altitude and turbulence',
      L('Margins', ['Maximum altitude margin (non-LNAV): keep 10 kt above the amber band and bank 10° or less.', 'In severe turbulence fly the turbulent air penetration speed and hold the attitude; let altitude and speed vary.', 'Rapid descent: thrust idle, speedbrakes, MMO/VMO (lower with structural damage).']),
      K('In severe turbulence, what do you hold?', ['The attitude - let altitude and speed vary', 'The altitude exactly', 'The airspeed exactly with the A/T', 'Full speedbrakes'], 'Do not chase altitude in severe turbulence.'),
    ),
  ]),
];

const questions = () => [
  pre('phil', 'What does LVL CHG / FLCH do?', ['Climbs or descends on a selected speed with the thrust set', 'Holds a fixed vertical speed', 'Holds the altitude', 'Follows the FMC path'], 'Speed on pitch.'),
  pre('phil', 'When are NNC memory items done?', ['As soon as the flight path is under control', 'Before touching the controls', 'Only after the QRH is opened', 'After landing'], 'Then the reference items from the checklist.'),
  exam('phil', 'Are the Boeing thrust levers back-driven by the autothrottle?', ['Yes', 'No', 'Only on the ground', 'Only in VNAV'], 'You can see and feel what the A/T does.'),
  exam('phil', 'What must both pilots do before starting the reference items of an NNC?', ['Verify all memory items are done', 'Call ATC', 'Disengage the autopilot', 'Run the after take-off checklist'], 'Then continue with the reference steps.'),
  exam('phil', 'Which MCP mode follows the FMC vertical path?', ['VNAV', 'LNAV', 'V/S', 'APP'], 'LNAV is the lateral equivalent.'),
  exam('phil', 'After an engine fire at take-off, what is the minimum height for the memory items?', ['400 ft AGL', '50 ft', '1 500 ft', '1 000 ft'], 'Fly the aircraft first.'),
  pre('ops', 'Approach speed with the autothrottle engaged?', ['VREF + 5', 'VREF + 10', 'VREF + half the headwind', 'VREF'], 'Manual: VREF + 1/2 steady headwind + full gust.'),
  pre('ops', 'Where is the stabilised approach gate in IMC?', ['1 000 ft AFE', '500 ft AFE', '1 500 ft AFE', '300 ft AFE'], '500 ft AFE in VMC.'),
  exam('ops', 'Maximum sink rate for a stabilised approach?', ['1 000 fpm', '1 500 fpm', '800 fpm', '2 000 fpm'], 'Also within +10/-5 kt and 1 dot.'),
  exam('ops', 'Manual thrust, steady headwind 16 kt gusting to 26 kt. Wind additive?', ['+18 kt (8 + 10)', '+26 kt', '+16 kt', '+5 kt'], 'Half the steady headwind plus the full gust, max +20.'),
  exam('ops', 'Maximum holding speed up to 14 000 ft (ICAO)?', ['230 kt', '240 kt', '265 kt', '210 kt'], '240 to 20 000 ft, 265 to 34 000 ft, M 0.83 above.'),
  exam('ops', 'Glideslope capture from above: what is the lowest MCP altitude setting?', ['1 000 ft AFE', '500 ft AFE', '2 000 ft AFE', 'Field elevation'], 'With V/S -1 000 to -1 500 fpm.'),
  exam('ops', 'How many feet per NM does a 3° path need?', ['About 300 ft', 'About 100 ft', 'About 500 ft', 'About 1 000 ft'], 'Plan descents at 3 NM per 1 000 ft.'),
  exam('ops', 'When do you reduce reverse thrust towards reverse idle?', ['From about 60 kt, reverse idle by taxi speed', 'At touchdown', 'At 100 kt', 'Only when stopped'], 'Normal landing technique.'),
  pre('nnc', 'What is the initial pitch target in a windshear escape?', ['15°', '20°', '5°', '25°'], 'TO/GA, max thrust, wings level, speedbrakes in.'),
  exam('nnc', 'Terrain avoidance: what about the autopilot and autothrottle?', ['Disengage both', 'Keep both engaged', 'A/P off, A/T on', 'A/P on, A/T off'], 'Max thrust, wings level, 20° pitch.'),
  exam('nnc', 'What pitch do you aim for in a terrain avoidance manoeuvre?', ['20°', '10°', '15°', '30°'], 'Ease off at stick shaker or buffet.'),
  exam('nnc', 'Without LNAV at high altitude, what margin do you keep?', ['10 kt above the amber band, bank 10° or less', '20 kt above VREF', 'Bank up to 30°', 'No margin needed'], 'Maximum altitude margin.'),
  exam('nnc', 'In a windshear escape, where are the speedbrakes?', ['Retracted', 'Extended', 'In flight detent', 'It does not matter'], 'Minimum drag.'),
  exam('nnc', 'Rapid descent after a decompression: which thrust and speed?', ['Idle, speedbrakes, MMO/VMO (lower if structural damage)', 'Max thrust, VREF', 'Climb thrust, 250 kt', 'Idle, green dot'], 'Level off at the lowest safe altitude.'),

  pre('ops', 'What is the maximum holding speed between 14 000 and 20 000 ft (ICAO)?', ['240 kt', '230 kt', '265 kt', 'M 0.83'], '230 kt up to 14 000 ft.'),
  pre('nnc', 'In a terrain avoidance manoeuvre, what do you do with the wings?', ['Roll wings level', 'Bank 30° away from the terrain', 'Keep the current bank', 'Bank 15° towards the valley'], 'Max thrust and pitch towards 20° with the wings level.'),
];

module.exports = { topics, modules, questions };
