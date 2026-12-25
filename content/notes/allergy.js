addNotes('allergy', {
  sections: [
    { id: 'what', h: 'What happens', html: `
      ${fig('allergy/mast', 'Allergen triggering a mast cell, which releases chemicals that affect the lungs, heart, blood vessels and skin', 'An allergen triggers mast cells. The chemicals they release affect the whole body.', 'narrow')}
      <p>The immune system overreacts to something harmless. <b>Histamine</b> and other chemicals then cause three problems:</p>
      <div class="tw"><table><thead><tr><th>Effect</th><th>What you see</th></tr></thead><tbody>
      <tr><th>Blood vessels widen</th><td>Low blood pressure, flushed skin</td></tr>
      <tr><th>Vessels leak</th><td>Hives, swelling of the face, tongue and airway, less blood volume</td></tr>
      <tr><th>Airways tighten</th><td>Wheezing, trouble breathing</td></tr></tbody></table></div>
      <p><b>Common triggers:</b> foods (peanuts, tree nuts, shellfish, eggs, milk), medicines (antibiotics, NSAIDs), stings, latex and other chemicals. Pollen and mold rarely cause anaphylaxis.</p>
      <p>A person can react badly with no earlier known allergy. Most deaths happen within the first 30 minutes.</p>` },

    { id: 'recognize', h: 'Mild reaction or anaphylaxis?', html: `
      <p><b>Stridor</b> is upper airway swelling. <b>Wheezing</b> is lower airway narrowing.</p>
      <div class="pair">${fig('allergy/hives', 'Raised red hives across a back', 'Hives (urticaria): raised, itchy patches')}${fig('allergy/angioedema', 'Patient with a badly swollen tongue', 'Angioedema: this swelling can close the airway')}</div>
      <div class="tw"><table><thead><tr><th>Mild</th><th>Anaphylaxis</th></tr></thead><tbody>
      <tr><td>One body system, such as hives or puffy eyes</td><td>Two or more systems, or low blood pressure</td></tr>
      <tr><td>Breathing and blood pressure normal</td><td>Stridor, wheezing, hoarse voice, shock</td></tr>
      <tr><td>Supportive care, watch, transport</td><td><b>Epinephrine now</b>, then transport</td></tr></tbody></table></div>
      <h3>Call it anaphylaxis if any one of these fits</h3>
      <ol><li>Sudden skin signs <b>plus</b> breathing trouble or shock</li>
      <li>Low blood pressure after a known allergen</li>
      <li>After a known allergen, <b>two or more</b> of: skin or lip and tongue swelling, breathing trouble, ongoing vomiting or belly pain, signs of shock</li></ol>
      <div class="critical"><h3>Late signs</h3><p>A quiet chest, pale or blue skin, low blood pressure and falling mental status. Act before you see these.</p></div>` },

    { id: 'care', h: 'Treat it', html: `
      <p><b>Always transport.</b> Symptoms can return when epinephrine wears off.</p>
      <ol><li>Remove the trigger if it is still there.</li>
      <li>Airway, breathing, circulation. High-flow oxygen, or ventilate if breathing is poor.</li>
      <li><b>Epinephrine IM</b> as soon as you recognize anaphylaxis.</li>
      <li>Position: sitting up if breathing is the problem, flat if in shock.</li>
      <li>Call ALS and transport. Reassess often.</li>
      <li>Nothing by mouth.</li></ol>
      <h3>Doses</h3>
      <div class="tw"><table><thead><tr><th></th><th>Adult</th><th>Child</th></tr></thead><tbody>
      <tr><th>Auto-injector, IM</th><td><b>0.3 mg</b></td><td><b>0.15 mg</b></td></tr>
      <tr><th>Usual weight</th><td>Over 66 lb (30 kg)</td><td>33 to 66 lb (15 to 30 kg)</td></tr></tbody></table></div>
      <p>A 0.1 mg injector exists for 17 to 33 lb. There is also a 2 mg nasal spray for people over 66 lb. Your protocol decides what you can use.</p>
      <div class="conflict"><h3>Second epinephrine dose</h3>
      <p><b>On the exam:</b> repeat once if there is no improvement after 5 minutes.</p>
      <p class="other">Some protocols repeat every 5 to 15 minutes as needed, and some do not repeat. At work, follow your protocol or medical control.</p></div>
      <div class="tw"><table><thead><tr><th>Epinephrine does</th><th>So</th></tr></thead><tbody>
      <tr><td>Tightens blood vessels</td><td>Blood pressure rises, swelling falls</td></tr>
      <tr><td>Relaxes the airways</td><td>Breathing gets easier</td></tr>
      <tr><td>Makes the heart beat harder and faster</td><td>Expect a fast pulse, shaking, anxiety and headache</td></tr></tbody></table></div>
      <p>In a life-threatening reaction nothing rules it out. Do not hold it back because of age or heart disease. Antihistamines such as diphenhydramine are too slow to save an airway.</p>` },

    { id: 'injector', h: 'Use an auto-injector', html: `
      ${steps([['allergy/pen1', 'EMT holding an auto-injector and wiping the outer thigh', 'Check the drug, date and color. Remove the cap. Wipe the thigh if there is time.'],
        ['allergy/pen2', 'Auto-injector pressed against the outer thigh', 'Push into the outer thigh, halfway between hip and knee, until it clicks. Hold 3 seconds, or the time on the label.'],
        ['allergy/pen3', 'EMT rubbing the injection site', 'Remove it and rub for 10 seconds.']])}
      <p>Then put it in a sharps container, write down the time and dose, and recheck vital signs.</p>
      <p>In an emergency you can inject <b>through clothing</b>.</p>
      <p>Cloudy or expired? Do not use it. Call medical control.</p>` },

    { id: 'stings', h: 'Stings', html: `
      ${fig('allergy/stinger', 'Scraping a bee stinger off a forearm with the edge of a card', 'Scrape sideways with a stiff card.')}
      <ul><li>A honeybee leaves its barbed stinger behind. It can pump venom for up to 20 minutes.</li>
      <li>Wasps, hornets and fire ants can sting again and again.</li>
      <li>Scrape the stinger off. Tweezers squeeze in more venom.</li>
      <li>Wash the area, remove rings, and use a cold pack.</li>
      <li>Keep the sting site below the heart if you can.</li></ul>
      <p>Pain and swelling only around the sting is a normal local reaction. Watch for spread to the rest of the body.</p>` }
  ]
});
