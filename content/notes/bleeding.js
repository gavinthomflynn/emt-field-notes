addNotes('bleeding', {
  sections: [
    { id: 'loss', h: 'How much is too much', html: `
      <p>A pulse <b>higher than the systolic pressure</b> means serious blood loss.</p>
      <p>An adult has about 10 to 12 pints (6 L) of blood. Losing more than 20%, about 2 pints (1 L), causes shock. Speed matters too: a slow donation is harmless, but the same loss in a minute is not. A child has much less to lose.</p>
      <div class="trio tall">
      ${fig('bleeding/arterial', 'Blood spurting from a wrist wound', 'Artery: bright red, spurts with the pulse, hard to control.')}
      ${fig('bleeding/venous', 'Dark blood flowing from a leg wound', 'Vein: dark red, steady flow, can still kill.')}
      ${fig('bleeding/capillary', 'Blood oozing from a fingertip', 'Capillary: slow ooze, usually clots alone.')}
      </div>
      <p>Bleeding is serious if the patient shows shock, if it is fast, if you cannot stop it or if the mechanism was violent. <b>Hemophilia</b> and <b>blood thinners</b> make small injuries dangerous.</p>
      <h3>How long organs survive without blood flow</h3>
      <p>Brain and spinal cord: 4 to 6 minutes. Lungs: 15 to 20 minutes. Kidneys: about 45 minutes.</p>` },

    { id: 'control', h: 'Stop external bleeding', html: `
      <p>Bleeding is the most preventable cause of death after injury. Severe bleeding comes <b>before the airway</b>.</p><p>Blood soaks through? <b>Add more on top.</b> Do not lift the first dressing.</p>
      ${steps([['bleeding/control-1', 'Gloved hands pressing a dressing on an arm wound', 'Press hard with a sterile dressing.'], ['bleeding/control-2', 'Bandage wrapped around the dressing', 'Wrap a pressure dressing. You should still feel a pulse beyond it.'], ['bleeding/control-3', 'Tourniquet being placed on the upper arm', 'Still bleeding? Place a tourniquet above the wound.'], ['bleeding/control-4', 'Tourniquet being tightened', 'Tighten until the bleeding stops. Oxygen, warmth, transport.']])}
      <p>For massive bleeding from an arm or leg that pressure does not stop at once, go straight to the tourniquet.</p>
      <p><b>Object in the wound:</b> leave it. Press around it and pad it so that it cannot move.</p>` },

    { id: 'packing', h: 'Pack a wound', html: `
      ${steps([['bleeding/pack-1', 'Gloved hands opening clothing over a groin wound', 'Expose the wound. Wipe away pooled blood.'], ['bleeding/pack-2', 'Gauze being pushed into the wound', 'Pack it tightly, best with hemostatic gauze.'], ['bleeding/pack-3', 'Both hands pressing down on the packed wound', 'Press down hard with both hands. Do not let up.']])}
      <p>Use this for the groin, armpit, shoulder or neck. A hemostatic dressing helps clots form, but only together with pressure. A junctional tourniquet, if you carry one, is another choice for the groin or armpit.</p>` },

    { id: 'tourniquet', h: 'Tourniquet', html: `
      ${steps([['bleeding/tq-1', 'Pressure held on an arm wound', 'Hold pressure while a partner places the tourniquet above the wound.'], ['bleeding/tq-2', 'Hand turning the dial of a tourniquet', 'Pull the strap tight. Turn until the bleeding stops and the pulse beyond it is gone.']])}
      <ul><li>Never over a joint. Never wire, rope or a thin belt.</li>
      <li>Still bleeding? Put a <b>second one</b> next to the first.</li>
      <li>Leave it uncovered so everyone sees it.</li>
      <li>Write down the <b>time</b> and tell the hospital.</li>
      <li>Do not loosen it unless medical control tells you to.</li>
      <li>It hurts. Warn the patient. Pain does not mean it is wrong.</li></ul>
      <div class="conflict"><h3>Where the tourniquet goes</h3>
      <p><b>On the exam:</b> 2 to 3 inches above the wound, never on a joint. Go high on the limb if you cannot see exactly where the wound is.</p>
      <p class="other">You may also see high on the limb every time, at the armpit or groin.</p></div>` },

    { id: 'internal', h: 'Internal bleeding', html: `
      <p>You cannot see it, so you suspect it from the mechanism and the signs of shock. The first sign is a <b>change in mental state</b>.</p>
      <div class="tw"><table><thead><tr><th>Sign</th><th>Think of</th></tr></thead><tbody>
      <tr><th>Coffee-ground or red vomit</th><td>Stomach, such as an ulcer</td></tr>
      <tr><th>Black, tarry stool (melena)</th><td>Digested blood from high in the gut</td></tr>
      <tr><th>Bright red blood from the rectum</th><td>Lower bowel</td></tr>
      <tr><th>Coughing up red blood</th><td>Lungs</td></tr>
      <tr><th>Rigid, swollen belly</th><td>Liver, spleen or a large vessel</td></tr>
      <tr><th>Pain in the left shoulder</th><td>Spleen</td></tr>
      <tr><th>Pain in the right shoulder</th><td>Liver</td></tr>
      <tr><th>Swollen, tight thigh</th><td>Broken femur: up to 1 liter or more</td></tr></tbody></table></div>
      ${fig('bleeding/binder', 'Two responders tightening a pelvic binder around the hips', 'Pelvic binder: center it over the hip joints (trochanters), not the waist.', 'narrow')}
      <p><b>Care:</b> keep still, oxygen, warmth, nothing by mouth, splint broken bones and go. Never use a tourniquet for closed bleeding. Vital signs every 5 minutes.</p>` },

    { id: 'nose', h: 'Nose and ears', html: `
      <div class="pair">
      ${fig('bleeding/nose-1', 'Gloved fingers pinching the soft part of a nose', 'Lean forward. Pinch the soft part for at least 15 minutes.')}
      ${fig('bleeding/halo', 'Gauze with a red spot surrounded by a pale ring', 'Halo sign: a ring around the blood suggests spinal fluid.')}
      </div>
      <p>Leaning back sends blood into the stomach or airway and causes vomiting. Ice over the nose also helps. A long nosebleed can cause shock.</p>
      <p><b>After a head injury</b>, do not press on a bleeding nose or ear. Cover it loosely with sterile gauze. Plugging it can raise the pressure in the skull.</p>` }
  ]
});
