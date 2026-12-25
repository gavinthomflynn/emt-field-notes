addNotes('legal', {
  sections: [
    { id: 'consent', h: 'Consent', html: `
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Type</th><th>Who</th><th>Example</th></tr></thead><tbody>
      <tr><th>Expressed</th><td>Can decide, says or shows yes</td><td>Holds out an arm for the cuff</td></tr>
      <tr><th>Informed</th><td>Agrees after you explain care, risks, benefits and other choices</td><td>Makes expressed consent valid</td></tr>
      <tr><th>Implied</th><td>Cannot decide, serious threat to life or limb</td><td>Unresponsive after a crash</td></tr>
      <tr><th>Involuntary</th><td>Mental illness or crisis, under legal authority</td><td>Police protective custody</td></tr>
      <tr><th>Minor</th><td>Parent or guardian decides</td><td>School staff if no parent can be reached</td></tr></tbody></table></div>
      ${fig('legal/minor', 'EMTs talking with parents who hold a child', 'Ask the parent or guardian. Never hold back lifesaving care because they are absent.', 'narrow')}
      <p><b>Emancipated minor:</b> decides like an adult. Often married, in the military, a parent, or living on their own. State law decides.</p>
      <p><b>Can this person decide?</b> Adult, oriented, understands what you say, not impaired by drugs, alcohol, illness, injury or severe pain, no language barrier.</p>
      <p>Implied consent ends when the patient wakes up and can decide. Think of low blood sugar after glucose.</p>` },

    { id: 'refusal', h: 'Refusal of care', html: `
      <ol><li>Assess whether the patient can decide.</li><li>Explain what may be wrong, the care you advise, its risks, other choices, and what could happen <b>without</b> care, even death.</li><li>Ask why they refuse. Try again, with family if it helps.</li><li>Call online medical control.</li><li>Ask for a signature, with a witness. If they will not sign, write that down.</li><li>Tell them to call 9-1-1 again at any time.</li><li>Document everything.</li></ol>
      <div class="critical"><h3>Not a valid refusal</h3><p>Confused, very drunk, delusional or suicidal. Call medical control and police. Treating is easier to defend than leaving.</p></div>
      <p><b>Restraint:</b> only for danger to the patient or others, with authorization, police and enough people. See <a href="#/notes/behavioral/restraint">Behavioral</a>.</p>` },

    { id: 'privacy', h: 'Confidentiality', html: `
      <p><b>HIPAA</b> protects everything that could identify a patient: name, address, photos, history, findings, care.</p>
      <div class="tw"><table><thead><tr><th>You may share with</th><th>You may not share with</th></tr></thead><tbody>
      <tr><td>Staff who take over care</td><td>Friends, neighbors, news reporters</td></tr>
      <tr><td>Billing</td><td>Coworkers who were not involved</td></tr>
      <tr><td>Required reports (such as abuse), subpoena</td><td>Social media, even without a name</td></tr>
      <tr><td>Anyone named in a release the patient signed</td><td>Your own phone’s photo album</td></tr></tbody></table></div>` },

    { id: 'directives', h: 'Advance directives and signs of death', html: `
      <p>DNR means do not resuscitate. It does <b>not</b> mean do not treat.</p>
      <div class="tw"><table><thead><tr><th>Document</th><th>Meaning</th></tr></thead><tbody>
      <tr><th>DNR (DNAR)</th><td>No CPR in cardiac arrest. Needs the patient’s (or guardian’s) and a physician’s or other licensed provider’s signature</td></tr>
      <tr><th>Living will</th><td>Wishes for when the patient cannot speak</td></tr>
      <tr><th>POLST, MOLST</th><td>Medical orders on which care is accepted</td></tr>
      <tr><th>Health care proxy</th><td>Person who decides when the patient cannot</td></tr></tbody></table></div>
      <p>Before an arrest, still give oxygen, comfort and pain relief. Papers missing or unclear: begin CPR and call medical control.</p>
      <div class="tw"><table><thead><tr><th>Presumptive signs (not enough alone)</th><th>Definitive signs (do not start CPR)</th></tr></thead><tbody>
      <tr><td>Unresponsive, no pulse, no breathing</td><td>Decapitation or another injury nobody survives</td></tr>
      <tr><td>No blood pressure, no reflexes</td><td><b>Dependent lividity:</b> blood settles, skin discolored underneath</td></tr>
      <tr><td>Pupils do not react</td><td><b>Rigor mortis:</b> stiff, 2 to 12 hours after death</td></tr>
      <tr><td>Blue, cool skin</td><td><b>Putrefaction:</b> decay, 40 to 96 hours</td></tr></tbody></table></div>
      <p>A cold patient is not dead until <b>warm and dead</b>.</p>
      <p><b>Medical examiner</b> cases: dead on arrival, violence, suicide, poisoning, injury, unknown cause, child. Disturb as little as you can.</p>
      <p><b>Organ donor:</b> treat like anyone else. Saving the life comes first, and organs need oxygen.</p>
      ${fig('legal/medical-id', 'Child wearing a medical identification tag', 'Look for a medical bracelet, necklace or card.', 'narrow')}` },

    { id: 'standards', h: 'Scope, standard and negligence', html: `
      <div class="tw"><table><thead><tr><th>Term</th><th>Question it answers</th></tr></thead><tbody>
      <tr><th>Scope of practice</th><td><b>What</b> may I do? (state law, medical director)</td></tr>
      <tr><th>Standard of care</th><td><b>How well</b> must I do it? (like a careful EMT with the same training)</td></tr>
      <tr><th>Duty to act</th><td><b>Must</b> I help? (yes on duty, usually not off duty)</td></tr></tbody></table></div>
      <h3>Negligence: all four parts</h3>
      <div class="tw"><table><thead><tr><th>Part</th><th>Example</th></tr></thead><tbody>
      <tr><th>Duty</th><td>You were sent to the call</td></tr><tr><th>Breach</th><td>You did not fasten the stretcher straps</td></tr>
      <tr><th>Damage</th><td>The patient has a broken hip</td></tr><tr><th>Cause</th><td>It broke because of that fall</td></tr></tbody></table></div>
      <p><b>Good Samaritan laws</b> protect help given off duty, in good faith, without pay, within your training, and without gross negligence.</p>` },

    { id: 'wrongs', h: 'Legal terms people mix up', html: `
      <p><b>Abandonment:</b> you leave before someone of equal or higher training takes over. <b>Assault</b> is a threat. <b>Battery</b> is touching without consent.</p>
      <div class="tw"><table><thead><tr><th>Term</th><th>Example</th></tr></thead><tbody>
      <tr><th>Abandonment</th><td>Leaving a patient in the hallway without a report to a nurse</td></tr>
      <tr><th>Assault</th><td>“Hold still, or I will tie you down!”</td></tr>
      <tr><th>Battery</th><td>Bandaging someone who said no</td></tr>
      <tr><th>False imprisonment, kidnapping</th><td>Transport against the will of someone who can decide</td></tr>
      <tr><th>Libel</th><td>False and harmful, <b>written</b></td></tr>
      <tr><th>Slander</th><td>False and harmful, <b>spoken</b></td></tr></tbody></table></div>` },

    { id: 'reports', h: 'Reports, crime scenes and ethics', html: `
      <p>Not written down means not done.</p>
      <p><b>You must report</b> (state law varies): abuse of children, older adults and others at risk, injuries from crime such as gunshots, some infections, childbirth outside a hospital, dog bites, sexual assault.</p>
      <h3>Crime scene</h3>
      <ol><li>Police first. Enter only when it is safe.</li><li>Lifesaving care comes before evidence.</li><li>Touch and move as little as possible. Same path in and out.</li><li>Do not cut through bullet or knife holes in clothing.</li><li>Sexual assault: gently ask the patient not to wash, change or use the toilet.</li></ol>
      <p><b>Ethics:</b> do what is best for the patient, tell the truth about mistakes, and ask yourself whether you could defend the decision openly.</p>
      <p><b>Subpoena:</b> inform your service at once, reread your report, stay neutral.</p>` }
  ]
});
