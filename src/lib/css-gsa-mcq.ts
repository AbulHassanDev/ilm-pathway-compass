export type GsaQuestion = {
  id: string;
  course: 'css-general-science';
  subject: 'General Science & Ability';
  module: 'General Science' | 'General Ability';
  topic: string;
  difficulty: 'Foundation';
  source: 'IlmPath original practice';
  year: null;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

type FactTopic = { slug: string; name: string; rows: string };

// Each concise fact is tested in both directions: concept-to-fact and fact-to-concept.
// This keeps the question bank inspectable, reproducible, and independent of lesson pages.
const scienceTopics: FactTopic[] = [
  { slug: 'physics', name: 'Physics & Everyday Science', rows: `
Newton's first law|An object maintains its state of rest or uniform motion unless acted on by a net external force.
Newton's second law|The net force on an object equals its mass multiplied by its acceleration.
Newton's third law|For every action force there is an equal and opposite reaction force.
Inertia|The tendency of an object to resist a change in its state of motion is called inertia.
Momentum|Linear momentum is the product of an object's mass and velocity.
Work|In physics, work is done when a force causes displacement in its direction.
Power|Power is the rate at which work is done or energy is transferred.
Kinetic energy|Kinetic energy is the energy an object has because of its motion.
Gravitational potential energy|Near Earth's surface, gravitational potential energy increases with mass, gravitational acceleration, and height.
Energy conservation|Energy can change form, but the total energy of an isolated system remains constant.
SI unit of force|The newton is the SI unit of force.
SI unit of energy|The joule is the SI unit of energy and work.
SI unit of power|The watt is the SI unit of power.
Density|Density is mass divided by volume.
Pressure|Pressure is force applied per unit area.
Buoyancy|A fluid exerts an upward buoyant force on an object immersed in it.
Frequency|Frequency is the number of complete cycles or oscillations per unit time.
Sound in a vacuum|Sound cannot travel through a vacuum because it requires a material medium.
Pitch of sound|The pitch of a sound is mainly determined by its frequency.
Reflection of light|Reflection occurs when light bounces from a surface.
Refraction of light|Refraction is the change in direction of light as it enters a medium where its speed differs.
Convex lens|A convex lens converges parallel rays of light to a focal point.
Concave lens|A concave lens diverges parallel rays of light.
Electric current|Electric current is the rate of flow of electric charge.
Ohm's law|For a conductor at constant temperature, voltage equals current multiplied by resistance.
` },
  { slug: 'chemistry', name: 'Chemistry & Materials', rows: `
Atom|An atom is the smallest unit of an element that retains that element's chemical properties.
Proton|A proton has a positive electric charge and is found in an atomic nucleus.
Neutron|A neutron has no electric charge and is found in an atomic nucleus.
Electron|An electron has a negative electric charge and occupies regions around the nucleus.
Atomic number|An element's atomic number equals the number of protons in its nucleus.
Isotope|Isotopes of an element have the same number of protons but different numbers of neutrons.
Element|An element is a pure substance made of atoms with the same number of protons.
Compound|A compound contains two or more different elements chemically bonded in a fixed proportion.
Mixture|A mixture contains substances physically combined in variable proportions.
Chemical bond|A chemical bond is an attractive interaction that holds atoms or ions together.
Ionic bond|An ionic bond results from electrostatic attraction between oppositely charged ions.
Covalent bond|A covalent bond forms when atoms share pairs of electrons.
Periodic table|The modern periodic table arranges elements in order of increasing atomic number.
Noble gases|Group 18 elements are called noble gases and generally have low chemical reactivity.
Acid in water|An Arrhenius acid increases the concentration of hydrogen ions in aqueous solution.
Base in water|An Arrhenius base increases the concentration of hydroxide ions in aqueous solution.
Neutral pH|At about 25 degrees Celsius, a neutral aqueous solution has a pH close to 7.
Oxidation|In the electron-transfer definition, oxidation is the loss of electrons.
Reduction|In the electron-transfer definition, reduction is the gain of electrons.
Catalyst|A catalyst changes the rate of a reaction without being consumed overall.
Exothermic reaction|An exothermic reaction releases energy to its surroundings, often as heat.
Endothermic reaction|An endothermic reaction absorbs energy from its surroundings.
Rusting|Rust is mainly hydrated iron oxide formed when iron reacts with oxygen and water.
Distillation|Distillation separates substances using differences in their boiling points.
Electrolysis|Electrolysis uses an electric current to drive a non-spontaneous chemical change.
` },
  { slug: 'biology', name: 'Biology & Genetics', rows: `
Cell membrane|The cell membrane selectively controls the movement of substances into and out of a cell.
Cytoplasm|Cytoplasm is the cell material in which many metabolic reactions take place.
Nucleus|The nucleus contains most of a eukaryotic cell's genetic material and helps control cell activity.
Mitochondrion|Mitochondria carry out most aerobic cellular respiration and produce ATP.
Ribosome|Ribosomes are the cellular structures where proteins are assembled.
Chloroplast|Chloroplasts capture light energy for photosynthesis in plants and algae.
Photosynthesis|Photosynthesis uses light energy to make sugars from carbon dioxide and water, releasing oxygen.
Cellular respiration|Cellular respiration releases usable energy from food molecules such as glucose.
DNA|DNA stores hereditary information in most living organisms.
Gene|A gene is a DNA sequence that contributes to a functional product or inherited characteristic.
Chromosome|A chromosome is a long DNA molecule packaged with proteins.
Allele|An allele is one of the alternative forms of a gene at a particular location.
Mitosis|Mitosis produces two daughter cells with essentially the same chromosome number as the parent cell.
Meiosis|Meiosis produces reproductive cells with half the usual chromosome number.
Pollination|Pollination is the transfer of pollen from an anther to a stigma.
Fertilisation in flowering plants|In flowering plants, fertilisation occurs when a male gamete fuses with an egg cell in an ovule.
Xylem|Xylem transports water and dissolved minerals from roots through a plant.
Phloem|Phloem transports sugars and other organic substances through a plant.
Stomata|Stomata are pores that allow gas exchange and water vapour loss from plant surfaces.
Producer in a food chain|A producer makes organic food, commonly by photosynthesis, and forms a food-chain base.
Decomposer|Decomposers break down dead organic matter and return nutrients to ecosystems.
Vertebrate|A vertebrate is an animal with a backbone or vertebral column.
Arthropod|Arthropods have jointed appendages, segmented bodies, and an external skeleton.
Natural selection|Natural selection changes populations when heritable traits affect survival and reproduction.
Ecosystem|An ecosystem consists of interacting organisms and the physical environment they inhabit.
` },
  { slug: 'human-body', name: 'Human Body & Physiology', rows: `
Heart|The human heart pumps blood through the pulmonary and systemic circulations.
Arteries|Arteries carry blood away from the heart.
Veins|Veins carry blood toward the heart.
Capillaries|Capillaries are tiny vessels where materials are exchanged between blood and tissues.
Red blood cells|Red blood cells carry oxygen using haemoglobin.
White blood cells|White blood cells help defend the body against infection.
Platelets|Platelets help blood clot and limit bleeding.
Lungs|The lungs exchange oxygen and carbon dioxide between air and blood.
Alveoli|Alveoli are tiny lung air sacs where gas exchange occurs.
Diaphragm|The diaphragm contracts and flattens during inhalation, helping expand the chest cavity.
Kidneys|The kidneys filter blood, regulate fluid balance, and produce urine.
Nephron|A nephron is the functional filtering unit of a kidney.
Liver|The liver processes nutrients, detoxifies many substances, and produces bile.
Pancreas|The pancreas produces digestive enzymes and hormones including insulin.
Insulin|Insulin helps lower blood glucose by promoting uptake and storage of glucose.
Digestive enzymes|Digestive enzymes speed the breakdown of food molecules into absorbable substances.
Small intestine|Most digestion and nutrient absorption occur in the small intestine.
Large intestine|The large intestine absorbs water and forms faeces.
Neuron|A neuron is a specialised cell that transmits electrical and chemical signals.
Reflex arc|A reflex arc carries nerve impulses through a rapid pathway that can act before conscious awareness.
Endocrine gland|An endocrine gland releases hormones into the bloodstream.
Skeletal muscle|Skeletal muscle is usually under voluntary control and moves the skeleton.
Synovial joint|A synovial joint contains a fluid-filled cavity that permits substantial movement.
Homeostasis|Homeostasis keeps internal conditions within ranges compatible with normal body function.
Immune response|An immune response recognises and helps remove pathogens or abnormal cells.
` },
  { slug: 'health-disease', name: 'Health, Disease & Immunity', rows: `
Pathogen|A pathogen is a biological agent that can cause disease.
Virus|A virus must use a host cell's machinery to reproduce.
Bacterium|Bacteria are single-celled prokaryotic organisms; some cause disease and many are harmless or beneficial.
Antibiotic|Antibiotics act against bacteria and do not treat viral infections directly.
Vaccine|A vaccine trains the immune system to recognise a pathogen or one of its components.
Antibody|An antibody is a protein that specifically binds an antigen.
Antigen|An antigen is a substance that can be recognised by the immune system and provoke a response.
Malaria|Malaria is caused by Plasmodium parasites and is transmitted by infected female Anopheles mosquitoes.
Dengue|Dengue is a viral infection transmitted mainly by Aedes mosquitoes.
Tuberculosis|Tuberculosis is an infectious disease caused by Mycobacterium tuberculosis bacteria.
Polio|Poliomyelitis is caused by poliovirus and can be prevented by vaccination.
Hepatitis|Hepatitis means inflammation of the liver; some forms are caused by viruses.
Diabetes mellitus|Diabetes mellitus involves chronic high blood glucose due to problems with insulin production or action.
Hypertension|Hypertension is persistently elevated blood pressure.
Anaemia|Anaemia is a reduced capacity of blood to carry oxygen, often associated with low haemoglobin.
Scurvy|Scurvy results from severe vitamin C deficiency.
Rickets|Rickets in children is commonly linked to vitamin D deficiency and poor bone mineralisation.
Goitre|Goitre is enlargement of the thyroid gland and can result from iodine deficiency.
Night blindness|Vitamin A deficiency can impair vision in dim light and cause night blindness.
Dehydration|Dehydration occurs when fluid losses exceed intake enough to disrupt normal body function.
Hand hygiene|Handwashing with soap helps reduce transmission of many infectious agents.
Pasteurisation|Pasteurisation uses controlled heat to reduce harmful microbes in food or drink.
Incubation period|The incubation period is the time between infection and the appearance of symptoms.
Non-communicable disease|A non-communicable disease is not transmitted directly from one person to another.
Herd immunity|High population immunity can reduce pathogen transmission and indirectly protect susceptible people.
` },
  { slug: 'nutrition', name: 'Food, Nutrition & Agriculture', rows: `
Carbohydrate|Carbohydrates are a major dietary source of energy.
Protein|Proteins are built from amino acids and are needed for growth and tissue repair.
Dietary fat|Dietary fats provide concentrated energy and help absorb fat-soluble vitamins.
Vitamin A|Vitamin A supports vision, immune function, and normal growth.
Vitamin B1|Thiamine, or vitamin B1, is needed for energy metabolism and nerve function.
Vitamin B12|Vitamin B12 is needed for red blood cell formation and normal nerve function.
Vitamin C|Vitamin C supports collagen formation and helps prevent scurvy.
Vitamin D|Vitamin D helps regulate calcium and phosphate needed for healthy bones.
Vitamin E|Vitamin E acts mainly as a lipid-soluble antioxidant in the body.
Vitamin K|Vitamin K is required for normal synthesis of several blood-clotting proteins.
Iron|Iron is part of haemoglobin and supports oxygen transport in blood.
Iodine|Iodine is required for the thyroid gland to make thyroid hormones.
Calcium|Calcium is important for bones, teeth, muscle contraction, and nerve signalling.
Fibre|Dietary fibre supports bowel function and can help maintain digestive health.
Water|Water supports transport, temperature regulation, and many biochemical reactions.
Balanced diet|A balanced diet supplies appropriate amounts of energy and essential nutrients.
Scurvy nutrient|Insufficient vitamin C is the nutritional cause of scurvy.
Beriberi nutrient|Insufficient thiamine, or vitamin B1, causes beriberi.
Pellagra nutrient|Pellagra is associated with niacin, or vitamin B3, deficiency.
Kwashiorkor|Kwashiorkor is severe childhood malnutrition associated especially with inadequate protein intake.
Photosynthetic crop growth|Green plants use light, water, and carbon dioxide to produce sugars for growth.
Nitrogen fixation|Nitrogen fixation converts atmospheric nitrogen into biologically usable nitrogen compounds.
Crop rotation|Crop rotation changes the crop grown in a field over time to help manage soil fertility and pests.
Drip irrigation|Drip irrigation delivers water close to plant roots and can reduce water loss.
Food preservation|Food preservation slows spoilage by limiting microbial growth or chemical deterioration.
` },
  { slug: 'earth-weather', name: 'Earth Science & Weather', rows: `
Earth's crust|The crust is Earth's thin, solid outermost compositional layer.
Earth's mantle|The mantle lies beneath the crust and consists of hot rock that can flow slowly over geological time.
Earth's outer core|Earth's outer core is liquid and is composed mainly of iron and nickel.
Earth's inner core|Earth's inner core is solid, largely because of immense pressure.
Tectonic plate|A tectonic plate is a large, rigid piece of Earth's lithosphere.
Earthquake focus|The focus is the point inside Earth where an earthquake rupture begins.
Earthquake epicentre|The epicentre is the point on Earth's surface directly above an earthquake focus.
Seismograph|A seismograph records ground motion produced by earthquakes.
Volcano|A volcano is an opening through which magma, gases, or ash can reach Earth's surface.
Rock cycle|The rock cycle describes how igneous, sedimentary, and metamorphic rocks can transform into one another.
Igneous rock|Igneous rock forms when molten rock cools and solidifies.
Sedimentary rock|Sedimentary rock forms from deposited particles or chemical and biological sediments.
Metamorphic rock|Metamorphic rock forms when existing rock is changed by heat, pressure, or fluids without melting.
Water cycle|The water cycle moves water through evaporation, condensation, precipitation, and related processes.
Evaporation|Evaporation changes liquid water into water vapour at a surface.
Condensation|Condensation changes water vapour into liquid droplets.
Humidity|Humidity describes the amount of water vapour in air.
Barometer|A barometer measures atmospheric pressure.
Anemometer|An anemometer measures wind speed.
Rain gauge|A rain gauge measures the amount of precipitation collected over time.
Monsoon|A monsoon is a seasonal wind pattern associated with a marked seasonal change in rainfall.
Cyclone|A tropical cyclone is an organised rotating storm system that forms over warm tropical oceans.
Weather|Weather describes short-term atmospheric conditions at a place and time.
Climate|Climate describes long-term patterns and averages of weather in a region.
Ozone layer|Most atmospheric ozone that protects life from ultraviolet radiation is in the stratosphere.
` },
  { slug: 'environment', name: 'Environment & Climate', rows: `
Greenhouse effect|Greenhouse gases absorb and re-emit infrared radiation, warming Earth's lower atmosphere.
Carbon dioxide|Carbon dioxide is a long-lived greenhouse gas released by fossil-fuel burning and other processes.
Methane|Methane is a potent greenhouse gas emitted by sources including wetlands, livestock, and fossil-fuel systems.
Nitrous oxide|Nitrous oxide is a greenhouse gas emitted by natural processes and some agricultural activities.
Global warming|Global warming is the long-term rise in Earth's average surface temperature.
Climate change|Climate change includes long-term shifts in temperature, rainfall, and other climate patterns.
Ozone depletion|Some ozone-depleting substances release reactive chlorine or bromine that destroys stratospheric ozone.
Montreal Protocol|The Montreal Protocol is an international agreement to phase out ozone-depleting substances.
Paris Agreement|The Paris Agreement aims to strengthen the global response to climate change.
Renewable resource|A renewable resource is replenished naturally on a human timescale when managed sustainably.
Solar energy|Solar energy is energy from sunlight that can be converted to heat or electricity.
Wind energy|Wind turbines convert some of the kinetic energy of moving air into electricity.
Hydropower|Hydropower generates electricity using the energy of moving or falling water.
Fossil fuel|Coal, petroleum, and natural gas are fossil fuels formed from ancient organic matter.
Deforestation|Deforestation is the removal of forest cover and can reduce habitat and stored carbon.
Biodiversity|Biodiversity is the variety of life at genetic, species, and ecosystem levels.
Habitat|A habitat is the natural environment in which an organism lives.
Food web|A food web links multiple feeding relationships within an ecosystem.
Biodegradable waste|Biodegradable waste can be broken down by microorganisms under suitable conditions.
Recycling|Recycling processes used materials so they can be made into new products.
Eutrophication|Excess nutrients in water can cause algal blooms and oxygen depletion, a process called eutrophication.
Acid rain|Acid rain forms when atmospheric sulfur and nitrogen compounds produce acidic precipitation.
Particulate matter|Particulate matter is a mixture of tiny airborne solid particles and liquid droplets.
Carbon sink|A carbon sink absorbs more carbon from the atmosphere than it releases over a period.
Desertification|Desertification is land degradation in dry areas caused by climatic variation and human activities.
` },
  { slug: 'energy', name: 'Energy, Electricity & Technology', rows: `
Renewable electricity|Solar, wind, and hydropower are renewable sources of electricity.
Photovoltaic cell|A photovoltaic cell converts light directly into electrical energy.
Solar thermal collector|A solar thermal collector captures sunlight as heat.
Wind turbine generator|A wind turbine uses rotating blades to drive a generator.
Electric generator|An electric generator converts mechanical energy into electrical energy by electromagnetic induction.
Electric motor|An electric motor converts electrical energy into mechanical motion.
Transformer|A transformer changes alternating-current voltage using electromagnetic induction.
Series circuit|In a series circuit, the same current passes through each component.
Parallel circuit|In a parallel circuit, each branch has the same voltage across it.
Fuse|A fuse melts and opens a circuit when current exceeds its rated limit.
Circuit breaker|A circuit breaker interrupts current when a circuit is overloaded or faulty.
Conductor|A conductor allows electric charge to move relatively easily.
Insulator|An insulator strongly resists the movement of electric charge.
Battery|A battery converts stored chemical energy into electrical energy.
Alternating current|Alternating current periodically reverses direction.
Direct current|Direct current flows in one direction through a circuit.
LED|A light-emitting diode produces light when current flows in the forward direction.
Efficiency|Efficiency is useful output energy divided by total input energy, usually expressed as a percentage.
Thermal insulation|Thermal insulation slows the transfer of heat.
Convection|Convection transfers heat through the bulk movement of a fluid.
Conduction|Conduction transfers energy through particle interactions without bulk movement of the material.
Radiation|Thermal radiation transfers energy by electromagnetic waves and needs no material medium.
Nuclear fission|Nuclear fission releases energy when a heavy atomic nucleus splits into smaller nuclei.
Nuclear fusion|Nuclear fusion releases energy when light nuclei combine.
Energy storage|Pumped-storage hydropower stores energy by pumping water to a higher reservoir.
` },
  { slug: 'information-technology', name: 'Information Technology & Computing', rows: `
CPU|The central processing unit executes instructions and coordinates many computer operations.
RAM|Random-access memory is fast, temporary working memory that is usually volatile.
ROM|Read-only memory is non-volatile memory used to retain data or instructions.
Operating system|An operating system manages computer hardware and provides services for applications.
Application software|Application software helps users perform specific tasks such as writing or calculation.
Input device|A keyboard is an input device that sends text and commands to a computer.
Output device|A monitor is an output device that presents visual information.
Bit|A bit is a binary digit whose value is 0 or 1.
Byte|A byte consists of eight bits.
Binary system|The binary number system uses the digits 0 and 1.
Database|A database is an organised collection of data that can be stored and queried.
Computer network|A computer network connects devices so they can exchange data and share resources.
Internet|The internet is a global network of interconnected computer networks.
World Wide Web|The World Wide Web is a system of linked resources accessed over the internet.
HTTP|HTTP is a protocol used to transfer web resources between clients and servers.
IP address|An IP address identifies a device or interface for communication on an internet protocol network.
Router|A router forwards data packets between networks.
Phishing|Phishing is a deceptive attempt to obtain sensitive information by impersonation.
Malware|Malware is software designed to disrupt, damage, or gain unauthorised access to systems.
Firewall|A firewall filters network traffic according to security rules.
Encryption|Encryption transforms readable information into coded form using a key.
Backup|A backup is a separate copy of data that can help restore information after loss.
Cloud computing|Cloud computing provides computing resources or services over a network on demand.
Artificial intelligence|Artificial intelligence describes computer systems performing tasks associated with capabilities such as learning or reasoning.
Spreadsheet|A spreadsheet organises data in cells arranged in rows and columns.
` },
  { slug: 'space', name: 'Space & Astronomy', rows: `
Solar system|The solar system consists of the Sun and objects gravitationally bound to it.
Sun|The Sun is a star whose energy is produced mainly by nuclear fusion in its core.
Earth's rotation|Earth's rotation on its axis produces the daily cycle of day and night.
Earth's revolution|Earth's revolution around the Sun takes about one year.
Seasons|Earth's axial tilt, as it orbits the Sun, is the main cause of the seasons.
Moon|The Moon is Earth's natural satellite.
Lunar phases|The Moon's phases result from the changing portion of its sunlit half visible from Earth.
Solar eclipse|A solar eclipse occurs when the Moon passes between Earth and the Sun.
Lunar eclipse|A lunar eclipse occurs when Earth lies between the Sun and the Moon and Earth's shadow falls on the Moon.
Gravity|Gravity is the attractive interaction between objects with mass.
Planet|A planet orbits a star and, under the standard solar-system definition, has cleared its orbital neighbourhood.
Mercury|Mercury is the closest planet to the Sun.
Venus|Venus has the hottest average surface temperature among the planets in the solar system.
Mars|Mars is often called the Red Planet because iron-rich dust gives its surface a reddish appearance.
Jupiter|Jupiter is the largest planet in the solar system.
Saturn|Saturn is especially known for its extensive ring system.
Uranus|Uranus rotates with an extreme axial tilt compared with most planets.
Neptune|Neptune is the most distant of the eight recognised planets from the Sun.
Asteroid|An asteroid is a small rocky or metallic body orbiting the Sun.
Comet|A comet contains ice and dust and can develop a coma and tail when heated near the Sun.
Galaxy|A galaxy is a gravitationally bound system of stars, gas, dust, and dark matter.
Milky Way|The Milky Way is the galaxy that contains our solar system.
Light-year|A light-year is a unit of distance equal to the distance light travels in one year.
Telescope|A telescope collects and focuses electromagnetic radiation to observe distant objects.
Artificial satellite|An artificial satellite is a human-made object placed in orbit around a celestial body.
` },
];

function makeQuestion(id: string, module: GsaQuestion['module'], topic: string, question: string, options: string[], answer: number, explanation: string): GsaQuestion {
  return { id: `css-general-science/${id}`, course: 'css-general-science', subject: 'General Science & Ability', module, topic, difficulty: 'Foundation', source: 'IlmPath original practice', year: null, question, options, answer, explanation };
}

function fourChoices<T>(correct: T, distractors: T[], position: number): { options: T[]; answer: number } {
  const options: T[] = [correct];
  for (const candidate of distractors) {
    if (options.every((option) => String(option) !== String(candidate))) options.push(candidate);
    if (options.length === 4) break;
  }
  let fallback = 1;
  while (options.length < 4) {
    const candidate = (typeof correct === 'number' ? correct + 1000 + fallback : `Alternative ${fallback}`) as T;
    if (options.every((option) => String(option) !== String(candidate))) options.push(candidate);
    fallback += 1;
  }
  const correctIndex = options.indexOf(correct);
  options.splice(correctIndex, 1);
  options.splice(position, 0, correct);
  return { options, answer: position };
}

function buildScienceQuestions(): GsaQuestion[] {
  const questions: GsaQuestion[] = [];
  for (const topic of scienceTopics) {
    const facts = topic.rows.trim().split('\n').map((line) => {
      const separator = line.indexOf('|');
      return { concept: line.slice(0, separator).trim(), fact: line.slice(separator + 1).trim() };
    });
    facts.forEach((entry, index) => {
      const otherFacts = [1, 2, 3].map((step) => facts[(index + step) % facts.length]?.fact ?? '');
      const statement = fourChoices(entry.fact, otherFacts, index % 4);
      questions.push(makeQuestion(`gsa-science-${topic.slug}-${String(index + 1).padStart(2, '0')}-a`, 'General Science', topic.name,
        `Which statement accurately describes ${entry.concept}?`, statement.options, statement.answer, entry.fact));

      const otherConcepts = [1, 2, 3].map((step) => facts[(index + step) % facts.length]?.concept ?? '');
      const identification = fourChoices(entry.concept, otherConcepts, (index + 2) % 4);
      questions.push(makeQuestion(`gsa-science-${topic.slug}-${String(index + 1).padStart(2, '0')}-b`, 'General Science', topic.name,
        `Which concept matches this description: ${entry.fact}`, identification.options, identification.answer,
        `${entry.concept}: ${entry.fact}`));
    });
  }
  const topicNames = scienceTopics.map((topic) => topic.name);
  return questions.filter((question) => {
    const topicIndex = topicNames.indexOf(question.topic);
    const topicQuestions = questions.filter((candidate) => candidate.topic === question.topic);
    const limit = topicIndex < 10 ? 46 : 40;
    return topicQuestions.indexOf(question) < limit;
  });
}

function numericQuestion(id: string, topic: string, prompt: string, correct: number, explanation: string, wrong?: number[]): GsaQuestion {
  const wrongValues = wrong ?? [correct + 3, correct > 2 ? correct - 2 : correct + 7, correct + 10];
  const position = Number(id.slice(-2)) % 4;
  const choices = fourChoices(String(correct), wrongValues.map(String), position);
  return makeQuestion(id, 'General Ability', topic, prompt, choices.options, choices.answer, explanation);
}

function textQuestion(id: string, topic: string, prompt: string, correct: string, distractors: string[], explanation: string): GsaQuestion {
  const position = Number(id.slice(-2)) % 4;
  const choices = fourChoices(correct, distractors, position);
  return makeQuestion(id, 'General Ability', topic, prompt, choices.options, choices.answer, explanation);
}

function buildAbilityQuestions(): GsaQuestion[] {
  const questions: GsaQuestion[] = [];
  const add = (topic: string, slug: string, prompt: string, answer: number, explanation: string, wrong?: number[]) => {
    const index = questions.filter((q) => q.topic === topic).length + 1;
    questions.push(numericQuestion(`gsa-ability-${slug}-${String(index).padStart(2, '0')}`, topic, prompt, answer, explanation, wrong));
  };
  const addText = (topic: string, slug: string, prompt: string, answer: string, distractors: string[], explanation: string) => {
    const index = questions.filter((q) => q.topic === topic).length + 1;
    questions.push(textQuestion(`gsa-ability-${slug}-${String(index).padStart(2, '0')}`, topic, prompt, answer, distractors, explanation));
  };

  for (let i = 0; i < 10; i += 1) {
    const base = 120 + i * 35; const p = 5 + (i % 6) * 5; const value = base * p / 100;
    add('Percentages', 'percentages', `What is ${p}% of ${base}?`, value, `${p}/100 × ${base} = ${value}.`, [value + 5, value + 10, Math.max(1, value - 5)]);
  }
  for (let i = 0; i < 10; i += 1) {
    const start = 80 + i * 25; const rise = 10 + (i % 5) * 5; const increase = start * rise / 100;
    add('Percentages', 'percentages', `A quantity rises from ${start} to ${start + increase}. What is the percentage increase?`, rise, `Increase = ${increase}; (${increase} ÷ ${start}) × 100 = ${rise}%.`, [rise + 5, Math.max(1, rise - 5), rise + 10]);
  }
  for (let i = 0; i < 10; i += 1) {
    const price = 400 + i * 60; const discount = 10 + (i % 5) * 5; const sale = price * (100 - discount) / 100;
    add('Percentages', 'percentages', `An item priced at Rs ${price} is discounted by ${discount}%. What is its sale price?`, sale, `Discount = Rs ${price} × ${discount}% = Rs ${price - sale}; sale price = Rs ${sale}.`, [sale + 20, sale - 20, price]);
  }
  for (let i = 0; i < 10; i += 1) {
    const original = 500 + i * 100; const paid = original * (70 + (i % 4) * 5) / 100; const paidPercent = 70 + (i % 4) * 5;
    add('Percentages', 'percentages', `After a ${100 - paidPercent}% discount, a customer pays Rs ${paid}. What was the original price?`, original, `Rs ${paid} is ${paidPercent}% of the original; ${paid} ÷ ${paidPercent / 100} = Rs ${original}.`, [original - 50, original + 50, paid * 2]);
  }
  for (let i = 0; i < 10; i += 1) {
    const base = 200 + i * 40; const change = 10 + (i % 5) * 5; const final = base * (100 + change) / 100;
    add('Percentages', 'percentages', `A value of ${base} increases by ${change}%. What is the new value?`, final, `${base} × (1 + ${change}/100) = ${final}.`, [final - 10, final + 10, base + change]);
  }

  for (let i = 0; i < 10; i += 1) {
    const a = 2 + i % 5; const b = 3 + i % 4; const unit = 12 + i * 3; const total = (a + b) * unit; const share = a * unit;
    const smallerShare = Math.min(a, b) * unit;
    add('Ratio & Proportion', 'ratio', `Rs ${total} is divided in the ratio ${a}:${b}. How much is the smaller share?`, smallerShare, `Total parts = ${a + b}; one part = Rs ${unit}; smaller share = Rs ${Math.min(a, b)} × ${unit} = Rs ${smallerShare}.`, [smallerShare + unit, smallerShare - unit, total - smallerShare]);
  }
  for (let i = 0; i < 10; i += 1) {
    const a = 3 + i; const b = 5 + i * 2; const factor = 2 + i % 4;
    addText('Ratio & Proportion', 'ratio', `Which ratio is equivalent to ${a}:${b}?`, `${a * factor}:${b * factor}`, [`${a + factor}:${b + factor}`, `${a * factor}:${b}`, `${a}:${b * factor}`], `Multiplying both terms of ${a}:${b} by ${factor} gives ${a * factor}:${b * factor}.`);
  }
  for (let i = 0; i < 10; i += 1) {
    const items = 4 + i; const cost = 15 + i * 5; const wanted = items * 3;
    add('Ratio & Proportion', 'ratio', `${items} identical notebooks cost Rs ${items * cost}. At the same rate, what do ${wanted} notebooks cost?`, wanted * cost, `Unit cost = Rs ${cost}; ${wanted} × ${cost} = Rs ${wanted * cost}.`, [wanted * cost + cost, wanted * cost - cost, items * cost]);
  }
  for (let i = 0; i < 10; i += 1) {
    const flour = 2 + i; const factor = 2 + i % 4; const cups = flour * factor;
    add('Ratio & Proportion', 'ratio', `A recipe uses ${flour} cups of flour for one batch. How many cups are needed for ${factor} batches?`, cups, `${flour} × ${factor} = ${cups} cups.`, [cups + flour, cups - 1, factor + flour]);
  }
  for (let i = 0; i < 10; i += 1) {
    const mapCm = 2 + i; const scaleKm = 3 + (i % 6); const cm = mapCm * 4;
    add('Ratio & Proportion', 'ratio', `On a map, ${mapCm} cm represents ${scaleKm} km. What real distance does ${cm} cm represent?`, scaleKm * 4, `${cm} cm is four times ${mapCm} cm, so the real distance is ${scaleKm} × 4 = ${scaleKm * 4} km.`, [scaleKm * 3, scaleKm * 5, cm]);
  }

  for (let i = 0; i < 10; i += 1) {
    const cost = 500 + i * 75; const rate = 10 + (i % 5) * 5; const profit = cost * rate / 100;
    add('Profit, Loss & Discount', 'profit-loss', `An item bought for Rs ${cost} is sold for Rs ${cost + profit}. What is the profit percentage?`, rate, `Profit = Rs ${profit}; (${profit} ÷ ${cost}) × 100 = ${rate}%.`, [rate + 5, Math.max(1, rate - 5), rate * 2]);
  }
  for (let i = 0; i < 10; i += 1) {
    const cost = 600 + i * 80; const rate = 5 + (i % 5) * 5; const loss = cost * rate / 100;
    add('Profit, Loss & Discount', 'profit-loss', `An item bought for Rs ${cost} is sold at a loss of Rs ${loss}. What is the loss percentage?`, rate, `Loss percentage = (${loss} ÷ ${cost}) × 100 = ${rate}%.`, [rate + 5, Math.max(1, rate - 5), rate + 15]);
  }
  for (let i = 0; i < 10; i += 1) {
    const cost = 400 + i * 90; const rate = 10 + (i % 6) * 5; const selling = cost * (100 + rate) / 100;
    add('Profit, Loss & Discount', 'profit-loss', `What selling price gives a ${rate}% profit on a cost price of Rs ${cost}?`, selling, `Selling price = Rs ${cost} × (1 + ${rate}/100) = Rs ${selling}.`, [selling + 20, selling - 20, cost + rate]);
  }
  for (let i = 0; i < 10; i += 1) {
    const marked = 800 + i * 100; const rate = 10 + (i % 5) * 5; const sale = marked * (100 - rate) / 100;
    add('Profit, Loss & Discount', 'profit-loss', `A shop gives ${rate}% off a marked price of Rs ${marked}. What is the sale price?`, sale, `Sale price = Rs ${marked} × (1 − ${rate}/100) = Rs ${sale}.`, [sale + 25, sale - 25, marked]);
  }
  for (let i = 0; i < 10; i += 1) {
    const principal = 1000 + i * 500; const rate = 4 + i % 7; const years = 2 + i % 4; const interest = principal * rate * years / 100;
    add('Profit, Loss & Discount', 'profit-loss', `Find the simple interest on Rs ${principal} at ${rate}% per year for ${years} years.`, interest, `Simple interest = P × R × T ÷ 100 = ${principal} × ${rate} × ${years} ÷ 100 = Rs ${interest}.`, [interest + rate * 10, interest - rate * 10, principal * rate / 100]);
  }

  for (let i = 0; i < 10; i += 1) {
    const a = 10 + i * 2; const b = 14 + i * 2; const c = 18 + i * 2; const mean = (a + b + c) / 3;
    add('Arithmetic & Averages', 'arithmetic', `What is the mean of ${a}, ${b}, and ${c}?`, mean, `Mean = (${a} + ${b} + ${c}) ÷ 3 = ${mean}.`, [mean + 2, mean - 2, mean + 4]);
  }
  for (let i = 0; i < 10; i += 1) {
    const count = 4 + i; const mean = 12 + i * 3; const sum = count * mean;
    add('Arithmetic & Averages', 'arithmetic', `The average of ${count} numbers is ${mean}. What is their total?`, sum, `Total = average × count = ${mean} × ${count} = ${sum}.`, [sum + mean, sum - count, mean + count]);
  }
  for (let i = 0; i < 10; i += 1) {
    const principal = 2000 + i * 500; const rate = 2 + i % 6; const years = 3 + i % 5; const amount = principal + principal * rate * years / 100;
    add('Arithmetic & Averages', 'arithmetic', `What amount results from investing Rs ${principal} at ${rate}% simple interest for ${years} years?`, amount, `Interest = ${principal} × ${rate} × ${years} ÷ 100; amount = principal + interest = Rs ${amount}.`, [amount + 100, amount - 100, principal + rate * years]);
  }
  for (let i = 0; i < 10; i += 1) {
    const metres = 250 + i * 125;
    add('Arithmetic & Averages', 'arithmetic', `How many centimetres are there in ${metres} metres?`, metres * 100, `One metre equals 100 centimetres; ${metres} × 100 = ${metres * 100} cm.`, [metres * 10, metres * 1000, metres + 100]);
  }
  for (let i = 0; i < 10; i += 1) {
    const denominator = 3 + i % 7; const numerator = 1 + i % (denominator - 1); const amount = denominator * (10 + i * 5);
    add('Arithmetic & Averages', 'arithmetic', `What is ${numerator}/${denominator} of ${amount}?`, numerator * amount / denominator, `${amount} ÷ ${denominator} × ${numerator} = ${numerator * amount / denominator}.`, [amount / denominator, amount * numerator, amount - numerator]);
  }

  for (let i = 0; i < 10; i += 1) {
    const a = 2 + i % 6; const x = 3 + i * 2; const b = 4 + i; const c = a * x + b;
    add('Algebra & Equations', 'algebra', `Solve ${a}x + ${b} = ${c}.`, x, `${a}x = ${c} − ${b} = ${a * x}, so x = ${x}.`, [x + 1, x - 1, x + 2]);
  }
  for (let i = 0; i < 10; i += 1) {
    const a = 3 + i; const x = 4 + i; const b = 2 + i % 5; const c = a * x - b;
    add('Algebra & Equations', 'algebra', `Solve ${a}x − ${b} = ${c}.`, x, `${a}x = ${c} + ${b} = ${a * x}; x = ${x}.`, [x + 2, x - 2, x + 1]);
  }
  for (let i = 0; i < 10; i += 1) {
    const x = 2 + i; const a = 2 + i % 5; const b = 3 + i % 4; const value = a * x + b;
    add('Algebra & Equations', 'algebra', `Evaluate ${a}x + ${b} when x = ${x}.`, value, `${a}(${x}) + ${b} = ${value}.`, [value + 2, value - 2, a + b + x]);
  }
  for (let i = 0; i < 10; i += 1) {
    const first = 3 + i; const difference = 2 + i % 5; const term = first + difference * 7;
    add('Algebra & Equations', 'algebra', `An arithmetic sequence begins ${first}, ${first + difference}, ${first + 2 * difference}, … What is its eighth term?`, term, `The common difference is ${difference}; eighth term = ${first} + 7(${difference}) = ${term}.`, [term + difference, term - difference, first + 8 * difference]);
  }
  for (let i = 0; i < 10; i += 1) {
    const x = 3 + i; const y = 2 + i % 6; const sum = x + y; const diff = x - y;
    add('Algebra & Equations', 'algebra', `Two numbers have sum ${sum} and difference ${diff}. What is the larger number?`, x, `Adding the equations gives 2 × larger = ${sum + diff}; the larger number is ${x}.`, [y, sum, x + 1]);
  }

  for (let i = 0; i < 10; i += 1) {
    const length = 8 + i * 2; const width = 3 + i; const area = length * width;
    add('Geometry & Measurement', 'geometry', `Find the area of a rectangle ${length} cm long and ${width} cm wide.`, area, `Area = length × width = ${length} × ${width} = ${area} cm².`, [2 * (length + width), area + length, area - width]);
  }
  for (let i = 0; i < 10; i += 1) {
    const length = 10 + i * 2; const width = 4 + i; const perimeter = 2 * (length + width);
    add('Geometry & Measurement', 'geometry', `What is the perimeter of a rectangle ${length} cm by ${width} cm?`, perimeter, `Perimeter = 2(${length} + ${width}) = ${perimeter} cm.`, [length * width, perimeter + 2, perimeter - 4]);
  }
  for (let i = 0; i < 10; i += 1) {
    const base = 10 + i * 2; const height = 6 + i * 2; const area = base * height / 2;
    add('Geometry & Measurement', 'geometry', `A triangle has base ${base} cm and height ${height} cm. What is its area?`, area, `Triangle area = ½ × base × height = ½ × ${base} × ${height} = ${area} cm².`, [base * height, area + base, area - height]);
  }
  for (let i = 0; i < 10; i += 1) {
    const angle = 30 + i * 5; const other = 55 + (i % 5) * 5; const missing = 180 - angle - other;
    add('Geometry & Measurement', 'geometry', `Two angles of a triangle are ${angle}° and ${other}°. Find the third angle.`, missing, `Angles in a triangle total 180°; 180 − ${angle} − ${other} = ${missing}°.`, [missing + 10, missing - 10, 180 - angle]);
  }
  for (let i = 0; i < 10; i += 1) {
    const side = 3 + i; const volume = side ** 3;
    add('Geometry & Measurement', 'geometry', `What is the volume of a cube with side ${side} cm?`, volume, `Cube volume = side³ = ${side}³ = ${volume} cm³.`, [6 * side * side, volume + side, volume - side]);
  }

  for (let i = 0; i < 10; i += 1) {
    const values = [10 + i, 14 + i, 18 + i, 22 + i]; const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
    add('Data & Probability', 'data', `Find the mean of ${values.join(', ')}.`, mean, `The total is ${values.reduce((sum, value) => sum + value, 0)}; divide by 4 to get ${mean}.`, [mean + 2, mean - 2, mean + 4]);
  }
  for (let i = 0; i < 10; i += 1) {
    const values = [3 + i, 7 + i, 11 + i, 15 + i, 19 + i].sort((a, b) => a - b); const median = values[Math.floor(values.length / 2)] ?? 0;
    const largestValue = values[values.length - 1] ?? 0;
    add('Data & Probability', 'data', `What is the median of ${values.join(', ')}?`, median, `The five values are ordered; the middle (third) value is ${median}.`, [median - 2, median + 2, largestValue]);
  }
  for (let i = 0; i < 10; i += 1) {
    const mode = 2 + i; const values = [mode, mode + 1, mode, mode + 2, mode, mode + 3];
    add('Data & Probability', 'data', `Find the mode of ${values.join(', ')}.`, mode, `${mode} occurs three times, more often than any other value.`, [mode + 1, mode + 2, mode + 3]);
  }
  for (let i = 0; i < 10; i += 1) {
    const low = 2 + i; const high = 15 + i * 2; const range = high - low;
    add('Data & Probability', 'data', `A data set has minimum ${low} and maximum ${high}. What is its range?`, range, `Range = maximum − minimum = ${high} − ${low} = ${range}.`, [high, range + low, range - 1]);
  }
  for (let i = 0; i < 10; i += 1) {
    const red = 2 + i; const blue = 3 + i; const total = red + blue; const probability = `${red}/${total}`;
    addText('Data & Probability', 'data', `A bag contains ${red} red and ${blue} blue counters. What is the probability of choosing a red counter?`, probability,
      [`${blue}/${total}`, `${red}/${blue}`, `${total}/${red}`], `Favourable outcomes ÷ total outcomes = ${red}/${total}.`);
  }

  for (let i = 0; i < 10; i += 1) {
    const speed = 30 + i * 10; const time = 2 + i % 5; const distance = speed * time;
    add('Speed, Time & Work', 'speed-work', `A vehicle travels at ${speed} km/h for ${time} hours. How far does it travel?`, distance, `Distance = speed × time = ${speed} × ${time} = ${distance} km.`, [distance + speed, distance - speed, speed + time]);
  }
  for (let i = 0; i < 10; i += 1) {
    const distance = 120 + i * 30; const speed = 30 + i * 5; const time = distance / speed;
    add('Speed, Time & Work', 'speed-work', `How long does it take to travel ${distance} km at ${speed} km/h?`, time, `Time = distance ÷ speed = ${distance} ÷ ${speed} = ${time} hours.`, [time + 1, time + 2, distance / (speed + 10)]);
  }
  for (let i = 0; i < 10; i += 1) {
    const speed = 36 + i * 9; const metresPerSecond = speed * 5 / 18;
    add('Speed, Time & Work', 'speed-work', `Convert ${speed} km/h to metres per second.`, metresPerSecond, `Multiply by 5/18: ${speed} × 5/18 = ${metresPerSecond} m/s.`, [speed / 3.6 + 1, speed / 5, speed / 2]);
  }
  for (let i = 0; i < 10; i += 1) {
    const rate = 4 + i; const days = 6 + i; const work = rate * days;
    add('Speed, Time & Work', 'speed-work', `${rate} workers finish a task in ${days} days. At the same rate, how many worker-days does the task require?`, work, `Total work = ${rate} × ${days} = ${work} worker-days.`, [work + rate, work - days, rate + days]);
  }
  for (let i = 0; i < 10; i += 1) {
    const hours = i + 1; const minutes = hours * 60;
    add('Speed, Time & Work', 'speed-work', `Convert ${hours} hours to minutes.`, minutes, `One hour is 60 minutes; ${hours} × 60 = ${minutes} minutes.`, [minutes + 30, minutes - 30, hours * 100]);
  }

  for (let i = 0; i < 10; i += 1) {
    const first = 2 + i; const step = 3 + i % 5; const next = first + step * 4;
    add('Number Series & Patterns', 'patterns', `Find the next term: ${first}, ${first + step}, ${first + 2 * step}, ${first + 3 * step}, …`, next, `The sequence increases by ${step} each time; next term = ${first + 3 * step} + ${step} = ${next}.`, [next + step, next - step, next + 1]);
  }
  for (let i = 0; i < 10; i += 1) {
    const first = 2 + i % 4; const multiplier = 2 + i % 3; const terms = [first, first * multiplier, first * multiplier ** 2]; const third = terms[2] ?? first; const next = first * multiplier ** 3;
    add('Number Series & Patterns', 'patterns', `Find the next term: ${terms.join(', ')}, …`, next, `Each term is multiplied by ${multiplier}; ${third} × ${multiplier} = ${next}.`, [next + multiplier, next - multiplier, third + multiplier]);
  }
  for (let i = 0; i < 10; i += 1) {
    const n = 4 + i; const next = (n + 1) ** 2;
    add('Number Series & Patterns', 'patterns', `Find the next square number after ${n ** 2}.`, next, `${n ** 2} = ${n}²; the next square is ${n + 1}² = ${next}.`, [next + 1, next - 1, n ** 2 + 2]);
  }
  for (let i = 0; i < 10; i += 1) {
    const start = 2 + i; const next = start + 4;
    addText('Number Series & Patterns', 'patterns', `In the alphabet sequence, what letter comes four places after ${String.fromCharCode(64 + start)}?`, String.fromCharCode(64 + next),
      [String.fromCharCode(64 + next - 2), String.fromCharCode(64 + next + 1), String.fromCharCode(64 + start + 1)], `Counting four letters forward from ${String.fromCharCode(64 + start)} gives ${String.fromCharCode(64 + next)}.`);
  }
  for (let i = 0; i < 10; i += 1) {
    const prime = [11, 13, 17, 19, 23, 29, 31, 37, 41, 43][i] ?? 11;
    const candidates = [prime, prime * 2, prime * 3, prime + 1].sort((a, b) => a - b);
    addText('Number Series & Patterns', 'patterns', `Which of these numbers is prime: ${candidates.join(', ')}?`, String(prime),
      candidates.filter((candidate) => candidate !== prime).map(String), `${prime} is prime: its only positive divisors are 1 and itself.`);
  }

  for (let i = 0; i < 10; i += 1) {
    const directions = ['North', 'East', 'South', 'West'];
    const initial = directions[i % directions.length] ?? 'North';
    const turnCount = (i % 3) + 1;
    const turn = i % 2 === 0 ? 'right' : 'left';
    const initialIndex = directions.indexOf(initial);
    const finalIndex = ((initialIndex + turnCount * (turn === 'right' ? 1 : 3)) % 4 + 4) % 4;
    const final = directions[finalIndex] ?? 'East';
    addText('Analytical Reasoning', 'reasoning', `A person faces ${initial.toLowerCase()} and turns ${turn} ${turnCount} ${turnCount === 1 ? 'time' : 'times'}. Which direction are they facing now?`, final,
      directions.filter((direction) => direction !== final), `Each ${turn} turn rotates 90°; after ${turnCount} turn${turnCount === 1 ? '' : 's'} from ${initial.toLowerCase()}, the person faces ${final.toLowerCase()}.`);
  }
  for (let i = 0; i < 10; i += 1) {
    const relations = [
      ['A', 'B', 'C'], ['D', 'E', 'F'], ['G', 'H', 'I'], ['J', 'K', 'L'], ['M', 'N', 'O'],
      ['P', 'Q', 'R'], ['S', 'T', 'U'], ['V', 'W', 'X'], ['Y', 'Z', 'A'], ['B', 'C', 'D'],
    ] as const;
    const [first, second, third] = relations[i] ?? ['A', 'B', 'C'];
    addText('Analytical Reasoning', 'reasoning', `${first} is before ${second}, and ${second} is before ${third} in a queue. Who must be first among these three?`, first,
      [second, third, 'Cannot be determined'], `Because ${first} is before ${second}, who is before ${third}, ${first} must be first among the three.`);
  }
  for (let i = 0; i < 10; i += 1) {
    const n = 3 + i;
    addText('Analytical Reasoning', 'reasoning', `In a code, each letter is replaced by its position in the alphabet. What is the code for letter ${String.fromCharCode(64 + n)}?`, String(n),
      [String(n + 1), String(n - 1), String(n + 2)], `${String.fromCharCode(64 + n)} is the ${n}${n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'} letter, so its code is ${n}.`);
  }
  for (let i = 0; i < 10; i += 1) {
    const distance = 3 + i; const farther = distance + 4;
    addText('Analytical Reasoning', 'reasoning', `A person walks ${distance} km east and then ${farther - distance} km west. Where are they relative to the starting point?`, `${farther - distance < distance ? 'East' : 'West'} by ${Math.abs(distance - (farther - distance))} km`,
      [`East by ${distance + farther - distance} km`, `West by ${distance} km`, 'At the starting point'],
      `The eastward and westward distances oppose each other; the net displacement is ${Math.abs(distance - (farther - distance))} km ${farther - distance < distance ? 'east' : 'west'}.`);
  }
  for (let i = 0; i < 10; i += 1) {
    const people = 4 + i; const rank = 2 + i % (people - 1);
    addText('Analytical Reasoning', 'reasoning', `In a line of ${people} people, Sara is ${rank}${rank === 2 ? 'nd' : rank === 3 ? 'rd' : 'th'} from the front. What is her position from the back?`, String(people - rank + 1),
      [String(people - rank), String(people - rank + 2), String(rank)], `Position from back = ${people} − ${rank} + 1 = ${people - rank + 1}.`);
  }

  return questions;
}

export const cssGsaQuestions = [...buildScienceQuestions(), ...buildAbilityQuestions()];
export const cssGsaQuestionCounts = {
  'General Science': cssGsaQuestions.filter((question) => question.module === 'General Science').length,
  'General Ability': cssGsaQuestions.filter((question) => question.module === 'General Ability').length,
} as const;