addNotes('pediatrics', {
  sections: [
    { id: 'body', h: 'How a child’s body differs', html: `
      ${fig('pediatrics/airway', 'Side views of a child’s and an adult’s head, neck and lungs', 'A child’s tongue fills more of the mouth, and the airway is smaller, softer and shaped like a funnel. The large back of the head tips the neck forward when the child lies flat.')}
      <div class="tw"><table><thead><tr><th>Difference</th><th>Why it matters to you</th></tr></thead><tbody>
      <tr><th>Large back of the head</th><td>Lying flat bends the neck and can close the airway. Pad under the shoulders and back.</td></tr>
      <tr><th>Large tongue, small jaw</th><td>The tongue is the first thing to suspect when the airway is blocked.</td></tr>
      <tr><th>Soft windpipe, about as wide as a drinking straw in an infant</th><td>Bending the neck too far either way can kink it. A little mucus or swelling can block it.</td></tr>
      <tr><th>Infants breathe through the nose</th><td>A stuffy nose alone can cause distress. Suction it.</td></tr>
      <tr><th>Breathing depends on the diaphragm</th><td>A swollen stomach or a tight strap across the belly makes breathing harder. Belly breathing is normal in infants.</td></tr>
      <tr><th>High oxygen use, small reserve</th><td>Oxygen levels fall fast once breathing fails.</td></tr>
      <tr><th>Less blood in total</th><td>A small loss can cause shock.</td></tr>
      <tr><th>Flexible ribs</th><td>The lungs can be badly bruised with no broken ribs and no marks.</td></tr>
      <tr><th>Large liver and spleen, thin belly muscles</th><td>Abdominal injuries and hidden bleeding are common.</td></tr>
      <tr><th>Open growth plates</th><td>What looks like a sprain may be a fracture. Splint it.</td></tr>
      <tr><th>Thin skin, large surface for their size</th><td>They lose heat and fluid quickly, and burns go deeper. Infants under 6 months cannot shiver.</td></tr>
      </tbody></table></div>
      <h3>Soft spots on an infant’s head</h3>
      <p>The back one closes by about 3 months and the front one between 9 and 18 months. <b>Bulging</b> in a quiet, upright infant suggests high pressure in the skull. <b>Sunken</b> suggests dehydration. Some bulging is normal while an infant cries, coughs or lies down.</p>` },

    { id: 'ages', h: 'Approach by age', html: `
      <div class="tw"><table style="min-width:680px"><thead><tr><th>Stage</th><th>What to expect</th><th>What works</th><th>Exam order</th></tr></thead><tbody>
      <tr><th>Infant<br>under 1 year</th><td>Under 2 months, cannot tell parents from strangers. Separation anxiety from about 6 months.</td><td>Watch first from a distance. Leave the infant in a parent’s arms. Warm your hands and stethoscope. Do anything painful last.</td><td>Feet to head</td></tr>
      <tr><th>Toddler<br>1 to 3 years</th><td>Fears strangers and being held down. Cannot point to where it hurts.</td><td>Parent’s lap, a favorite toy, and a demonstration on a doll.</td><td>Feet to head</td></tr>
      <tr><th>Preschool<br>3 to 6 years</th><td>Vivid imagination. Takes words literally and may think the injury is a punishment.</td><td>Explain each step just before you do it. Never lie. Cover small wounds with a bandage.</td><td>Feet to head</td></tr>
      <tr><th>School age<br>6 to 12 years</th><td>Answers sensible questions and understands that death is final.</td><td>Talk to the child, not only the parent. Offer simple choices you can live with, such as which arm.</td><td>Head to feet</td></tr>
      <tr><th>Adolescent<br>12 to 18 years</th><td>Worries about privacy, looks and scars. Takes risks.</td><td>Ask about drugs, alcohol, sex and pregnancy in private. Include them in decisions.</td><td>Head to feet</td></tr>
      </tbody></table></div>
      <p>An infant who cannot be woken easily is an emergency. So is crying that nothing will settle.</p>
      <p>At every age, a calm parent usually means a calm child. Keep them together whenever you can.</p>` },

    { id: 'triangle', h: 'The assessment triangle', html: `
      <p>Judge sick or not sick <b>from across the room</b>, before you touch the child.</p>
      <p>This first look takes under 30 seconds and uses only your eyes and ears. Choose a side to see what to look for.</p>
      <div data-widget="triangle"></div>
      <div class="trio square">
      ${fig('pediatrics/retractions', 'Infant with skin pulling in between the ribs', 'Retractions: the skin pulls in between the ribs or at the breastbone.')}
      ${fig('pediatrics/tripod', 'Teenager sitting and leaning forward on straight arms', 'Tripod position: leaning forward on the arms to open the airway.')}
      ${fig('pediatrics/mottling', 'Legs with patchy red and purple skin', 'Mottling: patchy skin from narrowed blood vessels.')}
      </div>
      <h3>What to do with the answer</h3>
      <ul><li><b>Looks sick:</b> go straight to the hands-on primary assessment, treat what you find and transport.</li>
      <li><b>Looks well:</b> you have time to finish the assessment on scene and talk through transport with the parents.</li></ul>` },

    { id: 'hands-on', h: 'Hands-on primary assessment', html: `
      <p>Work through <b>XABCDE</b>: exsanguination, airway, breathing, circulation, disability, exposure. Treat each threat to life as you find it.</p>
      <h3>Airway position</h3>
      <p>Aim for the neutral sniffing position. Use the head tilt–chin lift if there is no trauma, and the jaw thrust if the spine may be injured.</p>
      ${steps([
        ['pediatrics/head-1', 'Child lying flat on a firm board', 'Lay the child on a firm surface.'],
        ['pediatrics/head-2', 'Folded towel under a child’s shoulders', 'Slide a folded towel, about 1 inch thick, under the shoulders and back.'],
        ['pediatrics/head-3', 'Gloved hands tilting a child’s head back slightly', 'Steady the forehead, then open the airway with a head tilt–chin lift.']])}
      <h3>Breathing sounds</h3>
      <div class="tw"><table><thead><tr><th>Sound</th><th>When you hear it</th><th>What it suggests</th></tr></thead><tbody>
      <tr><th>Stridor</th><td>High-pitched, breathing in</td><td>Partly blocked upper airway: croup, foreign body</td></tr>
      <tr><th>Wheezing</th><td>Usually breathing out</td><td>Partly blocked lower airway: asthma, bronchiolitis</td></tr>
      <tr><th>Crackles</th><td>Bubbling, breathing in</td><td>Infection or inflammation, such as pneumonia</td></tr>
      <tr><th>Grunting</th><td>“Uh” at the end of a breath out</td><td>The child is trying to hold the air sacs open. Oxygen is too low</td></tr>
      <tr><th>Silence</th><td>Hard effort but no air moving</td><td>Complete blockage or severe asthma. Act now</td></tr>
      </tbody></table></div>
      ${fig('pediatrics/listen', 'EMT listening under a toddler’s arm with a stethoscope', 'Listen on both sides at the level of the armpit.', 'narrow')}
      <h3>Circulation</h3>
      <div class="trio">
      ${fig('pediatrics/brachial', 'Fingers on the inside of an infant’s upper arm', 'Under 1 year: brachial pulse, inside the upper arm.')}
      ${fig('pediatrics/femoral', 'Fingers at the crease of an infant’s groin', 'Second choice in an infant: femoral pulse.')}
      ${fig('pediatrics/carotid', 'Fingers on the side of a child’s neck', 'Over 1 year: carotid pulse.')}
      </div>
      <ul><li>No central pulse means start CPR.</li>
      <li>Fast can mean fear, fever, pain, low oxygen or shock. Read it with the whole picture.</li>
      <li>Slow is ominous. That means under 80 in a child and under 100 in a newborn.</li></ul>
      ${fig('pediatrics/caprefill', 'Fingers pressing the end of a fingertip', 'Capillary refill: press the nail bed until it turns pale, then let go. Color should return within 2 seconds. It is most reliable under age 6, and cold can slow it.', 'narrow')}
      <h3>Disability</h3>
      <p>Use AVPU, or the pediatric Glasgow Coma Scale. Eye opening is scored the same at every age. Only the infant’s verbal score and top motor score change.</p>
      <div class="tw"><table><thead><tr><th>Score</th><th>Infant, verbal</th><th>Child, verbal</th><th>Motor, both</th></tr></thead><tbody>
      <tr><th>6</th><td></td><td></td><td>Infant moves normally. Child obeys commands</td></tr>
      <tr><th>5</th><td>Coos, babbles</td><td>Oriented</td><td>Localizes to pressure</td></tr>
      <tr><th>4</th><td>Irritable cry</td><td>Confused</td><td>Withdraws from pressure</td></tr>
      <tr><th>3</th><td>Cries to pain</td><td>Cries</td><td>Abnormal flexion</td></tr>
      <tr><th>2</th><td>Moans to pain</td><td>Moans</td><td>Abnormal extension</td></tr>
      <tr><th>1</th><td>None</td><td>None</td><td>None</td></tr>
      </tbody></table></div>
      <h3>Exposure and pain</h3>
      <p>Uncover only what you need to see, then cover the child again, including the head. From about age 3, a scale of drawn faces can show how much it hurts.</p>` },

    { id: 'vitals', h: 'Vital signs by age', html: `
      <p>Drag along the tape to change the age. The younger the child, the faster the breathing and pulse and the lower the blood pressure.</p>
      <div data-widget="tape"></div>
      <div class="conflict"><h3>Which vital sign ranges to learn</h3>
      <p><b>On the exam:</b> learn the ranges on the tape. They are the newer, narrower set.</p>
      <p class="other">Some charts are wider. The table below shows both, in the columns marked “wider”.</p></div>
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Age</th><th>Breaths</th><th>Breaths, wider</th><th>Pulse</th><th>Pulse, wider</th></tr></thead><tbody>
      <tr><th>Newborn</th><td>30–60</td><td>30–60</td><td>100–205</td><td>85–205, to 3 months</td></tr>
      <tr><th>Infant</th><td>30–53</td><td>30–60</td><td>100–180</td><td>100–190, 3 months to 2 years</td></tr>
      <tr><th>Toddler</th><td>22–37</td><td>24–40</td><td>98–140</td><td>60–140, from 2 years</td></tr>
      <tr><th>Preschool</th><td>20–28</td><td>22–34</td><td>80–120</td><td>60–140</td></tr>
      <tr><th>School age</th><td>18–25</td><td>18–30</td><td>75–118</td><td>60–140, to 10 years</td></tr>
      <tr><th>Adolescent</th><td>12–20</td><td>12–16</td><td>60–100</td><td>60–100</td></tr>
      </tbody></table></div>
      <h3>Taking them</h3>
      <ul><li><b>Order:</b> breathing, then pulse, then blood pressure last.</li>
      <li><b>Breathing:</b> count for 30 seconds and double it. Under age 3, watch the belly rise.</li>
      <li><b>Pulse:</b> count for a full minute. In a hurry, count 15 seconds and multiply by 4.</li>
      <li><b>Blood pressure:</b> usually skipped under age 3, when skin signs tell you more. The cuff should cover two-thirds of the upper arm. Too small reads falsely high, and too large reads falsely low.</li>
      <li><b>Recheck:</b> every 15 minutes if stable and at least every 5 minutes if not.</li></ul>
      <p>Example: the lowest expected systolic for a 6-year-old is 70 + (2 × 6) = 82.</p>` },

    { id: 'breathing', h: 'Distress or failure?', html: `
      <p>A slowing pulse or slowing breathing in a sick child is <b>not improvement</b>.</p>
      <p>In distress, the child is still winning by working hard. In failure, the child has run out of energy.</p>
      <div class="tw"><table><thead><tr><th></th><th>Respiratory distress</th><th>Respiratory failure</th></tr></thead><tbody>
      <tr><th>Effort</th><td>Flaring, retractions, tripod position</td><td>Fades. The chest rises less</td></tr>
      <tr><th>Rate</th><td>Fast</td><td>May slow, with pauses</td></tr>
      <tr><th>Mental status</th><td>Anxious, restless or combative</td><td>Sleepy, limp, blank stare</td></tr>
      <tr><th>Pulse</th><td>Often fast</td><td>Slows as the heart runs short of oxygen</td></tr>
      <tr><th>Your care</th><td>Position of comfort and oxygen by whichever method upsets the child least</td><td>Bag-mask ventilation with 100% oxygen, now</td></tr>
      </tbody></table></div>
      <div class="critical"><p><b>Do not be fooled by a child who “settles down”.</b> Weaker retractions, a slower rate and less crying after a long struggle mean exhaustion. Start ventilating.</p></div>` },

    { id: 'illnesses', h: 'Breathing illnesses that get mixed up', html: `
      <div class="tw"><table style="min-width:760px"><thead><tr><th></th><th>Croup</th><th>Epiglottitis</th><th>Bronchiolitis</th><th>Asthma</th></tr></thead><tbody>
      <tr><th>Where</th><td>Below the vocal cords</td><td>Above the vocal cords</td><td>Smallest airways</td><td>Smallest airways</td></tr>
      <tr><th>Cause</th><td>Usually a virus</td><td>Usually bacteria</td><td>A virus, often RSV</td><td>A trigger: cold, exercise, smoke, stress</td></tr>
      <tr><th>Usual age</th><td>6 months to 3 years</td><td>Any age</td><td>Under 2 years</td><td>Rare under 1 year</td></tr>
      <tr><th>Onset</th><td>Cold for about 2 days</td><td>Sudden</td><td>Follows cold symptoms</td><td>Attack after a trigger</td></tr>
      <tr><th>Giveaway</th><td>Seal-bark cough, stridor, low fever</td><td>High fever, very sore throat, drooling, tripod</td><td>Thick nasal mucus, refuses to drink</td><td>Wheezing on breathing out</td></tr>
      <tr><th>Your care</th><td>Humidified oxygen. No bronchodilator: it does not help and can make croup worse</td><td>Keep calm, let the child sit up, give oxygen gently, go. Do not look in the throat</td><td>Humidified oxygen, suction the nose, check for dehydration</td><td>Oxygen and a bronchodilator by protocol</td></tr>
      </tbody></table></div>
      ${fig('pediatrics/epiglottitis', 'Drawing of a child’s airway narrowed by a swollen epiglottis', 'In epiglottitis the flap above the vocal cords can swell to two or three times its size. Crying can close the last of the opening.', 'narrow')}
      <h3>Asthma, in more detail</h3>
      <p>The problem is getting air <em>out</em>. If you ventilate, use slow, gentle breaths and leave time to exhale. An attack that will not break, called status asthmaticus, needs oxygen, ventilation if the child tires, and rapid transport. A quiet chest is worse than a loud wheeze.</p>
      <h3>Pneumonia and whooping cough</h3>
      <ul><li><b>Pneumonia:</b> often follows a cold. Expect fast breathing, grunting, and crackles or weak sounds on one side. An infant may be cold instead of feverish. Support breathing.</li>
      <li><b>Whooping cough (pertussis):</b> bouts of coughing, then a “whoop” on breathing in. It spreads by droplets, so wear a mask and eye protection. Infants can go into respiratory failure.</li></ul>` },

    { id: 'choking', h: 'Choking', html: `
      ${fig('pediatrics/objects', 'Small toys, coins, buttons, batteries and sweets', 'Anything that fits in the mouth can block a child’s airway. The risk is highest under age 5.', 'narrow')}
      <p>First decide how bad it is. If the child can cough forcefully, cry or speak, encourage coughing, give oxygen and do not interfere. No sound, a weak cough or blue skin means a severe blockage.</p>
      <div class="tw"><table><thead><tr><th></th><th>Infant, under 1 year</th><th>Child, over 1 year</th></tr></thead><tbody>
      <tr><th>Awake</th><td>5 back blows with the infant face down, then 5 chest thrusts with the heel of one hand</td><td>5 back blows, then 5 abdominal thrusts</td></tr>
      <tr><th>Repeat</th><td colspan="2">Until it clears or the patient becomes unresponsive</td></tr>
      <tr><th>Unresponsive</th><td colspan="2">Start CPR with compressions. Look in the mouth each time you open the airway. Remove an object only if you can see it</td></tr>
      </tbody></table></div>
      <div class="critical"><p><b>Never give an infant abdominal thrusts, and never sweep a mouth blindly.</b></p></div>
      <div class="conflict"><h3>Choking child over 1</h3>
      <p><b>On the exam:</b> 5 back blows, then 5 abdominal thrusts.</p>
      <p class="other">You may also see abdominal thrusts alone. Back blows were added in 2025.</p></div>` },

    { id: 'equipment', h: 'Airway tools and oxygen', html: `
      <h3>Get the size right</h3>
      ${fig('pediatrics/tape', 'EMT measuring a child on the floor with a colored tape', 'Length-based tape. Put the red end at the top of the head and read the color at the heel. It works up to 75 lb (34 kg). If the child is longer than the tape, use adult equipment.', 'narrow')}
      <div class="tw"><table><thead><tr><th></th><th>Oral airway</th><th>Nasal airway</th></tr></thead><tbody>
      <tr><th>Use for</th><td>Unresponsive with no gag reflex</td><td>Responsive, or a gag reflex. Rarely under 1 year</td></tr>
      <tr><th>Do not use</th><td>Gag reflex. Swallowed a caustic or petroleum product</td><td>Blocked nose, facial or head trauma</td></tr>
      <tr><th>Measure</th><td>Corner of the mouth to the earlobe or angle of the jaw</td><td>Tip of the nose to the earlobe, or to the small flap just in front of the ear. No wider than the nostril</td></tr>
      </tbody></table></div>
      <h3>Oral airway</h3>
      ${steps([
        ['pediatrics/opa-1', 'Oral airway held against a child’s cheek', 'Measure against the face.'],
        ['pediatrics/opa-2', 'Gloved hands positioning a child’s head', 'Position the airway.'],
        ['pediatrics/opa-3', 'Oral airway going in over a tongue blade', 'Press the tongue down with a blade and slide the airway straight in until the flange meets the lips. Reassess.']])}
      <h3>Nasal airway</h3>
      ${steps([
        ['pediatrics/npa-1', 'Nasal airway held from nose to ear', 'Check the width against the nostril and the length against the face.'],
        ['pediatrics/npa-2', 'Nasal airway entering the right nostril', 'Lubricate it. Start in the right nostril, with the slanted edge toward the middle of the nose.'],
        ['pediatrics/npa-3', 'Nasal airway fully inserted', 'Advance gently until the flange meets the nostril. Reassess.']])}
      <h3>Oxygen</h3>
      <div class="tw"><table><thead><tr><th>Device</th><th>Flow</th><th>Best for</th></tr></thead><tbody>
      <tr><th>Blow-by</th><td>6 L/min, held 1 to 2 inches away</td><td>A child who will not accept anything else. Better than nothing</td></tr>
      <tr><th>Nasal cannula</th><td>1 to 6 L/min</td><td>Mild need, if tolerated</td></tr>
      <tr><th>Nonrebreathing mask</th><td>10 to 15 L/min</td><td>Breathing well enough, but needs high oxygen</td></tr>
      <tr><th>Bag-mask</th><td>15 L/min</td><td>Breathing under 12 or over 60 a minute, too shallow, or not alert</td></tr>
      </tbody></table></div>
      <h3>Bag-mask ventilation</h3>
      ${steps([
        ['pediatrics/bvm-1', 'Oral airway being placed in a child’s mouth', 'Open the airway and insert an adjunct.'],
        ['pediatrics/bvm-2', 'Mask sealed on a child’s face with one hand', 'Seal the mask from the bridge of the nose to the cleft of the chin, off the eyes. Keep your fingers on the bone, not the soft tissue under the chin.'],
        ['pediatrics/bvm-3', 'EMT squeezing the bag', 'Squeeze gently over 1 second, once every 2 to 3 seconds. Say “squeeze, release, release”.'],
        ['pediatrics/bvm-4', 'EMT watching the child’s chest', 'Stop squeezing as soon as the chest starts to rise.']])}
      <ul><li>Two people do this better than one.</li>
      <li>The bag must hold at least 450 mL. Use an infant bag, not a newborn bag, under 1 year.</li>
      <li>Too much or too fast fills the stomach, causes vomiting and can collapse a lung.</li>
      <li>A rising pulse and pinker skin tell you it is working.</li></ul>
      <div class="conflict"><h3>Rescue breathing rate</h3>
      <p><b>On the exam:</b> 20 to 30 breaths a minute.</p>
      <p class="other">You may also see 12 to 20. That is out of date.</p></div>` },

    { id: 'arrest', h: 'Cardiac arrest', html: `
      <p>Fix the airway and breathing early and you may prevent the arrest. Start CPR if the pulse is <b>under 60 with poor perfusion</b> even though you are ventilating with oxygen.</p>
      <p>An adult’s heart usually stops because of a bad rhythm. A child’s heart usually slows, then stops, because it has run out of oxygen. That is why breaths matter so much here.</p>
      <div class="tw"><table><thead><tr><th></th><th>Infant</th><th>Child, 1 year to puberty</th></tr></thead><tbody>
      <tr><th>Pulse check</th><td>Brachial, 10 seconds at most</td><td>Carotid or femoral, 10 seconds at most</td></tr>
      <tr><th>Hands</th><td>Two thumbs with the hands around the chest, or the heel of one hand</td><td>Heel of one or both hands</td></tr>
      <tr><th>Depth</th><td>At least one-third of the chest, about 1.5 inches</td><td>At least one-third of the chest, about 2 inches</td></tr>
      <tr><th>Rate</th><td colspan="2">100 to 120 a minute, with full recoil</td></tr>
      <tr><th>One rescuer</th><td colspan="2">30 compressions to 2 breaths</td></tr>
      <tr><th>Two rescuers</th><td colspan="2">15 compressions to 2 breaths</td></tr>
      <tr><th>Pulse but not breathing</th><td colspan="2">1 breath every 2 to 3 seconds</td></tr>
      </tbody></table></div>
      ${fig('pediatrics/cpr-infant', 'Two thumbs on an infant’s breastbone with the hands around the chest', 'Two thumbs on the lower half of the breastbone, with the fingers supporting the back.', 'narrow')}
      <p><b>AED:</b> use child pads up to age 8 if you have them. If you do not, use adult pads, one on the front and one on the back in an infant or small child.</p>
      <div class="conflict"><h3>Infant compressions</h3>
      <p><b>On the exam:</b> two thumbs, or the heel of one hand.</p>
      <p class="other">You may also see two fingers. That method was removed in 2025.</p></div>` },

    { id: 'shock', h: 'Shock', html: `
      <p>Children narrow their blood vessels and speed up their hearts so well that blood pressure holds until very late. By the time it falls, the child is close to arrest.</p>
      ${fig('pediatrics/bloodloss', 'Drawing comparing blood loss and signs of shock in a child and an adult', 'A child is likely to be in shock after losing about 25% of their blood. In an adult, shock begins after about 20%, and the 30% to 40% shown here is where blood pressure falls. Low blood pressure is not on the child’s list, because it comes so late.')}
      <div class="tw"><table><thead><tr><th></th><th>Compensated</th><th>Decompensated</th></tr></thead><tbody>
      <tr><th>Blood pressure</th><td>Normal</td><td>Low</td></tr>
      <tr><th>Pulse</th><td>Fast. Over 160 suggests shock, except in a newborn</td><td>Weak, then slow</td></tr>
      <tr><th>Skin</th><td>Pale, cool hands and feet, refill over 2 seconds</td><td>Mottled or gray, cold</td></tr>
      <tr><th>Mental status</th><td>Restless or irritable</td><td>Sleepy or unresponsive</td></tr>
      </tbody></table></div>
      <p><b>Common causes:</b> blood loss, especially in the abdomen; vomiting and diarrhea; severe infection; anaphylaxis; heart disease; pressure on the heart or lungs.</p>
      <h3>Your care</h3>
      <ol><li>Control bleeding. If it is life-threatening, this comes first.</li><li>Open the airway, give oxygen and be ready to ventilate.</li><li>Keep the child warm and in a position of comfort.</li><li>Go early, call for advanced life support and reassess on the way.</li></ol>
      <h3>Ask the parents</h3>
      <p>Fewer than 6 to 10 wet diapers a day? Tears when crying? Any change in behavior? Is the soft spot sunken?</p>
      <h3>Anaphylaxis</h3>
      <p>Look for hives, stridor or wheezing, and signs of shock after a sting, a food or a medicine. <b>Epinephrine comes first</b>, into the muscle of the outer thigh.</p>
      <div class="tw"><table><thead><tr><th>Weight</th><th>Auto-injector dose</th></tr></thead><tbody>
      <tr><th>17 to 33 lb (7.5 to 15 kg)</th><td>0.1 mg (Auvi-Q)</td></tr>
      <tr><th>33 to 66 lb (15 to 30 kg)</th><td><b>0.15 mg</b>, the usual child dose</td></tr>
      <tr><th>Over 66 lb (30 kg)</th><td>0.3 mg</td></tr></tbody></table></div>
      <h3>Hemophilia</h3>
      <p>The blood does not clot normally, and most patients are male. Treat every injury as serious, transport promptly, and do not hold back a tourniquet if bleeding threatens life.</p>` },

    { id: 'dehydration', h: 'Dehydration and belly pain', html: `
      <p>Vomiting and diarrhea are the usual cause. Infants have little fluid to spare, so they get worse quickly.</p>
      <div class="tw"><table style="min-width:620px"><thead><tr><th></th><th>Mild</th><th>Moderate</th><th>Severe</th></tr></thead><tbody>
      <tr><th>Pulse</th><td>Normal</td><td>Fast</td><td>Fast. Over 160 warns of shock</td></tr>
      <tr><th>Activity</th><td>Normal or slowed</td><td>Slowed</td><td>Weak to unresponsive</td></tr>
      <tr><th>Urine</th><td>Less</td><td>Less</td><td>None</td></tr>
      <tr><th>Skin</th><td>Normal</td><td>Cool, mottled, stays tented</td><td>Cool, clammy, tented, slow refill</td></tr>
      <tr><th>Mouth</th><td>Less saliva</td><td>Dry</td><td>Dry</td></tr>
      <tr><th>Eyes</th><td>Normal</td><td>No tears</td><td>Sunken</td></tr>
      <tr><th>Soft spot</th><td>Normal to sunken</td><td>Sunken</td><td>Very sunken</td></tr>
      <tr><th>Mental status</th><td>Normal</td><td>Altered</td><td>Altered, lethargic</td></tr>
      <tr><th>Blood pressure</th><td>Normal</td><td>Normal</td><td>Normal to low</td></tr>
      </tbody></table></div>
      ${fig('pediatrics/turgor', 'Skin on an infant’s scalp staying raised after a pinch', 'Tenting: pinched skin stays up instead of springing back.', 'narrow')}
      <p>Transport every child with moderate or severe dehydration. In severe cases, ask for advanced life support so fluids can start sooner.</p>
      <p><b>Appendicitis</b> usually brings fever, pain in the right lower abdomen, and pain when you release pressure. If it is missed, it can lead to infection of the abdomen or shock. Constipation can also cause belly pain.</p>` },

    { id: 'neuro', h: 'Seizures, fever and meningitis', html: `
      <p>Fever with a rash or a stiff neck is <b>meningitis</b> until the hospital says otherwise. Wear a mask.</p>
      <h3>Altered mental status</h3>
      <p>Low blood sugar, low oxygen, seizures and drugs or alcohol are the most common causes. If a parent says the child is “not acting right”, take it seriously. <b>AEIOU-TIPS</b> helps you search:</p>
      <ul><li><b>A</b>lcohol; <b>E</b>pilepsy, endocrine, electrolytes; <b>I</b>nsulin; <b>O</b>piates and other drugs; <b>U</b>remia</li>
      <li><b>T</b>rauma, temperature; <b>I</b>nfection; <b>P</b>oisoning, psychogenic; <b>S</b>hock, stroke, seizure, fainting, bleeding or a mass in the skull</li></ul>
      <h3>Seizures</h3>
      <ul><li>In infants they can be subtle: a fixed stare, sucking, or pedaling the legs.</li>
      <li>Afterward the child is limp, confused and breathing hard. A longer seizure usually means a longer recovery.</li>
      <li>Protect the child from injury, position and suction the airway, and give oxygen. Ventilate if the child does not improve.</li>
      <li>A seizure that lasts over 5 minutes, or seizures that repeat without the child waking, are status epilepticus. Call for advanced life support. An older definition says 30 minutes, but never wait that long.</li>
      <li>Parents may have given rectal diazepam. Watch breathing closely.</li></ul>
      <h3>Fever</h3>
      <p>Fever starts at <b>100.4°F (38°C)</b>. A rectal temperature is most accurate in infants and toddlers. Fever is the body raising its own temperature. Heat illness is different: the body cannot cool itself, as in a hot closed car.</p>
      <p><b>Febrile seizures</b> happen between 6 months and 6 years, usually on the first day of a fever. They involve the whole body, last under 15 minutes, and leave little or no confusion. Cool with tepid water, never cold, and transport every one of these children.</p>
      <h3>Meningitis</h3>
      <div class="tw"><table><thead><tr><th>Infant</th><th>Older child</th></tr></thead><tbody>
      <tr><td>Irritable, worse when handled</td><td>Fever and headache</td></tr>
      <tr><td>High-pitched cry</td><td>Stiff neck, sensitivity to light</td></tr>
      <tr><td>Bulging soft spot when not crying</td><td>Confusion or sleepiness</td></tr>
      <tr><td>Pauses in breathing, fever or a low temperature</td><td>Seizure, sometimes the first sign</td></tr>
      </tbody></table></div>
      ${fig('pediatrics/rash', 'Legs covered in small red spots', 'Pinpoint cherry-red spots or larger purple patches with fever suggest <em>Neisseria meningitidis</em>, which can cause shock and death quickly.', 'narrow')}
      <p>Newborns, males, and children with weak immunity, head trauma or a brain shunt are at higher risk. Treat every case as contagious. If you managed the airway or touched secretions, ask the hospital about preventive antibiotics.</p>` },

    { id: 'poisoning', h: 'Poisoning and drowning', html: `
      <h3>Poisoning</h3>
      <p>A child may look normal at first. For some medicines, one adult pill can kill a small child.</p>
      <ul><li><b>Ask:</b> what, how much, when, any change in behavior, any choking or coughing.</li>
      <li><b>Do:</b> remove pills from the mouth, wash or brush poison off the skin, support breathing, and treat for shock.</li>
      <li><b>Call Poison Control:</b> 1-800-222-1222, day or night.</li>
      <li><b>Activated charcoal</b>, only if your protocol allows it: 1 g per kg, usually 12.5 to 25 g. Do not give it for an acid, an alkali or a petroleum product, or to a child who is drowsy or cannot swallow.</li></ul>
      <h3>Drowning</h3>
      <p>Lack of oxygen does the damage, so ventilate early. Stay safe yourself. Suspect a neck injury after a dive, expect vomiting, and prevent heat loss. Dry the chest before you use an AED.</p>
      <p>Young children drown in pools, bathtubs and buckets. With teenagers, think of boats and alcohol.</p>` },

    { id: 'trauma', h: 'Trauma', html: `
      <p>Unintentional injury kills more children in the United States than anything else.</p>
      <div class="tw"><table><thead><tr><th>Area</th><th>What to remember</th></tr></thead><tbody>
      <tr><th>Head</th><td>Common, because the head is heavy. Vomiting after trauma suggests a serious head injury. Scalp wounds can bleed a lot</td></tr>
      <tr><th>Chest</th><td>Serious injury can sit under unbroken ribs and clear skin</td></tr>
      <tr><th>Abdomen</th><td>Watch for shock even if the child looks well. Look for lap-belt marks</td></tr>
      <tr><th>Limbs</th><td>Bones may bend and crack on one side (greenstick fracture). If the child will not bear weight, suspect a fracture</td></tr>
      </tbody></table></div>
      <p><b>High-risk events:</b> a fall from the child’s own height or higher, especially headfirst, and a bicycle crash without a helmet. A fall over 10 feet, or 2 to 3 times the child’s height, needs a trauma center.</p>
      <p>A car’s bumper hits an adult’s lower leg but a child’s pelvis or trunk. Children also tend to turn and face the car.</p>
      <h3>Spinal motion restriction</h3>
      ${steps([
        ['pediatrics/board-1', 'Hands holding a child’s head in line', 'Hold the head in line, with a towel under the back from shoulders to hips.'],
        ['pediatrics/board-2', 'Cervical collar being fitted', 'Fit a collar of the right size.'],
        ['pediatrics/board-3', 'Child being log rolled onto a device', 'Log roll the child onto the device.'],
        ['pediatrics/board-4', 'Straps secured across the torso', 'Secure the torso first.'],
        ['pediatrics/board-5', 'Head being secured', 'Secure the head.'],
        ['pediatrics/board-6', 'Child fully secured on the device', 'Check every strap. Leave room for the chest to rise.']])}
      <p>Padding under the torso is needed until about age 8 to 10. On an adult board, pad the sides as well.</p>
      <h3>Child found in a car seat</h3>
      <p>Take an infant or toddler out of the car while still strapped into the seat. Then move the child to a pediatric device before transport.</p>
      ${steps([
        ['pediatrics/seat-1', 'EMT holding an infant’s head in a car seat', 'Hold the head in line.'],
        ['pediatrics/seat-2', 'Car seat laid back beside a short board', 'Lay the seat back and place the device behind the child.'],
        ['pediatrics/seat-3', 'Infant sliding onto the board', 'Slide the child onto the device.'],
        ['pediatrics/seat-4', 'Towel placed under the infant’s back', 'Pad under the back to keep the head in line.'],
        ['pediatrics/seat-5', 'Torso strapped with padding in the gaps', 'Secure the torso and fill the gaps.'],
        ['pediatrics/seat-6', 'Head secured to the board', 'Secure the head.']])}
      <h3>Riding in the ambulance</h3>
      <ul><li>Under 40 lb (18 kg) with no need for spinal care: use a car seat.</li>
      <li>Under 2 years: face the rear.</li>
      <li>Never mount a seat sideways on the bench or in the front.</li>
      <li>Do not use the family’s seat if it was in a high-speed crash.</li>
      <li>A child in cardiac arrest does not go in a car seat.</li></ul>
      <h3>Burns</h3>
      <p>Children lose more fluid and heat through a burn and go into shock sooner. Keep them warm and handle the skin with sterile technique. Burns around the mouth may mean a swallowed chemical.</p>
      <div class="tw"><table><thead><tr><th>Severity</th><th>Burn size and depth</th></tr></thead><tbody>
      <tr><th>Minor</th><td>Partial-thickness, under 10% of the body</td></tr>
      <tr><th>Moderate</th><td>Partial-thickness, 10% to 20%</td></tr>
      <tr><th>Severe</th><td>Any full-thickness burn. Partial-thickness over 20%. Any burn of the hands, feet, face, airway or genitals</td></tr>
      </tbody></table></div>
      <div class="conflict"><h3>Severe burn in a child</h3>
      <p><b>On the exam:</b> judge it by size, depth and place, as in the table.</p>
      <p class="other">Some charts count any burn as severe at age 14 or younger, or under 66 lb (30 kg). In practice, ask medical direction early about a burn center.</p></div>` },

    { id: 'jumpstart', h: 'JumpSTART triage', html: `
      <p>Use this in a mass-casualty event for a child who looks under age 8 or under 100 lb.</p>
      ${fig('pediatrics/jumpstart', 'JumpSTART flowchart from walking to breathing, pulse and mental status', 'Work from the top down and stop at the first tag you reach.', 'narrow')}
      <ul><li><b>Not breathing? Open the airway.</b> If the child then breathes, tag red.</li>
      <li><b>Still not breathing, but has a pulse? Give 5 rescue breaths.</b> Breathing returns: red. It does not: black. This is the main difference from adult START.</li>
      <li><b>Not breathing and no pulse?</b> Black.</li>
      <li><b>Breathing under 15 or over 45 a minute?</b> Red.</li>
      <li><b>No pulse in the limb?</b> Red.</li>
      <li><b>Unresponsive, or responds to pain by posturing?</b> Red. Alert, or responds to voice or appropriately to pain: yellow.</li></ul>
      <p>Take infants, and children who cannot walk because of their development, straight to the treatment area to be checked first.</p>` },

    { id: 'abuse', h: 'Abuse and neglect', html: `
      <p>You must report suspected abuse. You do not have to prove it.</p>
      <p>Abuse happens at every income level. Look for a story that does not fit the injury or the child’s age.</p>
      <div class="tw"><table><thead><tr><th></th><th>CHILD</th><th></th><th>ABUSE</th></tr></thead><tbody>
      <tr><th>C</th><td>Consistency of the injury with the child’s age</td><th>A</th><td>Affect</td></tr>
      <tr><th>H</th><td>History that does not match the injury</td><th>B</th><td>Bruises of different ages</td></tr>
      <tr><th>I</th><td>Inappropriate concern from the parents</td><th>U</th><td>Unusual injury patterns</td></tr>
      <tr><th>L</th><td>Lack of supervision</td><th>S</th><td>Suspicious circumstances</td></tr>
      <tr><th>D</th><td>Delay in seeking care</td><th>E</th><td>Environmental clues</td></tr>
      </tbody></table></div>
      <ul><li><b>Bruises:</b> knees and elbows fit normal play. The back, buttocks, ears and face do not. Any bruise on an infant too young to move around is a warning.</li>
      <li><b>Burns:</b> a clean line around a hand or foot like a glove, cigarette marks, or a grid pattern.</li>
      <li><b>Fractures:</b> a broken thigh or upper arm needs major force. A fall from a bed rarely does it.</li>
      <li><b>Shaken baby syndrome:</b> an unresponsive infant with bleeding in the skull, often with no marks at all.</li></ul>
      <h3>What you do</h3>
      <ol><li>Treat the injuries and get the child to the hospital.</li>
      <li>Do not question or accuse the caregiver. They may refuse transport.</li>
      <li>Write down what you see and the exact words people use.</li>
      <li>Tell the hospital staff in private, and make your own report. EMTs must report suspected abuse in every state.</li></ol>
      <p>After suspected sexual abuse, ask the child not to wash, urinate or have a bowel movement before the exam. Look at the genitals only if there is bleeding or an injury to treat.</p>` },

    { id: 'infant-death', h: 'Sudden infant death', html: `
      <p><b>SUID</b> means any sudden, unexpected death of an infant. <b>SIDS</b> is the name used when a full investigation finds no cause. Some groups now call it unexplained sudden death in infancy.</p>
      <p><b>Safer sleep:</b> on the back, on a firm mattress, in a bare crib, in the parents’ room but not in their bed. Breastfeeding and a pacifier lower the risk. Smoking, alcohol or drug use around pregnancy, a mother under 20 and low birth weight raise it.</p>
      <h3>On scene</h3>
      <ul><li>Look for bruises or marks before you touch or move the infant.</li>
      <li>No stiffness and no pooled blood: start CPR at once.</li>
      <li>Stiffness or pooled blood: call medical control and follow your protocol.</li>
      <li>Note where the infant was found, everything in the crib, any medicines, and the state of the home. Do not judge.</li></ul>
      <h3>Talking with the family</h3>
      <div class="pair"><div><h3>Do</h3><ul><li>Use the child’s name</li><li>Say “died” or “dead”</li><li>Say you are sorry</li><li>Offer time to hold the child</li><li>Stay, and keep instructions short</li></ul></div>
      <div><h3>Do not</h3><ul><li>Say “I know how you feel”</li><li>Say “you can have other children”</li><li>Guess at the cause</li><li>Say “passed away” or “gone”</li><li>Remove tubes used in the attempt</li></ul></div></div>
      <h3>Brief resolved unexplained event (BRUE)</h3>
      <p>In an infant under 1 year, at least two of these happen for less than a minute and then pass: absent, slow or irregular breathing; pale or blue skin; limpness or stiffness; reduced responsiveness. The infant often looks well when you arrive. <b>Transport anyway.</b></p>` }
  ]
});
