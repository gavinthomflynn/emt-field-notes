addNotes('ems-safety', {
  sections: [
    { id: 'systems', h: 'The EMS system', html: `
      <div class="tw"><table><thead><tr><th>Level</th><th>Main role</th></tr></thead><tbody>
      <tr><th>EMR</th><td>First on scene, basic care until the ambulance arrives</td></tr>
      <tr><th>EMT</th><td>Basic life support, assessment, transport</td></tr>
      <tr><th>AEMT</th><td>Adds IV therapy, some advanced airways, a few medicines</td></tr>
      <tr><th>Paramedic</th><td>Advanced life support: heart monitoring, many medicines, invasive airways</td></tr></tbody></table></div>
      <div class="tw"><table><thead><tr><th>Who</th><th>Decides</th></tr></thead><tbody>
      <tr><th>National Scope of Practice Model</th><td>Minimum skills for each level (a guideline)</td></tr>
      <tr><th>State</th><td>The law, and your license</td></tr>
      <tr><th>Medical director</th><td>Protocols and daily care. May limit your skills, but not go past state law</td></tr></tbody></table></div>
      <ul><li><b>Online medical control:</b> live, by radio or phone. <b>Offline:</b> written protocols and standing orders.</li>
      <li><b>Certification:</b> you passed the exam. <b>License:</b> the state allows you to work. <b>Credentialing:</b> local permission for a skill or role.</li>
      <li><b>Quality improvement:</b> a constant cycle of review to give better care.</li>
      <li><b>Primary prevention</b> stops the event (pool safety classes). <b>Secondary</b> lessens the harm (seat belts, helmets).</li></ul>` },

    { id: 'spread', h: 'How disease spreads', html: `
      <p><b>Standard precautions:</b> treat every patient as if they could infect you.</p>
      <div class="tw"><table><thead><tr><th>Route</th><th>Example</th></tr></thead><tbody>
      <tr><th>Direct contact</th><td>Infected blood on your cut</td></tr>
      <tr><th>Indirect contact</th><td>Needlestick, dirty stretcher rail</td></tr>
      <tr><th>Airborne, droplet</th><td>Cough, sneeze</td></tr>
      <tr><th>Foodborne</th><td>Spoiled or dirty food</td></tr>
      <tr><th>Vector-borne</th><td>Tick, flea, rabid animal</td></tr></tbody></table></div>
      <p><b>Exposure</b> means contact that could pass on a germ. It does not mean that you are infected.</p>` },

    { id: 'ppe', h: 'Protective equipment', html: `
      <p>Wash your hands before and after every patient, even if you wore gloves.</p>
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Situation</th><th>Wear</th></tr></thead><tbody>
      <tr><th>Any possible blood or fluid</th><td>Gloves, eye protection</td></tr>
      <tr><th>Splash or spray (suction)</th><td>Add mask or face shield</td></tr>
      <tr><th>Childbirth, major trauma</th><td>Add gown</td></tr>
      <tr><th>Tuberculosis, COVID-19</th><td>Fitted <b>N95</b> for you, surgical mask for the patient. Needs oxygen? Nonrebreather in place of the mask</td></tr>
      <tr><th>Cleaning the ambulance</th><td>Heavy-duty utility gloves</td></tr></tbody></table></div>
      <div class="pair">${fig('ems-safety/n95', 'Man wearing goggles and an N95 respirator', 'N95 respirator and goggles')}${fig('ems-safety/eyes', 'EMT in gloves, mask and eye protection treating a patient', 'Your own glasses are not enough: they have no side protection')}</div>
      <h3>Taking off gloves</h3>
      ${steps([['ems-safety/glove1', 'Gloved hand pinching the other glove at the wrist', 'Pinch the <b>outside</b> of the first glove at the wrist. Peel it partway.'],
        ['ems-safety/glove2', 'Partly gloved hand pinching the second glove', 'Use that hand to pinch the outside of the second.'],
        ['ems-safety/glove3', 'Second glove pulled off inside out', 'Pull the second glove off, inside out.'],
        ['ems-safety/glove4', 'Bare hand holding both gloves by the inside', 'With the bare hand, touch only the <b>clean inside</b>. Wash your hands.']])}
      <h3>Hands and sharps</h3>
      <div class="pair">${fig('ems-safety/wash', 'EMT washing hands at a sink', 'Soap and water, rub for at least 20 seconds. Gel only until you reach a sink.')}${fig('ems-safety/sharps', 'Syringe being dropped into a red container', 'Do not recap, bend or break. Closed, rigid sharps container.')}</div>
      <p>After each call, clean everything the patient or your gloves touched.</p>` },

    { id: 'exposure', h: 'If you are exposed', html: `
      <ol><li>Hand over patient care to another EMT.</li><li>Wash the area with soap and water. Eyes: rinse for <b>20 minutes</b>.</li><li>Tell your supervisor or infection control officer <b>right away</b>.</li><li>Get a medical evaluation.</li><li>Write the exposure report.</li></ol>
      <div class="tw"><table><thead><tr><th>Disease</th><th>After exposure</th></tr></thead><tbody>
      <tr><th>HIV</th><td>Antiviral medicines, started quickly</td></tr>
      <tr><th>Hepatitis B</th><td>Vaccine before. Immune globulin if you are not protected</td></tr>
      <tr><th>Hepatitis C</th><td>No vaccine and no preventive treatment</td></tr>
      <tr><th>Tuberculosis</th><td>Skin test. Medicine if positive</td></tr></tbody></table></div>
      <p><b>Recommended vaccines:</b> hepatitis B, flu (yearly), measles-mumps-rubella, chickenpox, tetanus-diphtheria-pertussis (every 10 years).</p>` },

    { id: 'scene', h: 'Scene hazards', html: `
      <p><b>Your safety first</b>, then your partner, then the patient.</p>
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Hazard</th><th>Do</th></tr></thead><tbody>
      <tr><th>Traffic</th><td>Seat belt on the way. Reflective vest, day or night. Block the lane with a heavy vehicle</td></tr>
      <tr><th>Hazardous materials</th><td>Read placards from far away with binoculars. Upwind, uphill. Do not enter</td></tr>
      <tr><th>Power line down</th><td>Do not touch it or the car. Mark a danger zone. People stay in the car. Wait for the power company</td></tr>
      <tr><th>Fire</th><td>Do not enter without training, gear and permission. No oxygen near smoke or leaking fuel</td></tr>
      <tr><th>Lightning</th><td>Get into a building or a hard-topped vehicle. Nowhere outside is safe. Stay away from lone trees, metal, high ground and water</td></tr>
      <tr><th>Violence</th><td>Stage away until police secure it. Trouble starts? Leave</td></tr></tbody></table></div>
      ${fig('ems-safety/placards', 'Chart of diamond-shaped hazardous materials labels', 'Diamond-shaped, colored placards. Look them up in the Emergency Response Guidebook.', 'narrow')}
      <p><b>Cover</b> stops a bullet (thick wall, engine block). <b>Concealment</b> only hides you (bush, thin door).</p>
      <p><b>Crime scene:</b> care for the patient, touch as little as possible.</p>
      <p>More: <a href="#/notes/incident/command">Incident management</a>, <a href="#/notes/terrorism/scene">Terrorism</a>.</p>` },

    { id: 'stress', h: 'Stress, death and grief', html: `
      <div class="tw"><table><thead><tr><th>Reaction</th><th>When</th></tr></thead><tbody>
      <tr><th>Acute</th><td>During the call</td></tr><tr><th>Delayed</th><td>After it is over</td></tr>
      <tr><th>Cumulative</th><td>Builds up over months or years</td></tr>
      <tr><th>PTSD</th><td>Flashbacks, nightmares, easily startled after a traumatic event</td></tr>
      <tr><th>Burnout</th><td>Exhausted, cynical, performs worse</td></tr>
      <tr><th>Compassion fatigue</th><td>Less and less empathy from caring for people in distress</td></tr></tbody></table></div>
      <p><b>Warning signs:</b> irritable, poor sleep, cannot concentrate, isolation, more alcohol, no interest. <b>Helps:</b> sleep, exercise, food, friends, peer support, professional help.</p>
      <p><b>Critical incident stress management:</b> a <b>defusing</b> is informal, during or right after. A <b>debriefing</b> is organized, 24 to 72 hours after.</p>
      <h3>Five stages of grief</h3>
      <div class="tw"><table><thead><tr><th>Stage</th><th>Sounds like</th></tr></thead><tbody>
      <tr><th>Denial</th><td>“There must be a mistake.”</td></tr><tr><th>Anger</th><td>“You came too late!”</td></tr>
      <tr><th>Bargaining</th><td>“Let me live until the wedding.”</td></tr><tr><th>Depression</th><td>Silent, hopeless</td></tr>
      <tr><th>Acceptance</th><td>“I am ready.”</td></tr></tbody></table></div>
      <p>Stages can be skipped, repeated or mixed. Do not take anger personally. Be honest, no false hope: “I am sorry for your loss.” Let the family see or hold the person if it is possible and not a crime scene.</p>` }
  ]
});
