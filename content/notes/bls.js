addNotes('bls', {
  sections: [
    { id: 'chain', h: 'Chain of survival', html: `
      ${fig('bls/chain', 'Six links: recognition, CPR, defibrillation, EMS, advanced life support and post-arrest care, recovery', 'Six links. Early compressions and an early shock matter most.')}
      ${fig('bls/time', 'Stopwatch showing brain damage possible after 4 minutes and likely after 6', 'The brain starts to die after 4 to 6 minutes.', 'narrow')}
      <p>In an <b>adult</b>, the heart usually stops first, so the AED is urgent. In a <b>child</b>, breathing usually fails first, so breaths matter as much as compressions.</p>` },

    { id: 'numbers', h: 'CPR numbers', html: `
      <div class="tw"><table style="min-width:680px"><thead><tr><th></th><th>Adult (puberty and up)</th><th>Child (1 year to puberty)</th><th>Infant (under 1 year)</th></tr></thead><tbody>
      <tr><th>Pulse check</th><td>Carotid</td><td>Carotid or femoral</td><td><b>Brachial</b></td></tr>
      <tr><th>Hands</th><td>Two hands, lower half of the breastbone</td><td>One or two hands</td><td>Two thumbs, or the heel of one hand</td></tr>
      <tr><th>Depth</th><td>2 to 2.4 inches (5 to 6 cm)</td><td>One third of the chest, about 2 inches (5 cm)</td><td>One third of the chest, about 1.5 inches (4 cm)</td></tr>
      <tr><th>Rate</th><td>100 to 120</td><td>100 to 120</td><td>100 to 120</td></tr>
      <tr><th>One rescuer</th><td>30:2</td><td>30:2</td><td>30:2</td></tr>
      <tr><th>Two rescuers</th><td>30:2</td><td><b>15:2</b></td><td><b>15:2</b></td></tr>
      <tr><th>Advanced airway</th><td>1 breath every 6 seconds, no pause</td><td>1 breath every 2 to 3 seconds, no pause</td><td>1 breath every 2 to 3 seconds, no pause</td></tr>
      <tr><th>Pulse, no breathing</th><td>1 breath every 6 seconds</td><td>1 breath every 2 to 3 seconds</td><td>1 breath every 2 to 3 seconds</td></tr></tbody></table></div>
      <div class="conflict"><h3>Infant compressions</h3>
      <p><b>On the exam:</b> two thumbs, or the heel of one hand.</p>
      <p class="other">You may also see two fingers. That is the old method.</p></div>` },

    { id: 'adult', h: 'Adult CPR', html: `
      <p>Switch compressors every <b>2 minutes</b>, with pauses <b>under 10 seconds</b>.</p>
      ${fig('bls/carotid', 'Two gloved fingers on the carotid pulse', 'Check breathing and the carotid pulse together, for no more than 10 seconds. Not sure? Start.', 'narrow')}
      ${steps([['bls/press-1', 'Heel of one hand on the lower breastbone', 'Heel of one hand on the lower half of the breastbone.'], ['bls/press-2', 'Second hand placed over the first', 'Other hand on top, fingers off the ribs.'], ['bls/press-3', 'Rescuer with straight arms over the chest', 'Elbows locked, shoulders over the hands. Push straight down.']])}
      <ul><li>Use a hard, flat surface. With two rescuers, do not stop compressions while the pads go on.</li>
      <li>Do not lean between compressions. The heart fills as the chest rises.</li>
      <li>Keep hands on the chest more than <b>80%</b> of the time.</li>
      <li>Each breath takes 1 second, with just enough air to see the chest rise. Too much air stops blood from returning to the heart.</li>
      <li>Gasping is not breathing.</li></ul>` },

    { id: 'child', h: 'Child and infant CPR', html: `
      <p>A pulse <b>under 60 with poor perfusion</b>: start compressions.</p>
      ${fig('bls/infant', 'Drawing of two thumbs on the lower breastbone with hands around an infant', 'Infant: two thumbs on the lower half of the breastbone, hands around the chest.', 'narrow')}
      <p><b>Alone, off duty, and you did not see the collapse?</b> Give 2 minutes of CPR first, then call and get the AED. If you saw a sudden collapse, get the AED first.</p>
      <p>Tilt the head only to neutral or slightly past it, with padding under the shoulders.</p>` },

    { id: 'aed', h: 'Use the AED', html: `
      <p>The AED shocks <b>ventricular fibrillation</b> and <b>pulseless ventricular tachycardia</b>. It does not shock asystole or PEA.</p>
      ${steps([['bls/aed-pads', 'AED pads being placed on the chest during CPR', 'Turn it on. Pads on bare, dry skin: right upper chest and left lower side.'], ['bls/aed-shock', 'Rescuers standing clear while one presses the shock button', 'Say “clear” and look. Press shock.'], ['bls/two', 'One rescuer compressing while another works beside the AED', 'Go straight back to compressions for 2 minutes. No pulse check first.']])}
      <div class="tw"><table><thead><tr><th>Situation</th><th>What to do</th></tr></thead><tbody>
      <tr><th>Under 8 years</th><td>Child pads and energy reducer if you have them. If not, <b>use adult pads</b>, one in front and one on the back</td></tr>
      <tr><th>Wet</th><td>Move out of water. Dry the chest</td></tr>
      <tr><th>Pacemaker or implanted defibrillator</th><td>Pad at least <b>1 inch</b> away</td></tr>
      <tr><th>Implanted device is shocking</th><td>Continue CPR. Wait 30 to 60 seconds before you use the AED</td></tr>
      <tr><th>Medicine patch</th><td>Remove it with gloves and wipe the skin</td></tr>
      <tr><th>Moving ambulance</th><td>Stop the vehicle to analyze</td></tr></tbody></table></div>
      <p><b>No shock advised?</b> Resume compressions. That message does not mean the patient has a pulse.</p>` },

    { id: 'after', h: 'When the pulse comes back', html: `
      <ul><li>Check breathing. If absent, give 10 breaths a minute.</li>
      <li>Aim for an SpO₂ of <b>90 to 98%</b>.</li>
      <li>Check blood pressure and whether the patient follows commands.</li>
      <li>Leave the pads on. Arrest often returns.</li></ul>
      <p><b>No ALS coming?</b> Transport when the pulse returns, after 6 to 9 shocks, or after three “no shock advised” messages in a row, each 2 minutes apart. Local protocol decides.</p>` },

    { id: 'startstop', h: 'When not to start, when to stop', html: `
      <div class="pair"><div><h3>Do not start</h3><ul><li>The scene is unsafe</li><li>Obvious death: stiffness (rigor mortis), pooled blood in the skin (dependent lividity), decay, or an injury no one could survive</li><li>A valid do-not-resuscitate order</li></ul></div>
      <div><h3>Stop only if: STOP</h3><ul><li><b>S</b>tarts breathing and has a pulse</li><li><b>T</b>ransferred to equal or higher care</li><li><b>O</b>ut of strength</li><li><b>P</b>hysician tells you to</li></ul></div></div>
      <p>In doubt about the paperwork? Start CPR and call medical control.</p>` },

    { id: 'special', h: 'Special situations', html: `
      <p>In pregnancy, push the uterus to her left when it is at the <b>navel or higher</b>.</p>
      <ul><li><b>Opioids:</b> CPR and the AED come first, then naloxone. With a pulse, ventilate first, then naloxone.</li>
      <li><b>Pregnancy:</b> same compressions. One rescuer pushes the uterus to her left. If she is not in arrest, lay her on her left side.</li>
      <li><b>Choking, now unresponsive:</b> 30 compressions, look in the mouth, try to ventilate. No pulse check first. See <a href="#/notes/airway/choking">choking</a>.</li>
      <li><b>Family:</b> choose one person to keep them informed. Say “died”, not “passed away”.</li></ul>` }
  ]
});
