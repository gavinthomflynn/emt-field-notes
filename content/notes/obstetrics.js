addNotes('obstetrics', {
  sections: [
    { id: 'decide', h: 'Stay or go', html: `
      <p>The choice depends on one question: will the baby arrive in the next few minutes?</p>
      <div class="pair"><div><h3>Prepare to deliver</h3><ul><li>Crowning</li><li>Urge to push</li><li>Feels the need to move her bowels</li><li>She says the baby is coming, above all if she has given birth before</li><li>You cannot reach a hospital</li></ul></div>
      <div><h3>Transport</h3><ul><li>No crowning and no urge to push</li><li>Limb presentation</li><li>Prolapsed cord</li><li>Heavy bleeding, seizure or altered mental status</li><li>False labor</li></ul></div></div>
      <h3>Ask</h3>
      <ul><li>How many weeks? What is the due date? One baby or more?</li>
      <li>How many pregnancies and births? Any cesarean section?</li>
      <li>How far apart are the contractions, and how long do they last?</li>
      <li>Has the water broken? What color was it?</li>
      <li>Any bleeding, problems in this pregnancy, medicines or drugs?</li></ul>
      <p>Time contractions from the <b>start of one to the start of the next</b>. Look for crowning only if delivery may be close, with your partner present. Do not hold her legs together or let her use the toilet.</p>` },

    { id: 'body', h: 'Pregnancy and the body', html: `
      ${fig('obstetrics/anatomy', 'Side view of a full-term pregnancy with the uterus, placenta, cervix, vagina, bladder and rectum labeled', 'At term the uterus pushes up on the diaphragm and stomach, and down on the bladder.', 'narrow')}
      <div class="tw"><table><thead><tr><th>Change</th><th>Why it matters to you</th></tr></thead><tbody>
      <tr><td>Blood volume up as much as 50%</td><td>She can lose a lot of blood before she looks ill</td></tr>
      <tr><td>Pulse up about 20 beats a minute by the end</td><td>Do not blame a fast pulse on pregnancy after an injury</td></tr>
      <tr><td>Blood pressure a little lower until the third trimester</td><td>Even mildly high pressure is a warning</td></tr>
      <tr><td>Diaphragm pushed up, faster breathing</td><td>She has little reserve and tires quickly</td></tr>
      <tr><td>Stomach pushed up, slower emptying</td><td>Expect vomiting. Keep suction ready</td></tr>
      <tr><td>Blood clots faster</td><td>Higher risk of a clot in the lung</td></tr>
      <tr><td>Loose joints, shifted balance</td><td>Falls</td></tr></tbody></table></div>
      <h3>Words to know</h3>
      <div class="tw"><table><thead><tr><th>Word</th><th>Meaning</th></tr></thead><tbody>
      <tr><th>Placenta</th><td>Passes oxygen, food and waste between mother and fetus. Many drugs cross it</td></tr>
      <tr><th>Umbilical cord</th><td>One vein carries oxygen to the fetus. Two arteries carry blood back</td></tr>
      <tr><th>Amniotic sac</th><td>Bag of 500 to 1,000 mL of fluid around the fetus</td></tr>
      <tr><th>Fundus</th><td>Top of the uterus. Level with the belly button at about 20 weeks</td></tr>
      <tr><th>Bloody show</th><td>Pink mucus plug that passes as the cervix opens</td></tr>
      <tr><th>Gravida, para</th><td>Number of pregnancies, number of births of a viable baby</td></tr>
      <tr><th>Primigravida, multigravida</th><td>First pregnancy, two or more pregnancies</td></tr>
      <tr><th>Term</th><td>39 weeks to 40 weeks and 6 days</td></tr></tbody></table></div>
      <div class="warn"><h3>Supine hypotensive syndrome</h3><p>Flat on her back, the uterus squeezes the inferior vena cava. Less blood reaches the heart, and she turns pale and dizzy with a low blood pressure. <b>Turn her onto her left side.</b></p></div>` },

    { id: 'bleeding', h: 'Bleeding in pregnancy', html: `
      <p>Late in pregnancy, <b>painful</b> bleeding suggests abruptio placentae. <b>Painless bright red</b> bleeding suggests placenta previa.</p>
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Condition</th><th>When</th><th>Pain</th><th>Bleeding</th></tr></thead><tbody>
      <tr><th>Ectopic pregnancy</th><td>Early, often 6 to 8 weeks after the last missed period</td><td>Sudden, severe, on one side. May reach the shoulder</td><td>Little or heavy outside. Can be severe inside</td></tr>
      <tr><th>Miscarriage</th><td>Before 20 weeks</td><td>Cramps</td><td>Blood, sometimes tissue</td></tr>
      <tr><th>Abruptio placentae</th><td>Usually after 20 weeks</td><td>Severe, belly or back</td><td>Often hidden, so shock can look worse than the blood loss</td></tr>
      <tr><th>Placenta previa</th><td>Usually after 20 weeks</td><td>Little or none</td><td>Moderate to life-threatening</td></tr></tbody></table></div>
      <div class="trio whole">
      ${fig('obstetrics/ectopic', 'Fertilized egg growing in a fallopian tube beside the ovary and uterus', 'Ectopic: the egg grows outside the uterus, most often in a tube.')}
      ${fig('obstetrics/abruption', 'Placenta pulling away from the top of the uterus with bleeding behind it', 'Abruption: the placenta tears away early. Think of trauma and high blood pressure.')}
      ${fig('obstetrics/previa', 'Placenta lying low across the cervix with bleeding below it', 'Previa: the placenta covers the cervix and bleeds as it opens.')}
      </div>
      <p>Severe belly pain or bleeding in early pregnancy is an ectopic pregnancy until proven otherwise. Any woman who could be pregnant may have one, even if she does not know that she is pregnant.</p>
      <h3>Care for all of them</h3>
      <ol><li>Left side, high-flow oxygen if she shows signs of shock, and keep her warm.</li>
      <li>Place a sterile pad <b>over</b> the vagina. Put nothing inside.</li>
      <li>Save the soaked pads and any tissue for the hospital. Do not pull tissue out.</li>
      <li>Transport promptly and call for advanced life support.</li></ol>` },

    { id: 'pressure', h: 'High blood pressure and diabetes', html: `
      <div class="tw"><table><thead><tr><th>Condition</th><th>What you find</th></tr></thead><tbody>
      <tr><th>Gestational hypertension</th><td>Over 140/90, nothing else. Severe if over 160 systolic or 110 diastolic</td></tr>
      <tr><th>Preeclampsia</th><td>After 20 weeks: over 140/90 <b>plus</b> bad headache, spots or blurred vision, swollen hands, upper belly pain, trouble breathing or confusion</td></tr>
      <tr><th>Eclampsia</th><td>The same, <b>plus a seizure</b></td></tr></tbody></table></div>
      <p>These can follow one another during a single call, so keep reassessing.</p>
      <p><b>For a seizure:</b> left side, open the airway, suction, oxygen, rapid transport and advanced life support.</p>
      <p><b>Gestational diabetes</b> starts in the second half of pregnancy and is treated like any other diabetes. Check the glucose if she is confused or weak. The baby may be large, which makes a stuck shoulder more likely.</p>` },

    { id: 'trauma', h: 'Trauma and cardiac arrest', html: `
      <p>The best care for the fetus is good care for the mother. The body protects her first and cuts the blood flow to the fetus, so the fetus can be in danger while her vital signs still look normal.</p>
      <ul><li>Judge by the force of the injury, not by how well she looks.</li>
      <li>A blow to the belly plus pain or shock suggests abruption, even with little visible blood.</li>
      <li>Give high-flow oxygen and be ready for vomiting.</li>
      <li>Transport on her left side.</li>
      <li>A lap belt belongs under the belly, across the hips. Look for belt marks.</li>
      <li>Violence at home often starts or gets worse in pregnancy. Speak with her alone.</li></ul>
      <div class="critical"><h3>Cardiac arrest</h3><p>Normal CPR and early AED use, with one change late in pregnancy: a rescuer <b>pushes the uterus to her left by hand</b> while she stays flat for compressions. Transport early and warn the hospital.</p></div>` },

    { id: 'labor', h: 'Three stages of labor', html: `
      <div class="tw"><table><thead><tr><th>Stage</th><th>Starts</th><th>Ends</th></tr></thead><tbody>
      <tr><th>1. Dilation</th><td>First contractions</td><td>Cervix fully open</td></tr>
      <tr><th>2. Delivery of the baby</th><td>Baby enters the birth canal</td><td>Baby is born</td></tr>
      <tr><th>3. Delivery of the placenta</th><td>Baby is born</td><td>Placenta is out, up to 30 minutes</td></tr></tbody></table></div>
      <p>Stage 1 is the longest: about 12 to 18 hours for a first birth, and 6.5 to 13 hours after that. There is usually time to transport.</p>
      <div class="tw"><table><thead><tr><th></th><th>True labor</th><th>False labor (Braxton-Hicks)</th></tr></thead><tbody>
      <tr><th>Contractions</th><td>Regular, stronger, closer together</td><td>Irregular, no steady increase</td></tr>
      <tr><th>Pain</th><td>May start in the back and wrap around</td><td>Stays in the lower belly</td></tr>
      <tr><th>Moving</th><td>Does not help</td><td>May ease it</td></tr>
      <tr><th>Show</th><td>Pink or red, with mucus</td><td>None, or brownish</td></tr>
      <tr><th>Fluid</th><td>Keeps leaking, may smell sweet</td><td>If any, usually urine</td></tr></tbody></table></div>` },

    { id: 'delivery', h: 'Normal delivery', html: `
      <p>Wear gloves, a gown, and eye and face protection. Send your partner to the mother’s head. Put her on a firm padded surface with her hips raised 2 to 4 inches, knees bent and apart. Open the obstetric kit and lay the sterile drapes.</p>
      <ol><li><b>Head:</b> support the bony parts with light pressure so it does not burst out. Keep off the eyes and the soft spots.</li>
      <li><b>Sac:</b> if it is still whole while the head is crowning, tear it away from the baby’s face.</li>
      <li><b>Neck:</b> feel for the cord with one finger. Slip it over the head. If it will not move, clamp it in two places, cut between them and have her push.</li>
      <li><b>Shoulders:</b> guide the head slightly down for the upper shoulder, then slightly up for the lower one. Never pull.</li>
      <li><b>Body:</b> hold on with both hands. The baby is slippery. Note the time of birth.</li>
      <li><b>Warmth:</b> put the baby skin to skin on the mother, dry, and cover both. Cover the head.</li>
      <li><b>Cord:</b> if the baby is well, wait at least 60 seconds and until the pulsing stops. Clamp about 6 inches from the baby, place a second clamp 2 to 4 inches farther along, and cut between them.</li>
      <li><b>Placenta:</b> let it come by itself. Bag it and take it to the hospital. Do not wait on scene for it.</li></ol>
      ${fig('obstetrics/massage', 'Gloved hands massaging the lower abdomen of a covered patient after delivery', 'Massage the fundus in firm circles until it feels like a hard grapefruit. Breastfeeding also helps the uterus tighten.', 'narrow')}
      <div class="warn"><h3>Go to the hospital now if</h3><ul><li>The placenta is not out after 30 minutes</li><li>She loses more than 500 mL before the placenta comes</li><li>She bleeds heavily after the placenta comes</li></ul></div>
      <div class="conflict"><h3>When to clamp the cord</h3>
      <p><b>On the exam:</b> wait at least 60 seconds if the baby does not need help. A baby who needs ventilation comes first.</p>
      <p class="other">You may also see 30 to 60 seconds. That is older.</p></div>` },

    { id: 'newborn', h: 'Newborn care, minute by minute', html: `
      <p>Look for three things at birth: <b>term, good tone, breathing or crying</b>. If all three are present, the baby stays with the mother. If not, begin at once.</p>
      <div class="tw"><table><thead><tr><th>Step</th><th>What you do</th></tr></thead><tbody>
      <tr><th>First 30 seconds</th><td>Warm, dry and stimulate. Rub the back and flick the soles. Head in the sniffing position. Suction only if the airway is blocked</td></tr>
      <tr><th>Not breathing, gasping, or heart rate under 100</th><td>Ventilate with a newborn bag-mask device, starting with room air. Watch the chest rise</td></tr>
      <tr><th>After 30 seconds</th><td>Check the heart rate again. Rising means it is working. If not, fix the mask seal and head position</td></tr>
      <tr><th>Heart rate still under 60</th><td>Compress with two thumbs, hands around the chest, 3 compressions to 1 breath, with 100% oxygen</td></tr>
      </tbody></table></div>
      ${fig('obstetrics/compressions', 'Two drawings of newborn CPR: one rescuer ventilating while another compresses, and a close view of two thumbs on the breastbone', '3 to 1 gives 90 compressions and 30 breaths a minute. In a very small baby, overlap the thumbs.')}
      <ul><li>Heart rate is the best sign of how the baby is doing. Listen to the chest or feel the brachial pulse.</li>
      <li>A newborn’s heart almost always slows because of poor breathing, so ventilation is the main treatment.</li>
      <li>Put the pulse oximeter on the <b>right wrist</b>. It is normal to take about 10 minutes to reach 85 to 95%.</li>
      <li>Breathing well with a heart rate over 100 but still blue in the face or trunk: hold oxygen near the face at 5 L/min.</li>
      <li>Green fluid is meconium. If the baby is not breathing well, clear the mouth and then the nose before ventilating. If the baby is vigorous, routine care is enough.</li></ul>
      <div class="conflict"><h3>Newborn ventilation</h3>
      <p><b>On the exam:</b> 40 to 60 breaths a minute. Start with room air, then use 100% oxygen if you need compressions.</p>
      <p class="other">You may also see 30 to 60 breaths a minute, which is newer. A rate of 40 to 60 fits both.</p></div>` },

    { id: 'apgar', h: 'Apgar score', html: `
      <div class="tw"><table style="min-width:600px"><thead><tr><th>Sign</th><th>2</th><th>1</th><th>0</th></tr></thead><tbody>
      <tr><th>Appearance</th><td>Pink all over</td><td>Pink body, blue hands and feet</td><td>Blue or pale all over</td></tr>
      <tr><th>Pulse</th><td>Over 100</td><td>Under 100</td><td>None</td></tr>
      <tr><th>Grimace</th><td>Cries and pulls the foot away</td><td>Weak cry</td><td>No response</td></tr>
      <tr><th>Activity</th><td>Resists when you straighten the legs</td><td>Weak resistance</td><td>Limp</td></tr>
      <tr><th>Respiration</th><td>Rapid</td><td>Slow</td><td>None</td></tr></tbody></table></div>
      ${fig('obstetrics/feet', 'Bluish feet of a newborn held in an adult’s hand', 'Blue hands and feet are common just after birth. They score 1 for appearance.', 'narrow')}
      <p>Score at <b>1 minute and 5 minutes</b>. A total of 7 or more is reassuring. <b>Never delay resuscitation to work out a score.</b></p>` },

    { id: 'complications', h: 'When delivery goes wrong', html: `
      <p>Your gloved hand enters the vagina for <b>only two reasons</b>: a prolapsed cord, or a breech baby whose head is stuck.</p><p>One arm or leg showing: cover it, raise the hips and go. It <b>cannot be delivered in the field</b>.</p>
      <div class="trio tall">
      ${fig('obstetrics/breech', 'Fetus sitting upright in the uterus with the buttocks at the birth canal', 'Breech: buttocks first.')}
      ${fig('obstetrics/limb', 'Fetus in the uterus with one leg through the birth canal', 'Limb: one arm or leg first.')}
      ${fig('obstetrics/prolapse', 'Fetus head down with a loop of cord below the head', 'Prolapsed cord: the cord comes first.')}
      </div>
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Problem</th><th>What you do</th></tr></thead><tbody>
      <tr><th>Prolapsed cord</th><td>Hips up or knee-chest position. With a gloved hand, <b>push the head off the cord and hold it there</b> until the hospital takes over. Wrap the cord in a moist sterile towel. High-flow oxygen. Never push the cord back</td></tr>
      <tr><th>Limb presentation</th><td>Head down, hips up. Cover the limb with a sterile towel. High-flow oxygen and immediate transport. Never pull it or push it back</td></tr>
      <tr><th>Breech</th><td>There is often time to transport. If the buttocks are out, support the body and let it come. If the head does not follow, make a V with two fingers to keep the airway open. Not delivered 10 minutes after the buttocks appear: transport</td></tr>
      <tr><th>Shoulder dystocia</th><td>The head comes out, then pulls back tight (turtle sign). Bring her thighs hard up to her belly and press firmly just <b>above the pubic bone</b>. Never pull the head and never press on the fundus</td></tr>
      </tbody></table></div>
` },

    { id: 'special-births', h: 'Twins, early, late and other births', html: `
      <ul><li><b>Twins:</b> suspect a second baby if the first is small or the belly stays large and firm. Clamp and cut the first cord before the second birth. Contractions often return in about 10 minutes, and the second baby usually comes within 45. Record both times, label the first “Baby A” and call for more help.</li>
      <li><b>Premature:</b> small and thin, large head, little white coating. Heat loss and weak breathing are the dangers. Expect to resuscitate.</li>
      <li><b>Postterm:</b> after 41 weeks. A larger baby, a harder birth and more risk of meconium.</li>
      <li><b>Spina bifida:</b> cover the open area on the back with a moist sterile dressing, then an airtight one. Keep the baby warm against someone’s body.</li>
      <li><b>Mother who uses opioids or alcohol:</b> expect weak breathing in the baby. Do not judge or lecture.</li>
      <li><b>Death before birth:</b> do not resuscitate a baby who has clearly been dead for some time, with blistered or peeling skin and a soft head. If you have any doubt, resuscitate. Support the parents.</li></ul>
      <div class="conflict"><h3>What counts as premature</h3>
      <p><b>On the exam:</b> born before 37 weeks.</p>
      <p class="other">You may also see before 36 weeks, or under 5 lb.</p></div>` },

    { id: 'after', h: 'After the birth', html: `
      <p>Never pull the cord and never pack the vagina.</p>
      <p><b>Heavy bleeding:</b> up to about 500 mL is expected. Around 1,000 mL is dangerous. The usual cause is a uterus that does not tighten, after twins, after a long labor or with a piece of placenta left inside.</p>
      <ol><li>Massage the fundus and check your hand position.</li><li>Let the baby breastfeed if both are well.</li><li>Cover with a pad and save every pad.</li><li>Treat for shock, and keep massaging on the way.</li></ol>
      <p><b>Sudden shortness of breath</b> after a birth is a clot in the lung until proven otherwise. The risk lasts for weeks. Give high-flow oxygen and transport rapidly.</p>
      <p>You have two patients, so write two reports.</p>` }
  ]
});
