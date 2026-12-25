addNotes('transport', {
  sections: [
    { id: 'phases', h: 'Phases of a call', html: `
      <p>Vital signs on the way: every <b>5 minutes</b> if unstable, every <b>15 minutes</b> if stable.</p>
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Phase</th><th>What you do</th></tr></thead><tbody>
      <tr><th>1. Preparation</th><td>Check vehicle, equipment, batteries, oxygen and AED every day</td></tr>
      <tr><th>2. Dispatch</th><td>Nature of call, exact location, number of patients, hazards, call-back number</td></tr>
      <tr><th>3. En route</th><td>Seat belts, tell dispatch, choose the route, divide the tasks</td></tr>
      <tr><th>4. Arrival</th><td>Park safely, scene size-up, short report to dispatch</td></tr>
      <tr><th>5. Transfer to ambulance</th><td>Secure the patient, including shoulder straps</td></tr>
      <tr><th>6. Transport</th><td>Tell dispatch, reassess, call the hospital, talk with the patient</td></tr>
      <tr><th>7. Delivery</th><td>Report to staff, move the patient, written report, signature</td></tr>
      <tr><th>8. Back to station</th><td>Tell dispatch if you are available, clean, restock</td></tr>
      <tr><th>9. Postrun</th><td>Finish reports, refuel, inspect, talk about the call</td></tr></tbody></table></div>
      ${fig('transport/straps', 'Patient on a stretcher with shoulder, chest and lap straps', 'Shoulder straps stop the patient from sliding forward when the ambulance brakes.', 'narrow')}
      <p>At least <b>one EMT stays with the patient</b> during transport.</p>
      <p><b>Unsafe scene?</b> Wait out of sight until police say it is secure.</p>` },

    { id: 'equipment', h: 'Equipment', html: `
      ${fig('transport/jump', 'Open jump kit with dressings, gloves and a blood pressure cuff', 'Jump kit: what you may need in the first 5 minutes.', 'narrow')}
      <ul><li>Airway equipment: at the <b>head</b> of the stretcher.</li>
      <li>Bleeding control, blood pressure, heart care: at the <b>side</b>.</li>
      <li>Oxygen: one portable and one built-in supply.</li>
      <li>Everything held down. Loose equipment flies in a crash.</li></ul>
      <p><b>Child under 40 pounds</b> without a spine injury: car seat or a child restraint on the stretcher. Never on someone’s lap.</p>` },

    { id: 'driving', h: 'Driving', html: `
      <p>Driving to the call is one of the most dangerous phases. Lights and siren only <b>ask</b> for the right of way, so always drive with due regard for others.</p><p>The most common serious ambulance crash is at an <b>intersection</b>. Red light: stop first, look at every lane, then go.</p>
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Often allowed in a true emergency</th><th>Never allowed</th></tr></thead><tbody>
      <tr><td>Go through a red light, after stopping</td><td>Pass a school bus with flashing red lights</td></tr>
      <tr><td>Go faster than the posted limit</td><td>Speed in a school zone</td></tr>
      <tr><td>Park where it is normally illegal</td><td>Put other people in danger</td></tr></tbody></table></div>
      <p>State laws differ. Privileges do not protect you if you cause a crash. Lights and siren are always used <b>together</b>.</p>
      <ul><li>Following distance: <b>4 to 5 seconds</b>.</li>
      <li>Highway: far left lane, so that others can move right.</li>
      <li>Curve: enter on the outside, leave on the inside. Brake gently.</li>
      <li>Backing up: always with a spotter you can see.</li>
      <li>Being tailgated: slow down. Do not speed up or get out.</li>
      <li>Two emergency vehicles: different siren tones. Drivers often expect only one.</li>
      <li>Police escort: only as a guide in an unknown area.</li>
      <li>Hydroplaning (above 30 mph on water): ease off, no hard braking.</li>
      <li>Fog, snow, heavy rain: slow down, low beams.</li>
      <li>Tired, drinking, or medicine that makes you sleepy: do not drive.</li></ul>
      <div class="warn"><h3>Speed</h3><p>Speeding almost never helps the patient. It makes care harder, stopping longer and crashes worse. The siren can also make <b>you</b> drive faster.</p></div>` },

    { id: 'parking', h: 'Parking at a crash', html: `
      <p>Hazardous material or smoke: park uphill and upwind.</p>
      ${fig('transport/park', 'Fire engine before a crashed car and an ambulance past it', 'Another vehicle already protects the scene: the ambulance parks about 100 feet past it.')}
      <ul><li><b>First to arrive:</b> 100 feet before the crash, in fend-off position. The ambulance stands at an angle and shields the scene.</li>
      <li>Parking brake on, warning lights on. At night, turn off headlights that blind other drivers.</li>
      <li>Away from fire, downed wires and unstable structures.</li>
      <li>Order: your safety, the patients, then traffic flow.</li></ul>` },

    { id: 'helicopter', h: 'Helicopters', html: `
      <p>Pick hard or grassy, level ground with no loose items or wires. Go to the helicopter only when the crew signals, crouched, and never near the tail.</p>
      <p><b>Call when:</b> ground transport takes too long, the patient needs care you cannot give, roads are blocked, or there are too many patients. Examples: major trauma, stroke, heart attack, burns, limb reattachment.</p>
      ${fig('transport/zone', 'Medical helicopter on level ground', 'Landing zone: 100 by 100 feet. Smallest: 60 by 60 feet. Slope no more than 5 to 7 degrees.', 'narrow')}
      <ul><li>Mark the corners with weighted cones, or vehicles with headlights forming an X. <b>No flares, no tape, no people.</b></li>
      <li>Tell the crew about wires, trees, wind and slope.</li>
      <li>Night: never point a light at the helicopter.</li>
      <li>Hazardous material: landing zone uphill and upwind. Decontaminate the patient <b>before</b> loading.</li></ul>
      <div class="pair">${fig('transport/approach', 'Helicopter with arrows showing the main and tail rotor dangers', 'From the front, between 10 and 2 o’clock. The main rotor can dip to 4 feet')}${fig('transport/slope', 'Helicopter on a slope with danger on the uphill side', 'On a slope: only from the downhill side')}</div>
      ${fig('transport/signals', 'Six helicopter hand signals', 'Common hand signals. Learn the ones used in your area.')}
      <p>Hold down hats and sheets, no smoking within 50 feet, eye protection on.</p>` },

    { id: 'clean', h: 'Cleaning', html: `
      <div class="tw"><table><thead><tr><th>Level</th><th>Meaning</th></tr></thead><tbody>
      <tr><th>Cleaning</th><td>Removes visible dirt and blood</td></tr>
      <tr><th>Disinfection</th><td>A chemical kills germs on a surface</td></tr>
      <tr><th>High-level disinfection</th><td>Stronger, kills more</td></tr>
      <tr><th>Sterilization</th><td>Removes all germs, for example with heat</td></tr></tbody></table></div>
      ${fig('transport/clean', 'EMT with gloves wiping the inside of an ambulance', 'After every patient.', 'narrow')}
      <ol><li>Linen into a bag, medical waste into its container.</li><li>Wash with soap and water.</li><li>Disinfect reusable equipment.</li><li>Stretcher and spills: approved disinfectant, or bleach and water 1:100. Leave it wet as long as the label says.</li></ol>` }
  ]
});
