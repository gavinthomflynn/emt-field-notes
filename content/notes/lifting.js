addNotes('lifting', {
  sections: [
    { id: 'power', h: 'Safe lifting', html: `
      <p>Lift with your <b>legs</b>. Keep the weight close and do not twist.</p><p>Hands at least <b>10 inches</b> apart, feet about <b>15 inches</b> apart. Reach no more than <b>15 to 20 inches</b>.</p><p>The <b>head end</b> is the heaviest part. Put your strongest people at the head and foot. More than <b>350 pounds</b>: get special equipment and more help.</p>
      <div class="pair">${fig('lifting/power1', 'EMT squatting with a straight back and holding a board', 'Back locked, legs bent, palms up')}${fig('lifting/power2', 'EMT rising with a straight back', 'Straighten the legs. Shoulders rise before hips')}</div>
      ${fig('lifting/grip', 'Hands holding the handles of a board with palms up', 'Power grip: palms up, all fingers wrapped around the handle.', 'narrow')}
      <ul><li>Know the weight, your limit and the limit of the equipment. Use <b>four people</b> when you can.</li>
      <li>Too heavy? Put it down and call for help.</li><li>Anything with wheels: roll it, do not carry it.</li>
      <li>Push instead of pull. Keep your elbows bent.</li>
      <li>One leader gives the commands. Preparation, then action: “Ready to lift. One, two, three, <b>lift</b>.” Agree first on which word means go.</li></ul>` },

    { id: 'urgency', h: 'Three kinds of moves', html: `
      <div class="tw"><table style="min-width:640px"><thead><tr><th></th><th>Emergency</th><th>Urgent</th><th>Nonurgent</th></tr></thead><tbody>
      <tr><th>When</th><td>Danger now, or you cannot reach a life threat</td><td>Patient unstable: shock, poor breathing, altered</td><td>Scene and patient stable</td></tr>
      <tr><th>Assess first?</th><td><b>No</b></td><td>Primary assessment</td><td>Yes</td></tr>
      <tr><th>Spine</th><td>Pull along the long axis, best you can</td><td>Held by hand, collar</td><td>Full protection if needed</td></tr>
      <tr><th>Examples</th><td>Clothes, blanket or arm drag</td><td>Rapid extrication</td><td>Extremity lift, direct ground lift, draw sheet</td></tr></tbody></table></div>
      <h3>Emergency drags</h3>
      <div class="pair">${fig('lifting/drag1', 'EMT pulling a man by his shirt at the shoulders', 'Clothes drag. Undo the top buttons first')}${fig('lifting/drag2', 'EMT pulling a man on a blanket', 'Blanket drag')}</div>
      <div class="pair">${fig('lifting/drag3', 'EMT pulling a man by his wrists', 'Arm drag')}${fig('lifting/drag4', 'EMT behind a man with arms under his armpits', 'Arm-to-arm drag')}</div>` },

    { id: 'rapid', h: 'Rapid extrication', html: `
      <p><b>Use it when</b> the scene is unsafe, the patient has a life threat or cannot be assessed in the car, or blocks access to someone in worse condition. <b>Not</b> for a stable patient: an awake one with a collar can often step out alone.</p>
      ${steps([['lifting/rapid1', 'Hands holding a driver’s head from behind', 'First EMT holds the head and neck in line.'],
        ['lifting/rapid2', 'Cervical collar being applied', 'Second EMT leads, applies the collar, does the primary assessment.'],
        ['lifting/rapid3', 'EMTs supporting the driver’s torso', 'Second supports the torso. Third frees the legs.'],
        ['lifting/rapid4', 'Driver being turned on the seat', 'Turn as a unit in short moves, back toward the door.'],
        ['lifting/rapid5', 'Board placed on the seat', 'Board on the seat against the hips. Lower the patient onto it.'],
        ['lifting/rapid6', 'Patient being slid along the board', 'Slide 8 to 12 inches at a time.'],
        ['lifting/rapid7', 'Patient almost completely on the board', 'Continue until fully on the board.'],
        ['lifting/rapid8', 'Patient on a stretcher', 'To the stretcher. Begin care.']])}
      <p>A <b>KED vest</b> supports the spine of a <b>seated, stable</b> patient. It takes time and is now rarely used.</p>` },

    { id: 'devices', h: 'Which device', html: `
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Device</th><th>Best for</th><th>Remember</th></tr></thead><tbody>
      <tr><th>Wheeled stretcher</th><td>Almost everyone</td><td>All straps on, rails up, hold it at all times</td></tr>
      <tr><th>Stair chair</th><td>Awake, can sit, stairs</td><td>Not for spine injury or unresponsive</td></tr>
      <tr><th>Backboard</th><td>Lifting, stairs when flat, CPR</td><td>Hurts the skin. Take the patient off soon</td></tr>
      <tr><th>Scoop stretcher</th><td>Hip or pelvis, possible spine injury</td><td>Slide in each half. Do not pinch</td></tr>
      <tr><th>Vacuum mattress</th><td>Spine, older adults</td><td>Molds to the body</td></tr>
      <tr><th>Basket (Stokes)</th><td>Rough ground, ropes, water</td><td>Board inside if the spine may be injured</td></tr>
      <tr><th>Flexible stretcher</th><td>Tight spaces</td><td>Little support by itself</td></tr>
      <tr><th>Isolette</th><td>Newborn</td><td>Warm. Fasten it to the ambulance</td></tr></tbody></table></div>
      <div class="pair">${fig('lifting/chair', 'Blue stair chair with wheels', 'Stair chair')}${fig('lifting/basket', 'Rescuers next to a basket stretcher on a hillside', 'Basket stretcher')}</div>
      <h3>Scoop stretcher</h3>
      ${steps([['lifting/scoop1', 'Scoop stretcher being measured beside a patient', 'Set the length.'],
        ['lifting/scoop2', 'Patient turned slightly as one half slides in', 'Lift one side slightly and slide in each half.'],
        ['lifting/scoop3', 'Hands locking the end of the scoop', 'Lock both ends without pinching.'],
        ['lifting/scoop4', 'Patient strapped to the scoop', 'Strap, then lift.']])}` },

    { id: 'carry', h: 'Carrying and stairs', html: `
      <h3>Diamond carry: four people</h3>
      <div class="trio plain">${fig('lifting/diamond1', 'Four EMTs around a board, facing the patient', '1. Head, foot and both sides, facing in')}${fig('lifting/diamond2', 'Gloved hand on the handle of the board', '2. Side EMTs turn the head-end hand palm down, release the other')}${fig('lifting/diamond3', 'Four EMTs facing forward', '3. Turn toward the foot end and walk')}</div>
      <h3>Stairs</h3>
      <div class="pair">${fig('lifting/board1', 'Strap being fastened over a patient’s chest', 'Strap over the chest, not over the arms, so the patient cannot slide')}${fig('lifting/board2', 'Patient carried down the stairs feet first', 'Feet first going down. Taller EMT at the foot end')}</div>
      ${fig('lifting/stair1', 'EMTs carrying a patient in a stair chair', 'Stair chair: a third person can guide from below.', 'narrow')}
      <h3>Extremity lift</h3>
      <div class="trio plain">${fig('lifting/limb1', 'Patient’s arms crossed and wrists held from behind', '1. Hold the wrists')}${fig('lifting/limb2', 'Second EMT between the legs with hands under the knees', '2. Hands under the knees')}${fig('lifting/limb3', 'Both EMTs lifting', '3. Stand up together')}</div>
      <p>For small spaces. Not with an injured arm, leg or spine.</p>
      <h3>Bed to stretcher</h3>
      <p>Stretcher at the same height or slightly lower, brakes and hands on it, rails down. Slide the patient on the sheet.</p>` },

    { id: 'position', h: 'Position for transport', html: `
      <div class="tw"><table><thead><tr><th>Patient</th><th>Position</th></tr></thead><tbody>
      <tr><td>Chest pain, trouble breathing</td><td>Sitting up, whatever is comfortable</td></tr>
      <tr><td>Shock</td><td>Flat on the back</td></tr>
      <tr><td>Unresponsive, breathing, no injury</td><td>Recovery position, on the side</td></tr>
      <tr><td>Late pregnancy</td><td>Left side</td></tr>
      <tr><td>Nausea, vomiting</td><td>Comfortable, able to protect the airway</td></tr>
      <tr><td>Possible spine injury</td><td>Flat, collar, secured</td></tr></tbody></table></div>
      <p>Older adults: pad hollows, move slowly, thin skin tears easily. More on <a href="#/notes/special/physical">obesity and disability</a>.</p>
      <p>Clean every device after each patient.</p>` }
  ]
});
