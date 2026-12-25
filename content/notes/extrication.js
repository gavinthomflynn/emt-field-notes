addNotes('extrication', {
  sections: [
    { id: 'roles', h: 'Who does what', html: `
      <p>Your own safety first. <b>Walk all the way around</b> the scene and count patients.</p>
      <div class="tw"><table><thead><tr><th>Team</th><th>Job</th></tr></thead><tbody>
      <tr><th>EMS</th><td>Triage, care, packaging, transport</td></tr>
      <tr><th>Rescue team</th><td>Stabilize the vehicle, make a way in, free the patient</td></tr>
      <tr><th>Police</th><td>Traffic, bystanders, order</td></tr>
      <tr><th>Firefighters</th><td>Fire, spilled fuel, safe scene</td></tr>
      <tr><th>Incident commander</th><td>In charge. Says when you may go in</td></tr></tbody></table></div>
      ${fig('extrication/team', 'Firefighters and police beside a crashed car', 'Report to the incident commander when you arrive.', 'narrow')}
      <h3>Ten phases</h3>
      <p>Preparation, en route, arrival and size-up, hazard control, support operations, gaining access, emergency care, removal, transfer, termination.</p>` },

    { id: 'hazards', h: 'Hazards', html: `
      <p><b>Power line on a car:</b> patients stay inside until the utility company cuts the power.</p><p><b>Car:</b> in park, parking brake on, ignition off. Battery: <b>negative cable first</b>.</p><p><b>Hybrid or electric:</b> orange cables are high voltage. Up to 10 minutes to lose power.</p>
      ${fig('extrication/zone', 'Car against a broken power pole with downed lines and a 500-foot distance', 'Stay out of the danger zone around downed lines. Never touch or move them.')}
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Hazard</th><th>What to do</th></tr></thead><tbody>
      <tr><th>Traffic</th><td>Reflective vest, cones, block the lane. Look before you step out</td></tr>
      <tr><th>Car on its side or roof</th><td>Stay off and out until rescuers stabilize it</td></tr>
      <tr><th>Loaded bumper</th><td>Come from the side. It can spring out and hit your legs</td></tr>
      <tr><th>Unopened airbag</th><td>Side 5 inches, driver 10, passenger 20. It can open even with the battery off</td></tr>
      <tr><th>Damaged high-voltage battery</th><td>Strange smell, burning eyes or throat: go back and call the fire department</td></tr>
      <tr><th>Leaking fuel or chemical</th><td>Uphill and upwind. Call for help</td></tr></tbody></table></div>
      <p>Powder in the air after an airbag opens is not smoke, but it can start an asthma attack.</p>
      <p><b>Clues for injuries:</b> bent steering wheel (chest, face), marks on the dashboard (knee, thigh, hip), spiderweb windshield (head, neck). Lift the airbag and look underneath.</p>` },

    { id: 'access', h: 'Reaching the patient', html: `
      <div class="pair">${fig('extrication/door', 'Rescuers at the open door of a crashed car', 'Simple access: no tools, no force. Try every door')}${fig('extrication/complex', 'Firefighters with a hydraulic tool', 'Complex access: hydraulic tools. Trained team only')}</div>
      <ul><li>Explain each step, even if the patient seems unresponsive.</li>
      <li>Heavy fire-resistant blanket against glass and metal. Hearing protection for both of you.</li>
      <li>Your gear: helmet with visor, gloves, protective coat.</li></ul>` },

    { id: 'care', h: 'Care inside the car', html: `
      <p>When the scene is safe, do the primary assessment <b>before</b> cutting begins.</p>
      <ol><li>Severe bleeding: direct pressure, tourniquet</li><li>Hold the head and neck if needed</li><li>Open the airway</li><li>Oxygen if needed</li><li>Assist ventilation if needed</li><li>Other major bleeding</li><li>Other critical injuries. Keep the patient warm</li></ol>
      ${fig('extrication/collar', 'Woman with a cervical collar in a damaged car', 'Hold the spine by hand, then apply the collar. Watch her the whole time.', 'narrow')}
      <ul><li>Do not lose time on splints inside the car. Tie an arm to the body, one leg to the other.</li>
      <li>Trapped limb: look for hidden bleeding. A long time under pressure: think of <a href="#/notes/soft-tissue/closed">crush syndrome</a>.</li>
      <li>Unstable and not trapped: <a href="#/notes/lifting/rapid">rapid extrication</a>, in 1 minute or less with a trained team.</li>
      <li>After removal: full primary assessment again. One EMT leads the move.</li></ul>` },

    { id: 'special', h: 'Special rescue', html: `
      <p>Ropes, caves, water, trenches, collapse: <b>only trained teams</b>. You set up in the staging area and take the patient there.</p>
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Scene</th><th>Your role</th></tr></thead><tbody>
      <tr><th>Trench collapse</th><td>Park 500 feet away, engines off (vibration). No entry without shoring. Dirt on the chest stops breathing</td></tr>
      <tr><th>Missing person</th><td>Wait at the command post, prepare carry-in equipment. Only the commander gives the family news</td></tr>
      <tr><th>Police tactical scene</th><td>Lights and siren off. Command post, out of sight and range. Care there is basic: tourniquet, airway</td></tr>
      <tr><th>Building fire</th><td>Ask where to park. Do not block hoses or trucks. Help tired firefighters</td></tr></tbody></table></div>
      ${fig('extrication/command', 'Fire officers planning beside a fire truck', 'One person must clearly be in command.', 'narrow')}` }
  ]
});
