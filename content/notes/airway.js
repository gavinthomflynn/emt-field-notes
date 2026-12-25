addNotes('airway', {
  sections: [
    { id: 'anatomy', h: 'The airway', html: `
      ${fig('airway/overview', 'Labeled drawing of the upper airway from nose to larynx and the lower airway from trachea to alveoli', 'The upper airway ends at the vocal cords. Oxygen enters the blood in the alveoli.')}
      <ul><li><b>Upper airway</b> warms, filters and moistens the air.</li>
      <li><b>Epiglottis</b> covers the windpipe when you swallow.</li>
      <li><b>Narrowest point:</b> the vocal cords in an adult, the cricoid ring in a young child.</li>
      <li><b>Breathing in</b> takes muscle work: the diaphragm drops and pressure in the chest falls. <b>Breathing out</b> is normally passive.</li>
      <li><b>A child</b> has a bigger tongue, a floppier epiglottis and a larger back of the head. Pad under the shoulders.</li></ul>` },

    { id: 'terms', h: 'Ventilation, oxygenation, respiration', html: `
      <div class="tw"><table><thead><tr><th>Word</th><th>Meaning</th><th>What breaks it</th></tr></thead><tbody>
      <tr><th>Ventilation</th><td>Moving air in and out</td><td>Overdose, chest injury, blocked airway</td></tr>
      <tr><th>Oxygenation</th><td>Loading oxygen onto hemoglobin</td><td>Carbon monoxide, smoke, high altitude</td></tr>
      <tr><th>Respiration</th><td>Swapping oxygen and carbon dioxide in the lungs and tissues</td><td>Pneumonia, fluid in the lungs, blood loss</td></tr></tbody></table></div>
      <p><b>Tidal volume</b> is the air in one breath, about 500 mL in an adult. <b>Minute volume</b> is rate × tidal volume. Fast but shallow breathing can still be too little air, because each breath must first fill the dead space.</p>
      <p>Rising carbon dioxide drives normal breathing. In late COPD, low oxygen may take over that job (hypoxic drive). <b>Never hold oxygen back</b> from a patient who needs it.</p>
      <p><b>Early signs of hypoxia:</b> restless, anxious, fast pulse. <b>Late signs:</b> confused, weak pulse, blue skin.</p>` },

    { id: 'adequate', h: 'Is the breathing good enough?', html: `
      <p><b>Gurgling</b> means suction. <b>Snoring</b> means reposition the head. <b>Stridor</b> means a narrow upper airway. Normal end-tidal CO₂ is <b>35 to 45 mm Hg</b>.</p>
      <div class="tw"><table><thead><tr><th></th><th>Adequate (adult)</th><th>Not adequate</th></tr></thead><tbody>
      <tr><th>Rate</th><td>12 to 20</td><td>Too slow, or too fast with distress</td></tr>
      <tr><th>Rhythm</th><td>Regular</td><td>Irregular or gasping</td></tr>
      <tr><th>Depth</th><td>Good chest rise</td><td>Shallow or uneven</td></tr>
      <tr><th>Sounds</th><td>Clear and equal</td><td>Noisy, weak or absent</td></tr>
      <tr><th>Effort</th><td>Easy</td><td>Neck muscles, retractions, tripod position</td></tr>
      <tr><th>Speech</th><td>Full sentences</td><td>One or two words</td></tr></tbody></table></div>
      <h3>Patterns</h3>
      <ul><li><b>Agonal:</b> a few gasps after the heart stops. This is <b>not breathing</b>.</li>
      <li><b>Cheyne-Stokes:</b> deeper and faster, then a pause. Stroke or head injury.</li>
      <li><b>Ataxic:</b> no pattern at all. Serious head injury.</li>
      <li><b>Kussmaul:</b> deep and fast. Acid in the blood, as in diabetic ketoacidosis.</li></ul>
      <h3>Monitors</h3>
      <ul><li><b>Pulse oximetry</b> can lag by up to a minute. It misleads you with cold hands, low blood pressure, nail polish and carbon monoxide, when it can read normal.</li>
      <li><b>End-tidal CO₂</b> is high when the patient breathes too little, and low with overbreathing or poor blood flow.</li></ul>` },

    { id: 'open', h: 'Open the airway', html: `
      <p>The order: <b>open, clear, keep open, then oxygen or ventilation</b>. Use a <b>head tilt–chin lift</b> with no spinal injury, and a <b>jaw thrust</b> if you suspect one.</p>
      ${fig('airway/tongue', 'Side view of the tongue falling back and blocking the throat', 'In an unresponsive patient the tongue falls back and blocks the throat.', 'narrow')}
      <div class="pair">
      ${fig('airway/tilt', 'One hand on the forehead and fingertips under the bony chin', 'Head tilt–chin lift. Lift bone, not soft tissue.')}
      ${fig('airway/jaw', 'Rescuer kneeling above the head and lifting the angles of the jaw', 'Jaw thrust, from above the head.')}
      </div>
      <p>Open the mouth with crossed finger and thumb on the teeth. If the jaw thrust does not open the airway, use a head tilt–chin lift: an open airway comes first.</p>` },

    { id: 'suction', h: 'Suction', html: `
      <ul><li>Check that the unit pulls more than 300 mm Hg with the tubing clamped.</li>
      <li>Measure from the corner of the mouth to the earlobe or the angle of the jaw.</li>
      <li>Insert without suction. Suction <b>on the way out</b>, in a circle.</li>
      <li>Limit each try to about <b>10 seconds</b>, because you are also removing oxygen.</li>
      <li>A rigid tip suits the mouth. A soft catheter suits the nose, a stoma or clenched teeth.</li>
      <li>Too much to suction? Roll the patient onto the side and sweep out what you can see.</li></ul>
      <div class="conflict"><h3>Suction time</h3>
      <p><b>On the exam:</b> 10 seconds at most for an adult.</p>
      <p class="other">You may also see up to 15 seconds for an adult, 10 for a child and 5 for an infant. Always stop sooner if the patient gets worse.</p></div>` },

    { id: 'adjuncts', h: 'Oral and nasal airways', html: `
      <p>Do not use a nasal airway with a face or skull injury.</p>
      <div class="tw"><table><thead><tr><th></th><th>Oral airway</th><th>Nasal airway</th></tr></thead><tbody>
      <tr><th>Use</th><td>Unresponsive, <b>no gag reflex</b></td><td>Gag reflex present, cannot keep the airway open</td></tr>
      <tr><th>Do not use</th><td>Awake, or gags</td><td>Severe head injury with blood from the nose, or a broken nose</td></tr>
      <tr><th>Measure</th><td>Corner of the mouth to the earlobe or angle of the jaw</td><td>Tip of the nose to the earlobe</td></tr>
      <tr><th>Insert</th><td>Upside down, then turn 180°</td><td>Lubricate, larger nostril, along the floor of the nose</td></tr></tbody></table></div>
      ${steps([['airway/opa-1', 'Measuring an oral airway from mouth to earlobe', 'Measure.'], ['airway/opa-2', 'Inserting the oral airway with its tip toward the roof of the mouth', 'Insert with the tip toward the roof of the mouth.'], ['airway/opa-3', 'Rotating the airway until the flange rests on the lips', 'Turn it until the flange rests on the lips.']])}
      ${steps([['airway/npa-1', 'Measuring a nasal airway from nose to earlobe', 'Measure and lubricate.'], ['airway/npa-2', 'Inserting the nasal airway with the bevel toward the septum', 'Bevel toward the septum.'], ['airway/npa-3', 'Advancing the nasal airway gently', 'Advance gently.'], ['airway/npa-4', 'Flange of the nasal airway resting against the nostril', 'Stop at the flange. If it sticks, try the other side.']])}
      <p>If the patient gags on an oral airway, take it out and have suction ready. In a <b>child</b>, hold the tongue down with a blade and insert it the right way round, without turning.</p>
      ${fig('airway/recovery', 'Person lying on one side with the upper hand under the cheek', 'Recovery position: breathing well, unresponsive and not injured.', 'narrow')}` },

    { id: 'oxygen', h: 'Oxygen', html: `
      <div class="pair">
      ${fig('airway/nrb', 'Nonrebreathing mask with reservoir bag', 'Nonrebreathing mask: 10 to 15 L/min, up to 90%. Fill the bag before you put it on.')}
      ${fig('airway/cannula', 'Nasal cannula', 'Nasal cannula: 1 to 6 L/min, 24 to 44%. Little help to a mouth breather.')}
      </div>
      <p>Give oxygen for an SpO₂ under 94%, for signs of shock or for serious distress, and aim for 94 to 98%. With long-standing COPD, aim for 88 to 92%. Low oxygen kills sooner than high oxygen, so if you are in doubt, give it.</p>
      <h3>Cylinder safety</h3>
      <ul><li>Never leave one standing alone. Keep flames, oil and grease away.</li>
      <li>The pins on the regulator fit only an oxygen cylinder.</li>
      <li>Open and close the valve briefly to blow out dust before you attach the regulator.</li>
      <li>A full tank holds about 2,000 psi. Change it at 200 psi.</li></ul>
      <p><b>How long will it last?</b> (Pressure − 200) × cylinder factor ÷ flow. A D cylinder (factor 0.16) at 2,000 psi and 15 L/min: 1,800 × 0.16 ÷ 15 = about <b>19 minutes</b>.</p>` },

    { id: 'ventilate', h: 'Ventilate', html: `
      <p>Each breath takes <b>1 second</b>. Stop squeezing when you see the chest rise.</p>
      ${fig('airway/bvm', 'One rescuer holding the mask with two hands while another squeezes the bag', 'Two rescuers do it best: one seals the mask with both hands, one squeezes.', 'narrow')}
      <div class="tw"><table><thead><tr><th>Patient with a pulse</th><th>Rate</th></tr></thead><tbody>
      <tr><th>Adult</th><td>1 breath every 6 seconds (10 a minute)</td></tr>
      <tr><th>Child or infant</th><td>1 breath every 2 to 3 seconds (20 to 30 a minute)</td></tr>
      <tr><th>CPR with an advanced airway, adult</th><td>1 breath every 6 seconds, without stopping compressions</td></tr></tbody></table></div>
      <p><b>Patient still breathing, but badly:</b> squeeze as they breathe in. Over the next 5 to 10 breaths, move them to a better rate and depth.</p>
      <p><b>It is working if</b> the chest rises, the color improves and the heart rate returns toward normal.</p>
      <p><b>No chest rise?</b> Fix the head position, then the seal, then add an airway, then look for a blockage.</p>
      <div class="warn"><h3>Too fast or too hard</h3><p>Air goes into the stomach, and the patient vomits. High pressure in the chest also blocks blood from returning to the heart, so blood pressure falls.</p></div>` },

    { id: 'cpap', h: 'CPAP', html: `
      <p>Steady pressure holds the small airways open and pushes fluid out of the alveoli. Best for fluid in the lungs and COPD, and often used in asthma.</p>
      <div class="pair"><div><h3>Use it</h3><ul><li>Alert and follows commands</li><li>Moderate or severe distress</li><li>Fast breathing, or SpO₂ under 90%</li><li>After near drowning</li></ul></div>
      <div><h3>Do not use it</h3><ul><li>Slow breathing or respiratory arrest</li><li>Cannot follow commands or protect the airway</li><li><b>Systolic under 90</b></li><li>Pneumothorax, chest or face injury</li><li>Vomiting or bleeding in the gut</li><li>Tracheostomy, or the mask does not fit</li></ul></div></div>
      <p>Sit the patient up and coach them. Let them hold the mask at first. Recheck blood pressure. If they tire or become sleepy, <b>take it off and ventilate with a bag-mask device</b>. It uses oxygen fast, so check the tank.</p>` },

    { id: 'stoma', h: 'Stomas and tracheostomy tubes', html: `
      <p>This patient breathes through the neck. Put oxygen <b>over the stoma</b>. A face mask held there works if you have no tracheostomy mask.</p>
      <p>To ventilate, connect the bag to the tube, or seal a small mask over the stoma. If air leaks from the mouth and nose, close them.</p>
      <p>If the tube is not working, think <b>DOPE</b>: <b>d</b>isplaced, <b>o</b>bstructed, <b>p</b>neumothorax, <b>e</b>quipment. Mucus is the usual cause, so suction, with the patient’s own equipment if possible.</p>` },

    { id: 'choking', h: 'Choking', html: `
      ${fig('airway/choking', 'Man at a picnic table grasping his throat with both hands', 'The universal sign of choking. Ask: “Are you choking?”', 'narrow')}
      <div class="tw"><table><thead><tr><th>What you see</th><th>What you do</th></tr></thead><tbody>
      <tr><th>Coughs hard, speaks</th><td>Encourage coughing. Do not interfere. Watch closely</td></tr>
      <tr><th>Weak cough, stridor, blue</th><td>Treat as severe</td></tr>
      <tr><th>Cannot speak, cough or breathe (over 1 year)</th><td><b>5 back blows, then 5 abdominal thrusts</b>. Repeat until clear or unresponsive</td></tr>
      <tr><th>Late pregnancy, or arms do not reach around</th><td>5 back blows, then 5 <b>chest</b> thrusts</td></tr>
      <tr><th>Infant</th><td>5 back blows, then 5 chest thrusts</td></tr>
      <tr><th>Becomes unresponsive</th><td>Start CPR with compressions. Look in the mouth before each breath. Remove only what you <b>see</b></td></tr></tbody></table></div>
      <div class="conflict"><h3>Choking</h3>
      <p><b>On the exam:</b> start with 5 back blows, then 5 abdominal thrusts.</p>
      <p class="other">Older teaching used abdominal thrusts alone.</p></div>
      <p>Swelling from infection or allergy is not choking. Do not put anything in the mouth. Transport rapidly.</p>
      <p><b>Dentures:</b> leave them in if they fit, because they help the mask seal. Remove them if loose.</p>` }
  ]
});
