addNotes('orthopaedic', {
  sections: [
    { id: 'types', h: 'Fracture, dislocation, sprain, strain', html: `
      <div class="tw"><table><thead><tr><th>Injury</th><th>What is damaged</th><th>Clue</th></tr></thead><tbody>
      <tr><th>Fracture</th><td>Bone</td><td>Point tenderness, deformity, grating, motion where there is no joint</td></tr>
      <tr><th>Dislocation</th><td>Joint out of place</td><td>Marked deformity, <b>locked</b> joint</td></tr>
      <tr><th>Sprain</th><td>Ligament (bone to bone)</td><td>Swelling, bruising, usually no deformity</td></tr>
      <tr><th>Strain</th><td>Muscle or tendon</td><td>Pain when the muscle is stretched, weakness</td></tr></tbody></table></div>
      ${fig('orthopaedic/types', 'Four broken bones side by side', 'From left: greenstick, oblique, pathologic and incomplete fractures')}
      <div class="tw"><table><thead><tr><th>Fracture</th><th>Meaning</th></tr></thead><tbody>
      <tr><th>Closed or open</th><td>Open: any broken skin near the break. More blood loss and infection</td></tr>
      <tr><th>Greenstick</th><td>Bends and cracks partway. Children</td></tr>
      <tr><th>Comminuted</th><td>More than two pieces</td></tr>
      <tr><th>Spiral</th><td>Twisting force. In a small child, think of abuse</td></tr>
      <tr><th>Transverse, oblique</th><td>Straight across, at an angle</td></tr>
      <tr><th>Pathologic</th><td>Weak bone breaks with little force</td></tr>
      <tr><th>Epiphyseal</th><td>Through a child’s growth plate</td></tr></tbody></table></div>
      <p>You cannot always tell a sprain from a break. <b>If in doubt, splint.</b></p>` },

    { id: 'assess', h: 'Assessment and general care', html: `
      <p><b>Life before limb.</b> Do not splint a patient to death: treat airway, bleeding and shock first.</p>
      <p><b>The six Ps:</b> pain, pallor, pulselessness, paresthesia (tingling), paralysis, pressure. Compare with the other limb.</p>
      ${steps([['orthopaedic/care1', 'Dressing held on a leg wound', 'Expose, remove jewelry, cover wounds, control bleeding. Check pulse, movement and feeling.'],
        ['orthopaedic/care2', 'Splint being applied to a leg', 'Splint. Raise about 6 inches. <b>Check again.</b>'],
        ['orthopaedic/care3', 'Cold pack being placed on a splinted leg', 'Cold pack for swelling, never on bare skin.'],
        ['orthopaedic/care4', 'Splinted leg secured for transport', 'Secure the limb for transport. Do not let it dangle.']])}
      <div class="conflict"><h3>Dressing an open fracture</h3>
      <p><b>On the exam:</b> cover it with a sterile dressing moistened with saline. Brush dirt off the skin around it, never dig in the wound, never push bone back.</p>
      <p class="other">You may also see a dry sterile dressing.</p></div>
      <p>Critical patient? Secure the whole body to a long board as one splint and go.</p>
      <div class="tw"><table><thead><tr><th>Broken bone</th><th>Possible blood loss</th></tr></thead><tbody>
      <tr><td>Thigh bone</td><td>Up to 1 liter or more each</td></tr><tr><td>Pelvis</td><td>Several liters</td></tr></tbody></table></div>` },

    { id: 'splints', h: 'Splinting', html: `
      <p><b>Broken bone:</b> splint the joints above and below. <b>Injured joint:</b> splint the bones above and below.</p><p>No pulse and a badly bent long bone: <b>one gentle try</b> to straighten. Stop if it resists or hurts much more.</p>
      <h3>Rigid splint</h3>
      ${steps([['orthopaedic/rigid1', 'EMTs supporting a leg', 'Support the limb. Check pulse, movement and feeling.'],
        ['orthopaedic/rigid2', 'Padded board placed beside the leg', 'Place the splint. Fill gaps with padding.'],
        ['orthopaedic/rigid3', 'Bandages wrapped around splint and leg', 'Fasten it, leaving fingers or toes visible.'],
        ['orthopaedic/rigid4', 'EMT checking the foot', 'Check pulse, movement and feeling again.']])}
      <h3>Vacuum splint</h3>
      <div class="trio">${fig('orthopaedic/vac1', 'EMT supporting an arm', '1. Support and check')}${fig('orthopaedic/vac2', 'Splint wrapped around the arm', '2. Wrap')}${fig('orthopaedic/vac3', 'Air being pumped out of the splint', '3. Draw the air <b>out</b>, close the valve')}</div>
      <div class="warn"><h3>Splint it bent when</h3><p>it is a dislocation, or when straightening meets resistance or causes extreme pain.</p></div>
      <p><b>A bad splint</b> can cut off circulation, press on nerves or delay transport. If the fingers or toes become cold, numb or pale, loosen it.</p>` },

    { id: 'arm', h: 'Shoulder, arm and hand', html: `
      <div class="pair">${fig('orthopaedic/sling', 'Man with a sling', 'Sling: supports the weight of the arm')}${fig('orthopaedic/swathe', 'Man with a sling and a swathe around the chest', 'Swathe: holds the arm to the chest')}</div>
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Injury</th><th>Clue</th><th>Splint</th></tr></thead><tbody>
      <tr><th>Collarbone</th><td>Holds the arm across the chest. Common in children</td><td>Sling and swathe</td></tr>
      <tr><th>Shoulder blade</th><td>Very hard hit to the back. <b>Check the lungs</b></td><td>Sling and swathe</td></tr>
      <tr><th>Shoulder dislocation</th><td>Usually forward. Looks squared off, arm held away from the body</td><td>Pillow between arm and chest, sling, swathe. Sitting</td></tr>
      <tr><th>Upper arm</th><td>Bent. Cannot lift the wrist: nerve injury</td><td>Sling and swathe, padded board outside</td></tr>
      <tr><th>Elbow</th><td>Swells fast. High risk for artery and nerve</td><td>As found, if there is a pulse</td></tr>
      <tr><th>Forearm, wrist</th><td>“Silver fork” shape after a fall on the hand</td><td>Padded board or vacuum splint, plus sling</td></tr></tbody></table></div>
      <div class="pair">${fig('orthopaedic/shoulder', 'Pillow placed between arm and chest under a sling', 'Dislocated shoulder: pillow in the gap')}${fig('orthopaedic/silver', 'Drawing of a broken wrist above a fork', 'Broken wrist: silver fork shape')}</div>
      <h3>Hand and wrist</h3>
      <div class="trio">${fig('orthopaedic/hand1', 'Roll of gauze in the palm', '1. Position of function, roll in the palm')}${fig('orthopaedic/hand2', 'Board splint under the forearm', '2. Padded board, fingers free')}${fig('orthopaedic/hand3', 'Bandage around the splint', '3. Wrap, then check')}</div>` },

    { id: 'pelvis-hip', h: 'Pelvis and hip', html: `
      ${fig('orthopaedic/binder', 'EMTs fastening a pelvic binder', 'A binder squeezes the pelvis together and slows bleeding.', 'narrow')}
      <p><b>Pelvis:</b> press gently inward once, then down, then on the pubic bone. Stop at the first pain or movement. Do not log roll more than needed. Expect shock.</p>
      <div class="pair">${fig('orthopaedic/dash', 'Drawing of a knee hitting a dashboard and pushing the thigh bone back', 'Knee hits the dashboard, hip goes out the back')}${fig('orthopaedic/hip', 'Woman lying with one hip bent and turned in', 'Dislocated hip: bent, turned in')}</div>
      <div class="tw"><table><thead><tr><th></th><th>Hip dislocation (to the back)</th><th>Hip fracture</th></tr></thead><tbody>
      <tr><th>Who</th><td>Crash</td><td>Older adult who fell</td></tr>
      <tr><th>Leg</th><td>Bent, turned <b>in</b></td><td><b>Shorter</b>, turned <b>out</b></td></tr>
      <tr><th>Risk</th><td>Sciatic nerve: weak foot, numb leg</td><td>Blood loss, shock</td></tr>
      <tr><th>Splint</th><td>As found, pillows under the knee</td><td>Pillows and blankets, board or scoop. No traction</td></tr></tbody></table></div>
      <p>An older adult with <b>knee</b> pain after a fall may have a broken hip.</p>` },

    { id: 'femur', h: 'Thigh and traction splint', html: `
      <p>Thigh muscles tighten, pull the bone ends past each other and shorten the leg. Traction holds the bone in line, eases pain and slows bleeding.</p>
      <div class="critical"><h3>Do not use traction if</h3><p>the pelvis, knee, lower leg, ankle or foot is injured, the limb is partly torn off, or it is an arm.</p></div>
      ${steps([['orthopaedic/hare1', 'EMT checking the pulse in a foot', 'Expose the leg. Check pulse, movement and feeling. Size the splint on the <b>good</b> leg.'],
        ['orthopaedic/hare2', 'Ankle hitch being fastened', 'Partner puts on the ankle hitch while you support the thigh.'],
        ['orthopaedic/hare3', 'EMT pulling gently on the ankle hitch', 'Pull gently in line. <b>Do not let go</b> until the splint holds.'],
        ['orthopaedic/hare4', 'Splint being slid under the leg', 'Slide the splint under, up to the sitting bone.'],
        ['orthopaedic/hare5', 'Groin strap being fastened', 'Pad the groin. Fasten that strap first.'],
        ['orthopaedic/hare6', 'Hitch being connected to the ratchet', 'Connect the hitch and tighten until it feels better and the legs match.'],
        ['orthopaedic/hare7', 'Support straps being fastened', 'Fasten the leg straps, not over the break or the knee. <b>Check again.</b>'],
        ['orthopaedic/hare8', 'Splinted leg secured to a board', 'Secure to a long board.']])}
      ${fig('orthopaedic/sager4', 'Sager splint being extended beside a leg', 'Sager splint: about 10% of body weight, up to 15 pounds', 'narrow')}` },

    { id: 'leg', h: 'Knee, lower leg, ankle and foot', html: `
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Injury</th><th>Know this</th><th>Splint</th></tr></thead><tbody>
      <tr><th>Knee dislocation</th><td><b>Emergency.</b> May tear the artery behind the knee. Check the foot pulse</td><td>As found if there is a pulse. If not, call medical control</td></tr>
      <tr><th>Kneecap dislocation</th><td>Usually to the outside, knee bent</td><td>As found, boards hip to ankle</td></tr>
      <tr><th>Shin</th><td>Open breaks are common. Compartment syndrome</td><td>Long splint, foot to upper thigh</td></tr>
      <tr><th>Ankle</th><td>Twisting</td><td>Whole foot up to the knee</td></tr>
      <tr><th>Foot, heel</th><td>Fall from a height: also the lower back</td><td>Pillow splint, toes visible</td></tr></tbody></table></div>
      <div class="pair">${fig('orthopaedic/heel', 'Drawing of a man landing on his feet, with force going up to the spine', 'Heel injury: check the spine')}${fig('orthopaedic/pillow', 'Foot wrapped in a pillow splint', 'Pillow splint')}</div>
      <p><b>Sprains and strains:</b> RICES = rest, ice, compression, elevation, splint.</p>` },

    { id: 'limb', h: 'Amputation and compartment syndrome', html: `
      <p>Pain far worse than the injury, hours later: compartment syndrome.</p>
      <h3>Amputation</h3>
      <ol><li>Direct pressure. Heavy bleeding: <b>tourniquet at once</b>.</li><li>Treat shock.</li><li>Part: sterile dressing (dry or moist, by protocol), plastic bag, cool container. Never directly on ice, never in water.</li><li>Partly attached? Leave it attached. Bulky dressing and splint.</li><li>Take the part with the patient, but never delay to search for it.</li></ol>
      <h3>Compartment syndrome</h3>
      <p>Swelling inside a closed muscle space cuts off blood, usually 6 to 12 hours after a crush, shin or forearm fracture, or with a tight cast.</p>
      <div class="critical"><h3>Signs</h3><p>Pain out of proportion, pain when fingers or toes are stretched, tingling, a hard limb. Keep it <b>at heart level, not above</b>. Loosen anything tight. Immediate transport.</p></div>` }
  ]
});
