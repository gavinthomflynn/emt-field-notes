addNotes('endocrine', {
  sections: [
    { id: 'glucose', h: 'How sugar and insulin work', html: `
      ${fig('endocrine/scale', 'Scale of blood glucose levels from hypoglycemic crisis to diabetic ketoacidosis', 'Normal is a narrow band, 80 to 120 mg/dL. Below 80 is low, but oral glucose is usually given under 60, or when a low reading comes with signs.', 'narrow')}
      <ul><li><b>Insulin</b> moves glucose out of the blood and into cells. It lowers blood sugar.</li>
      <li><b>Glucagon</b> releases stored glucose from the liver. It raises blood sugar.</li>
      <li>Both come from the <b>pancreas</b>.</li></ul>
      <div class="tw"><table><thead><tr><th></th><th>Type 1</th><th>Type 2</th></tr></thead><tbody>
      <tr><th>Problem</th><td>The body makes no insulin</td><td>Cells resist insulin</td></tr>
      <tr><th>Usually starts</th><td>Childhood to the 30s</td><td>Adults, often with obesity</td></tr>
      <tr><th>Treatment</th><td>Insulin, by injection or pump</td><td>Diet, exercise, pills, sometimes insulin</td></tr>
      <tr><th>High sugar emergency</th><td>DKA</td><td>HHS</td></tr></tbody></table></div>
      <h3>The three Ps of high sugar</h3>
      <ul><li><b>Polyuria:</b> urinating a lot</li><li><b>Polydipsia:</b> drinking a lot</li><li><b>Polyphagia:</b> eating a lot</li></ul>` },

    { id: 'lowhigh', h: 'Low or high?', html: `
      <p>Low sugar can look drunk or like a stroke. Took insulin but did not eat: <b>low</b>. Ate but took no insulin: <b>high</b>.</p>
      <div class="tw"><table><thead><tr><th></th><th>Low (hypoglycemia)</th><th>High (hyperglycemia)</th></tr></thead><tbody>
      <tr><th>Onset</th><td><b>Minutes</b></td><td>Hours to days</td></tr>
      <tr><th>Skin</th><td><b>Pale, cool, moist</b></td><td>Warm, dry</td></tr>
      <tr><th>Thirst</th><td>None</td><td>Intense</td></tr>
      <tr><th>Breathing</th><td>Normal, shallow or rapid</td><td>Deep and rapid in DKA</td></tr>
      <tr><th>Breath</th><td>Normal</td><td>Fruity in DKA</td></tr>
      <tr><th>Pulse</th><td>Rapid, weak</td><td>Rapid, weak</td></tr>
      <tr><th>Behavior</th><td>Irritable, combative, confused, seizure</td><td>Restless, drowsy, later coma</td></tr>
      <tr><th>Story</th><td>Insulin but no meal, extra exercise, illness</td><td>Missed insulin, infection</td></tr>
      <tr><th>After sugar</th><td>Better right away</td><td>Little change. Needs hours of hospital care</td></tr></tbody></table></div>
      <div class="warn"><h3>Low sugar is the faster killer</h3><p>The brain cannot store glucose. Minutes without it can cause permanent damage.</p></div>
      <p>On dark skin, look for paleness inside the lower eyelid.</p>` },

    { id: 'dka', h: 'DKA and HHS', html: `
      <div class="tw"><table><thead><tr><th></th><th>DKA (diabetic ketoacidosis)</th><th>HHS (hyperosmolar hyperglycemic state)</th></tr></thead><tbody>
      <tr><th>Who</th><td>Mostly type 1</td><td>Mostly type 2</td></tr>
      <tr><th>Glucose</th><td>Usually over 350 mg/dL</td><td>Often over 600 mg/dL</td></tr>
      <tr><th>What happens</th><td>With no insulin, the body burns fat and makes acids called ketones</td><td>Sugar pulls water into the urine until the patient is badly dehydrated</td></tr>
      <tr><th>Clues</th><td><b>Kussmaul breathing</b> (deep, fast), fruity breath, belly pain, vomiting</td><td>Drowsy, very thirsty, dark urine, weakness, seizures</td></tr></tbody></table></div>
      <p>Kussmaul breathing blows off carbon dioxide to get rid of acid. Do not slow it down.</p>
      <p>HHS is also called HHNS, as on the glucose scale above.</p>
      <p><b>Care:</b> airway, oxygen if needed, treat for shock, prompt transport. The patient needs fluids and insulin in the hospital.</p>` },

    { id: 'care', h: 'Assess and treat', html: `
      <p>Not sure whether sugar is high or low, and the patient can swallow? <b>Give glucose.</b> Cannot swallow or unresponsive: nothing by mouth, airway, ALS, transport.</p>
      <div class="pair">${fig('endocrine/meter', 'Glucose meter and lancet device', 'Glucose meter. This patient reads 104.')}${fig('endocrine/sensor', 'Glucose sensor on an arm with a phone showing the readings', 'Many patients wear a sensor that reads to a phone.')}</div>
      <h3>Ask</h3>
      <ul><li>Do you take insulin or diabetes pills? Did you take them today?</li><li>Have you eaten normally?</li><li>Any illness, stress or extra exercise?</li><li>Do you wear a pump? Is it working?</li></ul>
      <h3>Oral glucose</h3>
      ${fig('endocrine/glucose', 'Two tubes of oral glucose gel', 'One tube holds 15 g. The dose is 15 to 25 g.', 'narrow')}
      <ol><li>Confirm the patient is awake and can swallow. If they can hold and squeeze the tube themselves, that is a good sign.</li>
      <li>Get an order or follow your protocol.</li><li>Put the gel between the cheek and gum, or under the tongue.</li>
      <li>Watch the airway. Recheck mental status and glucose.</li></ol>
      <div class="critical"><h3>Do not give it if</h3><p>The patient is unresponsive or cannot swallow. They could inhale it.</p></div>
      <p>Juice or regular soda also works. Sugar-free drinks do not.</p>
      <p>Unresponsive with a pump and signs of low sugar? Disconnect the pump if you can.</p>
      <p><b>Feels better and wants to stay home?</b> Urge transport. Insulin and pills can outlast the glucose, and sugar can drop again.</p>
` },

    { id: 'blood', h: 'Blood disorders', html: `
      <p>With hemophilia, a small injury can bleed badly, including inside the head.</p>
      <div class="pair">${fig('endocrine/normal-cells', 'Round normal red blood cells', 'Normal red cells')}${fig('endocrine/sickle-cells', 'Curved, sickle-shaped red blood cells', 'Sickle cells catch on each other and block small vessels')}</div>
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Disorder</th><th>What goes wrong</th><th>Watch for</th></tr></thead><tbody>
      <tr><th>Sickle cell disease</th><td>Misshapen cells block vessels. Inherited</td><td>Severe pain, chest pain with fever and trouble breathing, stroke, jaundice, infection</td></tr>
      <tr><th>Hemophilia</th><td>Blood does not clot. Mostly males</td><td>Bleeding that will not stop, joint bleeding, bleeding in the brain</td></tr>
      <tr><th>Deep vein thrombosis</th><td>Clot in a leg vein, after surgery or long sitting</td><td>Leg swelling. If it breaks loose: <a href="#/notes/respiratory/sudden">pulmonary embolism</a></td></tr>
      <tr><th>Anemia</th><td>Too few red cells to carry oxygen</td><td>Pale, tired, short of breath. <b>SpO₂ can look normal</b></td></tr></tbody></table></div>
      <p><b>Sickle cell crisis care:</b> oxygen if SpO₂ is under 94%, or for trouble breathing or shock, position of comfort, rapid transport. Take the pain seriously. Ask about their last crisis and any recent illness.</p>
      <p><b>Hemophilia care:</b> control bleeding, treat for shock, give oxygen if SpO₂ is under 94% or there are signs of shock, transport even after a minor head injury.</p>` }
  ]
});
