addNotes('incident', {
  sections: [
    { id: 'command', h: 'Incident command', html: `
      <p><b>Mass-casualty incident:</b> three or more patients, or more than you can handle. Declare it, call for help, start command and triage.</p><p>Arriving at a large scene: check in and get a task. Never work on your own.</p>
      <p>One clear system, used by all agencies, with plain words and no codes. One supervisor should lead about <b>five people</b> at most.</p>
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Role</th><th>Job</th></tr></thead><tbody>
      <tr><th>Incident commander</th><td>In charge of everything</td></tr>
      <tr><th>Operations</th><td>The work at the scene</td></tr>
      <tr><th>Planning</th><td>Solves problems, writes the action plan</td></tr>
      <tr><th>Logistics</th><td>Equipment, food, fuel, light</td></tr>
      <tr><th>Finance</th><td>Costs and time</td></tr>
      <tr><th>Safety officer</th><td>Can <b>stop</b> any unsafe work</td></tr>
      <tr><th>Public information officer</th><td>Speaks to the media</td></tr>
      <tr><th>Liaison officer</th><td>Connects the agencies</td></tr></tbody></table></div>
      <p><b>Single command:</b> one person leads. <b>Unified command:</b> several agencies lead together.</p>
      <h3>First on the scene</h3>
      <ol><li>What do I have?</li><li>What do I need?</li><li>What do I need to do? Safety, then the incident, then property.</li></ol>
      <p>Take command until someone more experienced takes over.</p>
      <h3>Medical branch</h3>
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Supervisor</th><th>Job</th></tr></thead><tbody>
      <tr><th>Triage</th><td>Counts and sorts patients. Does not treat until all are sorted</td></tr>
      <tr><th>Treatment</th><td>Red, yellow and green areas. Sorts again</td></tr>
      <tr><th>Transportation</th><td>Which patient, which ambulance, which hospital</td></tr>
      <tr><th>Staging</th><td>Holds vehicles until needed</td></tr>
      <tr><th>Rehabilitation</th><td>Rest, water, food and checks for responders</td></tr>
      <tr><th>Morgue</th><td>The dead, out of sight and secured</td></tr></tbody></table></div>
      ${fig('incident/areas', 'Flow from incident to triage, treatment and hospitals', 'Patients move in one direction: scene, triage, treatment, transport.')}` },

    { id: 'colors', h: 'Triage colors', html: `
      <p>The goal is the <b>greatest good for the greatest number</b>.</p>
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Color</th><th>Meaning</th><th>Examples</th></tr></thead><tbody>
      <tr><th>Red</th><td>Immediate, first</td><td>Airway or breathing problem, severe bleeding, shock, open chest or abdomen, severe burns</td></tr>
      <tr><th>Yellow</th><td>Delayed, second</td><td>Burns with a clear airway, broken long bones, back injury</td></tr>
      <tr><th>Green</th><td>Minor, third</td><td>Small cuts, bruises, small fractures. “Walking wounded”</td></tr>
      <tr><th>Black</th><td>Last</td><td>Dead, or an injury nobody survives. Cardiac arrest</td></tr></tbody></table></div>
      ${fig('incident/tags', 'Triage tape in black, red, yellow and green beside two disaster tags', 'Tag everyone. The tag follows the patient and becomes part of the record.', 'narrow')}
      <ul><li>Sort again in the treatment area. Patients can change color.</li>
      <li>An injured <b>responder</b>: red, leaves first. A patient in panic who disturbs the work may also leave early.</li></ul>` },

    { id: 'start', h: 'START triage', html: `
      <p>Go in order and <b>stop at the first red</b>. Everything good: yellow.</p>
      <p>For adults. Less than a minute for each person.</p>
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Step</th><th>Finding</th><th>Tag</th></tr></thead><tbody>
      <tr><th>1. Walk</th><td>“If you can walk, go to that lamp post.” They can</td><td><b>Green</b></td></tr>
      <tr><th rowspan="4">2. Breathing</th><td>None. Open the airway: still none</td><td><b>Black</b></td></tr>
      <tr><td>None. Open the airway: it starts</td><td><b>Red</b>, recovery position</td></tr>
      <tr><td>More than 30 or less than 10 a minute</td><td><b>Red</b></td></tr>
      <tr><td>10 to 30</td><td>Next step</td></tr>
      <tr><th rowspan="2">3. Radial pulse</th><td>Absent</td><td><b>Red</b></td></tr>
      <tr><td>Present</td><td>Next step</td></tr>
      <tr><th rowspan="2">4. Mental status</th><td>Cannot follow “Show me three fingers”</td><td><b>Red</b></td></tr>
      <tr><td>Can follow</td><td><b>Yellow</b></td></tr></tbody></table></div>
      <h3>Children: JumpSTART</h3>
      <p>Younger than 8, or less than about 100 pounds. Two differences:</p>
      <ul><li>Not breathing after you open the airway, but there is a <b>pulse</b>: give <b>5 breaths</b>. Breathing starts: red. Not: black.</li>
      <li>Breathing below <b>15</b> or above <b>45</b>: red.</li></ul>
      <p><a href="#/notes/pediatrics/jumpstart">JumpSTART chart</a></p>
      <h3>SALT</h3>
      <p>Sort, assess, lifesaving interventions, treatment and transport. It allows quick steps during triage: stop bleeding, open the airway, 2 breaths for a child, needle decompression and antidote injections by trained providers. Gray means expected to die, black means dead.</p>
      <h3>Transport</h3>
      <p>Red first, then yellow, then green. Many green patients can go by bus to a hospital farther away, with an EMT on board. Tell the hospitals early.</p>` },

    { id: 'hazmat', h: 'Hazardous materials', html: `
      ${fig('incident/tanker', 'Smoking tank truck with responders at a distance', 'Stop far away. Look with binoculars.', 'narrow')}
      <p><b>Signs:</b> strange cloud or smell, leaking tank, dead animals, <b>several people sick or down at once</b>. Many gases have no color or smell.</p>
      <ol><li>Stay out. Uphill and upwind.</li><li>Call the hazmat team early.</li><li>Keep people away.</li><li>Identify from a distance.</li><li>Already too close? Leave the area, do not go back, wait to be cleared.</li></ol>
      ${fig('incident/placards', 'Chart of diamond-shaped hazard placards', 'Placards: diamonds on all four sides of a truck or rail car. Look up the four-digit number.')}
      <div class="tw"><table><thead><tr><th>Source</th><th>Use</th></tr></thead><tbody>
      <tr><th>Emergency Response Guidebook</th><td>In the ambulance: first actions and distances</td></tr>
      <tr><th>Safety data sheet</th><td>At a workplace: details and first aid</td></tr>
      <tr><th>Shipping papers</th><td>In the cab of the truck</td></tr>
      <tr><th>CHEMTREC</th><td>Phone line with experts, all day</td></tr></tbody></table></div>
      <p>No placard does <b>not</b> mean no danger. Small amounts may travel without one.</p>` },

    { id: 'zones', h: 'Zones and protection', html: `
      ${fig('incident/zones', 'Hot, warm and cold zones with a decontamination corridor', 'Wind can change. Zones can move.', 'narrow')}
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Zone</th><th>What happens</th><th>Who</th></tr></thead><tbody>
      <tr><th>Hot</th><td>The dangerous material</td><td>Hazmat team</td></tr>
      <tr><th>Warm</th><td><b>Decontamination</b></td><td>Trained and protected people</td></tr>
      <tr><th>Cold</th><td>Command, staging, <b>your treatment area</b></td><td>EMS</td></tr></tbody></table></div>
      <div class="trio tall">${fig('incident/levela', 'Red sealed suit with hood', '<b>Level A:</b> sealed suit, own air. Highest protection')}${fig('incident/levelb', 'White suit with face mask and air tank', '<b>Level B:</b> own air, suit not sealed')}${fig('incident/levelc', 'White suit with filter mask', '<b>Level C:</b> mask that filters the air')}</div>
      <p><b>Level D:</b> work uniform, very little protection.</p>
      <p><b>Danger numbers (NFPA 704):</b> 0 is little danger, 4 can kill with very small contact.</p>
      <h3>Patient care</h3>
      <ul><li>Only <b>clean</b> patients come to you. In the hot and warm zones: basic care, pressure on severe bleeding.</li>
      <li>Most deaths come from the airway and breathing. Trouble breathing: 12 to 15 L/min by nonrebreathing mask. Assist if needed.</li>
      <li>Must go before full decontamination: cut off clothing, quick rinse, more protection for you, tape cabinets shut, fan on, <b>warn the hospital</b>.</li></ul>` }
  ]
});
