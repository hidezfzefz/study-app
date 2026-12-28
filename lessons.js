window.STUDY_LESSONS = window.STUDY_LESSONS || [];
window.STUDY_LESSONS.push(
{
  id: 'adc-alimenter',
  unit: 'adc',
  subject: 'ADC',
  title: 'Alimenter: from 230 V to a clean DC voltage',
  purpose: [
    'Turn the mains AC voltage into a steady low DC voltage for a circuit.',
    'This chain has four blocks: transformer, rectifier, filter, regulator.'
  ],
  steps: [
    {
      h: '1. Lower the voltage with a transformer (transformateur)',
      p: [
        'The mains gives 230 V AC, 50 Hz. The circuit needs a few volts DC. A transformer has a primary coil (bobine primaire) and a secondary coil. The changing current in the primary creates a changing voltage in the secondary.',
        'The RMS voltages follow the turns ratio (rapport de spires): U2/U1 = N2/N1 = m. Here U1 and U2 are RMS values (valeur efficace). The transformer also separates the circuit from the mains, which is safer.'
      ]
    },
    {
      h: '2. Make the voltage one-way with a rectifier (redresseur)',
      p: [
        'The secondary voltage goes above and below zero. A diode (diode) lets current pass one way only. The rectifier uses one or more diodes to keep only the positive waves.',
        'Simple half-wave rectifier (redressement simple alternance): one diode. It keeps one wave out of two. The output is zero during the other half-period.',
        'Full-wave rectifier (redressement double alternance): four diodes in a bridge (pont de Graetz), or two diodes with a centre-tapped transformer. It turns the negative waves into positive ones. The output pulses twice per mains period, so the ripple is at 2f = 100 Hz.'
      ]
    },
    {
      h: '3. Smooth the pulses with a capacitor filter (filtrage par condensateur)',
      p: [
        'A capacitor (condensateur) C is placed in parallel with the load. It charges near the top of each pulse, then it discharges slowly into the load between pulses.',
        'The output is now a DC voltage with a small ripple (ondulation). A larger C or a higher frequency f gives less ripple. A larger load current I gives more ripple. The capacitor removes most of the AC variation, but it does not make the voltage perfectly flat.'
      ]
    },
    {
      h: '4. Fix the voltage with a regulator (régulateur)',
      p: [
        'The 78xx family gives a fixed positive voltage: 7805 gives +5 V, 7809 gives +9 V, 7812 gives +12 V. The last two digits are the output voltage in volts.',
        'The input must stay above the output plus about 2 V (dropout). For a 7805, the input must be at least about 7 V at all times, including the lowest point of the ripple. The 78xx needs small capacitors on its input and output for stability.'
      ]
    },
    {
      h: '5. Read the chain in order',
      p: [
        'Transformer (AC to lower AC) → rectifier (AC to pulsing DC) → filter (pulsing DC to DC with ripple) → regulator (DC with ripple to steady DC).',
        'In the exam, always check the minimum voltage at the filter output before the regulator. If it is too low, the 7805 output falls and the 5 V is not clean.'
      ]
    }
  ],
  formulas: [
    { expr: 'U2/U1 = N2/N1 = m', legend: 'U1 = RMS primary voltage (V); U2 = RMS secondary voltage (V); N1 = primary turns; N2 = secondary turns; m = turns ratio (no unit).' },
    { expr: '⟨u⟩ = U2·√2/π ≈ 0.45·U2', legend: '⟨u⟩ = average output voltage after a simple half-wave rectifier (V); U2 = RMS secondary voltage (V).' },
    { expr: '⟨u⟩ = 2·U2·√2/π ≈ 0.90·U2', legend: '⟨u⟩ = average output voltage after a full-wave rectifier (V); U2 = RMS secondary voltage (V).' },
    { expr: 'Umax = U2·√2', legend: 'Umax = peak secondary voltage (V), before the diode voltage drops; U2 = RMS secondary voltage (V).' },
    { expr: 'ΔU = I/(2·f·C)', legend: 'ΔU = peak-to-peak ripple for a full-wave rectifier (V); I = load current (A); f = mains frequency (Hz); C = filter capacitance (F). For half-wave, use I/(f·C).' },
    { expr: 'Umin ≈ Umax − ΔU', legend: 'Umin = lowest filter voltage (V); Umax = peak voltage (V); ΔU = ripple (V). The regulator needs Umin ≥ Uout + 2 V.' }
  ],
  example: {
    title: 'Worked example: 12 V supply for a 5 V circuit',
    problem: [
      'A transformer secondary gives U2 = 12 V RMS at f = 50 Hz. A bridge rectifier and a capacitor C = 1000 µF feed a load with I = 0.25 A. The diodes are ideal. Find the peak voltage, the ripple, the minimum voltage, and say if a 7805 can work.'
    ],
    steps: [
      'Peak voltage: Umax = U2·√2 = 12 × 1.414 ≈ 16.97 V.',
      'Ripple with full-wave rectification: ΔU = I/(2·f·C) = 0.25/(2 × 50 × 1000×10⁻⁶) = 0.25/0.1 = 2.5 V.',
      'Minimum voltage: Umin ≈ Umax − ΔU = 16.97 − 2.5 ≈ 14.5 V.',
      'A 7805 needs about 7 V at its input. Here 14.5 V > 7 V, so the 7805 can give a clean +5 V. It will get warm because it drops about 9.5 V; a small heatsink may be needed.'
    ]
  },
  exam: 'What the exam asks: draw or complete the four blocks, give the average voltage (0.45·U2 or 0.90·U2), compute the ripple and Umin, and check that the regulator input is high enough.',
  quiz: [
    {
      type: 'mcq',
      q: 'Which block changes the AC voltage from 230 V to about 12 V?',
      options: ['The rectifier (redresseur)', 'The transformer (transformateur)', 'The filter capacitor (condensateur)', 'The regulator (régulateur)'],
      correct: 1,
      explain: 'The transformer lowers the AC voltage with its turns ratio U2/U1 = N2/N1. The rectifier then changes AC to one-way voltage. The capacitor smooths it, and the regulator fixes its value.'
    },
    {
      type: 'mcq',
      q: 'A 7805 regulator needs about 7 V at its input. Which condition is correct?',
      options: ['The average filter voltage is enough, even if the ripple goes below 7 V', 'The lowest filter voltage, Umin, must stay above 7 V', 'The peak voltage must be below 7 V', 'The ripple must be larger than 5 V'],
      correct: 1,
      explain: 'The regulator must have enough voltage at every instant. During the dip of the ripple, the input is at Umin. If Umin falls below about 7 V, the 7805 cannot keep a clean 5 V output. So check Umin = Umax − ΔU ≥ 7 V.'
    },
    {
      type: 'calc',
      q: 'A transformer gives U2 = 10 V RMS. A full-wave bridge rectifier is used without a capacitor. Ignore the diode drops. What is the average output voltage in volts?',
      answer: 9.0,
      unit: 'V',
      tolerance: 0.1,
      explain: 'For a full-wave rectifier, ⟨u⟩ = 2·U2·√2/π ≈ 0.90 × 10 = 9.0 V. This is the average of the rectified pulses before filtering. A capacitor would charge the output close to the peak (about 14.1 V) and reduce the ripple. Always use the RMS U2 in this formula, not the peak.'
    }
  ],
  cards: [
    { q: 'What are the four blocks of a DC power supply, in order?', a: 'Transformer (transformateur) → rectifier (redresseur) → filter capacitor (condensateur) → regulator (régulateur).' },
    { q: 'What is the average output voltage of a full-wave rectifier with RMS secondary voltage U2?', a: '⟨u⟩ = 2·U2·√2/π ≈ 0.90·U2. For a half-wave rectifier it is U2·√2/π ≈ 0.45·U2.' },
    { q: 'Give the full-wave ripple formula and say what each letter means.', a: 'ΔU = I/(2·f·C). I = load current (A), f = mains frequency (Hz), C = capacitance (F), ΔU = ripple (V). For half-wave it is I/(f·C).' },
    { q: 'What does 7812 mean, and what input does it need?', a: '7812 is a fixed +12 V regulator. Its input must stay at least about 2 V above 12 V, so Umin ≥ 14 V.' },
    { q: 'Why do we check Umin and not only the average voltage before a 7805?', a: 'The regulator needs enough voltage at every instant. Umin = Umax − ΔU is the lowest point of the ripple. If Umin is below about 7 V, the 5 V output is no longer clean.' }
  ]
},
{
  id: 'adc-distribuer',
  unit: 'adc',
  subject: 'ADC',
  title: 'Distribuer: protect and switch electrical power',
  purpose: [
    'Send electrical power to a machine safely, and protect people and wires.',
    'The power circuit (circuit de puissance) carries the motor current; the control circuit (circuit de commande) decides when it runs.'
  ],
  steps: [
    {
      h: '1. Know the two circuits',
      p: [
        'The power circuit (circuit de puissance) connects the supply, the protection devices, the contactor contacts (contacts de puissance), and the load (moteur, résistance, lampe). It carries the full current.',
        'The control circuit (circuit de commande) uses low-current buttons, relays, and contactor coils (bobines). It tells the power circuit when to close or open. The two circuits are drawn side by side, with the same reference names (KM1, Q1, etc.).'
      ]
    },
    {
      h: '2. Isolate with a disconnector (sectionneur)',
      p: [
        'A disconnector (sectionneur) is a manual switch that isolates the circuit from the supply for maintenance. It is not made to break a load current. It has no arc-quenching ability like a breaker. It may carry a fuse (fusible) for short-circuit protection, and it is often lockable (cadenassable).'
      ]
    },
    {
      h: '3. Protect with a fuse or breaker (disjoncteur)',
      p: [
        'A fuse (fusible) melts when the current is too high. It protects against short circuits (court-circuit). One fuse can blow and leave a single-phase supply, so a three-phase circuit often uses a breaker or three fuses.',
        'A magnetic circuit breaker (disjoncteur magnétique) trips very fast on a short circuit. A thermal-magnetic breaker (disjoncteur magnéto-thermique) also trips on a slow overload (surcharge). The disconnector + fuse or breaker at the start of the power circuit protects the cables.'
      ]
    },
    {
      h: '4. Switch the load with a contactor (contacteur)',
      p: [
        'A contactor (contacteur) is an electromagnetic switch. Its coil (bobine) is in the control circuit. When the coil is energized, the contacts close. The power contacts (contacts de puissance) carry the motor current; the auxiliary contact (contact auxiliaire) can hold the coil on in a self-holding circuit (auto-maintien).',
        'A contactor can be controlled from far away, with small buttons. It is made for frequent start and stop. A reversing contactor (contacteur inverseur) has two contactors with an electrical interlock (verrouillage électrique) so they cannot close together.'
      ]
    },
    {
      h: '5. Protect the motor with a thermal relay (relais thermique)',
      p: [
        'A thermal relay (relais thermique) has a heater (bilame) for each phase. A slow overload heats it and opens a small contact in the control circuit. That contact stops the coil and the motor.',
        'Set the relay current (calibrage) near the motor rated current (courant nominal). A thermal relay does not protect against short circuits; the breaker or fuses do. The usual order in the power circuit is: disconnector/breaker → contactor → thermal relay → motor.'
      ]
    },
    {
      h: '6. Read a control circuit step by step',
      p: [
        'Simple start: a stop button (NC, normally closed) in series with a start button (NO, normally open) and the contactor coil. Press start → the coil is energized → the power contacts close → the motor runs. Press stop → the circuit opens → the coil drops → the motor stops.',
        'If power fails, the coil drops. When power returns, the motor does not restart by itself unless the start button is pressed (or unless a self-holding contact keeps it on). This is important for safety.'
      ]
    }
  ],
  formulas: [
    { expr: 'P = √3·U·I·cos φ', legend: 'P = active power of a balanced three-phase load (W); U = RMS line-to-line voltage (V); I = RMS line current (A); cos φ = power factor (no unit).' },
    { expr: 'P = U·I·cos φ', legend: 'P = active power of a single-phase load (W); U = RMS voltage (V); I = RMS current (A); cos φ = power factor.' },
    { expr: 'S = √3·U·I', legend: 'S = apparent power of a balanced three-phase load (VA); U = line-to-line voltage (V); I = line current (A).' },
    { expr: 'I = P/(√3·U·cos φ)', legend: 'I = line current (A); P = active power (W); U = line-to-line voltage (V); cos φ = power factor. Use this to choose the breaker and the thermal relay setting.' }
  ],
  example: {
    title: 'Worked example: choose the protection for a motor',
    problem: [
      'A balanced three-phase motor works on a 400 V network. It draws I = 8 A with cos φ = 0.85. Find the active power. Which devices protect the circuit, and in what order?'
    ],
    steps: [
      'Active power: P = √3 × U × I × cos φ = 1.732 × 400 × 8 × 0.85 ≈ 4711 W ≈ 4.71 kW.',
      'Power circuit, from the supply to the motor: disconnector (sectionneur) with fuses or a magnetic-thermal breaker (disjoncteur) → contactor (contacteur) → thermal relay (relais thermique) → motor.',
      'The breaker or fuses protect against short circuits. The thermal relay is set near the rated current, 8 A, and protects the motor against a slow overload.',
      'The control circuit has a stop button (NC), a start button (NO), and the contactor coil. An auxiliary contact in parallel with the start button gives self-holding (auto-maintien).'
    ]
  },
  exam: 'What the exam asks: name the role of each device, complete a power or control circuit, explain why a thermal relay and a breaker are both used, and compute the current from P = √3·U·I·cos φ.',
  quiz: [
    {
      type: 'mcq',
      q: 'Which device protects the motor against a slow overload (surcharge)?',
      options: ['The disconnector (sectionneur)', 'The thermal relay (relais thermique)', 'The start button (bouton marche)', 'The auxiliary contact (contact auxiliaire)'],
      correct: 1,
      explain: 'The thermal relay heats slowly when the current is above its setting. Its contact opens the control circuit and stops the motor. The disconnector isolates for maintenance, and the breaker or fuses act fast on a short circuit. The buttons and auxiliary contacts only control the sequence.'
    },
    {
      type: 'mcq',
      q: 'What is the role of the power contacts of a contactor (contacts de puissance)?',
      options: ['They carry the motor current when the coil is energized', 'They measure the motor temperature', 'They protect against short circuits by melting', 'They keep the circuit isolated for maintenance'],
      correct: 0,
      explain: 'The coil is in the control circuit. When it is energized, the contactor closes its power contacts and the motor current flows. Melting protection is the fuse, and isolation is the disconnector.'
    },
    {
      type: 'calc',
      q: 'A balanced three-phase motor on U = 400 V draws I = 10 A with cos φ = 0.8. What is its active power in kilowatts?',
      answer: 5.54,
      unit: 'kW',
      tolerance: 0.05,
      explain: 'P = √3·U·I·cos φ = 1.732 × 400 × 10 × 0.8 = 5542.6 W ≈ 5.54 kW. Use the line-to-line voltage with √3. If the formula gives watts, divide by 1000 to get kilowatts.'
    }
  ],
  cards: [
    { q: 'What is the difference between the power circuit and the control circuit?', a: 'The power circuit (circuit de puissance) carries the full load current from the supply through the contactor contacts and thermal relay to the motor. The control circuit (circuit de commande) uses buttons and the contactor coil at low current to decide when the power circuit closes.' },
    { q: 'Give the role of: disconnector, breaker, contactor, thermal relay.', a: 'Disconnector (sectionneur): isolates the circuit for maintenance. Breaker (disjoncteur): protects against short circuits and overloads. Contactor (contacteur): switches the load when its coil is energized. Thermal relay (relais thermique): protects the motor against slow overloads.' },
    { q: 'In what order are the devices placed in a classic power circuit?', a: 'Supply → disconnector with fuses or breaker → contactor → thermal relay → motor.' },
    { q: 'Give the active power formula for a balanced three-phase load.', a: 'P = √3·U·I·cos φ. U is the line-to-line RMS voltage (V), I is the line current (A), cos φ is the power factor, and P is in watts.' },
    { q: 'Why does a stop button use a normally closed (NC) contact?', a: 'So the circuit is closed in normal operation and opens when pressed. If a wire breaks, the circuit also opens and the motor stops, which is safer.' }
  ]
},
{
  id: 'adc-convertir',
  unit: 'adc',
  subject: 'ADC',
  title: 'Convertir: DC motors, AC machines, and choppers',
  purpose: [
    'Change electrical energy into mechanical energy, and adjust the speed or voltage.',
    'The chopper (hacheur) is the electronic converter you calculate most in the exam.'
  ],
  steps: [
    {
      h: '1. DC motor (moteur à courant continu): the basic model',
      p: [
        'A DC motor has a rotor (rotor) with a winding, a stator (stator) with magnets or a coil, and a commutator (collecteur) with brushes (balais). Current in the rotor winding in a magnetic field creates a torque (couple).',
        'When the motor turns, the winding also acts as a generator and creates a back EMF (force électromotrice) E. The electrical model is: U = E + R·I. The torque is C = k·I, and the speed is linked to E by E = k·Ω. Here k is a constant of the motor.'
      ]
    },
    {
      h: '2. Speed control and four-quadrant operation',
      p: [
        'From E = k·Ω, the speed Ω is set by E. From U = E + R·I, we can change E by changing the supply voltage U (with a chopper) or by changing the flux (with the field current). The flux method is rarer today.',
        'A DC motor can run in four quadrants (quatre quadrants): both directions of rotation, and both directions of torque (motor or brake). A reversible chopper and a reversing contactor can use this.'
      ]
    },
    {
      h: '3. Three-phase machines: synchronous and asynchronous',
      p: [
        'A synchronous machine (machine synchrone) turns at exactly the synchronous speed, fixed by the supply frequency: n_s = f/p, where p is the number of pole pairs. It is used as an alternator (alternateur) in power plants.',
        'An asynchronous machine (machine asynchrone, or induction motor) is the common industrial motor. Its rotor turns a little slower than n_s. The slip (glissement) is g = (n_s − n)/n_s. In the exam you mostly use the nameplate power, voltage, current, and speed.'
      ]
    },
    {
      h: '4. Series chopper (hacheur série, abaisseur)',
      p: [
        'A switch K (transistor or thyristor with its circuit) is in series with the load. In one period T, K is ON for t_on and OFF for t_off. The duty cycle (rapport cyclique) is α = t_on/T, between 0 and 1.',
        'When K is ON, the load sees Ue. When K is OFF, a freewheel diode (diode de roue libre) lets the motor current continue and the load voltage is about zero. The average output voltage is ⟨u_s⟩ = α·Ue, so this chopper only lowers the average voltage (0 ≤ ⟨u_s⟩ ≤ Ue).'
      ]
    },
    {
      h: '5. Parallel chopper (hacheur parallèle, élévateur)',
      p: [
        'Here the switch is in parallel with the load, and an inductor (inductance) stores energy. When K is ON, the load is shorted and the inductor stores energy. When K is OFF, the inductor releases its energy into the load in series with the source.',
        'The average output voltage is higher than the input: ⟨u_s⟩ = Ue/(1 − α). This chopper only raises the voltage. The inductor current must not fall to zero (continuous conduction) for this formula.'
      ]
    },
    {
      h: '6. Check the average voltage and the current',
      p: [
        'For the series chopper with a DC motor, the average voltage across the motor is ⟨u_s⟩ = α·Ue. In steady state, the average voltage across the inductor is zero, so U_motor = α·Ue. Then E = U_motor − R·I, and Ω = (U_motor − R·I)/k. A large inductance keeps the current almost constant.'
      ]
    }
  ],
  formulas: [
    { expr: 'U = E + R·I', legend: 'U = motor supply voltage (V); E = back EMF (force électromotrice) (V); R = rotor resistance (Ω); I = armature current (A).' },
    { expr: 'E = k·Ω', legend: 'E = back EMF (V); k = motor constant (V·s/rad); Ω = angular speed (rad/s).' },
    { expr: 'C = k·I', legend: 'C = electromagnetic torque (N·m); k = same motor constant; I = armature current (A).' },
    { expr: 'α = t_on/T', legend: 'α = duty cycle (rapport cyclique), between 0 and 1; t_on = switch ON time (s); T = period (s); f = 1/T.' },
    { expr: '⟨u_s⟩ = α·Ue', legend: 'Series chopper: ⟨u_s⟩ = average output voltage (V); Ue = input DC voltage (V); α = duty cycle.' },
    { expr: '⟨u_s⟩ = Ue/(1 − α)', legend: 'Parallel chopper: ⟨u_s⟩ = average output voltage (V); Ue = input voltage (V); α = duty cycle. Valid with continuous inductor current.' },
    { expr: 'n_s = f/p', legend: 'Synchronous speed in revolutions per second (rev/s); f = supply frequency (Hz); p = number of pole pairs. Multiply by 60 for rev/min.' }
  ],
  example: {
    title: 'Worked example: series chopper with a DC motor',
    problem: [
      'A series chopper feeds a DC motor from Ue = 48 V. The duty cycle is α = 0.5, the rotor resistance is R = 1.2 Ω, and the motor current is I = 6 A. The motor constant is k = 0.5 V·s/rad. Find the average motor voltage, the back EMF, and the speed in rad/s and rev/min.'
    ],
    steps: [
      'Average motor voltage: ⟨u_s⟩ = α·Ue = 0.5 × 48 = 24 V.',
      'Back EMF: E = U − R·I = 24 − 1.2 × 6 = 24 − 7.2 = 16.8 V.',
      'Speed: Ω = E/k = 16.8/0.5 = 33.6 rad/s.',
      'In rev/min: n = Ω × 60/(2π) = 33.6 × 60/6.283 ≈ 321 rev/min.',
      'Check: if α were 0.8, the average voltage would be 38.4 V and the speed would rise. The chopper controls the speed by changing the average voltage.'
    ]
  },
  exam: 'What the exam asks: draw the chopper with the switch, diode, and load; compute α, the average output voltage, E, and the speed; explain why the series chopper lowers the voltage and the parallel chopper raises it.',
  quiz: [
    {
      type: 'mcq',
      q: 'Which formula gives the average output voltage of a series chopper?',
      options: ['⟨u_s⟩ = Ue/(1 − α)', '⟨u_s⟩ = α·Ue', '⟨u_s⟩ = (1 − α)·Ue', '⟨u_s⟩ = Ue/α'],
      correct: 1,
      explain: 'In a series chopper the load sees Ue during t_on and about 0 during t_off. The average is (t_on/T)·Ue = α·Ue. The formula Ue/(1 − α) is for the parallel (boost) chopper, and (1 − α)·Ue would be the voltage across the switch, not the load.'
    },
    {
      type: 'mcq',
      q: 'Which device allows the motor current to continue when the series switch opens?',
      options: ['The freewheel diode (diode de roue libre)', 'The transformer (transformateur)', 'The thermal relay (relais thermique)', 'The synchronous machine (machine synchrone)'],
      correct: 0,
      explain: 'A motor winding has inductance, so its current cannot stop suddenly. The freewheel diode (diode de roue libre), placed in parallel with the load, gives the current a path when the switch is OFF. Without it, a high voltage spike could destroy the switch.'
    },
    {
      type: 'calc',
      q: 'A series chopper is supplied with Ue = 30 V. The switch is ON for 0.6 ms in each 1 ms period. What is the average output voltage in volts?',
      answer: 18,
      unit: 'V',
      tolerance: 0.1,
      explain: 'First find the duty cycle: α = t_on/T = 0.6/1 = 0.6. Then ⟨u_s⟩ = α·Ue = 0.6 × 30 = 18 V. Keep t_on and T in the same unit; here both are in milliseconds, so the ratio is the same.'
    }
  ],
  cards: [
    { q: 'Give the electrical model of a DC motor and the speed relation.', a: 'U = E + R·I, with E = k·Ω and C = k·I. U is supply voltage (V), E is back EMF (V), R is rotor resistance (Ω), I is current (A), Ω is speed (rad/s), C is torque (N·m), k is the motor constant.' },
    { q: 'Give the duty cycle and the average output voltage of a series chopper.', a: 'α = t_on/T, and ⟨u_s⟩ = α·Ue. α is the duty cycle (0 to 1), t_on is the ON time, T is the period, Ue is the input voltage, and ⟨u_s⟩ is the average output voltage (V).' },
    { q: 'Give the average output voltage of a parallel chopper.', a: '⟨u_s⟩ = Ue/(1 − α). It is always higher than Ue when 0 < α < 1; this is a boost chopper. Valid with continuous inductor current.' },
    { q: 'What is the difference between a synchronous and an asynchronous machine?', a: 'A synchronous machine (machine synchrone) turns at exactly n_s = f/p (p = pole pairs). An asynchronous machine (machine asynchrone) turns a little slower, with slip g = (n_s − n)/n_s; it is the common industrial motor.' },
    { q: 'Why is a freewheel diode needed with a DC motor chopper?', a: 'The motor inductance keeps current flowing when the switch opens. The diode (diode de roue libre) gives that current a path, so the switch is not destroyed by a high voltage spike.' }
  ]
}
);
window.STUDY_LESSONS = window.STUDY_LESSONS || [];
window.STUDY_LESSONS.push(
{
  id: 'atc-aop',
  unit: 'atc',
  subject: 'ATC',
  title: 'Montages à AOP: compare, amplify, add, integrate',
  purpose: [
    'An AOP (amplificateur opérationnel) is a building block for comparators, amplifiers, and filters.',
    'The exam asks you to recognise the montage (circuit) and compute its output voltage.'
  ],
  steps: [
    {
      h: '1. What an AOP (amplificateur opérationnel) is',
      p: [
        'An AOP is a differential amplifier in a chip. It has two inputs: E+ (non-inverting input, entrée non inverseuse) and E− (inverting input, entrée inverseuse), and one output S. It is powered by two supplies, +Vcc and −Vcc (or 0 V and +Vcc in some circuits).',
        'The AOP has a very high input impedance (it takes almost no input current) and a very high open-loop gain (huge, usually more than 100 000). So a tiny difference V+ − V− is enough to push the output to its limit.',
        'The output cannot go past the supplies. Its maximum is the saturation voltage (tension de saturation), about ±Vsat ≈ ±Vcc. Outside the linear region the output is stuck at +Vsat or −Vsat.'
      ]
    },
    {
      h: '2. The key rule: negative feedback (rétroaction négative)',
      p: [
        'When a wire or a resistor brings a part of the output back to E−, the AOP works in its linear region (régime linéaire). Then the AOP adjusts S so that V+ ≈ V−. This is the virtual short rule: the two inputs have almost the same voltage, but they are not physically connected.',
        'If the feedback goes to E+ instead, it is positive feedback (rétroaction positive). The output is pushed to saturation, and the AOP works as a comparator (comparateur).'
      ]
    },
    {
      h: '3. Simple comparator (comparateur simple)',
      p: [
        'There is no feedback. A reference voltage Vref is on one input, and the signal Ve is on the other input. The output is either +Vsat or −Vsat.',
        'Non-inverting comparator (Ve on E+, Vref on E−): if Ve > Vref, S = +Vsat. If Ve < Vref, S = −Vsat. Inverting comparator (Ve on E−, Vref on E+): the output is the opposite. The output tells you on which side of the threshold the input is.'
      ]
    },
    {
      h: '4. Schmitt trigger (comparateur à hystérésis)',
      p: [
        'A simple comparator can switch back and forth many times when the input is noisy near Vref. To avoid this, add positive feedback from S to E+ through a resistor R1, and connect Vref to E+ through R2. The signal Ve goes to E−.',
        'Now the threshold at E+ depends on the output. When S = +Vsat, the high threshold is V_H; when S = −Vsat, the low threshold is V_L. The gap V_H − V_L is the hysteresis (hystérésis).',
        'With Ve on E−, the output is high while Ve < V_H. When Ve rises above V_H, the output switches to −Vsat. It stays low until Ve falls below V_L, then it switches high again. Noise smaller than the gap cannot make it switch again.'
      ]
    },
    {
      h: '5. Non-inverting amplifier (amplificateur non inverseur)',
      p: [
        'Put Ve on E+. Connect R1 from E− to ground, and R2 from S to E−. Negative feedback keeps V− = V+ = Ve. The current in R1 is Ve/R1, and the same current flows in R2. So Vs = Ve·(1 + R2/R1).',
        'The gain Av = Vs/Ve = 1 + R2/R1 is positive and at least 1. The output is in phase with the input. The input current is almost zero, so this montage does not load the source.'
      ]
    },
    {
      h: '6. Inverting amplifier (amplificateur inverseur)',
      p: [
        'Put E+ to ground. The input Ve goes through R1 to E−. R2 connects S to E−. Negative feedback holds V− ≈ V+ = 0 V (virtual ground, masse virtuelle).',
        'The current in R1 is Ve/R1 and flows in R2. So Vs = −(R2/R1)·Ve. The gain Av = −R2/R1 is negative: the output is upside down. The input impedance is about R1.'
      ]
    },
    {
      h: '7. Follower (suiveur), subtracter (soustracteur), integrator (intégrateur), differentiator (dérivateur)',
      p: [
        'Follower (suiveur): the output is connected directly to E−, and Ve is on E+. Then Vs = Ve and Av = 1. It is used to separate two circuits (impedance adapter) and to supply current without loading the source.',
        'Subtracter (soustracteur, or montage différentiel): V1 goes through R1 to E− with R2 from S to E−; V2 goes through R3 to E+ with R4 from E+ to ground. If R1 = R3 = R and R2 = R4 = R′, then Vs = (R′/R)·(V2 − V1). It subtracts two voltages and can also amplify the difference.',
        'Integrator (intégrateur): Ve goes through R to E−, and C connects S to E−; E+ is grounded. Then Vs = −(1/RC)·∫Ve dt. A constant input gives a ramp; a square wave gives a triangle wave. In practice a large resistor is placed in parallel with C to avoid drift.',
        'Differentiator (dérivateur): Ve goes through C to E−, and R connects S to E−; E+ is grounded. Then Vs = −RC·dVe/dt. A ramp gives a constant; a triangle wave gives a square wave. It amplifies noise, so it is used with care.'
      ]
    },
    {
      h: '8. How to solve an AOP exercise',
      p: [
        'First look at where the feedback goes. To E− → linear montage (amplifier, follower, subtracter, integrator). To E+ or no feedback → comparator with saturation.',
        'For a linear montage, write V+ and V− from the divider (or from ground), use V+ = V−, and solve for Vs. For a comparator, find the threshold on the input that is not driven by the signal, then decide which saturation level applies.'
      ]
    }
  ],
  formulas: [
    { expr: 'V+ ≈ V−', legend: 'Linear region with negative feedback. V+ = voltage at the non-inverting input (V); V− = voltage at the inverting input (V). Valid only when the output stays between −Vsat and +Vsat.' },
    { expr: 'Av = 1 + R2/R1', legend: 'Non-inverting amplifier gain (no unit). R2 = resistor from output to E− (Ω); R1 = resistor from E− to ground (Ω). Input on E+.' },
    { expr: 'Av = −R2/R1', legend: 'Inverting amplifier gain (no unit). R1 = input resistor from Ve to E− (Ω); R2 = feedback resistor from S to E− (Ω); E+ is grounded.' },
    { expr: 'Vs = Ve (Av = 1)', legend: 'Follower (suiveur). Ve on E+; output connected directly to E−.' },
    { expr: 'Vs = (R′/R)·(V2 − V1)', legend: 'Subtracter (soustracteur) when R1 = R3 = R and R2 = R4 = R′. V1 = voltage on the inverting side; V2 = voltage on the non-inverting side; R = input resistors (Ω); R′ = feedback and ground resistors (Ω).' },
    { expr: 'Vs = −(1/(RC))·∫Ve dt', legend: 'Integrator (intégrateur). R = input resistor (Ω); C = feedback capacitor (F); Ve = input voltage (V); t = time (s).' },
    { expr: 'Vs = −RC·dVe/dt', legend: 'Differentiator (dérivateur). R = feedback resistor (Ω); C = input capacitor (F); dVe/dt = rate of change of the input (V/s).' },
    { expr: 'V_H = (R2·Vref + R1·Vsat)/(R1 + R2)', legend: 'Schmitt trigger high threshold (V). R1 = feedback resistor from S to E+ (Ω); R2 = resistor from Vref to E+ (Ω); Vref = reference voltage on R2 (V); Vsat = positive saturation voltage (V). The signal is on E−.' },
    { expr: 'V_L = (R2·Vref − R1·Vsat)/(R1 + R2)', legend: 'Schmitt trigger low threshold (V), same letters. Width of hysteresis: V_H − V_L = 2·R1·Vsat/(R1 + R2).' }
  ],
  example: {
    title: 'Worked example: three AOP montages',
    problem: [
      '1) Non-inverting amplifier: R1 = 1 kΩ from E− to ground, R2 = 3 kΩ from S to E−, Ve = 0.5 V. Find Av and Vs.',
      '2) Inverting amplifier: R1 = 1 kΩ, R2 = 4.7 kΩ, Ve = 0.2 V. Find Av and Vs.',
      '3) Schmitt trigger: R1 = 2 kΩ from S to E+, R2 = 10 kΩ from Vref = 0 V to E+, ±Vsat = ±12 V, signal on E−. Find V_H and V_L.'
    ],
    steps: [
      '1) Non-inverting: Av = 1 + R2/R1 = 1 + 3/1 = 4. Vs = Av·Ve = 4 × 0.5 = 2 V. The output is in phase with the input.',
      '2) Inverting: Av = −R2/R1 = −4.7/1 = −4.7. Vs = Av·Ve = −4.7 × 0.2 = −0.94 V. The output is inverted and stays inside the supply limits if Vcc is at least 1 V plus margin (usually ±15 V).',
      '3) Schmitt trigger: V_H = (R2·Vref + R1·Vsat)/(R1 + R2) = (10k × 0 + 2k × 12)/(2k + 10k) = 24/12 = 2 V.',
      'V_L = (R2·Vref − R1·Vsat)/(R1 + R2) = (0 − 2k × 12)/(12k) = −2 V. The hysteresis width is V_H − V_L = 4 V.',
      'Check the direction: the signal is on E−. The output is +12 V while Ve < 2 V. When Ve rises above 2 V, S goes to −12 V and stays there until Ve falls below −2 V.'
    ]
  },
  exam: 'What the exam asks: name the montage from the schematic, compute Av or the thresholds, find Vs for a given input, and explain why a Schmitt trigger is better than a simple comparator in a noisy circuit.',
  quiz: [
    {
      type: 'mcq',
      q: 'Which montage has the output connected directly to E− and a voltage gain of 1?',
      options: ['The inverting amplifier (inverseur)', 'The follower (suiveur)', 'The Schmitt trigger (comparateur à hystérésis)', 'The differentiator (dérivateur)'],
      correct: 1,
      explain: 'In the follower (suiveur), the output is wired directly to E− and the input is on E+. Negative feedback gives Vs = Ve, so Av = 1. It is used to copy a voltage without loading the source. An inverting amplifier has a negative gain, and a Schmitt trigger uses positive feedback.'
    },
    {
      type: 'mcq',
      q: 'Why do we use positive feedback in a Schmitt trigger (comparateur à hystérésis)?',
      options: ['To make the output change slowly and linearly', 'To create two thresholds and stop noise from switching the output again', 'To make the gain exactly zero', 'To turn the AOP into an integrator'],
      correct: 1,
      explain: 'Positive feedback from S to E+ makes the threshold depend on the output state. One threshold is used when the output is high and another when it is low. The gap is the hysteresis. A noise voltage smaller than this gap cannot flip the output back and forth.'
    },
    {
      type: 'calc',
      q: 'A non-inverting amplifier has R1 = 1 kΩ from E− to ground and R2 = 9 kΩ from the output to E−. What is the voltage gain Av?',
      answer: 10,
      unit: '',
      tolerance: 0.01,
      explain: 'For a non-inverting amplifier, Av = 1 + R2/R1. The resistor in the feedback path is R2 and the resistor to ground is R1. So Av = 1 + 9/1 = 10. The output is in phase with the input and 10 times larger. Do not forget the 1 in the formula.'
    }
  ],
  cards: [
    { q: 'What are the two inputs of an AOP, and what is the rule in the linear region?', a: 'E+ is the non-inverting input and E− is the inverting input. With negative feedback and no saturation, V+ ≈ V− (virtual short). The output cannot go past the saturation voltages, about ±Vcc.' },
    { q: 'How does a simple comparator work?', a: 'With no feedback, the output is at +Vsat or −Vsat. For the non-inverting comparator (Ve on E+, Vref on E−): Ve > Vref gives +Vsat, Ve < Vref gives −Vsat. The inverting comparator swaps the output.' },
    { q: 'Give the two thresholds of an inverting Schmitt trigger.', a: 'V_H = (R2·Vref + R1·Vsat)/(R1 + R2) and V_L = (R2·Vref − R1·Vsat)/(R1 + R2), where R1 is from S to E+, R2 is from Vref to E+, and Vsat is the positive saturation voltage. Width = V_H − V_L = 2R1·Vsat/(R1 + R2).' },
    { q: 'Give the gains of the non-inverting and inverting amplifiers.', a: 'Non-inverting: Av = 1 + R2/R1 (R2 from S to E−, R1 from E− to ground, input on E+). Inverting: Av = −R2/R1 (R1 from Ve to E−, R2 from S to E−, E+ grounded).' },
    { q: 'Give the formulas for the follower, subtracter, integrator, and differentiator.', a: 'Follower: Vs = Ve. Subtracter (R1 = R3 = R, R2 = R4 = R′): Vs = (R′/R)(V2 − V1). Integrator: Vs = −(1/RC)∫Ve dt. Differentiator: Vs = −RC·dVe/dt.' }
  ]
},
{
  id: 'atc-filtrage',
  unit: 'atc',
  subject: 'ATC',
  title: 'Filtrage analogique: keep the frequencies you want',
  purpose: [
    'A filter (filtre) passes some frequencies and reduces the others.',
    'You will study RC low-pass, high-pass, and band-pass filters, and the filtre moyenneur exercise.'
  ],
  steps: [
    {
      h: '1. The idea of a filter (filtre)',
      p: [
        'A signal can contain slow changes and fast changes. A low-pass filter (filtre passe-bas) keeps low frequencies and reduces high ones. A high-pass filter (filtre passe-haut) does the opposite. A band-pass filter (filtre passe-bande) keeps a range between two frequencies.',
        'The frequency where the filter starts to cut is the cut-off frequency (fréquence de coupure) f0. For a first-order RC filter, f0 = 1/(2πRC). At f0 the gain is 1/√2 ≈ 0.707 of its maximum, which is −3 dB.'
      ]
    },
    {
      h: '2. Transfer function (fonction de transfert), gain, and phase',
      p: [
        'For sine signals, use complex numbers. The transfer function is H(jω) = Vs/Ve. It is a complex number with a modulus (the gain) and an angle (the phase shift).',
        'ω = 2πf is the angular frequency in rad/s. The modulus |H| tells you how many times the output is larger than the input. The phase φ tells you how much the output is shifted in time. A negative phase means the output lags (is late).',
        'For a voltage divider with resistance R and impedance ZC = 1/(jCω), H = ZC/(R + ZC) or R/(R + ZC), depending on where the output is taken.'
      ]
    },
    {
      h: '3. RC low-pass filter (filtre passe-bas RC du 1er ordre)',
      p: [
        'Circuit: R in series with the input, C from the output to ground. The output is the voltage across C. At low frequency C is an open circuit, so Vs ≈ Ve (gain 1). At high frequency C is like a short to ground, so Vs ≈ 0.',
        'H(jω) = 1/(1 + jRCω). Put f/f0 = RCω. Then the gain is 1/√(1 + (f/f0)²) and the phase is −arctan(f/f0). At f = f0: gain = 0.707 and phase = −45°. Far above f0, the gain falls like f0/f, which is −20 dB per decade.'
      ]
    },
    {
      h: '4. RC high-pass filter (filtre passe-haut RC du 1er ordre)',
      p: [
        'Circuit: C in series with the input, R from the output to ground. The output is the voltage across R. At low frequency C blocks the signal, so Vs ≈ 0. At high frequency C is like a short, so Vs ≈ Ve.',
        'H(jω) = jRCω/(1 + jRCω). The gain is (f/f0)/√(1 + (f/f0)²) and the phase is 90° − arctan(f/f0). At f = f0: gain = 0.707 and phase = +45°. Far below f0, the gain is about f/f0 and rises at +20 dB per decade.'
      ]
    },
    {
      h: '5. Bode diagram (diagramme de Bode)',
      p: [
        'The Bode diagram has two graphs that share the same frequency axis, drawn on a log scale. The top graph is the gain in decibels: G(dB) = 20·log10(|H|). The bottom graph is the phase in degrees.',
        'For a first-order low-pass: the gain is about 0 dB for f much below f0, passes through −3 dB at f0, then falls with a slope of −20 dB/decade. The phase goes from 0° to −90°, passing through −45° at f0. For a high-pass, mirror it: the curve rises at +20 dB/decade below f0 and is flat at 0 dB above f0.'
      ]
    },
    {
      h: '6. Band-pass filter (filtre passe-bande)',
      p: [
        'Put a high-pass stage and a low-pass stage in series, with fL < fH. The low frequencies below fL are cut by the high-pass stage; the high frequencies above fH are cut by the low-pass stage. The band between fL and fH passes.',
        'The bandwidth (bande passante) is B = fH − fL. The center frequency is often taken as the geometric mean f0 = √(fL·fH). The total gain is the product of the two gains: |H| = |H_HP| × |H_LP|. In dB, gains in series add.',
        'For fL = 200 Hz and fH = 2 kHz, the band is 200 Hz to 2 kHz. At 1 kHz the signal passes with little loss; at 50 Hz and at 10 kHz it is strongly reduced.'
      ]
    },
    {
      h: '7. The filtre moyenneur (averaging filter) exercise',
      p: [
        'A filtre moyenneur is a low-pass filter used to average a signal: it keeps the slow average and removes fast changes (for example mains ripple at 50 Hz).',
        'In this exercise the transfer function is given as Av = 2/(1 + jRCω). It is a first-order low-pass function with a passband gain of 2. The cut-off is still f0 = 1/(2πRC), because the factor 2 changes the height of the curve, not the frequency where the gain drops by √2.',
        'With the numbers from class: R = 2 kΩ and C = 15 µF, RC = 2000 × 15×10⁻⁶ = 0.03 s. Then ω0 = 1/RC = 33.33 rad/s and f0 = ω0/(2π) = 5.305 Hz ≈ 5.3 Hz.',
        'At f = 50 Hz: f/f0 = 50/5.305 ≈ 9.42. Gain = 2/√(1 + 9.42²) = 2/9.48 ≈ 0.211. Phase = −arctan(9.42) ≈ −84°. So a 50 Hz ripple is reduced to about one fifth of its input, while a slow 1 Hz signal passes with gain about 1.97 (close to 2). That is what averaging means.'
      ]
    }
  ],
  formulas: [
    { expr: 'H(jω) = Vs/Ve', legend: 'Complex transfer function (no unit). Vs = output phasor (V); Ve = input phasor (V); j = imaginary unit; ω = 2πf (rad/s).' },
    { expr: 'ω = 2π·f', legend: 'ω = angular frequency (rad/s); f = frequency (Hz).' },
    { expr: 'f0 = 1/(2π·R·C)', legend: 'Cut-off frequency of a first-order RC filter (Hz). R = resistance (Ω); C = capacitance (F).' },
    { expr: 'H(jω) = 1/(1 + j·f/f0)', legend: 'Low-pass first-order. Gain = 1/√(1 + (f/f0)²); phase = −arctan(f/f0). Output across C.' },
    { expr: 'H(jω) = (j·f/f0)/(1 + j·f/f0)', legend: 'High-pass first-order. Gain = (f/f0)/√(1 + (f/f0)²); phase = 90° − arctan(f/f0). Output across R.' },
    { expr: 'G(dB) = 20·log10(|H|)', legend: 'Gain in decibels (dB). |H| = gain (no unit). At f0, |H| = 1/√2 gives −3 dB.' },
    { expr: 'Av = 2/(1 + j·f/f0)', legend: 'Filtre moyenneur exercise (first-order low-pass with passband gain 2). Gain = 2/√(1 + (f/f0)²); phase = −arctan(f/f0); f0 = 1/(2πRC).' },
    { expr: 'B = fH − fL; f0 = √(fL·fH)', legend: 'Band-pass filter. B = bandwidth (Hz); fL = low cut-off (Hz); fH = high cut-off (Hz); f0 = center frequency (Hz). Total gain = gain of high-pass × gain of low-pass.' }
  ],
  example: {
    title: 'Worked example: the filtre moyenneur, step by step',
    problem: [
      'A filtre moyenneur has Av = 2/(1 + jRCω) with R = 2 kΩ and C = 15 µF. (a) Find f0. (b) Find the gain and the phase at f = 50 Hz. (c) The input is 2 V peak at 50 Hz. Find the output amplitude. (d) Compare with f = 1 Hz.'
    ],
    steps: [
      'Step 1: compute RC. R = 2 kΩ = 2×10³ Ω, C = 15 µF = 15×10⁻⁶ F. RC = 2×10³ × 15×10⁻⁶ = 0.03 s.',
      'Step 2: find f0. f0 = 1/(2π·RC) = 1/(2π × 0.03) = 1/0.1885 = 5.305 Hz ≈ 5.3 Hz.',
      'Step 3: at f = 50 Hz, f/f0 = 50/5.305 = 9.42. Gain = 2/√(1 + 9.42²) = 2/√(89.8) = 2/9.48 = 0.211. Phase = −arctan(9.42) = −83.9°.',
      'Step 4: output amplitude = gain × input amplitude = 0.211 × 2 = 0.422 V peak. The output is much smaller and almost 84° late.',
      'Step 5: at f = 1 Hz, f/f0 = 1/5.305 = 0.1885. Gain = 2/√(1 + 0.0355) = 1.965. Phase = −arctan(0.1885) = −10.7°. The slow 1 Hz signal passes with gain close to 2. The filter averages: slow signals pass, fast 50 Hz ripple is removed.'
    ]
  },
  practice: [
    {
      title: 'Exercise 1: RC low-pass filter',
      problem: [
        'A first-order low-pass filter has R = 1 kΩ in series and C = 10 µF from the output to ground. The input is 0.5 V peak at f = 100 Hz. Find f0, the gain, the output amplitude, and the phase at 100 Hz.'
      ],
      solution: [
        'RC = 1000 × 10×10⁻⁶ = 0.01 s. f0 = 1/(2π × 0.01) = 15.92 Hz.',
        'At f = 100 Hz: f/f0 = 100/15.92 = 6.283.',
        'Gain = 1/√(1 + (f/f0)²) = 1/√(1 + 39.48) = 1/6.36 = 0.157.',
        'Output amplitude = 0.157 × 0.5 = 0.0786 V = 78.6 mV peak.',
        'Phase = −arctan(6.283) = −81.0°. The output is much smaller and late, because 100 Hz is well above the cut-off.'
      ]
    },
    {
      title: 'Exercise 2: RC high-pass filter',
      problem: [
        'A first-order high-pass filter has C = 100 nF in series and R = 10 kΩ from the output to ground. The input is 2 V peak at f = 1 kHz. Find f0, the gain, the output amplitude, and the phase at 1 kHz.'
      ],
      solution: [
        'RC = 10×10³ × 100×10⁻⁹ = 0.001 s. f0 = 1/(2π × 0.001) = 159.2 Hz.',
        'At f = 1 kHz: f/f0 = 1000/159.2 = 6.283.',
        'Gain = (f/f0)/√(1 + (f/f0)²) = 6.283/√(1 + 39.48) = 6.283/6.36 = 0.9876.',
        'Output amplitude = 0.9876 × 2 = 1.975 V peak.',
        'Phase = 90° − arctan(6.283) = 90° − 81.0° = +9.0°. The output is almost the same size and slightly early, because 1 kHz is well above the cut-off.'
      ]
    },
    {
      title: 'Exercise 3: first-order band-pass filter',
      problem: [
        'A band-pass filter is a high-pass stage with fL = 200 Hz followed by a low-pass stage with fH = 2 kHz. The input is 1 V peak at f = 1 kHz. Find the bandwidth, the geometric center frequency, the gain in dB at 1 kHz, and the output amplitude.'
      ],
      solution: [
        'Bandwidth: B = fH − fL = 2000 − 200 = 1800 Hz.',
        'Geometric center frequency: f0 = √(fL·fH) = √(200 × 2000) = √400000 = 632.5 Hz.',
        'High-pass stage at 1 kHz: f/fL = 1000/200 = 5. Gain_HP = 5/√(1 + 25) = 5/5.099 = 0.9806.',
        'Low-pass stage at 1 kHz: f/fH = 1000/2000 = 0.5. Gain_LP = 1/√(1 + 0.25) = 1/1.118 = 0.8944.',
        'Total gain = 0.9806 × 0.8944 = 0.877. Output amplitude = 0.877 × 1 = 0.877 V peak.',
        'In dB: G = 20·log10(0.877) = −1.14 dB. At 1 kHz the signal is inside the band, so it passes with only a small loss.'
      ]
    }
  ],
  exam: 'What the exam asks: find f0, put H(jω) in the form 1/(1 + j f/f0) or similar, compute gain and phase at a given frequency, sketch the Bode diagram, and read the filtre moyenneur result (f0 ≈ 5.3 Hz, 50 Hz strongly reduced).',
  quiz: [
    {
      type: 'mcq',
      q: 'At the cut-off frequency f0, what is the gain of a first-order low-pass RC filter?',
      options: ['1', '0.707 (about −3 dB)', '0.5', '0'],
      correct: 1,
      explain: 'At f = f0, f/f0 = 1, so the gain is 1/√(1 + 1²) = 1/√2 ≈ 0.707. In decibels this is 20·log10(0.707) = −3 dB. The phase there is −45°. A gain of 1 is the passband, and 0 is the high-frequency limit.'
    },
    {
      type: 'mcq',
      q: 'You want a filter that passes 10 kHz and blocks 50 Hz. Which one do you choose?',
      options: ['A low-pass filter (passe-bas)', 'A high-pass filter (passe-haut)', 'A band-pass filter with fL = 10 kHz and fH = 20 kHz', 'A capacitor in parallel with the load'],
      correct: 1,
      explain: 'A high-pass filter (passe-haut) passes frequencies above f0 and blocks those below. With f0 between 50 Hz and 10 kHz, 10 kHz passes and 50 Hz is reduced. A low-pass filter would do the opposite. A band-pass with fL = 10 kHz would block 10 kHz itself (it starts at the cut-off).'
    },
    {
      type: 'calc',
      q: 'A first-order RC low-pass filter has R = 4.7 kΩ and C = 100 nF. What is its cut-off frequency f0 in hertz?',
      answer: 338.6,
      unit: 'Hz',
      tolerance: 2,
      explain: 'Use f0 = 1/(2π·R·C). R = 4.7×10³ Ω and C = 100×10⁻⁹ F. RC = 4.7×10³ × 100×10⁻⁹ = 4.7×10⁻⁴ s. f0 = 1/(2π × 4.7×10⁻⁴) = 1/0.002953 = 338.6 Hz. Convert kΩ and nF to Ω and F first.'
    }
  ],
  cards: [
    { q: 'What is a transfer function H(jω), and what do its modulus and angle mean?', a: 'H(jω) = Vs/Ve is a complex number. Its modulus |H| is the gain (how many times the output is larger than the input). Its angle is the phase shift: negative means the output lags. ω = 2πf.' },
    { q: 'Give f0 and the gain and phase formulas for a first-order RC low-pass filter.', a: 'f0 = 1/(2πRC). H = 1/(1 + j f/f0). Gain = 1/√(1 + (f/f0)²). Phase = −arctan(f/f0). At f0: gain = 0.707 (−3 dB), phase = −45°. Output is across C.' },
    { q: 'Give the transfer function of a first-order RC high-pass filter and where the output is taken.', a: 'Output is across R, with C in series. H = (j f/f0)/(1 + j f/f0). Gain = (f/f0)/√(1 + (f/f0)²). Phase = 90° − arctan(f/f0). f0 = 1/(2πRC).' },
    { q: 'What does the Bode gain curve of a first-order low-pass filter look like?', a: 'Gain in dB = 20 log10(|H|). Flat at about 0 dB below f0, −3 dB at f0, then a straight slope of −20 dB per decade. Phase goes from 0° to −90°, with −45° at f0. A high-pass is the mirror image.' },
    { q: 'For the filtre moyenneur Av = 2/(1 + jRCω), R = 2 kΩ, C = 15 µF: give f0 and the gain at 50 Hz.', a: 'RC = 0.03 s, so f0 = 1/(2π×0.03) ≈ 5.3 Hz. At 50 Hz, f/f0 ≈ 9.42, gain = 2/√(1 + 9.42²) ≈ 0.211. A slow 1 Hz signal passes with gain about 1.97, so the filter averages slow signals and removes 50 Hz ripple.' }
  ]
}
);
window.STUDY_LESSONS = window.STUDY_LESSONS || [];
window.STUDY_LESSONS.push(
{
  id: 'atc-cna-can',
  unit: 'atc',
  subject: 'ATC',
  title: 'CNA et CAN: from numbers to voltage and back',
  purpose: [
    'A CNA turns a binary number into a voltage; a CAN turns a voltage into a binary number.',
    'The exam asks for q, N, the output voltage, the resolution, and the R-2R ladder exercise.'
  ],
  steps: [
    {
      h: '1. Quantization (quantification), step q (pas), and resolution (résolution)',
      p: [
        'A real voltage can have any value. A digital system has only a finite list of values. Quantization rounds each voltage to the nearest value in that list. The step between two neighbours is the quantum q (pas de quantification).',
        'Resolution (résolution) is the number of bits n. The converter can show 2ⁿ different codes, from 0 to 2ⁿ − 1. A larger n means more codes and a smaller step q, so the voltage is represented more exactly.',
        'For an n-bit converter on a full-scale range (pleine échelle) U_FS, the step is q = U_FS/(2ⁿ − 1). For a CNA with reference Uref and n bits, q = Uref/2ⁿ if the maximum output is Uref·(1 − 2⁻ⁿ), or q = Uref/(2ⁿ − 1) if the maximum is exactly Uref. The R-2R exercise below uses q = Uref/2ⁿ.'
      ]
    },
    {
      h: '2. R-2R ladder CNA (CNA à réseau R-2R)',
      p: [
        'The R-2R ladder uses only two resistor values: R and 2R. It is much easier to build accurately than a ladder with many different resistors. Each bit controls a switch that sends a current or a voltage into the summing node.',
        'The output of an ideal voltage R-2R CNA is Us = q·N, where N is the binary value of the input bits, N = 2ⁿ⁻¹·bₙ₋₁ + ... + 2·b₂ + b₁ + b₀. For 3 bits with inputs U2, U1, U0: N = 4·U2 + 2·U1 + U0 (each U is 0 or 1).',
        'The maximum code is Nmax = 2ⁿ − 1. For 3 bits, Nmax = 7, and Usmax = 7·q. If q = Uref/2ⁿ, then Usmax = Uref·(2ⁿ − 1)/2ⁿ, which is one step below Uref.'
      ]
    },
    {
      h: '3. The R-2R exercise from class: q = 15 mV and how to get 5 mV',
      p: [
        'Given: 3 bits, inputs U2, U1, U0, and step q = 15 mV. Find Uref. Using q = Uref/2ⁿ with n = 3: Uref = q·2ⁿ = 15 mV × 8 = 120 mV.',
        'Then the output is Us = 15 mV × (4U2 + 2U1 + U0). The possible outputs are 0, 15, 30, 45, 60, 75, 90, and 105 mV (N from 0 to 7). Uref = 120 mV is one step above the maximum output 105 mV.',
        'Question: how to change q from 15 mV to 5 mV? q is three times smaller (15/3 = 5). With the same 3 bits, Uref must be three times smaller: Uref = 5 mV × 8 = 40 mV.',
        'Why? Because the step is set by Uref divided by the number of codes 2ⁿ. If you cannot change Uref (it stays 120 mV), you need more bits. 4 bits gives 2⁴ = 16 codes and q = 120/16 = 7.5 mV. 5 bits gives 32 codes and q = 120/32 = 3.75 mV. With Uref = 120 mV you cannot get exactly 5 mV, because 120/5 = 24, and 24 is not a power of 2.',
        'Always check the direction: a smaller q gives better precision (more detail), but with the same n bits it also lowers the maximum output voltage.'
      ]
    },
    {
      h: '4. CAN: turning a voltage into a number',
      p: [
        'A CAN (convertisseur analogique-numérique, ADC in English) does the reverse of a CNA. It samples the input voltage, quantizes it, and gives a binary code. The conversion time (temps de conversion) is the time to finish one conversion. It limits the sampling rate.',
        'Flash CAN (CAN flash): many comparators compare the input with all threshold voltages at once. It is the fastest, but it needs 2ⁿ − 1 comparators, so it is only practical for small n (for example 3 or 4 bits).',
        'Successive approximation CAN (CAN à approximations successives): it tests the bits one by one, from the most significant bit to the least significant bit. It uses one comparator and a CNA in a feedback loop. With n bits it takes about n steps, so it is slower than flash but much smaller and cheaper for 8 to 12 bits.'
      ]
    },
    {
      h: '5. Quantization error (erreur de quantification)',
      p: [
        'The CAN can only give a multiple of q. The true voltage may lie between two codes. If the converter rounds to the nearest code, the error is at most ±q/2. So the maximum quantization error is q/2.',
        'A smaller q (more bits or a smaller full-scale range) reduces the error. The relative resolution is often given as 1/2ⁿ or as a percentage of full scale.'
      ]
    },
    {
      h: '6. How to solve CNA / CAN exercises',
      p: [
        'Write the bits as N = 4U2 + 2U1 + U0 (for 3 bits), then Us = q·N. If q is asked, use q = Uref/2ⁿ or q = U_FS/(2ⁿ − 1) according to the exercise. For the quantization error, take q/2. For the conversion time, multiply the clock period by the number of steps (about n for successive approximation).'
      ]
    }
  ],
  formulas: [
    { expr: 'q = Uref/2ⁿ', legend: 'Step (pas) of an n-bit CNA (V); Uref = reference voltage (V); n = number of bits. The maximum output is Uref·(2ⁿ − 1)/2ⁿ.' },
    { expr: 'q = U_FS/(2ⁿ − 1)', legend: 'Step when the converter covers the full-scale voltage U_FS from 0 to U_FS (V); n = number of bits.' },
    { expr: 'Us = q·N', legend: 'Output voltage of an ideal CNA (V); q = step (V); N = integer value of the binary code (no unit).' },
    { expr: 'N = 4·U2 + 2·U1 + U0', legend: 'Value of a 3-bit code. U2 = most significant bit, U1 = middle bit, U0 = least significant bit; each is 0 or 1. In general N = 2ⁿ⁻¹·bₙ₋₁ + ... + 2·b₁ + b₀.' },
    { expr: 'Nmax = 2ⁿ − 1', legend: 'Largest code for n bits. For 3 bits, Nmax = 7. The largest output is Usmax = q·(2ⁿ − 1).' },
    { expr: '|erreur| ≤ q/2', legend: 'Maximum quantization error (erreur de quantification) for a CAN, when the input is rounded to the nearest code (V); q = step (V).' },
    { expr: 'Usmax = q·(2ⁿ − 1) = Uref·(2ⁿ − 1)/2ⁿ', legend: 'Maximum CNA output (V) when q = Uref/2ⁿ. It is always one step below Uref.' }
  ],
  example: {
    title: 'Worked example: the 3-bit R-2R ladder',
    problem: [
      'A 3-bit R-2R CNA has inputs U2, U1, U0 and a step q = 15 mV. (a) Find Uref. (b) Write Us in terms of the bits. (c) List the output for 000, 011, 101, and 111. (d) How do you change q to 5 mV?'
    ],
    steps: [
      '(a) For n = 3 bits, q = Uref/2³ = Uref/8. So Uref = q × 8 = 15 mV × 8 = 120 mV.',
      '(b) N = 4·U2 + 2·U1 + U0, and Us = q·N = 15 mV × (4·U2 + 2·U1 + U0).',
      '(c) 000: N = 0, Us = 0 mV. 011: N = 0 + 2 + 1 = 3, Us = 45 mV. 101: N = 4 + 0 + 1 = 5, Us = 75 mV. 111: N = 7, Us = 105 mV. This is the maximum, Nmax = 2³ − 1 = 7.',
      '(d) To get q = 5 mV, q must be divided by 3. With the same 3 bits (8 codes), Uref must also be divided by 3: Uref = 5 mV × 8 = 40 mV. Check: Usmax = 5 mV × 7 = 35 mV.',
      'If Uref must stay 120 mV, use more bits. 4 bits: q = 120/16 = 7.5 mV. 5 bits: q = 120/32 = 3.75 mV. Exactly 5 mV is impossible with Uref = 120 mV because 120/5 = 24 is not a power of 2.'
    ]
  },
  exam: 'What the exam asks: compute q from Uref and n, write Us = q·N for the given bits, find Nmax and Usmax, explain how to change q (change Uref or add bits), compare flash and successive-approximation CAN, and give the quantization error.',
  quiz: [
    {
      type: 'mcq',
      q: 'You want a smaller step q for a CNA. Which change helps?',
      options: ['Use fewer bits, or increase Uref', 'Use more bits, or decrease Uref', 'Increase the clock frequency only', 'Remove the reference voltage Uref'],
      correct: 1,
      explain: 'q = Uref/2ⁿ (or Uref/(2ⁿ − 1)). More bits make 2ⁿ bigger, so q gets smaller. A smaller Uref also makes q smaller. Fewer bits or a larger Uref would make q bigger. The clock frequency does not change the step.'
    },
    {
      type: 'mcq',
      q: 'Which CAN is the fastest but needs 2ⁿ − 1 comparators?',
      options: ['The successive-approximation CAN (approximations successives)', 'The flash CAN (CAN flash)', 'The R-2R CNA', 'The sample-and-hold circuit (échantillonneur-bloqueur)'],
      correct: 1,
      explain: 'A flash CAN (CAN flash) compares the input with all 2ⁿ − 1 threshold voltages at the same time, so the conversion is very fast. The price is a large number of comparators, which grows quickly with n. A successive-approximation CAN uses one comparator and takes about n steps, so it is slower but much smaller.'
    },
    {
      type: 'calc',
      q: 'A 5-bit R-2R CNA uses Uref = 320 mV and q = Uref/2ⁿ. What is the output voltage in millivolts for the code 10010? (U4 = 1, U3 = 0, U2 = 0, U1 = 1, U0 = 0.)',
      answer: 180,
      unit: 'mV',
      tolerance: 0.5,
      explain: 'First find q: q = Uref/2⁵ = 320/32 = 10 mV. For 5 bits the weights are 16, 8, 4, 2, 1. The code 10010 has value N = 16 + 0 + 0 + 2 + 0 = 18. Then Us = q·N = 10 × 18 = 180 mV. Check: Usmax = 10 × 31 = 310 mV, so 180 mV is a valid output.'
    }
  ],
  cards: [
    { q: 'Give the formulas for q, Us, Nmax, and the quantization error of a CNA/CAN.', a: 'q = Uref/2ⁿ (or U_FS/(2ⁿ − 1)); Us = q·N; Nmax = 2ⁿ − 1; maximum quantization error = q/2. n = number of bits, N = code value, Uref = reference voltage.' },
    { q: 'For a 3-bit R-2R CNA with q = 15 mV, find Uref, Us for 101, and Usmax.', a: 'Uref = q·2³ = 15 × 8 = 120 mV. 101 gives N = 4 + 0 + 1 = 5, so Us = 15 × 5 = 75 mV. Nmax = 7, so Usmax = 15 × 7 = 105 mV.' },
    { q: 'How do you change q from 15 mV to 5 mV, and why?', a: 'With the same 3 bits, divide Uref by 3: Uref = 5 mV × 8 = 40 mV, because q = Uref/2ⁿ. If Uref stays 120 mV, add bits: 4 bits gives 7.5 mV, 5 bits gives 3.75 mV. Exactly 5 mV is impossible with 120 mV because 120/5 = 24 is not a power of 2.' },
    { q: 'Compare a flash CAN and a successive-approximation CAN.', a: 'Flash CAN: 2ⁿ − 1 comparators working at once, very fast, only for small n. Successive-approximation CAN: one comparator plus a CNA, tests bits one by one, about n steps, slower but small and cheap for 8 to 12 bits.' },
    { q: 'What is quantization error (erreur de quantification)?', a: 'The difference between the true analog voltage and the quantized value. With rounding to the nearest code, it is at most ±q/2. A smaller step q (more bits) reduces the error.' }
  ]
}
);
window.STUDY_LESSONS = window.STUDY_LESSONS || [];
window.STUDY_LESSONS.push(
{
  id: 'atc-capteurs',
  unit: 'atc',
  subject: 'ATC',
  title: 'Capteurs: turn a physical quantity into a voltage',
  purpose: [
    'A sensor (capteur) reads a physical quantity and gives an electrical signal.',
    'It is the first block of the chain: acquire (acquérir) the information.'
  ],
  steps: [
    {
      h: '1. What a sensor (capteur) does',
      p: [
        'A sensor converts a physical quantity (temperature, position, force, light, pressure) into an electrical quantity (voltage, current, resistance). The signal is usually small, so it is amplified and filtered before the CAN.',
        'A transducer (transducteur) is the part that converts the quantity. A transmitter (transmetteur) gives a standard output, such as 4–20 mA or 0–10 V. In class, capteurs mostly give a voltage that is proportional to the quantity.'
      ]
    },
    {
      h: '2. Sensitivity (sensibilité) and characteristic (caractéristique)',
      p: [
        'The characteristic is the graph of the output voltage versus the physical quantity. When it is a straight line through zero, the sensor is linear. The slope is the sensitivity S: S = ΔVs/Δx, in volts per unit of the quantity (for example V/mm or mV/°C).',
        'Example: a position sensor gives 0 V at x = 0 mm and 5 V at x = 100 mm. The sensitivity is S = (5 − 0)/(100 − 0) = 0.05 V/mm = 50 mV/mm. Then Vs = S·x.'
      ]
    },
    {
      h: '3. Common sensors in the bac program',
      p: [
        'Position and displacement: potentiometer (potentiomètre), linear or rotary; it acts as a voltage divider. Incremental encoder (codeur incrémental) gives pulses; its resolution depends on the number of lines. Inductive proximity sensor (détecteur de proximité inductif) detects metal without contact.',
        'Temperature: thermistor (thermistance, CTN or CTP), whose resistance changes with temperature; thermocouple (thermocouple) gives a small voltage; integrated sensor (for example LM35) gives 10 mV/°C.',
        'Force and pressure: strain gauge (jauge de contrainte) in a Wheatstone bridge (pont de Wheatstone); piezoelectric sensor (piézoélectrique) gives a charge under stress.',
        'Light: photodiode or phototransistor (photodiode, phototransistor); LDR (photorésistance) decreases its resistance when light rises. Limit switches (capteurs de fin de course, fins de course) detect an end position and give a logical 0 or 1.'
      ]
    },
    {
      h: '4. Signal conditioning (conditionnement du signal)',
      p: [
        'The raw signal is often too small or has noise. A condition chain uses an amplifier (AOP) to raise the level, a filter to remove noise, and sometimes a comparator or a CAN to get a digital value.',
        'A potentiometer needs a stable reference voltage. If the wiper moves from 0 to 100%, the output goes from 0 to Vref. A load must be much larger than the potentiometer resistance, or an AOP follower should be used.'
      ]
    },
    {
      h: '5. Read a sensor exercise',
      p: [
        'Find the relation between the physical quantity x and the voltage Vs from the graph or the text. Then use Vs = S·x (+ offset if the line does not pass through zero). To go back from voltage to quantity, use x = Vs/S. Check the units: mV/mm, V/°C, etc.'
      ]
    }
  ],
  formulas: [
    { expr: 'S = ΔVs/Δx', legend: 'Sensitivity (sensibilité) of the sensor. ΔVs = change in output voltage (V); Δx = change in the physical quantity (in its unit, for example mm or °C); S in V per unit.' },
    { expr: 'Vs = S·x', legend: 'Linear sensor with zero offset: Vs = output voltage (V); S = sensitivity (V per unit); x = physical quantity (mm, °C, N...).' },
    { expr: 'Vs = Vref·(R2/(R1 + R2))', legend: 'Potentiometer or resistive divider: Vref = reference voltage (V); R1 = resistance from the supply to the wiper (Ω); R2 = resistance from the wiper to ground (Ω).' },
    { expr: 'x = Vs/S', legend: 'Convert a measured voltage back to the physical quantity. Vs = output voltage (V); S = sensitivity (V per unit); x in the unit of the quantity.' }
  ],
  example: {
    title: 'Worked example: position sensor on a slider',
    problem: [
      'A linear position sensor gives 0 V at x = 0 mm and 5 V at x = 100 mm. (a) Find its sensitivity. (b) What voltage does it give at x = 36 mm? (c) Its output is now 3 V. What is the position?'
    ],
    steps: [
      '(a) The characteristic is a straight line through zero. S = ΔVs/Δx = (5 − 0)/(100 − 0) = 0.05 V/mm = 50 mV/mm.',
      '(b) Vs = S·x = 0.05 × 36 = 1.8 V.',
      '(c) x = Vs/S = 3/0.05 = 60 mm. Check: 3 V is 3/5 = 60% of the range, so x = 60 mm.'
    ]
  },
  exam: 'What the exam asks: read a characteristic or a table, compute the sensitivity, find the voltage for a given quantity (or the quantity from a voltage), name the sensor for a job, and say why an amplifier or filter is needed.',
  quiz: [
    {
      type: 'mcq',
      q: 'A thermistor (thermistance) is mainly used to measure which quantity?',
      options: ['Position', 'Temperature', 'Light', 'Force'],
      correct: 1,
      explain: 'A thermistor (thermistance, CTN or CTP) changes its resistance with temperature. CTN means negative temperature coefficient (resistance falls when temperature rises); CTP means positive. Position uses a potentiometer or encoder, light uses a photodiode or LDR, and force uses a strain gauge.'
    },
    {
      type: 'mcq',
      q: 'A sensor gives 0 V at 0 mm and 10 V at 200 mm, as a straight line. What is its sensitivity?',
      options: ['0.05 V/mm', '0.5 V/mm', '5 V/mm', '20 V/mm'],
      correct: 0,
      explain: 'S = ΔVs/Δx = (10 − 0)/(200 − 0) = 10/200 = 0.05 V/mm. That is 50 mV per millimetre. Check: at 100 mm the sensor gives 5 V, which is half of 10 V, so 0.05 V/mm is correct.'
    },
    {
      type: 'calc',
      q: 'A temperature sensor has a sensitivity of 50 mV/°C and gives 0 V at 0 °C. What voltage does it give at 25 °C? Give the answer in volts.',
      answer: 1.25,
      unit: 'V',
      tolerance: 0.02,
      explain: 'S = 50 mV/°C = 0.05 V/°C. Vs = S·x = 0.05 × 25 = 1.25 V. Convert millivolts to volts first: 50 mV = 0.05 V. A common error is to keep 50 and get 1250, which is in millivolts, not volts.'
    }
  ],
  cards: [
    { q: 'What does a sensor (capteur) do?', a: 'It converts a physical quantity (temperature, position, force, light...) into an electrical signal (usually a voltage). The chain is: sensor → amplifier/filter → CAN → microcontroller.' },
    { q: 'What is the sensitivity of a sensor?', a: 'It is the slope of the output-versus-quantity line: S = ΔVs/Δx, in volts per unit (V/mm, mV/°C...). For a line through zero, Vs = S·x.' },
    { q: 'Which sensor is used for temperature, and which for position?', a: 'Temperature: thermistor (thermistance CTN/CTP), thermocouple, or LM35 (10 mV/°C). Position: potentiometer (potentiomètre), incremental encoder (codeur incrémental), or inductive proximity sensor for metal.' },
    { q: 'Why is the signal from a sensor often amplified and filtered before the CAN?', a: 'The raw voltage is small and may have noise. An amplifier (AOP) raises it to fit the CAN input range, and a filter removes high-frequency noise before conversion.' }
  ]
},
{
  id: 'atc-comparateurs',
  unit: 'atc',
  subject: 'ATC',
  title: 'Comparateurs: make a decision with two voltages',
  purpose: [
    'A comparator looks at an input voltage and asks: is it above or below a threshold?',
    'Its output is a logic level: high or low. It is used for alarms, limits, and level detection.'
  ],
  steps: [
    {
      h: '1. The basic idea',
      p: [
        'A comparator (comparateur) is an AOP with no feedback. It compares the voltage on E+ with the voltage on E−. Because the open-loop gain is huge, the output goes to +Vsat as soon as V+ > V−, and to −Vsat when V+ < V−.',
        'In a logic circuit, the negative supply is often 0 V, so the output goes near +Vcc (high, logic 1) or near 0 V (low, logic 0). The comparator does not produce a voltage in between: it decides.'
      ]
    },
    {
      h: '2. Simple comparator with a fixed threshold',
      p: [
        'A reference voltage Vref is connected to one input. The signal Ve is on the other input. A voltage divider from the supply can make Vref without a separate source.',
        'Example: a temperature alarm. A sensor gives 10 mV/°C. We want an alarm when T > 30 °C, so the threshold is 0.3 V. Connect the sensor to E+ and Vref = 0.3 V to E−. The output goes high when the temperature passes 30 °C.'
      ]
    },
    {
      h: '3. The problem with noise, and the Schmitt trigger',
      p: [
        'If Ve sits near Vref with a little noise, a simple comparator switches on and off many times. Each switch can start an unwanted action.',
        'The Schmitt trigger (comparateur à hystérésis) adds positive feedback to E+. The switching level now depends on the output state: a high threshold V_H when the output is high, and a low threshold V_L when it is low.',
        'The difference V_H − V_L is the hysteresis (hystérésis). It must be larger than the noise. With the signal on E−, the output is high while Ve < V_H and goes low when Ve > V_H; it comes back high only when Ve < V_L. If Vref is set between V_L and V_H, the circuit becomes a window or level detector.'
      ]
    },
    {
      h: '4. Comparator with an open collector (sortie à collecteur ouvert)',
      p: [
        'Some comparators (for example LM393) have an open-collector output. They can only pull the output low. A pull-up resistor (résistance de rappel) to +Vcc is needed to make the high level.',
        'This output is useful to adapt the voltage level to a microcontroller (for example 5 V logic from a 12 V sensor) or to wire several comparator outputs together (wired-AND, ET câblé).'
      ]
    },
    {
      h: '5. Where comparators are used',
      p: [
        'Limit detector (détecteur de seuil): turn on a fan when T > 40 °C, or a lamp when light < a level. Zero-crossing detector (détecteur de passage par zéro): changes state when a sine crosses 0 V; used for synchronization and for chopper control.',
        'Pulse width modulation (commande MLI): compare a sine or DC control voltage with a triangle wave (dents de scie). The output is a pulse train whose duty cycle depends on the control voltage. This is how many choppers control the average voltage.'
      ]
    }
  ],
  formulas: [
    { expr: 'Ve > Vref → S = +Vsat', legend: 'Non-inverting comparator (Ve on E+, Vref on E−). Ve = input voltage (V); Vref = threshold voltage (V); +Vsat = high saturation level (V). If Ve < Vref, S = −Vsat.' },
    { expr: 'Vref = Vcc·R2/(R1 + R2)', legend: 'Threshold made by a voltage divider. Vcc = supply voltage (V); R1 = upper resistor from Vcc to the divider node (Ω); R2 = lower resistor from the node to ground (Ω).' },
    { expr: 'V_H = (R2·Vref + R1·Vsat)/(R1 + R2)', legend: 'High threshold of an inverting Schmitt trigger (V). R1 = feedback resistor from output to E+ (Ω); R2 = resistor from Vref to E+ (Ω); Vsat = positive saturation voltage (V). Signal on E−.' },
    { expr: 'V_L = (R2·Vref − R1·Vsat)/(R1 + R2)', legend: 'Low threshold of the same Schmitt trigger (V). Width of hysteresis: ΔV = V_H − V_L = 2·R1·Vsat/(R1 + R2).' }
  ],
  example: {
    title: 'Worked example: Schmitt trigger with a 0/5 V output',
    problem: [
      'A Schmitt trigger uses an AOP supplied by 0 V and 5 V, so its output is V_HIGH = 5 V or V_LOW = 0 V. R1 = 1 kΩ goes from the output to E+. R2 = 9 kΩ goes from Vref = 2.5 V to E+. The input signal Ve is on E−. Find the two thresholds V_H and V_L, and describe when the output switches.'
    ],
    steps: [
      'When the output is high (5 V), the positive feedback raises E+ above 2.5 V. The two resistors form a divider between 5 V (through R1) and 2.5 V (through R2). V_H = (R2·Vref + R1·V_HIGH)/(R1 + R2) = (9k × 2.5 + 1k × 5)/(10k) = (22.5 + 5)/10 = 2.75 V.',
      'When the output is low (0 V), the same divider gives V_L = (R2·Vref + R1·V_LOW)/(R1 + R2) = (9k × 2.5 + 1k × 0)/(10k) = 22.5/10 = 2.25 V.',
      'The hysteresis width is V_H − V_L = 2.75 − 2.25 = 0.5 V. It is set by the feedback resistor R1: a smaller R1 gives a narrower gap.',
      'The signal is on E−, so the output is high while Ve < 2.75 V. When Ve rises above 2.75 V, the output goes to 0 V. It stays low while Ve > 2.25 V. When Ve falls below 2.25 V, the output goes high again.',
      'Inside the gap (between 2.25 V and 2.75 V), the output keeps its state. A noise of 0.2 V on top of a slow signal cannot make it switch back and forth. Always use the real high and low output levels in the formula; with ±Vsat supplies, use +Vsat and −Vsat.'
    ]
  },
  exam: 'What the exam asks: find the threshold from a divider, say when the output is high or low, compute V_H and V_L of a Schmitt trigger, and explain why hysteresis stops noise from causing extra switching.',
  quiz: [
    {
      type: 'mcq',
      q: 'Which comparator has two different thresholds, one for a rising input and one for a falling input?',
      options: ['A simple non-inverting comparator', 'A Schmitt trigger (comparateur à hystérésis)', 'A follower (suiveur)', 'An integrator (intégrateur)'],
      correct: 1,
      explain: 'A Schmitt trigger (comparateur à hystérésis) uses positive feedback. When the output is high, the threshold is V_H; when the output is low, it is V_L. This gap is the hysteresis. A simple comparator has only one threshold, so noise near that level can make it switch many times.'
    },
    {
      type: 'mcq',
      q: 'For a simple comparator with Ve on E+ and Vref on E−, when is the output at +Vsat?',
      options: ['When Ve > Vref', 'When Ve < Vref', 'Only when Ve = Vref', 'Never; it is always at −Vsat'],
      correct: 0,
      explain: 'In the non-inverting comparator, E+ receives Ve and E− receives Vref. When Ve > Vref, V+ > V−, so the huge gain pushes the output to +Vsat. When Ve < Vref, the output is −Vsat. With no feedback, the output never stays in between.'
    },
    {
      type: 'calc',
      q: 'A Schmitt trigger has R1 = 2 kΩ from S to E+, R2 = 10 kΩ from Vref = 0 V to E+, and saturation levels ±12 V. What is the high threshold V_H in volts?',
      answer: 2,
      unit: 'V',
      tolerance: 0.05,
      explain: 'Use V_H = (R2·Vref + R1·Vsat)/(R1 + R2). With Vref = 0 V, R1 = 2 kΩ, R2 = 10 kΩ, Vsat = 12 V: V_H = (0 + 2000 × 12)/(2000 + 10000) = 24000/12000 = 2 V. The low threshold is V_L = −2 V, so the hysteresis width is 4 V.'
    }
  ],
  cards: [
    { q: 'What does a comparator (comparateur) do?', a: 'It compares an input voltage Ve with a reference Vref. With no feedback, the AOP output is at +Vsat if V+ > V−, and at −Vsat if V+ < V−. It gives a two-state decision, not a linear output.' },
    { q: 'Give the threshold of a divider and the condition for +Vsat in a non-inverting comparator.', a: 'Vref = Vcc·R2/(R1 + R2) (R2 to ground). Non-inverting comparator, Ve on E+: Ve > Vref gives +Vsat; Ve < Vref gives −Vsat.' },
    { q: 'Give the two thresholds of an inverting Schmitt trigger.', a: 'V_H = (R2·Vref + R1·Vsat)/(R1 + R2), V_L = (R2·Vref − R1·Vsat)/(R1 + R2). R1 is from S to E+, R2 is from Vref to E+, signal on E−. Hysteresis width = 2R1·Vsat/(R1 + R2).' },
    { q: 'Why is a Schmitt trigger better than a simple comparator in a noisy circuit?', a: 'Noise near the single threshold of a simple comparator makes the output switch on and off many times. The Schmitt trigger has a gap V_H − V_L. Once it switches, noise smaller than the gap cannot switch it back.' },
    { q: 'How is a comparator used to make a PWM signal (MLI)?', a: 'Compare a control voltage with a triangle wave (dents de scie) on the other input. The output is high while the control voltage is above the triangle, so the duty cycle changes with the control voltage.' }
  ]
},
{
  id: 'atc-microcontroleurs',
  unit: 'atc',
  subject: 'ATC',
  title: 'Microcontrôleurs: a small computer in one chip',
  purpose: [
    'A microcontroller (microcontrôleur) reads inputs, follows a program, and drives outputs.',
    'It is the brain of the automated system: sensors and buttons go in, orders and displays come out.'
  ],
  steps: [
    {
      h: '1. What a microcontroller contains',
      p: [
        'A microcontroller (microcontrôleur) is a complete small computer on one chip: a CPU (unité centrale) that runs the program, a program memory (mémoire programme, Flash or ROM) that keeps the program when power is off, a data memory (mémoire de données, RAM) for variables, and input/output ports (ports d’entrées/sorties, E/S or I/O).',
        'It also has peripherals (périphériques): timers/compteurs (timers), an analog-to-digital converter (CAN), PWM outputs (sorties MLI), and serial links (liaisons série: UART, SPI, I²C). Common school examples: PIC16F84, PIC16F877, Arduino boards.'
      ]
    },
    {
      h: '2. Clock (horloge) and instruction time (temps d’instruction)',
      p: [
        'The clock (horloge) gives the rhythm. It uses an external quartz or a resistor-capacitor circuit. One instruction is not always one clock period: in a classic PIC, each instruction takes four periods of the oscillator.',
        'So T_instruction = 4/f_osc. With f_osc = 4 MHz, T_instruction = 1 µs. With 20 MHz, it is 0.2 µs. The program executes instructions one after the other, except when a jump (saut) or a subroutine call changes the order.'
      ]
    },
    {
      h: '3. Ports, inputs, and outputs',
      p: [
        'Ports are groups of pins, for example PORTA (RA0–RA4) and PORTB (RB0–RB7) on a PIC16F84. Each pin can be configured as an input (entrée) or an output (sortie) by writing a direction register (registre de direction, for example TRISB).',
        'An input reads a logic level: 1 if the voltage is above a high threshold, 0 if it is below a low threshold. A button needs a pull-up or pull-down resistor so the input is not floating (en l’air) when the button is open. An output can light an LED through a resistor, drive a transistor or a relay, or send a logic order to a contactor or a valve (usually through a driver or relay).'
      ]
    },
    {
      h: '4. Timers and PWM (MLI)',
      p: [
        'A timer (timer) counts clock pulses. It is used to make delays (temporisation), measure pulse widths, count events, and generate PWM.',
        'PWM (modulation de largeur d’impulsion, MLI) switches an output high and low fast. The duty cycle α = t_on/T sets the average voltage: ⟨V⟩ ≈ α·V_high for a load that averages the pulses, such as a DC motor. In a microcontroller with a 5 V output, α = 0.4 gives about 2 V average.'
      ]
    },
    {
      h: '5. The program: inputs → process → outputs',
      p: [
        'A microcontroller program is a loop: read the inputs, make a decision with if/else or a state machine, write the outputs. Example: if the start button is pressed, turn on the motor contactor; if the limit switch is reached or the stop button is pressed, turn it off.',
        'For safety, a real machine also needs an emergency stop (arrêt d’urgence) wired in the power circuit, not only in the program. The microcontroller is reliable but a hardware stop is the rule.'
      ]
    },
    {
      h: '6. Microcontroller and GRAFCET',
      p: [
        'A GRAFCET step becomes a state in the program. A transition becomes a condition to move to the next state. Each state sets the outputs and waits for the input condition. This is the link between the ATC automation and the GRAFCET you study in the same unit.'
      ]
    }
  ],
  formulas: [
    { expr: 'T_instruction = 4/f_osc', legend: 'Instruction time of a classic PIC microcontroller (s). f_osc = oscillator frequency (Hz). For example f_osc = 4 MHz gives 1 µs.' },
    { expr: 'α = t_on/T', legend: 'Duty cycle (rapport cyclique) of a PWM signal (no unit, 0 to 1). t_on = high time (s); T = period (s); T = 1/f_PWM.' },
    { expr: '⟨V⟩ ≈ α·V_high', legend: 'Average voltage of a PWM signal (V). α = duty cycle; V_high = high output voltage (V), for example 5 V. The load must average the pulses.' },
    { expr: 'résolution = 1/2ⁿ', legend: 'Relative resolution of an n-bit CAN in the microcontroller (no unit). A larger n gives finer detail; for n = 10 bits, 1/1024.' }
  ],
  example: {
    title: 'Worked example: instruction time and PWM',
    problem: [
      'A PIC microcontroller runs with an oscillator at f_osc = 4 MHz. (a) Find the instruction time. (b) The output pin gives 5 V with a PWM signal of frequency 1 kHz and t_on = 0.4 ms. Find the duty cycle and the average voltage. (c) The same PWM with a 50% duty cycle controls a DC motor from a 24 V supply through a driver. Find the average motor voltage.'
    ],
    steps: [
      '(a) T_instruction = 4/f_osc = 4/(4×10⁶) = 1×10⁻⁶ s = 1 µs. The program runs about one million instructions per second (if each instruction is one instruction cycle).',
      '(b) The period is T = 1/f = 1/1000 = 1 ms. α = t_on/T = 0.4/1 = 0.4. Average voltage: ⟨V⟩ ≈ α·V_high = 0.4 × 5 = 2 V.',
      '(c) With α = 0.5 and a 24 V supply, ⟨V⟩ ≈ 0.5 × 24 = 12 V. The motor sees an average of 12 V, even though each pulse is 24 V high.'
    ]
  },
  exam: 'What the exam asks: name the parts of a microcontroller, compute the instruction time from f_osc, find the duty cycle and average voltage of a PWM output, explain the role of a port, a timer, and a CAN, and write the input → process → output logic of a simple automaton.',
  quiz: [
    {
      type: 'mcq',
      q: 'Which part of a microcontroller keeps the program when the power is off?',
      options: ['The RAM (mémoire de données)', 'The program memory (mémoire programme, Flash/ROM)', 'The clock (horloge)', 'The input/output ports (ports E/S)'],
      correct: 1,
      explain: 'The program memory (mémoire programme, Flash or ROM) keeps the program without power. The RAM (mémoire de données) holds variables and loses them when power is off. The clock gives the rhythm, and the ports connect inputs and outputs.'
    },
    {
      type: 'mcq',
      q: 'A PIC16F84 has an oscillator at 20 MHz. What is the instruction time?',
      options: ['50 µs', '5 µs', '0.2 µs', '20 µs'],
      correct: 2,
      explain: 'For a classic PIC, T_instruction = 4/f_osc = 4/(20×10⁶) = 0.2×10⁻⁶ s = 0.2 µs. A common error is to use 1/f_osc = 0.05 µs, which is the oscillator period, not the instruction time.'
    },
    {
      type: 'calc',
      q: 'A microcontroller output gives a PWM signal between 0 V and 5 V with a duty cycle of 40%. What is the average output voltage in volts?',
      answer: 2,
      unit: 'V',
      tolerance: 0.05,
      explain: '⟨V⟩ ≈ α·V_high = 0.40 × 5 = 2.0 V. The duty cycle 40% means the output is high for 40% of each period. A load that averages the pulses (like a DC motor or a lamp) sees about 2 V. If you got 3 V, you used the low time (1 − α) instead of α.'
    }
  ],
  cards: [
    { q: 'Name the main parts of a microcontroller (microcontrôleur).', a: 'CPU, program memory (Flash/ROM), data memory (RAM), clock, input/output ports, and peripherals such as timers, CAN, PWM, and serial links.' },
    { q: 'Give the instruction time formula for a classic PIC and one example.', a: 'T_instruction = 4/f_osc. At f_osc = 4 MHz, T_instruction = 4/(4×10⁶) = 1 µs. At 20 MHz, it is 0.2 µs.' },
    { q: 'What is the role of the input/output ports?', a: 'They connect the microcontroller to the outside. A pin is configured as input (reads a button, sensor) or output (drives an LED, transistor, relay). A button needs a pull-up or pull-down resistor.' },
    { q: 'Give the PWM average voltage formula.', a: 'α = t_on/T, and ⟨V⟩ ≈ α·V_high. For a 5 V output at 40% duty cycle, the average is about 2 V. The load must average the pulses.' },
    { q: 'How does a GRAFCET step appear in a microcontroller program?', a: 'A step becomes a state in a loop or state machine. Each state sets the outputs, then waits for the input condition of the transition (if/else) to move to the next state.' }
  ]
}
);
window.STUDY_LESSONS = window.STUDY_LESSONS || [];
window.STUDY_LESSONS.push(
{
  id: 'atc-abel',
  unit: 'atc',
  subject: 'ATC',
  title: 'Langage Abel: describe logic in text',
  purpose: [
    'ABEL (langage Abel) is a text language that describes a digital logic circuit.',
    'It writes equations, truth tables, or state diagrams for a programmable logic device (PLD).'
  ],
  steps: [
    {
      h: '1. What ABEL is for',
      p: [
        'A programmable logic device (PLD, circuit logique programmable) contains gates and flip-flops that you can configure. ABEL (langage Abel) is one way to describe what the device must do. It is a hardware description language: it describes gates and connections, not a list of CPU steps.',
        'A PLD is used for small custom logic: decoding, alarms, simple sequences. In the exam, ABEL shows up as a short file, a truth table, or a logic equation to complete.'
      ]
    },
    {
      h: '2. The shape of an ABEL file',
      p: [
        'A file starts with MODULE name; and ends with END name. Inside, you declare the inputs and outputs with PIN, then you describe the function.',
        'Example declaration: A, B PIN; declares inputs A and B. S PIN ISTYPE \'com\'; declares an output S of combinational type (its value depends only on the inputs now). A registered output (séquentiel) uses ISTYPE \'reg\'; it keeps its value until the clock changes.'
      ]
    },
    {
      h: '3. Four ways to describe the same circuit',
      p: [
        'Schematic (schéma): you draw gates and wires. Truth table (table de vérité): you list the output for every input combination. Equations (équations): you write the logic with AND, OR, NOT, XOR. State diagram (diagramme d’états): you list the states and the conditions to move between them.',
        'For combinational logic, equations and truth tables are easy to convert into each other. For sequential logic (a sequence, a counter, a lift), the state diagram is the natural description.'
      ]
    },
    {
      h: '4. The operators',
      p: [
        '! is NOT (inversion), & is AND (ET), # is OR (OU), $ is XOR (OU exclusif). For example, S = A & !B means S is 1 only when A = 1 and B = 0.',
        'Equations end with a semicolon. Multiplication (&) is done before addition (#), but use brackets to be clear: S = (A & B) # (C & !D);. The XOR S = A $ B gives 1 when A and B are different.',
        'A truth table is written with TRUTH_TABLE ([A, B] -> S), then one line per combination: [0, 0] -> 0; and so on.'
      ]
    },
    {
      h: '5. Truth table and equations: the link',
      p: [
        'Every row of the truth table with output 1 gives one product term (minterm) with AND. Rows with output 0 give terms with NOT. Then you OR the terms that give 1.',
        'Example: S = 1 for (A,B) = (0,1) and (1,0). That gives S = (!A & B) # (A & !B). This is exactly A $ B. A truth table with 3 inputs has 2³ = 8 rows; with n inputs it has 2ⁿ rows.'
      ]
    },
    {
      h: '6. State diagrams for sequential logic',
      p: [
        'A state diagram lists states (circles or a list), for example OFF and ON. Each state has a name and a condition for the next state.',
        'A small ABEL state description uses STATE_DIAGRAM and IF ... THEN ... ELSE ... GOTO. Example idea: STATE OFF: IF start THEN ON ELSE OFF; STATE ON: IF stop THEN OFF ELSE ON. This is a start/stop latch with memory. The clock (or a synchronous update) moves the circuit from the present state to the next state when the condition is true.'
      ]
    }
  ],
  formulas: [
    { expr: 'S = A & B', legend: 'AND (ET): S = 1 only when A = 1 and B = 1. A and B are logic inputs (0 or 1); S is the logic output.' },
    { expr: 'S = A # B', legend: 'OR (OU): S = 1 when A = 1, or B = 1, or both. A, B = logic inputs; S = logic output.' },
    { expr: 'S = !A', legend: 'NOT (inversion): S is the opposite of A. If A = 1, S = 0; if A = 0, S = 1.' },
    { expr: 'S = A $ B', legend: 'XOR (OU exclusif): S = 1 when A and B are different (0,1 or 1,0). S = 0 when they are equal (0,0 or 1,1).' },
    { expr: 'S = (A & !B) # (!A & B)', legend: 'Same XOR written with AND, OR, NOT. Each bracket is one case where the inputs differ.' }
  ],
  example: {
    title: 'Worked example: alarm for two doors',
    problem: [
      'An alarm S must turn on when exactly one of two doors A and B is open. A = 1 means door A is open, B = 1 means door B is open. (a) Make the truth table. (b) Write the equation with AND, OR, NOT. (c) Write it with XOR. (d) Write a short ABEL file.'
    ],
    steps: [
      '(a) Truth table: [0,0] -> 0 (both closed); [0,1] -> 1 (only B open); [1,0] -> 1 (only A open); [1,1] -> 0 (both open: not "exactly one").',
      '(b) Take the rows where S = 1. Row [0,1] gives !A & B. Row [1,0] gives A & !B. OR the two terms: S = (!A & B) # (A & !B).',
      '(c) This is the XOR function: S = A $ B.',
      '(d) ABEL file: MODULE alarm; A, B PIN; S PIN ISTYPE \'com\'; EQUATIONS S = A $ B; END alarm. The semicolons end the statements.',
      'Check: if both doors open, A = B = 1. XOR gives 0, so the alarm is off. If you want an alarm when at least one door is open, use OR: S = A # B. Read the wording carefully.'
    ]
  },
  exam: 'What the exam asks: convert between a truth table and an equation, complete a short ABEL file, find the output for a given input, and choose a state diagram for a circuit that must remember a sequence.',
  quiz: [
    {
      type: 'mcq',
      q: 'In the ABEL language, which operator means OR?',
      options: ['&', '#', '!', '$'],
      correct: 1,
      explain: 'In ABEL: & is AND, # is OR, ! is NOT, and $ is XOR. For example, S = A # B is 1 when A or B is 1. A common mistake is to read # as "number" or as AND. Learn the four symbols as a short list.'
    },
    {
      type: 'mcq',
      q: 'A circuit must remember whether a motor is ON or OFF and move between states. Which description is most natural?',
      options: ['A pin list', 'A truth table only', 'A state diagram (diagramme d’états)', 'A resistor divider'],
      correct: 2,
      explain: 'A state diagram shows states (OFF, ON) and the conditions to move between them (start, stop). It is made for sequential logic that has memory. A truth table alone lists outputs for inputs now, with no memory. A pin list only names the connections.'
    },
    {
      type: 'calc',
      q: 'How many rows does a truth table with 3 inputs have? Give the number of rows.',
      answer: 8,
      unit: 'rows',
      tolerance: 0,
      explain: 'Each input can be 0 or 1, so with n inputs there are 2ⁿ combinations. For n = 3, 2³ = 2 × 2 × 2 = 8 rows. The rows go from 000 to 111. For 4 inputs there would be 16 rows.'
    }
  ],
  cards: [
    { q: 'What do the ABEL operators &, #, !, and $ mean?', a: '& = AND (ET), # = OR (OU), ! = NOT (inversion), $ = XOR (OU exclusif). Example: S = A $ B is 1 when A and B are different.' },
    { q: 'What is the general shape of an ABEL file?', a: 'MODULE name; PIN declarations (with ISTYPE \'com\' or \'reg\'); EQUATIONS, TRUTH_TABLE, or STATE_DIAGRAM; END name. Semicolons end the statements.' },
    { q: 'Name the four ways to describe a logic circuit.', a: 'Schematic (schéma), truth table (table de vérité), equations (équations), and state diagram (diagramme d’états). Equations and truth tables suit combinational logic; state diagrams suit sequential logic.' },
    { q: 'Write the XOR function with AND, OR, NOT, and with the ABEL operator.', a: 'S = (!A & B) # (A & !B), or S = A $ B. It is 1 when A and B are different: (A,B) = (0,1) or (1,0).' },
    { q: 'How many rows does a truth table have for n inputs?', a: '2ⁿ rows. For 3 inputs: 8 rows (000 to 111). For 4 inputs: 16 rows.' }
  ]
},
{
  id: 'atc-grafcet',
  unit: 'atc',
  subject: 'ATC',
  title: 'GRAFCET: describe a machine step by step',
  purpose: [
    'GRAFCET describes how an automated machine moves from step to step.',
    'It links each step (étape) to its actions and to the condition that allows the next step.'
  ],
  steps: [
    {
      h: '1. What GRAFCET is',
      p: [
        'GRAFCET (Graphe Fonctionnel de Commande Étape-Transition) is a graphical language for sequential systems. It shows the order of steps, not the wiring. It has two levels: level 1 (niveau 1, partie opérative) describes the actions on the machine, such as A+ (extend cylinder A); level 2 (niveau 2, partie commande) describes the orders to the preactuators (valves, contactors) and the sensor inputs.',
        'At school, you often write the level 1 GRAFCET first, then translate it to level 2 with the inputs and outputs of the PLC or microcontroller.'
      ]
    },
    {
      h: '2. The basic elements',
      p: [
        'A step (étape) is a square. The initial step (étape initiale) is a double square. A transition (transition) is a short horizontal bar. A receptivity (réceptivité) is the condition written next to the transition. Directed links (liaisons orientées) show the direction of the sequence. An action (action) is written in a rectangle attached to the step.',
        'At any time a step is active (active, X = 1) or inactive (X = 0). An action attached to a step is done while that step is active, unless it is a conditional or stored action.'
      ]
    },
    {
      h: '3. How a GRAFCET evolves: validation and firing',
      p: [
        'A transition is validated (validée) when all the steps immediately before it are active. It is fired (franchi) when it is validated and its receptivity is true (vraie).',
        'When it fires, the steps before it are deactivated and the steps after it are activated at the same instant. The five rules (règles) say: (1) the initial situation is the active initial step; (2) a transition fires when validated and its receptivity is true; (3) firing activates the next steps and deactivates the previous ones at the same instant; (4) several transitions can fire at the same time if they are independent; (5) if a step is both activated and deactivated at the same time, it stays active.'
      ]
    },
    {
      h: '4. Actions and their notation',
      p: [
        'Continuous action: done all the time the step is active. On activation (à l’activation): done once when the step becomes active, noted with S (set) in level 2. On deactivation (à la désactivation): done once when the step stops, noted with R (reset).',
        'Conditional action: attached to a step but done only if a condition is true, for example A+ if m (where m is a start button). Timed action or timed receptivity (temporisation): noted with the time and the step, for example 5s/X2 means "5 seconds after step 2 becomes active". This is used to wait before the next transition.'
      ]
    },
    {
      h: '5. Structures: sequence, OR, AND, loops',
      p: [
        'A linear sequence is one step after another. A loop goes back to an earlier step when a condition is true.',
        'Divergence in OR (divergence en OU): after a step, two transitions lead to two branches. Only one branch is taken, depending on which receptivity is true. Convergence in OR brings the branches back to one step.',
        'Divergence in AND (divergence en ET): after a transition, several steps become active at the same time and several branches run in parallel. Convergence in AND (convergence en ET) waits for all branches to finish, then one transition continues the sequence. A macro-step (macro-étape) replaces a group of steps and transitions to keep the drawing simple; a task (tâche) groups actions for coordination or synchronization between parts of a machine.'
      ]
    },
    {
      h: '6. Worked sequence: a cylinder A goes out and back',
      p: [
        'Level 1 GRAFCET for a cylinder A: Step 0 (initial, double square): wait. Transition 0→1: m (start button pressed). Step 1: action A+ (cylinder extends). Transition 1→2: a1 (sensor: cylinder at the extended end). Step 2: action A− (cylinder retracts). Transition 2→0: a0 (sensor: cylinder at rest). Then it waits at step 0 again.',
        'Level 2 translation: step 1 sets the output that opens the valve to extend, and step 2 sets the output that orders retraction. The receptivities m, a1, a0 are inputs. If start is a push button, the operator presses it briefly; m goes true and then false, but the GRAFCET already moved to step 1 and does not need m to stay true.'
      ]
    }
  ],
  formulas: [
    { expr: 'T_ij = X_i · r_ij', legend: 'Firing condition of the transition from step i to step j. X_i = 1 when step i is active; r_ij = receptivity (1 when true, 0 when false); T_ij = 1 when the transition is validated and fires.' },
    { expr: 'X1 = 1 → action A+', legend: 'An action attached to step 1 is done while step 1 is active. X1 = activity of step 1 (0 or 1); A+ = extend cylinder A. At level 2, the output order is on while X1 is on.' },
    { expr: 't/X2 (for example 5s/X2)', legend: 'Timed notation: the condition becomes true the given time t after step 2 becomes active. t in seconds (s); X2 = activity of step 2. Example: 5s/X2 becomes true 5 s after X2 rises to 1.' },
    { expr: 'X_i = 1 (active) or 0 (inactive)', legend: 'Activity of step i. A step is active (X_i = 1) when the sequence is in it. An action attached to step i is done while X_i = 1. After a transition fires, X_i goes to 0 and the next step goes to 1 at the same instant.' }
  ],
  example: {
    title: 'Worked example: follow the sequence',
    problem: [
      'A cylinder A has the GRAFCET: step 0 (initial) → [m] → step 1: A+ → [a1] → step 2: A− → [a0] → step 0. At t = 0 s, step 0 is active. The start button m is pressed at t = 1 s. Sensor a1 becomes true at t = 3 s. Sensor a0 becomes true at t = 5 s. (a) Which steps are active at t = 0.5 s, t = 2 s, t = 4 s, and t = 6 s? (b) What does the cylinder do between these times? (c) What if a timed receptivity 10s/X2 replaces a0: when does the sequence return to step 0?'
    ],
    steps: [
      'At t = 0.5 s: only step 0 is active. The cylinder is at rest. The transition 0→1 is validated (X0 = 1), but m is false, so it does not fire.',
      'At t = 1 s: m becomes true, so the transition fires. Step 0 goes off and step 1 goes on. From t = 1 s the action A+ is done: the cylinder extends.',
      'At t = 2 s: step 1 is active. A+ is still on. The transition 1→2 is validated, but a1 is false yet (it becomes true at t = 3 s).',
      'At t = 3 s: a1 is true, so 1→2 fires. Step 1 goes off, step 2 goes on. From t = 3 s the action A− is done: the cylinder retracts.',
      'At t = 4 s: step 2 is active, A− is on. At t = 5 s, a0 becomes true, so 2→0 fires. Step 0 is active again and the cylinder is at rest. So at t = 6 s, only step 0 is active.',
      '(c) If the transition 2→0 uses 10s/X2, it fires 10 s after step 2 became active. Step 2 became active at t = 3 s, so it fires at t = 13 s. The receptivity 10s/X2 is false before t = 13 s, even if the cylinder is already back.'
    ]
  },
  exam: 'What the exam asks: complete a GRAFCET, say which steps are active after a series of events, write level 2 orders, explain OR and AND branches, and use timed notation, macro-steps, and tasks correctly.',
  quiz: [
    {
      type: 'mcq',
      q: 'A transition is validated, but its receptivity is false. What happens?',
      options: ['It fires at once', 'It waits: it cannot fire until the receptivity becomes true', 'The previous step goes off immediately', 'The next step becomes active for one second only'],
      correct: 1,
      explain: 'Validation means all steps before the transition are active. Firing needs validation AND a true receptivity. If the receptivity is false, the transition waits. The previous step stays active, and the next step stays inactive.'
    },
    {
      type: 'mcq',
      q: 'Which symbol shows the initial step (étape initiale)?',
      options: ['A single square', 'A double square', 'A short horizontal bar', 'A circle'],
      correct: 1,
      explain: 'The initial step (étape initiale) is drawn as a double square. A single square is an ordinary step, a short horizontal bar is a transition, and a circle is used in state diagrams, not GRAFCET. Only the initial step is active at the start.'
    },
    {
      type: 'calc',
      q: 'A GRAFCET has the timed receptivity 10s/X3 on a transition after step 3. Step 3 becomes active at t = 4 s. At what time t does the receptivity become true? Give the time in seconds.',
      answer: 14,
      unit: 's',
      tolerance: 0.1,
      explain: 'The notation 10s/X3 means "10 seconds after step 3 becomes active". Step 3 becomes active at t = 4 s, so the receptivity becomes true at 4 + 10 = 14 s. Do not add the time to t = 0; start from the moment the step becomes active.'
    }
  ],
  cards: [
    { q: 'Name the basic elements of a GRAFCET.', a: 'Step (étape, square), initial step (étape initiale, double square), transition (transition, horizontal bar), receptivity (réceptivité, condition), directed link, and action (action, rectangle attached to the step).' },
    { q: 'When does a GRAFCET transition fire, and what happens then?', a: 'It fires when it is validated (all previous steps active) AND its receptivity is true. Then previous steps go off and following steps go on at the same instant.' },
    { q: 'What is the difference between level 1 and level 2 of a GRAFCET?', a: 'Level 1 (partie opérative) describes actions on the machine, such as A+ (extend cylinder). Level 2 (partie commande) gives orders to preactuators (valve, contactor) from sensor inputs and step activity.' },
    { q: 'What is the difference between an OR branch and an AND branch?', a: 'OR divergence (divergence en OU): only one of the branches is taken, depending on which receptivity is true. AND divergence (divergence en ET): all branches start at the same time and run in parallel; AND convergence waits for all of them to finish.' },
    { q: 'What are a macro-step and a task, and how do you read 5s/X2?', a: 'A macro-step (macro-étape) replaces a group of steps and transitions to simplify the drawing. A task (tâche) groups actions for synchronization between machine parts. 5s/X2 is true 5 seconds after step 2 becomes active.' }
  ]
},
{
  id: 'atc-asservissement',
  unit: 'atc',
  subject: 'ATC',
  title: 'Asservissement: make the output follow the command',
  purpose: [
    'An asservissement (feedback control system) makes an output follow a command, even with disturbances.',
    'It measures the output, compares it with the command, and corrects the error.'
  ],
  steps: [
    {
      h: '1. Open loop and closed loop',
      p: [
        'Open loop (boucle ouverte): the system applies the command without checking the result. Example: a heater that runs for 10 minutes on a timer, whatever the room temperature.',
        'Closed loop (boucle fermée, asservissement): a sensor measures the output and sends it back to the input. The system compares the measurement with the command and corrects the difference. Example: a heater with a thermometer that stops when the room reaches 20 °C.'
      ]
    },
    {
      h: '2. The block diagram (schéma-bloc)',
      p: [
        'The chain is: command (consigne) → comparator (comparateur) → error (écart) ε → controller (correcteur) → actuator (actionneur) → process (processus) → output (grandeur réglée). A sensor (capteur) in the feedback path (chaîne de retour) measures the output and sends the measurement m back to the comparator.',
        'The comparator computes the error: ε = c − m. If the measurement equals the command, the error is zero and the controller does not need to change anything. If a disturbance (perturbation) changes the output, the error grows and the controller acts against it.'
      ]
    },
    {
      h: '3. The three qualities: precision, speed, stability',
      p: [
        'Precision (précision): the output stays close to the command in steady state. The remaining difference is the static error (erreur statique).',
        'Speed (rapidité): the output reaches the new value quickly. It is measured by the response time (temps de réponse), often the time to reach 95% of the final value.',
        'Stability (stabilité): the output settles instead of oscillating without end. A stable system returns to rest after a disturbance. An unstable system has growing oscillations. Good design is a compromise between these three.'
      ]
    },
    {
      h: '4. First-order system (système du premier ordre)',
      p: [
        'A first-order system has one time constant τ (constante de temps). Its transfer function is H(p) = K/(1 + τ·p), where K is the static gain and p is the Laplace variable. In time domain: τ·ds/dt + s = K·e.',
        'For a step input of amplitude E, the response is s(t) = K·E·(1 − e^(−t/τ)). At t = τ the output is at 63% of its final value. At t = 3τ it is at about 95%. The response time at 5% is t_r ≈ 3τ. The final value is K·E.'
      ]
    },
    {
      h: '5. Second-order system (système du deuxième ordre)',
      p: [
        'A second-order system has a natural angular frequency ω0 (pulsation propre) and a damping ratio m (coefficient d’amortissement). Its transfer function is H(p) = K/(1 + (2m/ω0)·p + (p/ω0)²).',
        'If m > 1, the response is slow and has no overshoot (dépassement). If m = 1, it is the fastest without overshoot (critical damping). If m < 1, the response oscillates and overshoots before settling. A damping around m ≈ 0.7 is a good compromise: fast, with only a small overshoot.'
      ]
    },
    {
      h: '6. Correctors (correcteurs) and examples',
      p: [
        'A proportional corrector (correcteur proportionnel, P) multiplies the error by a gain. It reduces the static error and makes the system faster, but too much gain can make it unstable. An integral corrector (correcteur intégral, I) adds up the error over time and cancels the static error. A derivative corrector (correcteur dérivé, D) reacts to the speed of change of the error and can improve stability. A PID combines the three.',
        'Examples of asservissements: speed control of a DC motor with a tachogenerator (génératrice tachy, which gives a voltage proportional to Ω); position control of a robot arm; temperature control in an oven. In each case, the sensor is the key: without a good measurement, the loop cannot correct the error.'
      ]
    }
  ],
  formulas: [
    { expr: 'ε(t) = c(t) − m(t)', legend: 'Error (écart) in the comparator (V or the unit of the output). c = command (consigne); m = measurement from the sensor (image of the output).' },
    { expr: 'H(p) = K/(1 + τ·p)', legend: 'First-order transfer function (open-loop or forward chain). K = static gain (unit of output per unit of input); τ = time constant (s); p = Laplace variable.' },
    { expr: 's(t) = K·E·(1 − e^(−t/τ))', legend: 'Step response of a first-order system to a command step of amplitude E. K = static gain; τ = time constant (s); t = time (s). At t = τ: s = 0.63·K·E. At t = 3τ: s ≈ 0.95·K·E.' },
    { expr: 't_r(5%) ≈ 3·τ', legend: 'Response time to 95% of the final value (s); τ = time constant (s).' },
    { expr: 'H(p) = K/(1 + (2m/ω0)·p + (p/ω0)²)', legend: 'Second-order transfer function. K = static gain; m = damping ratio (no unit); ω0 = natural angular frequency (rad/s); p = Laplace variable.' },
    { expr: 'H_BF(p) = H(p)/(1 + H(p))', legend: 'Closed-loop transfer function with unity negative feedback (no sensor gain). H(p) = forward transfer function; H_BF(p) = closed-loop transfer function.' }
  ],
  example: {
    title: 'Worked example: step response of a first-order system',
    problem: [
      'A speed control has a forward transfer function H(p) = 50/(1 + 0.2·p), where the output is in rad/s and the input in volts. A step command of E = 2 V is applied. (a) Find the final speed. (b) Find the speed at t = 0.2 s and t = 0.6 s. (c) Find the 5% response time. (d) In closed loop, the setpoint is 100 rad/s; at steady state the sensor returns 96 rad/s. Find the error.'
    ],
    steps: [
      '(a) Static gain K = 50 (rad/s per V), time constant τ = 0.2 s. Final speed: s∞ = K·E = 50 × 2 = 100 rad/s.',
      '(b) s(t) = K·E·(1 − e^(−t/τ)). At t = 0.2 s = τ: s = 100 × (1 − e⁻¹) = 100 × 0.632 = 63.2 rad/s.',
      'At t = 0.6 s = 3τ: s = 100 × (1 − e⁻³) = 100 × 0.950 = 95.0 rad/s.',
      '(c) The 5% response time is t_r ≈ 3τ = 3 × 0.2 = 0.6 s. The output reaches about 95% of its final value in 0.6 s.',
      '(d) Error: ε = c − m = 100 − 96 = 4 rad/s. The controller uses this error to raise the input. If the error is zero, the measurement equals the command.'
    ]
  },
  exam: 'What the exam asks: draw or read a block diagram, compute the error, read τ and t5% from a step response, identify overshoot and damping, and explain the role of the sensor, the comparator, and the corrector.',
  quiz: [
    {
      type: 'mcq',
      q: 'What does the comparator in a closed loop calculate?',
      options: ['The product of the command and the measurement', 'The error: command minus measurement', 'The sensor gain', 'The final value of the output'],
      correct: 1,
      explain: 'The comparator (comparateur) receives the command (consigne) and the measurement (mesure) from the sensor. It gives the error (écart): ε = c − m. The controller then acts on this error to reduce it. Multiplying would mix the two signals, and the sensor gain belongs to the feedback path.'
    },
    {
      type: 'mcq',
      q: 'For a first-order step response, when does the output reach about 95% of its final value?',
      options: ['At t = τ', 'At t = 2τ', 'At t = 3τ', 'At t = 5τ'],
      correct: 2,
      explain: 'The response is s(t) = K·E·(1 − e^(−t/τ)). At t = τ it reaches 63%, at t = 2τ about 86%, and at t = 3τ about 95% (1 − e⁻³ = 0.950). That is why the 5% response time is taken as t_r ≈ 3τ.'
    },
    {
      type: 'calc',
      q: 'A first-order system has static gain K = 4 and receives a step command of E = 2 V. What is its final output in volts?',
      answer: 8,
      unit: 'V',
      tolerance: 0.05,
      explain: 'In steady state the time derivative is zero, so s∞ = K·E = 4 × 2 = 8 V. The time constant τ changes how fast the output reaches 8 V, not the final value. At t = τ the output would be 0.632 × 8 = 5.06 V.'
    }
  ],
  cards: [
    { q: 'Draw the blocks of an asservissement in words and give the error formula.', a: 'Command (consigne) → comparator → error ε → corrector → actuator → process → output; a sensor in the feedback path returns the measurement. ε = c − m.' },
    { q: 'What are the three qualities of a controlled system?', a: 'Precision (small static error), speed (short response time), and stability (output settles, no growing oscillations). Good design is a compromise between them.' },
    { q: 'Give the first-order step response and the key values at τ and 3τ.', a: 's(t) = K·E·(1 − e^(−t/τ)). Final value K·E. At t = τ, 63% of final; at t = 3τ, about 95%; so t_r(5%) ≈ 3τ. K = static gain, τ = time constant, E = step amplitude.' },
    { q: 'What does the damping ratio m of a second-order system change?', a: 'm > 1: slow, no overshoot. m = 1: fastest without overshoot. m < 1: oscillations and overshoot (dépassement). m ≈ 0.7 is a good compromise: fast with a small overshoot.' },
    { q: 'What do the P, I, and D correctors do?', a: 'P (proportional) reduces the static error and speeds up the response, but too much gain can make it unstable. I (integral) cancels the static error. D (derivative) reacts to the rate of change of the error and improves stability. PID combines them.' }
  ]
}
);
window.STUDY_LESSONS = window.STUDY_LESSONS || [];
window.STUDY_LESSONS.push(
{
  id: 't-energie',
  unit: 't',
  subject: 'Transmettre',
  title: 'Transmettre: mechanical power, torque, and efficiency',
  purpose: [
    'Carry mechanical power from a motor to the machine that uses it.',
    'A transmission (transmission) adapts speed and torque, and it loses some power.'
  ],
  steps: [
    {
      h: '1. Mechanical power (puissance mécanique)',
      p: [
        'A rotating shaft carries power P = C·ω. C is the torque (couple) in N·m and ω is the angular speed (vitesse angulaire) in rad/s. A motor that spins fast with a small torque can use a transmission to turn slowly with a large torque.',
        'Shaft speeds are often given in rev/min (tr/min). Convert with ω = 2π·N/60. For example, 1500 rev/min gives ω = 157 rad/s.'
      ]
    },
    {
      h: '2. The power chain (chaîne d’énergie)',
      p: [
        'The chain is: energy source → motor (moteur) → coupling or transmission (accouplement, poulies, engrenages) → load (effecteur, charge). The motor converts electrical or pneumatic power into mechanical power. The transmission carries it to the load.',
        'Power is not created by the transmission. For an ideal transmission, C_s·ω_s = C_e·ω_e. If the speed goes down by a factor r, the torque goes up by the same factor r. In a real transmission, friction and deformation waste some power, so the output power is smaller.'
      ]
    },
    {
      h: '3. Efficiency (rendement)',
      p: [
        'Efficiency is η = P_s/P_e. It is always less than 1 (or less than 100%). P_e is the input power and P_s is the output power. The lost power becomes heat, noise, or wear.',
        'When several stages are in series, their efficiencies multiply: η_total = η1·η2·... . For example, a gearbox with η = 0.95 and a belt with η = 0.90 gives 0.95 × 0.90 = 0.855, or 85.5%.'
      ]
    },
    {
      h: '4. Torque and speed with efficiency',
      p: [
        'From P_s = η·P_e, we get C_s·ω_s = η·C_e·ω_e. With the ratio r = ω_s/ω_e, the output torque is C_s = η·C_e/r. A reducer has r < 1, so the torque is multiplied by about 1/r, reduced slightly by the efficiency.',
        'Do not mix up the input and output. The input is on the motor side (moteur, menant, drive), and the output is on the load side (charge, mené, driven).'
      ]
    },
    {
      h: '5. Couplings (accouplements) and their jobs',
      p: [
        'A coupling (accouplement) connects two shafts. A rigid coupling (accouplement rigide) joins shafts in perfect alignment. A flexible coupling (accouplement élastique) accepts a small misalignment and absorbs shocks. A universal joint (cardan) accepts a larger angle between shafts.',
        'A clutch (embrayage) can connect and disconnect the load while the motor runs. A brake (frein) stops or holds the load. A torque limiter (limiteur de couple) slips when the torque passes a set value, which protects the machine. A freewheel (roue libre) transmits the movement in one direction only.'
      ]
    },
    {
      h: '6. How to solve a power-chain exercise',
      p: [
        'Convert all speeds to rad/s. Use P = C·ω to move between torque, speed, and power. Apply the efficiency at each stage (multiply). Use C_s·ω_s = η·C_e·ω_e to pass from the motor side to the load side. Check that the units are W, N·m, and rad/s.'
      ]
    }
  ],
  formulas: [
    { expr: 'P = C·ω', legend: 'Mechanical power (W). C = torque (couple) (N·m); ω = angular speed (rad/s).' },
    { expr: 'ω = 2π·N/60', legend: 'Convert speed from rev/min to rad/s. N = speed (rev/min, tr/min); ω = angular speed (rad/s).' },
    { expr: 'η = P_s/P_e', legend: 'Efficiency (rendement), no unit or %; always less than 1. P_s = output power (W); P_e = input power (W).' },
    { expr: 'η_total = η1·η2·η3·...', legend: 'Total efficiency of stages in series (no unit). η1, η2, η3 = efficiency of each stage.' },
    { expr: 'C_s·ω_s = η·C_e·ω_e', legend: 'Power relation through a transmission. C_s = output torque (N·m); ω_s = output speed (rad/s); C_e = input torque (N·m); ω_e = input speed (rad/s); η = efficiency. With r = ω_s/ω_e, C_s = η·C_e/r.' }
  ],
  example: {
    title: 'Worked example: motor, reducer, load',
    problem: [
      'A motor gives P_e = 500 W at N_e = 1500 rev/min. A reducer has efficiency η = 0.85 and gives an output speed N_s = 300 rev/min. Find the input torque C_e, the output power P_s, and the output torque C_s.'
    ],
    steps: [
      'Input angular speed: ω_e = 2π × 1500/60 = 157.1 rad/s.',
      'Input torque: C_e = P_e/ω_e = 500/157.1 = 3.18 N·m.',
      'Output power: P_s = η·P_e = 0.85 × 500 = 425 W.',
      'Output angular speed: ω_s = 2π × 300/60 = 31.42 rad/s.',
      'Output torque: C_s = P_s/ω_s = 425/31.42 = 13.53 N·m.',
      'Check with the ratio: r = N_s/N_e = 300/1500 = 0.2. C_s = η·C_e/r = 0.85 × 3.18/0.2 = 13.5 N·m. The speed is divided by 5 and the torque is multiplied by about 4.25.'
    ]
  },
  exam: 'What the exam asks: convert rev/min to rad/s, compute power, efficiency, or torque on each shaft, combine efficiencies in series, and explain the role of a clutch, brake, torque limiter, or freewheel.',
  quiz: [
    {
      type: 'mcq',
      q: 'A reducer lowers the speed of a shaft. With losses, what happens to the output torque?',
      options: ['It decreases', 'It increases', 'It stays exactly the same', 'It becomes zero'],
      correct: 1,
      explain: 'A reducer has r = ω_s/ω_e < 1. With efficiency η, C_s = η·C_e/r. The factor 1/r is greater than 1, so the torque increases (a little less than ideally because of η). Lower speed with higher torque is the purpose of a reducer.'
    },
    {
      type: 'mcq',
      q: 'Two reducers in series have η1 = 0.9 and η2 = 0.8. What is the total efficiency?',
      options: ['1.70', '0.85', '0.72', '0.144'],
      correct: 2,
      explain: 'Efficiencies in series multiply: η_total = η1 × η2 = 0.9 × 0.8 = 0.72, or 72%. You add the lost powers, not the efficiencies. The value 0.144 would be three stages, and 0.85 would be the average.'
    },
    {
      type: 'calc',
      q: 'A motor produces a torque C = 4 N·m at an angular speed ω = 100 rad/s. What is its mechanical power in watts?',
      answer: 400,
      unit: 'W',
      tolerance: 0.5,
      explain: 'P = C·ω = 4 × 100 = 400 W. Speed must be in rad/s, not rev/min. If the speed were given in rev/min, first convert it with ω = 2πN/60. The unit of torque times rad/s is the watt.'
    }
  ],
  cards: [
    { q: 'Give the mechanical power formula and the conversion from rev/min to rad/s.', a: 'P = C·ω (P in W, C in N·m, ω in rad/s). ω = 2πN/60, where N is in rev/min (tr/min).' },
    { q: 'What is efficiency, and how do you combine efficiencies in series?', a: 'η = P_s/P_e (output power over input power), always less than 1. In series: η_total = η1·η2·... . Example: 0.95 × 0.90 = 0.855.' },
    { q: 'Give the torque relation through a transmission with efficiency η.', a: 'C_s·ω_s = η·C_e·ω_e, so C_s = η·C_e/r with r = ω_s/ω_e. A reducer (r < 1) increases the torque by about 1/r, reduced by η.' },
    { q: 'What is the role of a coupling (accouplement)?', a: 'It connects two shafts and carries the torque. Rigid: perfect alignment. Flexible: accepts small misalignment and shocks. Universal joint (cardan): accepts a larger angle.' },
    { q: 'What do a clutch, a brake, a torque limiter, and a freewheel do?', a: 'Clutch (embrayage): connects or disconnects the load while running. Brake (frein): stops or holds. Torque limiter (limiteur de couple): slips above a set torque to protect the machine. Freewheel (roue libre): transmits in one direction only.' }
  ]
},
{
  id: 't-vitesse',
  unit: 't',
  subject: 'Transmettre',
  title: 'Poulies and gears: change speed with a ratio',
  purpose: [
    'Change speed and torque between two shafts with pulleys and belts (poulies et courroies) or gears (engrenages).',
    'The transmission ratio (rapport de transmission) tells you how many times the speed changes.'
  ],
  steps: [
    {
      h: '1. The transmission ratio (rapport de transmission) r',
      p: [
        'The ratio is r = ω_s/ω_e = N_s/N_e. The subscript e means input (entrée, driver, menant) and s means output (sortie, driven, mené).',
        'If r < 1, the output turns slower: it is a reducer (réducteur). If r > 1, the output turns faster: it is a multiplier (multiplicateur). If r = 1, the speed is the same. Some books use i = 1/r or k = N_e/N_s; always write your convention clearly.',
        'With an ideal transmission, the power is the same on both sides: C_s·ω_s = C_e·ω_e. So if the speed drops, the torque rises in the same proportion. With efficiency η, C_s = η·C_e/r.'
      ]
    },
    {
      h: '2. Pulleys and belts (poulies et courroies)',
      p: [
        'Two pulleys are joined by a belt. The driver pulley (poulie menante) has diameter d_e; the driven pulley (poulie menée) has diameter d_s. If the belt does not slip, the belt speed is the same on both pulleys: ω_e·d_e/2 = ω_s·d_s/2.',
        'So r = ω_s/ω_e = d_e/d_s. A small driver and a large driven pulley give r < 1: a reducer. The two pulleys turn in the same direction.',
        'Belt types: flat belt (courroie plate), V-belt (courroie trapézoïdale) which grips better, and toothed belt (courroie crantée, synchrone) which has no slip and keeps a precise relation. A belt can slip under overload, which can protect the machine. A tensioner (galet tendeur) keeps the belt tight.'
      ]
    },
    {
      h: '3. Gears (engrenages)',
      p: [
        'Two toothed wheels (roues dentées) mesh. Their teeth have the same module m (module, in mm), so their pitch diameters (diamètres primitifs) are d = m·Z, where Z is the number of teeth.',
        'The teeth do not slip, so r = ω_s/ω_e = Z_e/Z_s (magnitude). A 20-tooth driver and a 60-tooth driven wheel give r = 20/60 = 1/3: the output turns three times slower and the torque is about three times larger. Two external gears (engrenages extérieurs) turn in opposite directions; include a minus sign in r if you track direction.',
        'The centre distance (entraxe) between two external gears is a = m·(Z_e + Z_s)/2. Module and teeth must be whole numbers; the module is chosen from standards.'
      ]
    },
    {
      h: '4. Gear trains (trains d’engrenages) and chains',
      p: [
        'A gear train has several pairs in series. Each pair multiplies the ratio. For external gears: r_total = (product of driving teeth)/(product of driven teeth). For example, Z1 = 20 → Z2 = 60 and Z3 = 18 → Z4 = 54 gives r_total = (20 × 18)/(60 × 54) = 360/3240 = 1/9.',
        'An intermediate wheel that meshes with both the driver and the driven wheel (an idler) changes the direction but not the total ratio. Its number of teeth cancels in the product.',
        'A chain and sprockets (chaîne et pignons) works like a belt with teeth: r = Z_e/Z_s (driver/driven) and both sprockets turn in the same direction. It is strong and does not slip, but it needs lubrication. A worm gear (roue et vis sans fin) gives a large reduction in one stage and is often irreversible.'
      ]
    },
    {
      h: '5. Torque, speed, and efficiency in a train',
      p: [
        'For a stage or a train, P_s = η·P_e, so C_s = η·C_e/r_total. A reducer with r_total = 1/9 has an ideal torque multiplication of 9; with η = 0.90 it is 8.1. The speed is divided by 9.',
        'In the exam, first find the total ratio with the teeth or diameters, then use N_s = r·N_e, then find the torque with the efficiency. Check the direction for external gear pairs: each external mesh reverses the rotation.'
      ]
    }
  ],
  formulas: [
    { expr: 'r = ω_s/ω_e = N_s/N_e', legend: 'Transmission ratio (no unit). ω_s, N_s = output speed; ω_e, N_e = input speed. r < 1: reducer (réducteur); r > 1: multiplier (multiplicateur).' },
    { expr: 'r = d_e/d_s', legend: 'Pulley and belt (no slip). d_e = driver pulley diameter (m or mm); d_s = driven pulley diameter (same unit). The pulleys turn in the same direction.' },
    { expr: 'd = m·Z', legend: 'Pitch diameter of a gear (mm). m = module (mm); Z = number of teeth. Both meshing gears have the same module.' },
    { expr: 'a = m·(Z_e + Z_s)/2', legend: 'Centre distance (entraxe) between two external gears (mm). m = module (mm); Z_e = driver teeth; Z_s = driven teeth.' },
    { expr: 'r = Z_e/Z_s', legend: 'Gear pair ratio (magnitude). Z_e = driving gear teeth; Z_s = driven gear teeth; external gears reverse the direction. A worm gear has r = Z_vis/Z_roue.' },
    { expr: 'r_total = (Z_e1·Z_e3·...)/(Z_s1·Z_s2·...)', legend: 'Gear train ratio (magnitude). Multiply all driving teeth on top and all driven teeth on the bottom. Sign is (−1)^k for k external meshes.' },
    { expr: 'C_s = η·C_e/r', legend: 'Output torque (N·m). C_e = input torque (N·m); η = efficiency (no unit); r = ω_s/ω_e. For a reducer r < 1, so C_s > C_e.' }
  ],
  example: {
    title: 'Worked example: belt drive on a motor',
    problem: [
      'A motor runs at N_e = 1440 rev/min. Its pulley has diameter d_e = 80 mm. The driven pulley has diameter d_s = 200 mm. The belt efficiency is η = 0.92 and the motor torque is C_e = 5 N·m. (a) Find the ratio and the output speed. (b) Find the output torque. (c) Is it a reducer or a multiplier?'
    ],
    steps: [
      '(a) r = d_e/d_s = 80/200 = 0.4. Output speed: N_s = r·N_e = 0.4 × 1440 = 576 rev/min.',
      '(b) C_s = η·C_e/r = 0.92 × 5/0.4 = 4.6/0.4 = 11.5 N·m.',
      'Check with power: ω_e = 2π × 1440/60 = 150.8 rad/s, P_e = 5 × 150.8 = 754 W. ω_s = 2π × 576/60 = 60.3 rad/s, P_s = 11.5 × 60.3 = 694 W. η = 694/754 = 0.92. Good.',
      '(c) r = 0.4 < 1, so it is a reducer: the speed is divided by 2.5 and the torque is multiplied by about 2.3.'
    ]
  },
  exam: 'What the exam asks: identify a reducer or multiplier, compute the ratio and output speed from diameters or teeth, find output torque with efficiency, compute module, pitch diameter, or centre distance, and give the direction of rotation.',
  quiz: [
    {
      type: 'mcq',
      q: 'A driver gear has Z_e = 20 teeth and the driven gear has Z_s = 60 teeth. What is r = ω_s/ω_e?',
      options: ['3', '1/3', '1/9', '9'],
      correct: 1,
      explain: 'For gears, r = Z_e/Z_s = 20/60 = 1/3. The output turns three times slower, and the torque is about three times larger. The value 3 is the inverse (N_e/N_s). The number 1/9 would be a second identical stage in series.'
    },
    {
      type: 'mcq',
      q: 'In a belt drive with no slip, which pulley turns faster?',
      options: ['The larger pulley', 'The smaller pulley', 'Both turn at the same speed', 'It depends only on the belt length'],
      correct: 1,
      explain: 'With no slip, the belt speed is the same: ω_e·d_e/2 = ω_s·d_s/2. If the driven pulley is smaller (d_s < d_e), then ω_s > ω_e, so the smaller pulley turns faster. A small driven pulley gives a multiplier.'
    },
    {
      type: 'calc',
      q: 'A gear pair has Z_e = 16 teeth and Z_s = 48 teeth. The input speed is 900 rev/min. What is the output speed in rev/min?',
      answer: 300,
      unit: 'rev/min',
      tolerance: 0.5,
      explain: 'r = Z_e/Z_s = 16/48 = 1/3. Then N_s = r·N_e = (1/3) × 900 = 300 rev/min. The 48-tooth gear turns three times slower than the 16-tooth gear. Be careful to put the driver teeth on top.'
    }
  ],
  cards: [
    { q: 'What is the transmission ratio r, and what do r < 1 and r > 1 mean?', a: 'r = ω_s/ω_e = N_s/N_e (output over input). r < 1: reducer (réducteur), speed down and torque up. r > 1: multiplier (multiplicateur), speed up and torque down.' },
    { q: 'Give the pulley-belt ratio and the direction of rotation.', a: 'With no slip, r = d_e/d_s (driver diameter over driven diameter). Both pulleys turn in the same direction. A small driver and a large driven pulley give a reducer.' },
    { q: 'Give the gear ratio, the pitch diameter formula, and the centre distance.', a: 'r = Z_e/Z_s (magnitude); external gears turn in opposite directions. Pitch diameter d = m·Z. Centre distance a = m·(Z_e + Z_s)/2. Module m is the same for both gears.' },
    { q: 'How do you find the total ratio of a gear train?', a: 'r_total = (product of driving teeth)/(product of driven teeth). For example (20 × 18)/(60 × 54) = 1/9. An intermediate idler changes direction but not the total ratio.' },
    { q: 'How do you find the output torque from the input torque, ratio, and efficiency?', a: 'C_s = η·C_e/r. Example: η = 0.92, C_e = 5 N·m, r = 0.4 gives C_s = 0.92 × 5/0.4 = 11.5 N·m.' }
  ]
},
{
  id: 't-mouvement',
  unit: 't',
  subject: 'Transmettre',
  title: 'Change movement: screw, rack, and crank',
  purpose: [
    'Change a rotation into a straight-line movement, or a straight-line movement into a rotation.',
    'The three mechanisms to know are the screw-nut (vis-écrou), rack and pinion (pignon-crémaillère), and crank-connecting rod (bielle-manivelle).'
  ],
  steps: [
    {
      h: '1. Why transform movement (transformation de mouvement)?',
      p: [
        'A motor turns (rotation). Many machine parts must move in a straight line (translation): a clamp, a table, a piston, a robot arm. A movement converter (convertisseur de mouvement) changes rotation into translation, or the reverse.',
        'The three exam mechanisms do this in different ways: the screw-nut gives a slow, precise movement; the rack and pinion gives a fast movement over a long distance; the crank and connecting rod gives a limited back-and-forth stroke.'
      ]
    },
    {
      h: '2. Screw and nut (vis-écrou)',
      p: [
        'A screw (vis) turns in a fixed nut (écrou), or the nut is fixed and the screw moves. In one full turn, the nut moves by one lead (pas) p, in millimetres per turn. For an angle θ in radians, the displacement is x = p·θ/(2π).',
        'For a speed of N rev/min, the linear speed is v = p·N/60. If p is in mm, v is in mm/s. A larger lead gives a faster movement; a smaller lead gives more precision and more torque multiplication.',
        'A screw with several starts (filets) has a lead equal to the number of starts times the pitch; in exercises, p is usually the lead per turn. The screw-nut can be irreversible (self-locking, irréversible): the load cannot make it turn backwards. A ball screw (vis à billes) has low friction and better efficiency.'
      ]
    },
    {
      h: '3. Rack and pinion (pignon-crémaillère)',
      p: [
        'A pinion (pignon) with pitch radius R meshes with a straight rack (crémaillère). When the pinion turns by θ radians, the rack moves by x = R·θ. For one full turn, x = 2π·R = π·d = π·m·Z.',
        'The rack speed is v = R·ω = 2π·R·N/60. If R is in mm, v is in mm/s. This mechanism is used in steering systems, sliding doors, and machine tool tables. It is generally reversible: pushing the rack can turn the pinion.'
      ]
    },
    {
      h: '4. Crank and connecting rod (bielle-manivelle)',
      p: [
        'A crank (manivelle) of radius R turns and drives a connecting rod (bielle) of length L. The rod pushes a slider (coulisseau, piston) back and forth. The slider stroke (course) is C = 2R: it goes from R + L to L − R from the crank centre (when the axes are in line).',
        'The crank turns continuously, but the slider stops at each end and reverses. This is the mechanism of engines, compressors, and pumps. The stroke depends only on the crank radius, not on the rod length; the rod length affects the shape of the motion and the connecting rod angle.',
        'An eccentric (excentrique) is like a small crank with a short stroke: C = 2e, where e is the eccentricity. It is used when the stroke is small, for example to drive a pump.'
      ]
    },
    {
      h: '5. Choose the right mechanism',
      p: [
        'Screw-nut (vis-écrou): slow, precise, large force, often self-locking. Good for clamping and adjustment. The travel can be long, but the speed is low.',
        'Rack and pinion (pignon-crémaillère): fast, long travel, reversible. Good for sliding doors and steering. Less precision if there is backlash (jeu).',
        'Crank and connecting rod (bielle-manivelle): continuous rotation changed into a back-and-forth stroke of fixed length 2R. Good for pistons and pumps.'
      ]
    }
  ],
  formulas: [
    { expr: 'x = p·θ/(2π)', legend: 'Screw-nut (vis-écrou) displacement. x = linear displacement (mm or m); p = lead per turn (same unit as x); θ = rotation angle (rad). One turn (θ = 2π) gives x = p.' },
    { expr: 'v = p·N/60', legend: 'Screw-nut linear speed. v = speed (mm/s if p in mm); p = lead per turn (mm); N = rotation speed (rev/min).' },
    { expr: 'x = R·θ', legend: 'Rack and pinion (pignon-crémaillère) displacement. x = rack displacement (mm or m); R = pinion pitch radius (same unit); θ = angle (rad). Per turn: x = 2πR = π·m·Z.' },
    { expr: 'v = R·ω = 2π·R·N/60', legend: 'Rack speed. v = linear speed (mm/s if R in mm); R = pinion pitch radius (mm); ω = angular speed (rad/s); N = speed (rev/min).' },
    { expr: 'C = 2·R', legend: 'Stroke (course) of a crank and connecting rod (bielle-manivelle). C = stroke (mm); R = crank radius (mm). An eccentric with eccentricity e gives C = 2e.' }
  ],
  example: {
    title: 'Worked example: screw, rack, and crank',
    problem: [
      '1) A screw has a lead p = 5 mm per turn and turns at N = 120 rev/min. Find the linear speed of the nut and the time to move 50 mm.',
      '2) A pinion has a pitch radius R = 40 mm and turns at ω = 6 rad/s. Find the rack speed.',
      '3) A crank has a radius R = 30 mm. Find the stroke of the slider.'
    ],
    steps: [
      '1) Screw: v = p·N/60 = 5 × 120/60 = 10 mm/s. Time for 50 mm: t = x/v = 50/10 = 5 s.',
      '2) Rack: v = R·ω = 40 × 6 = 240 mm/s. Check: if ω is in rad/s, no 2π is needed; the radius R is in mm, so the speed is in mm/s.',
      '3) Crank: C = 2R = 2 × 30 = 60 mm. The slider goes 60 mm from one end to the other.'
    ]
  },
  exam: 'What the exam asks: identify the mechanism from a sketch, compute displacement, speed, time, or stroke, use the lead p or the radius R correctly, and check the units (mm or m, rev/min or rad/s).',
  quiz: [
    {
      type: 'mcq',
      q: 'Which mechanism changes continuous rotation into a straight back-and-forth movement with a fixed stroke?',
      options: ['The screw-nut (vis-écrou)', 'The rack and pinion (pignon-crémaillère)', 'The crank and connecting rod (bielle-manivelle)', 'The belt and pulleys (poulies et courroie)'],
      correct: 2,
      explain: 'In the crank and connecting rod (bielle-manivelle), the crank turns continuously and the slider moves back and forth over the stroke C = 2R. The screw-nut moves in one direction per direction of rotation (it can reverse), the rack travels a long distance, and belts do not convert rotation to translation.'
    },
    {
      type: 'mcq',
      q: 'A screw has a lead p = 4 mm per turn. How far does the nut move in 2.5 turns?',
      options: ['1.6 mm', '6.4 mm', '10 mm', '16 mm'],
      correct: 2,
      explain: 'In one turn the nut moves by the lead p = 4 mm. In 2.5 turns: x = p × number of turns = 4 × 2.5 = 10 mm. The formula x = p·θ/(2π) gives the same result with θ = 2.5 × 2π.'
    },
    {
      type: 'calc',
      q: 'A pinion has a pitch radius R = 40 mm and turns at ω = 6 rad/s. What is the speed of the rack in mm/s?',
      answer: 240,
      unit: 'mm/s',
      tolerance: 0.5,
      explain: 'For a rack and pinion, v = R·ω. With R = 40 mm and ω = 6 rad/s, v = 40 × 6 = 240 mm/s. No factor 2π is needed because ω is already in rad/s and θ = ω·t. If the speed were in rev/min, you would first convert with ω = 2πN/60.'
    }
  ],
  cards: [
    { q: 'Give the screw-nut displacement and speed formulas.', a: 'x = p·θ/(2π) for angle θ in rad, and v = p·N/60 for N in rev/min. p = lead per turn (pas); x = displacement; v = linear speed. If p is in mm, v is in mm/s.' },
    { q: 'Give the rack and pinion displacement and speed formulas.', a: 'x = R·θ, and v = R·ω = 2πR·N/60. R = pinion pitch radius; θ in rad; ω in rad/s; v = rack speed. Per turn the rack moves 2πR = π·m·Z.' },
    { q: 'What is the stroke of a crank and connecting rod?', a: 'C = 2R, where R is the crank radius. The connecting rod length does not change the stroke. An eccentric with eccentricity e gives C = 2e.' },
    { q: 'Which transformation mechanism would you choose for a slow, precise clamp, and which for a long fast slide?', a: 'Slow precise clamp: screw-nut (vis-écrou), often self-locking. Long fast slide: rack and pinion (pignon-crémaillère), reversible.' }
  ]
}
);
window.STUDY_LESSONS = window.STUDY_LESSONS || [];
window.STUDY_LESSONS.push(
{
  id: 'pe-pneumatique',
  unit: 'pe',
  subject: 'PE',
  title: 'Pneumatics: air that pushes and clamps',
  purpose: [
    'Pneumatics (pneumatique) uses compressed air to produce movement.',
    'It is clean, fast, and simple; it is used for light loads such as clamping, pushing, and sorting.'
  ],
  steps: [
    {
      h: '1. The air chain (chaîne d’air)',
      p: [
        'The compressor (compresseur) takes air from the room and compresses it, usually to 6–10 bar. The reservoir (réservoir) stores compressed air and smooths the pressure. The air treatment unit (unité de conditionnement d’air, FRL) has a filter (filtre) to remove dust and water, a regulator (régulateur) to set the working pressure, and a lubricator (lubrificateur) to add a little oil for the valves and cylinders.',
        'The distributor (distributeur) sends the air to one side of the actuator or the other, or lets it escape. The actuator (actionneur) is usually a cylinder (vérin) that pushes or pulls, or an air motor (moteur pneumatique) that turns. A silencer (silencieux) on the exhaust reduces noise.'
      ]
    },
    {
      h: '2. Pros and limits of compressed air',
      p: [
        'Pros: air is free and clean; a pneumatic system does not leak oil on the product; it is safe (no sparks); it can stay stalled under load without damage; and it is fast for simple moves.',
        'Limits: air is compressible, so the position is less precise than with hydraulics; the force is limited (usually a few kN with normal cylinders); the exhaust is noisy; and air must be prepared (dry and clean) to avoid damage. Hydraulics (hydraulique) is used for very large forces.'
      ]
    },
    {
      h: '3. Cylinders (vérins): single acting and double acting',
      p: [
        'A single-acting cylinder (vérin simple effet) has air on one side only. The air pushes the piston out; a spring (ressort) brings it back when the air is released. It uses one air line, often with a 3/2 distributor.',
        'A double-acting cylinder (vérin double effet) has air on both sides. Air on the piston side extends the rod (sortie de tige); air on the rod side retracts it (rentrée de tige). It needs two air lines, usually with a 5/2 distributor. It gives force in both directions and stays in position when the air is trapped.'
      ]
    },
    {
      h: '4. Force and area: why extension and retraction forces are different',
      p: [
        'Pressure is force per area: p = F/S, so F = p·S. Use SI units: p in pascals (Pa), S in square metres (m²), F in newtons (N). 1 bar = 10⁵ Pa.',
        'When the cylinder extends, the air pushes on the full piston area: S = π·D²/4, where D is the bore diameter (alésage). When it retracts, the air pushes on the piston area minus the rod area: S′ = π·(D² − d²)/4, where d is the rod diameter (tige). So the retraction force is smaller for the same pressure.',
        'The speed of the piston depends on the air flow (débit) Q: v = Q/S. A larger bore gives more force but a slower speed for the same flow. A flow regulator (régulateur de débit) is often fitted to adjust the speed.'
      ]
    },
    {
      h: '5. Distributors (distributeurs): read 3/2 and 5/2',
      p: [
        'The designation x/y gives the number of orifices (x) and the number of positions (y). A 3/2 distributor has 3 orifices and 2 positions: one supply, one working line, one exhaust. It is used for a single-acting cylinder.',
        'A 5/2 distributor has 5 orifices and 2 positions: one supply, two working lines to the cylinder, and two exhausts. It is used for a double-acting cylinder. Port numbering: 1 = supply (pression), 2 and 4 = working lines (vers le vérin), 3 and 5 = exhausts (échappement). Pilot ports are often 12 and 14.',
        'A monostable distributor (distributeur monostable) returns to its rest position by a spring when the push is released. A bistable distributor (bistable) keeps its position by memory (detent) until the other side is pressed. A 5/3 distributor has a middle position, for example all ports closed, to stop and hold the cylinder.'
      ]
    },
    {
      h: '6. A simple circuit and its sequence',
      p: [
        'Circuit for a double-acting cylinder: compressor → FRL → 5/2 distributor → cylinder. Press the start button (pilot 14): the distributor moves, air goes to port 4 or port 2, and the cylinder extends. Press the other button (pilot 12): the distributor moves back, the air goes to the other side, and the cylinder retracts. The exhaust leaves through the silencer.',
        'In a GRAFCET, extension is often written A+ and retraction A−. The end-of-stroke sensors (capteurs de fin de course) a1 (extended) and a0 (retracted) are the inputs that allow the next step.'
      ]
    }
  ],
  formulas: [
    { expr: 'F = p·S', legend: 'Force of a cylinder (N). p = air pressure (Pa); S = useful piston area (m²). 1 bar = 10⁵ Pa.' },
    { expr: 'S = π·D²/4', legend: 'Piston area for extension (m²). D = bore diameter (alésage) (m). Example: D = 40 mm = 0.040 m gives S = 1.257×10⁻³ m².' },
    { expr: 'S′ = π·(D² − d²)/4', legend: 'Useful area for retraction (m²). D = bore diameter (m); d = rod diameter (tige) (m). The retraction force is F′ = p·S′.' },
    { expr: 'v = Q/S', legend: 'Piston speed (m/s). Q = air flow (débit) (m³/s); S = useful area (m²). Convert L/min to m³/s: multiply by 10⁻³/60.' },
    { expr: '1 bar = 10⁵ Pa', legend: 'Pressure conversion. 1 bar = 100 000 Pa = 100 kPa. To go from bar to Pa, multiply by 10⁵.' }
  ],
  example: {
    title: 'Worked example: force of a double-acting cylinder',
    problem: [
      'A double-acting cylinder has bore diameter D = 40 mm and rod diameter d = 12 mm. The air pressure is p = 6 bar. Friction is neglected. Find (a) the extending force, and (b) the retracting force.'
    ],
    steps: [
      'Convert the pressure: p = 6 bar = 6×10⁵ Pa. Convert the diameters: D = 40 mm = 0.040 m, d = 12 mm = 0.012 m.',
      '(a) Piston area: S = π·D²/4 = π × (0.040)²/4 = 1.257×10⁻³ m² (1257 mm²). Extending force: F = p·S = 6×10⁵ × 1.257×10⁻³ = 754 N.',
      '(b) Rod area: S_tige = π·d²/4 = π × (0.012)²/4 = 1.131×10⁻⁴ m². Useful retraction area: S′ = S − S_tige = 1.257×10⁻³ − 0.113×10⁻³ = 1.144×10⁻³ m² (1144 mm²). Retracting force: F′ = p·S′ = 6×10⁵ × 1.144×10⁻³ = 686 N.',
      'Check: the retracting force is smaller because the rod takes away part of the piston area. The ratio is 686/754 = 0.91, about 9% less force.'
    ]
  },
  exam: 'What the exam asks: name the parts of the air chain, choose a 3/2 or 5/2 distributor for single or double acting, read the ports, and compute force or speed from pressure, diameter, and flow with correct units.',
  quiz: [
    {
      type: 'mcq',
      q: 'Which device sends compressed air to one side of the cylinder or the other?',
      options: ['The compressor (compresseur)', 'The distributor (distributeur)', 'The regulator (régulateur)', 'The lubricator (lubrificateur)'],
      correct: 1,
      explain: 'The distributor (distributeur) has positions that direct the air to one working line or the other (ports 2 and 4), and let the other side exhaust. The compressor makes compressed air, the regulator sets its pressure, and the lubricator adds oil.'
    },
    {
      type: 'mcq',
      q: 'A double-acting cylinder has bore D and rod diameter d. Which formula gives the force when it extends? (p is the pressure)',
      options: ['p·π·D²/4', 'p·π·(D² − d²)/4', 'p·π·D²', 'p·D²/4'],
      correct: 0,
      explain: 'When the cylinder extends, the air pushes on the full piston area S = πD²/4, so F = p·πD²/4. The formula p·π(D² − d²)/4 is for retraction, because the rod reduces the useful area then. The other two options miss π or the factor 4.'
    },
    {
      type: 'calc',
      q: 'A cylinder has a piston area S = 500 mm² and the air pressure is p = 6 bar. What is the ideal extending force in newtons?',
      answer: 300,
      unit: 'N',
      tolerance: 0.5,
      explain: 'Convert to SI units: S = 500 mm² = 500×10⁻⁶ m² = 5×10⁻⁴ m². p = 6 bar = 6×10⁵ Pa. F = p·S = 6×10⁵ × 5×10⁻⁴ = 300 N. If you forget to convert mm² and bar, you get a wrong power of ten.'
    }
  ],
  cards: [
    { q: 'Give the air chain from the compressor to the actuator, and name the parts of the FRL unit.', a: 'Compressor (compresseur) → reservoir (réservoir) → air treatment unit (unité de conditionnement, FRL: filter, regulator, lubricator) → distributor (distributeur) → actuator (vérin).' },
    { q: 'What is the difference between a single-acting and a double-acting cylinder?', a: 'Single acting (simple effet): air on one side only, spring returns the rod; uses a 3/2 distributor. Double acting (double effet): air on both sides, force in both directions; uses a 5/2 distributor.' },
    { q: 'Give the force and area formulas for a pneumatic cylinder.', a: 'F = p·S. Extension area S = πD²/4. Retraction area S′ = π(D² − d²)/4. D = bore diameter, d = rod diameter, p in Pa, areas in m², force in N. 1 bar = 10⁵ Pa.' },
    { q: 'What do 3/2 and 5/2 mean for a distributor, and what are ports 1, 2, 4?', a: 'x/y = number of orifices / number of positions. 3/2 is for a single-acting cylinder; 5/2 is for a double-acting cylinder. Port 1 = supply, ports 2 and 4 = working lines to the cylinder, ports 3 and 5 = exhaust.' },
    { q: 'Give two advantages and two limits of pneumatics.', a: 'Advantages: clean and safe, fast, can stall without damage. Limits: air is compressible so position is less precise; force is limited; exhaust is noisy; air must be dry and clean.' }
  ]
}
);
window.STUDY_LESSONS = window.STUDY_LESSONS || [];
window.STUDY_LESSONS.push(
{
  id: 'maths-limites',
  group: 'maths',
  unit: 'maths',
  chapter: 'Limites et continuité',
  subject: 'Maths',
  title: 'Limites 1: limits and indeterminate forms',
  purpose: [
    'Find what a function approaches when x goes near a number or to infinity.',
    'A limit (limite) describes the behavior near a value, even when the function is not defined there.'
  ],
  steps: [
    {
      h: '1. What a limit (limite) means',
      p: [
        'We write lim(x→a) f(x) = L and read it: "when x gets close to a, f(x) gets close to L". The function does not need to be defined at x = a. The limit only looks at values of x near a.',
        'We can look from the left (x < a) or from the right (x > a). The limit exists only when the left limit and the right limit are equal. Example: f(x) = (x² − 1)/(x − 1) is not defined at x = 1 (0/0), but for x ≠ 1, f(x) = x + 1, so the limit as x→1 is 2.'
      ]
    },
    {
      h: '2. Limits at infinity and asymptotes (asymptotes)',
      p: [
        'lim(x→+∞) f(x) = L means f(x) gets close to L when x becomes very large. The line y = L is a horizontal asymptote (asymptote horizontale) of the curve.',
        'If f(x) − (a x + b) → 0 when x→±∞, the line y = a x + b is an oblique asymptote (asymptote oblique). If f(x)→±∞ when x→a, the vertical line x = a is a vertical asymptote (asymptote verticale).'
      ]
    },
    {
      h: '3. Basic rules and polynomials',
      p: [
        'For limits of sums, products, and quotients, use the usual rules when they do not give an indeterminate form. For example, if lim f = 2 and lim g = 3, then lim(f + g) = 5 and lim(f·g) = 6.',
        'At infinity, a polynomial has the same limit as its highest-degree term: 3x³ − 100x² + 1 behaves like 3x³. For a quotient of polynomials, compare the highest-degree terms: if the degrees are equal, the limit is the ratio of the leading coefficients.'
      ]
    },
    {
      h: '4. Indeterminate forms (formes indéterminées)',
      p: [
        'The four forms 0/0, ∞/∞, ∞ − ∞, and 0×∞ do not give a limit directly. You must transform the expression first.',
        'For 0/0 with polynomials: factor and cancel. Example: (x² − 9)/(x − 3) = x + 3 for x ≠ 3, so the limit at 3 is 6.',
        'For √A − √B with ∞ − ∞ or 0/0: multiply by the conjugate (quantité conjuguée) √A + √B, using (√A − √B)(√A + √B) = A − B. For ∞/∞ with polynomials: divide by the highest power of x. For 0×∞: rewrite as a quotient or use a known limit.'
      ]
    },
    {
      h: '5. Known limits to remember',
      p: [
        'lim(x→0) sin x/x = 1. lim(x→0) (1 − cos x)/x² = 1/2. lim(x→0) (√(1 + x) − 1)/x = 1/2. lim(x→0) ln(1 + x)/x = 1. lim(x→0) (e^x − 1)/x = 1.',
        'These limits are useful when a square root, a sine, or an exponential appears in a 0/0 form. They are proved in class and you may use them directly.'
      ]
    },
    {
      h: '6. A method for every limit exercise',
      p: [
        'Step 1: replace x by the value and see what form you get. Step 2: if it is not indeterminate, write the answer. Step 3: if it is 0/0, factor or use the conjugate. Step 4: if it is at infinity with a quotient, keep the leading terms. Step 5: check the sign when the result is ±∞.'
      ]
    }
  ],
  formulas: [
    { expr: 'lim(x→a) f(x) = L', legend: 'L = limit value (real number or ±∞); a = the value x approaches (finite or ±∞); f(x) = the function. The limit exists when the left and right limits are equal.' },
    { expr: 'lim(x→±∞) f(x) = L', legend: 'The line y = L is a horizontal asymptote (asymptote horizontale). If f(x)→±∞ when x→a, the line x = a is a vertical asymptote.' },
    { expr: 'f(x) − (a·x + b) → 0', legend: 'The line y = a·x + b is an oblique asymptote (asymptote oblique) at +∞ or −∞. a = slope, b = intercept.' },
    { expr: '(√A − √B)(√A + √B) = A − B', legend: 'Conjugate (quantité conjuguée) identity. A and B are positive expressions; it removes square roots in a limit with √A − √B.' },
    { expr: 'lim(x→0) sin x / x = 1', legend: 'x is in radians. Useful for 0/0 forms with sine. Also: lim(x→0) (1 − cos x)/x² = 1/2 and lim(x→0) (√(1 + x) − 1)/x = 1/2.' },
    { expr: 'lim(x→±∞) (aₙxⁿ + ...)/(bₙxⁿ + ...) = aₙ/bₙ', legend: 'Equal degrees n: limit = ratio of leading coefficients aₙ and bₙ. If the numerator degree is lower, the limit is 0; if higher, it is ±∞.' }
  ],
  example: {
    title: 'Worked example: three limits with real numbers',
    problem: [
      'Find (a) lim(x→2) (x² − 4)/(x − 2), (b) lim(x→+∞) (2x² − 3x + 1)/(x² + 4), and (c) lim(x→+∞) (√(x² + 3x) − x).'
    ],
    steps: [
      '(a) At x = 2, the form is 0/0. Factor: x² − 4 = (x − 2)(x + 2). For x ≠ 2, the quotient is x + 2. So the limit is 2 + 2 = 4.',
      '(b) At +∞ the form is ∞/∞. The leading terms are 2x² on top and x² below. So the limit is 2/1 = 2. Check: divide top and bottom by x²: (2 − 3/x + 1/x²)/(1 + 4/x²) → 2/1.',
      '(c) At +∞ the form is ∞ − ∞. Multiply by the conjugate: (√(x² + 3x) − x)(√(x² + 3x) + x)/(√(x² + 3x) + x) = (x² + 3x − x²)/(√(x² + 3x) + x) = 3x/(√(x² + 3x) + x).',
      'For x > 0, divide top and bottom by x: 3/(√(1 + 3/x) + 1). When x→+∞, 3/x→0, so the limit is 3/(1 + 1) = 3/2 = 1.5.'
    ]
  },
  exam: 'What the exam asks: compute a finite or infinite limit, name an asymptote, transform an indeterminate form, and justify the method in one or two lines.',
  quiz: [
    {
      type: 'calc',
      q: 'Find lim(x→+∞) (5x² − 2x + 1)/(x² + 3x + 4). Give the limit value.',
      answer: 5,
      unit: '',
      tolerance: 0.01,
      explain: 'The form is ∞/∞. The numerator has leading term 5x² and the denominator has leading term x². They have the same degree, so the limit is the ratio of the leading coefficients: 5/1 = 5. The lower-degree terms −2x, 1, 3x, and 4 become negligible when x is very large.'
    },
    {
      type: 'mcq',
      q: 'True or false? If f(1) = 3, then lim(x→1) f(x) = 3. Choose the correct reason.',
      options: [
        'True, because f(1) is defined and equals 3.',
        'False, because the limit depends on values of f near 1, not on f(1).',
        'True, because every function satisfies lim f(x) = f(1).',
        'False, because a limit is always 0 at a point where f is defined.'
      ],
      correct: 1,
      explain: 'The limit as x→1 uses values of x close to 1 but different from 1. The value f(1) is not part of the definition. For example, f(x) = (x² − 1)/(x − 1) is not defined at x = 1, yet its limit at 1 is 2. If f is continuous at 1, then the limit equals f(1), but continuity must be checked.'
    },
    {
      type: 'mcq',
      q: 'Why do we multiply √(x + 1) − √x by its conjugate (√(x + 1) + √x) / (√(x + 1) + √x) to find its limit at +∞?',
      options: [
        'To make the denominator equal to zero.',
        'To use (a − b)(a + b) = a² − b² and remove the ∞ − ∞ form.',
        'To change the sign of the limit.',
        'To make x go to 0 instead of +∞.'
      ],
      correct: 1,
      explain: 'At +∞, √(x + 1) − √x has the form ∞ − ∞, which is indeterminate. Multiplying by the conjugate gives ((x + 1) − x)/(√(x + 1) + √x) = 1/(√(x + 1) + √x). The numerator is now 1 and the denominator goes to +∞, so the limit is 0. We do not change the expression, because we multiply by a fraction equal to 1.'
    }
  ],
  cards: [
    { q: 'What does lim(x→a) f(x) = L mean? Does f need to be defined at a?', a: 'It means f(x) gets close to L when x gets close to a. f does not need to be defined at a; only the values near a matter. The limit exists when the left and right limits are equal.' },
    { q: 'How do you find the limit of a rational function at infinity?', a: 'Keep the highest-degree terms in the numerator and denominator. If degrees are equal, the limit is the ratio of leading coefficients. If the numerator degree is lower, the limit is 0; if higher, ±∞.' },
    { q: 'What are the three types of asymptote and their equations?', a: 'Horizontal: y = L when f(x)→L at ±∞. Vertical: x = a when f(x)→±∞ at x→a. Oblique: y = ax + b when f(x) − (ax + b)→0 at ±∞.' },
    { q: 'Name the four indeterminate forms and one method for each.', a: '0/0: factor or conjugate. ∞/∞: keep leading terms or divide by the highest power. ∞ − ∞: factor or conjugate. 0×∞: rewrite as a quotient or use a known limit.' },
    { q: 'Give two useful limits at 0.', a: 'lim(x→0) sin x/x = 1 and lim(x→0) (1 − cos x)/x² = 1/2. Also lim(x→0) (√(1 + x) − 1)/x = 1/2 and lim(x→0) (e^x − 1)/x = 1.' }
  ]
},
{
  id: 'maths-continuite',
  group: 'maths',
  unit: 'maths',
  chapter: 'Limites et continuité',
  subject: 'Maths',
  title: 'Limites 2: continuity and the TVI',
  purpose: [
    'Check if a function is continuous (continue), and use it to prove that an equation has a solution.',
    'The TVI (théorème des valeurs intermédiaires) is the tool for locating roots you cannot solve exactly.'
  ],
  steps: [
    {
      h: '1. Continuity at a point and on an interval',
      p: [
        'A function f is continuous at a (continue en a) when lim(x→a) f(x) = f(a). Three things must hold: f is defined at a, the limit exists, and the limit equals f(a).',
        'A function is continuous on an interval I (continue sur un intervalle) when it is continuous at every point of I. Polynomials are continuous on R. Rational functions are continuous where the denominator is not zero. √x is continuous on [0, +∞), sin and cos on R.'
      ]
    },
    {
      h: '2. Extending a function by continuity',
      p: [
        'If f is not defined at a but lim(x→a) f(x) = L, we can extend f by continuity (prolongement par continuité) by setting f(a) = L. Example: f(x) = (x² − 1)/(x − 1) is not defined at 1, but the limit at 1 is 2. Set f(1) = 2 and the function is continuous at 1.',
        'Graphically, continuity means the curve has no hole, no jump, and no break at that point. If you can draw it without lifting your pen, it is continuous.'
      ]
    },
    {
      h: '3. The intermediate value theorem (TVI)',
      p: [
        'TVI (théorème des valeurs intermédiaires): if f is continuous on [a, b], and k is a number between f(a) and f(b), then there is at least one c in [a, b] such that f(c) = k.',
        'In words: a continuous function on an interval takes every value between its starting value and its ending value. It cannot jump over a value. This is why the theorem needs continuity on the whole closed interval [a, b].'
      ]
    },
    {
      h: '4. Unique solution when f is strictly monotone',
      p: [
        'If f is continuous on [a, b], strictly increasing (or strictly decreasing), and f(a) and f(b) have opposite signs, then the equation f(x) = 0 has exactly one solution in [a, b]. At least one solution comes from the TVI; at most one comes from strict monotonicity.',
        'If f(a)·f(b) < 0, the values have opposite signs. The root is between a and b. To locate it more precisely, test middle values and keep the interval where the sign changes (encadrement).'
      ]
    },
    {
      h: '5. Method for a TVI exercise',
      p: [
        'Step 1: state that f is continuous on [a, b] (polynomial, rational with nonzero denominator, etc.). Step 2: compute f(a) and f(b) and show they have opposite signs. Step 3: conclude there is at least one solution α. Step 4: if you need uniqueness, compute f′(x) and show it has a constant sign, so f is strictly monotone. Step 5: bracket α between two values of x by testing signs.'
      ]
    }
  ],
  formulas: [
    { expr: 'lim(x→a) f(x) = f(a)', legend: 'Definition of continuity at x = a. f(a) must exist; the limit must exist and equal it. On an interval, this must hold at every point.' },
    { expr: 'f(a)·f(b) < 0', legend: 'Sign-change condition. f continuous on [a, b]; the product is negative when f(a) and f(b) have opposite signs, so f(x) = 0 has at least one root in ]a, b[.' },
    { expr: 'TVI: f(c) = k', legend: 'f continuous on [a, b]; k is any number between f(a) and f(b); c is a solution in [a, b]. This proves existence, not uniqueness.' },
    { expr: 'TVI + strict monotonicity', legend: 'If f is continuous and strictly monotone on [a, b], every value between f(a) and f(b) is taken exactly once. With a sign change, the equation f(x) = 0 has a unique solution.' },
    { expr: 'f′(x) > 0 on [a, b]', legend: 'f is strictly increasing on [a, b]. If f′(x) < 0, f is strictly decreasing. This is the usual way to prove uniqueness in a TVI problem.' }
  ],
  example: {
    title: 'Worked example: show x³ + x − 1 = 0 has one root',
    problem: [
      'Let f(x) = x³ + x − 1 on [0, 1]. (a) Show that f(x) = 0 has a unique solution α in [0, 1]. (b) Find two numbers a and b with a < α < b and b − a = 0.1.'
    ],
    steps: [
      'Continuity: f is a polynomial, so it is continuous on [0, 1].',
      'Signs: f(0) = 0³ + 0 − 1 = −1 and f(1) = 1³ + 1 − 1 = 1. Since f(0) < 0 < f(1), the TVI gives at least one solution α in ]0, 1[.',
      'Monotonicity: f′(x) = 3x² + 1. For every real x, 3x² ≥ 0, so f′(x) ≥ 1 > 0. Thus f is strictly increasing on [0, 1], and the solution is unique.',
      'Bracket: f(0.6) = 0.216 + 0.6 − 1 = −0.184 < 0. f(0.7) = 0.343 + 0.7 − 1 = 0.043 > 0. So α is between 0.6 and 0.7.',
      'Refine to width 0.1: f(0.68) = 0.314432 + 0.68 − 1 = −0.005568 < 0 and f(0.69) = 0.328509 + 0.69 − 1 = 0.018509 > 0. So 0.68 < α < 0.69. A calculator gives α ≈ 0.6823.'
    ]
  },
  exam: 'What the exam asks: prove a solution exists with the TVI (state continuity and signs), prove uniqueness with f′ and monotonicity, and bracket the root between two decimal values.',
  quiz: [
    {
      type: 'calc',
      q: 'Let f(x) = x³ + 2x − 5. Compute f(1.3). Use it to check the bracket for the root: f(1.3) < 0 < f(1.4). Give f(1.3) to three decimal places.',
      answer: -0.203,
      unit: '',
      tolerance: 0.002,
      explain: 'f(1.3) = (1.3)³ + 2(1.3) − 5 = 2.197 + 2.6 − 5 = −0.203. f(1.4) = 2.744 + 2.8 − 5 = 0.544. Since f is continuous and f′ = 3x² + 2 > 0, it is strictly increasing, so there is exactly one root between 1.3 and 1.4 (about 1.328).'
    },
    {
      type: 'mcq',
      q: 'True or false? If f is continuous on [0, 2], f(0) = −1 and f(2) = 3, then the equation f(x) = 0 has exactly one solution in [0, 2]. Choose the correct reason.',
      options: [
        'True, because the signs are opposite.',
        'False, because the TVI guarantees at least one solution, not exactly one; we must also prove f is strictly monotone.',
        'False, because a continuous function cannot take the value 0.',
        'True, because f(0) and f(2) are different.'
      ],
      correct: 1,
      explain: 'The TVI with f(0) = −1 < 0 < 3 = f(2) proves that at least one c exists with f(c) = 0. It does not say the solution is unique. For example, a wavy continuous curve could cross the x-axis several times. Uniqueness needs an extra argument, usually f′ > 0 or f′ < 0 on the interval.'
    },
    {
      type: 'mcq',
      q: 'Why do we check that f′(x) > 0 on [a, b] before saying a root of f(x) = 0 is unique?',
      options: [
        'To prove that f is continuous on [a, b].',
        'To prove that f is strictly increasing, so it can cross the value 0 only once.',
        'To make f(a)·f(b) negative.',
        'To find the exact value of f(0).'
      ],
      correct: 1,
      explain: 'If f′(x) > 0 on [a, b], then f is strictly increasing on that interval. A strictly increasing function takes each value at most once. Together with the sign change f(a)·f(b) < 0 (which guarantees at least one root by the TVI), this gives exactly one root. Checking f′ > 0 does not prove continuity; continuity is a separate hypothesis.'
    }
  ],
  cards: [
    { q: 'What is the definition of continuity at a point a?', a: 'f is continuous at a when lim(x→a) f(x) = f(a). f must be defined at a, the limit must exist, and the limit must equal f(a).' },
    { q: 'State the TVI (théorème des valeurs intermédiaires) with its hypotheses.', a: 'If f is continuous on [a, b] and k is between f(a) and f(b), then there exists c in [a, b] with f(c) = k. Continuity on the whole closed interval is required.' },
    { q: 'How do you prove that f(x) = 0 has exactly one solution in [a, b]?', a: 'Show f is continuous on [a, b] and f(a)·f(b) < 0: at least one solution by TVI. Then show f is strictly monotone (for example f′ > 0 on [a, b]): at most one solution. Together: unique solution.' },
    { q: 'How do you bracket a root to width 0.1?', a: 'Test values in steps of 0.1 (or 0.01) and find two consecutive values a and b where f(a) and f(b) have opposite signs. Then a < α < b. Because f is continuous, the root stays between them.' },
    { q: 'What is an extension by continuity (prolongement par continuité)?', a: 'If f is undefined at a but lim(x→a) f(x) = L, set f(a) = L. The new function is continuous at a. Example: (x² − 1)/(x − 1) extended by f(1) = 2.' }
  ]
}
);
window.STUDY_LESSONS = window.STUDY_LESSONS || [];
window.STUDY_LESSONS.push(
{
  id: 'maths-derivation',
  group: 'maths',
  unit: 'maths',
  chapter: 'Dérivation',
  subject: 'Maths',
  title: 'Dérivation 1: derivative rules and composition',
  purpose: [
    'The derivative (dérivée) gives the slope of the tangent and the speed of change of a function.',
    'You will learn the rules, including the derivative of a composite function (dérivée d’une composée).'
  ],
  steps: [
    {
      h: '1. The derivative (dérivée) at a point',
      p: [
        'For a function f and a number a, the derivative at a is f′(a) = lim(h→0) (f(a + h) − f(a))/h, when this limit exists. It is the slope (coefficient directeur) of the tangent (tangente) at the point A(a, f(a)).',
        'The tangent line has equation y = f(a) + f′(a)(x − a). f(a) gives the point, f′(a) gives the slope. If the tangent is horizontal, f′(a) = 0.'
      ]
    },
    {
      h: '2. Derivatives you must know by heart',
      p: [
        '(xⁿ)′ = n xⁿ⁻¹ for every integer n (and for real n where x > 0). (1/x)′ = −1/x². (√x)′ = 1/(2√x) for x > 0.',
        '(eˣ)′ = eˣ. (ln x)′ = 1/x for x > 0. (sin x)′ = cos x. (cos x)′ = −sin x. The derivative of a constant is 0.'
      ]
    },
    {
      h: '3. Sum, product, and quotient rules',
      p: [
        'Sum: (u + v)′ = u′ + v′. Constant times function: (k u)′ = k u′.',
        'Product: (u v)′ = u′v + u v′. Do not forget the second term. Quotient (v ≠ 0): (u/v)′ = (u′v − u v′)/v². The sign − matters: u′v comes first, u v′ second.'
      ]
    },
    {
      h: '4. The chain rule (dérivée d’une composée)',
      p: [
        'If f(x) = g(u(x)), then f′(x) = g′(u(x)) · u′(x). You differentiate the outside function g, keep the inside u, then multiply by the derivative of the inside.',
        'Useful forms: (e^u)′ = u′ e^u. (ln u)′ = u′/u for u > 0. (√u)′ = u′/(2√u) for u > 0. (uⁿ)′ = n u′ uⁿ⁻¹. (sin u)′ = u′ cos u. (cos u)′ = −u′ sin u.',
        'Example: (e^{2x+1})′ = 2 e^{2x+1}; (ln(3x + 1))′ = 3/(3x + 1); (√(x² + 1))′ = 2x/(2√(x² + 1)) = x/√(x² + 1).'
      ]
    },
    {
      h: '5. Differentiability and continuity',
      p: [
        'If f is differentiable at a, then f is continuous at a. The converse is false: f(x) = |x| is continuous at 0 but has no derivative at 0, because the left slope is −1 and the right slope is +1.',
        'For a piecewise function, check the derivative from the left and from the right at the joining point. The function is differentiable there only when the two one-sided derivatives are equal.'
      ]
    },
    {
      h: '6. Method for a derivative exercise',
      p: [
        'Identify the structure: sum, product, quotient, or composition. Name u and v (or u alone) and write u′ and v′. Apply the rule and simplify. If you need the tangent at a, compute f(a) and f′(a), then use y = f(a) + f′(a)(x − a).'
      ]
    }
  ],
  formulas: [
    { expr: 'f′(a) = lim(h→0) (f(a+h) − f(a))/h', legend: 'Derivative of f at a (slope of the tangent). a = point (x-value); h = small change in x; f′(a) is a real number when the limit exists.' },
    { expr: 'y = f(a) + f′(a)·(x − a)', legend: 'Equation of the tangent at x = a. f(a) = y-value of the point; f′(a) = slope; x, y = coordinates of a point on the tangent line.' },
    { expr: '(u·v)′ = u′v + u·v′', legend: 'Product rule. u and v are differentiable functions; u′ and v′ are their derivatives.' },
    { expr: '(u/v)′ = (u′v − u·v′)/v²', legend: 'Quotient rule, with v(x) ≠ 0. The minus sign is between the two terms in the numerator.' },
    { expr: '(g(u(x)))′ = g′(u(x))·u′(x)', legend: 'Chain rule. g = outside function; u = inside function; g′(u(x)) is evaluated at u(x), then multiplied by u′(x).' },
    { expr: '(e^u)′ = u′e^u; (ln u)′ = u′/u; (√u)′ = u′/(2√u)', legend: 'Composite forms. u = u(x) is a differentiable function; u′ = u′(x). For ln u and √u, we need u(x) > 0.' },
    { expr: '(xⁿ)′ = n xⁿ⁻¹; (sin x)′ = cos x; (cos x)′ = −sin x', legend: 'Basic derivatives. n = constant exponent; x in radians for sin and cos.' }
  ],
  example: {
    title: 'Worked example: product and tangent',
    problem: [
      'Let f(x) = (x² + 1)e^x. (a) Find f′(x). (b) Find an equation of the tangent to the curve at x = 0.'
    ],
    steps: [
      'Identify the product: u = x² + 1 and v = e^x. Then u′ = 2x and v′ = e^x.',
      'Apply the product rule: f′(x) = u′v + u v′ = 2x e^x + (x² + 1)e^x.',
      'Factor e^x: f′(x) = (2x + x² + 1)e^x = (x + 1)² e^x. The square shows f′(x) ≥ 0 for all x, with f′(−1) = 0.',
      'At x = 0: f(0) = (0² + 1)e^0 = 1 × 1 = 1. So the point is (0, 1).',
      'Slope: f′(0) = (0 + 1)² e^0 = 1 × 1 = 1. Tangent: y = f(0) + f′(0)(x − 0) = 1 + 1(x − 0) = x + 1.',
      'Check: the tangent is y = x + 1. At x = 0, y = 1, which matches the point on the curve.'
    ]
  },
  exam: 'What the exam asks: compute a derivative using product, quotient, or chain rule, simplify it, find the tangent at a point, and read a slope or a sign from the derivative.',
  quiz: [
    {
      type: 'calc',
      q: 'Let f(x) = (2x + 1)e^x. Find f′(0).',
      answer: 3,
      unit: '',
      tolerance: 0.01,
      explain: 'Use the product rule with u = 2x + 1 (u′ = 2) and v = e^x (v′ = e^x). f′(x) = 2e^x + (2x + 1)e^x = (2x + 3)e^x. At x = 0: f′(0) = (0 + 3)e^0 = 3 × 1 = 3. A common error is to forget the u′v term and get 1.'
    },
    {
      type: 'mcq',
      q: 'True or false? If f is continuous at a, then f is differentiable at a. Choose the correct reason.',
      options: [
        'True, because continuity means the curve has a tangent everywhere.',
        'False, because f(x) = |x| is continuous at 0 but has no derivative at 0.',
        'True, because every continuous function is a polynomial.',
        'False, because every continuous function has derivative 0 at a.'
      ],
      correct: 1,
      explain: 'Differentiability implies continuity, but not the other way round. The function f(x) = |x| is continuous at x = 0 (the graph has no break), but its slope is −1 on the left and +1 on the right. There is no single tangent slope at 0, so f′(0) does not exist.'
    },
    {
      type: 'mcq',
      q: 'Why is the derivative of ln(3x + 1) equal to 3/(3x + 1), and not 1/(3x + 1)?',
      options: [
        'Because (ln u)′ = u′/u and here u = 3x + 1 has u′ = 3.',
        'Because 3x + 1 is a constant.',
        'Because the derivative of ln is always 3.',
        'Because the denominator must always have a factor 3.'
      ],
      correct: 0,
      explain: 'This is the chain rule: (ln u)′ = u′/u. The inside function is u = 3x + 1, so u′ = 3. Therefore (ln(3x + 1))′ = 3/(3x + 1). If you only wrote 1/(3x + 1), you would be using 1/u and forgetting to multiply by the derivative of the inside.'
    }
  ],
  cards: [
    { q: 'Give the definition of f′(a) and the tangent equation at x = a.', a: 'f′(a) = lim(h→0) (f(a+h) − f(a))/h. Tangent: y = f(a) + f′(a)(x − a). f′(a) is the slope at a.' },
    { q: 'Give the product and quotient derivative rules.', a: 'Product: (uv)′ = u′v + uv′. Quotient: (u/v)′ = (u′v − uv′)/v², with v ≠ 0.' },
    { q: 'Give the chain rule and three composite examples.', a: '(g(u(x)))′ = g′(u(x))·u′(x). Examples: (e^u)′ = u′e^u; (ln u)′ = u′/u; (√u)′ = u′/(2√u).' },
    { q: 'Give the derivatives of xⁿ, e^x, ln x, sin x, cos x.', a: '(xⁿ)′ = n xⁿ⁻¹; (e^x)′ = e^x; (ln x)′ = 1/x (x > 0); (sin x)′ = cos x; (cos x)′ = −sin x.' },
    { q: 'Does continuity imply differentiability? Give a counterexample.', a: 'No. f(x) = |x| is continuous at 0 but not differentiable at 0: the left slope is −1 and the right slope is +1. Differentiability does imply continuity.' }
  ]
},
{
  id: 'maths-variations',
  group: 'maths',
  unit: 'maths',
  chapter: 'Dérivation',
  subject: 'Maths',
  title: 'Dérivation 2: variations, extrema, optimisation',
  purpose: [
    'Use the sign of f′ to build the table of variations (tableau de variation).',
    'Find extrema (extremums) and solve real optimisation problems with numbers and units.'
  ],
  steps: [
    {
      h: '1. Sign of the derivative and monotonicity',
      p: [
        'On an interval I: if f′(x) > 0 for every x in I, then f is strictly increasing (strictement croissante) on I. If f′(x) < 0, then f is strictly decreasing (strictement décroissante). If f′ = 0 at isolated points only, the function is still strictly monotone.',
        'The table of variations (tableau de variation) has three rows: x (interval and special values), f′(x) (with + or −), and f(x) (with arrows and the values at the ends and at the critical points).'
      ]
    },
    {
      h: '2. Local extrema (extremums locaux)',
      p: [
        'At a point a where f′(a) = 0 (or f′ is undefined), look at how the sign of f′ changes. If f′ goes from + to −, f has a local maximum at a. If f′ goes from − to +, f has a local minimum at a. If the sign does not change, there is no extremum (for example f(x) = x³ at 0).',
        'The second derivative test (test de la dérivée seconde): if f′(a) = 0 and f″(a) < 0, local maximum; if f″(a) > 0, local minimum. This is faster when f″ is easy to compute.'
      ]
    },
    {
      h: '3. Global maximum and minimum on a closed interval',
      p: [
        'A continuous function on a closed interval [a, b] always has a global maximum and a global minimum on [a, b]. To find them, compute f at every critical point inside the interval and at the endpoints a and b, then compare the values.',
        'Do not forget the endpoints: the highest point of the curve on [a, b] can be at a or b, even if f′ is not zero there.'
      ]
    },
    {
      h: '4. Optimisation (optimisation) method',
      p: [
        'Step 1: choose the variable x and say what it represents. Step 2: write the quantity to maximise or minimise as a function S(x). Step 3: find the domain of x from the problem (lengths are positive, etc.). Step 4: compute S′(x), make the table of variations, and find where the maximum or minimum is. Step 5: answer in words with the unit. For a maximum, check S″ < 0 or the sign change + to −.'
      ]
    },
    {
      h: '5. A classic geometry problem',
      p: [
        'A rectangle has perimeter 20 m. Let one side be x; the other side is 10 − x. The area is A(x) = x(10 − x) = 10x − x², with 0 ≤ x ≤ 10. A′(x) = 10 − 2x, so A′(x) = 0 at x = 5. The sign goes from + to −, so it is a maximum. The area is A(5) = 25 m² when the rectangle is a square 5 m by 5 m.',
        'This is the typical exam question: a quantity expressed by a formula, a derivative, a sign table, and a conclusion in the context of the problem.'
      ]
    }
  ],
  formulas: [
    { expr: 'f′(x) > 0 on I → f increasing', legend: 'If the derivative is positive on an interval I, f is strictly increasing on I. If f′(x) < 0, f is strictly decreasing. I = interval of x-values.' },
    { expr: 'f′ changes + to − at a → local max', legend: 'A local maximum occurs when f′ goes from positive to negative at x = a. A local minimum occurs when f′ goes from negative to positive.' },
    { expr: 'f′(a) = 0 and f″(a) < 0', legend: 'Second derivative test for a local maximum at a. If f″(a) > 0, it is a local minimum. f″ = derivative of f′.' },
    { expr: 'A(x) = x(L − x)', legend: 'Rectangle example with perimeter 2L: each side pair sums to L; x = one side (m), L − x = the other side (m), A = area (m²). Maximum at x = L/2, area L²/4.' },
    { expr: 'S′(x₀) = 0 and sign + then −', legend: 'At a maximum x₀ of S, the derivative is zero and changes from + to −. Check the endpoints too when the domain is a closed interval.' }
  ],
  example: {
    title: 'Worked example: maximum area of a rectangle',
    problem: [
      'A rectangle has perimeter 20 m. Let x be the length of one side, and let A(x) be its area. (a) Express A(x) and its domain. (b) Find the maximum area and the dimensions of the rectangle.'
    ],
    steps: [
      'The perimeter is 2(x + y) = 20, so x + y = 10 and y = 10 − x. The sides are x and 10 − x, both positive, so the domain is 0 < x < 10 (or [0, 10] to include the flat limits where the area is 0).',
      'Area: A(x) = x(10 − x) = 10x − x², in m².',
      'Derivative: A′(x) = 10 − 2x. It is zero when 10 − 2x = 0, so x = 5.',
      'Sign: for x < 5, A′(x) > 0 (increasing); for x > 5, A′(x) < 0 (decreasing). So x = 5 gives a maximum. Also A″(x) = −2 < 0 confirms a maximum.',
      'Maximum area: A(5) = 5 × (10 − 5) = 25 m². The other side is 10 − 5 = 5 m. The rectangle is a 5 m by 5 m square.',
      'Check endpoints: A(0) = 0 and A(10) = 0, both smaller than 25. The maximum is global on [0, 10].'
    ]
  },
  exam: 'What the exam asks: build a table of variations from the sign of f′, find local or global extrema, solve an optimisation problem with a domain, and justify the maximum or minimum with the sign of f′ or f″.',
  quiz: [
    {
      type: 'calc',
      q: 'A rectangle has perimeter 24 m. Its area is A(x) = x(12 − x), where x is one side in metres. Find the maximum area in m².',
      answer: 36,
      unit: 'm²',
      tolerance: 0.05,
      explain: 'A′(x) = 12 − 2x. It is zero at x = 6. For x < 6, A′ > 0; for x > 6, A′ < 0, so x = 6 gives a maximum. A(6) = 6 × (12 − 6) = 6 × 6 = 36 m². The rectangle is a 6 m by 6 m square. Also A″(x) = −2 < 0.'
    },
    {
      type: 'mcq',
      q: 'True or false? If f′(a) = 0, then f has a local extremum at a. Choose the correct reason.',
      options: [
        'True, because the tangent is horizontal at a.',
        'False, because f′ must also change sign at a; for f(x) = x³, f′(0) = 0 but there is no extremum at 0.',
        'False, because f′(a) = 0 always gives a local minimum.',
        'True, because every stationary point is a maximum or a minimum.'
      ],
      correct: 1,
      explain: 'A zero derivative means the tangent is horizontal (a stationary point), but it does not guarantee an extremum. For f(x) = x³, f′(x) = 3x², so f′(0) = 0. Yet f′(x) > 0 on both sides of 0, so f is increasing and there is no maximum or minimum at 0. The sign of f′ must change.'
    },
    {
      type: 'mcq',
      q: 'Why must we compare the values of f at the endpoints a and b, as well as at the critical points, to find the global maximum on [a, b]?',
      options: [
        'Because the derivative is always zero at the endpoints.',
        'Because the greatest value on [a, b] can occur at an endpoint, where f′ need not be zero.',
        'Because the function is not defined inside the interval.',
        'Because the second derivative is negative at the endpoints.'
      ],
      correct: 1,
      explain: 'A continuous function on a closed interval reaches its maximum either at a critical point inside (where f′ = 0 or f′ does not exist) or at an endpoint. Example: on [0, 2], f(x) = x has its maximum at x = 2, but f′(x) = 1 is never zero. So you must list all candidates and compare their f-values.'
    }
  ],
  cards: [
    { q: 'How does the sign of f′ give the variations of f?', a: 'f′ > 0 on I → f strictly increasing; f′ < 0 → strictly decreasing. Build a table with x, f′(x), and f(x) with arrows and values at the ends.' },
    { q: 'When does a point give a local maximum or local minimum?', a: 'At a point where f′ changes sign: + to − gives local maximum; − to + gives local minimum. If f′ = 0 but does not change sign (like x³ at 0), there is no extremum.' },
    { q: 'How do you find the global maximum on [a, b]?', a: 'Find all critical points inside ]a, b[ where f′ = 0 or f′ does not exist. Compute f at these points and at a and b. Compare the values; the largest is the global maximum.' },
    { q: 'Give the optimisation method in five steps.', a: '1) Choose x and name it. 2) Write S(x). 3) Find the domain. 4) Compute S′ and make the table of variations. 5) Answer with the value and unit; check max with sign + to − or S″ < 0.' },
    { q: 'For a rectangle with perimeter 20 m, what is the maximum area and its shape?', a: 'Let sides be x and 10 − x. A(x) = 10x − x², A′(x) = 10 − 2x = 0 → x = 5. Maximum area A(5) = 25 m²; the rectangle is a 5 m by 5 m square.' }
  ]
}
);
window.STUDY_LESSONS = window.STUDY_LESSONS || [];
window.STUDY_LESSONS.push(
{
  id: 'maths-log',
  group: 'maths',
  unit: 'maths',
  chapter: 'Fonctions logarithme',
  subject: 'Maths',
  title: 'Logarithme: properties, limits, derivative',
  purpose: [
    'The natural logarithm (logarithme népérien), written ln, turns products into sums and powers into products.',
    'You will study its domain, its limits, its derivative, and its curve with an asymptote.'
  ],
  steps: [
    {
      h: '1. Definition and domain of ln',
      p: [
        'For x > 0, ln x is the power of e that gives x: ln x = y means e^y = x. So ln 1 = 0 (because e⁰ = 1) and ln e = 1 (because e¹ = e).',
        'The domain of definition (domaine de définition) of ln is ]0, +∞[. There is no ln of 0 or of a negative number, because e^y is always positive. For ln(u(x)), solve u(x) > 0 first.'
      ]
    },
    {
      h: '2. The properties of ln',
      p: [
        'For a > 0 and b > 0: ln(a b) = ln a + ln b. ln(a/b) = ln a − ln b. ln(aⁿ) = n ln a for every integer n, and ln(√a) = ½ ln a. Also ln(1/a) = −ln a.',
        'Be careful: ln(a + b) is not ln a + ln b. Test with a = b = 1: ln 2 ≈ 0.693, while ln 1 + ln 1 = 0. These properties are used to solve equations and to simplify derivatives.'
      ]
    },
    {
      h: '3. Derivative of ln',
      p: [
        'For x > 0: (ln x)′ = 1/x. The derivative is always positive, so ln is strictly increasing on ]0, +∞[.',
        'For a composite function: (ln u)′ = u′/u, with u(x) > 0. Example: (ln(2x + 1))′ = 2/(2x + 1) for x > −1/2. Also (ln|x|)′ = 1/x for x ≠ 0.'
      ]
    },
    {
      h: '4. Limits and asymptotes (asymptotes)',
      p: [
        'lim(x→+∞) ln x = +∞ and lim(x→0⁺) ln x = −∞. The y-axis x = 0 is a vertical asymptote (asymptote verticale) of the curve y = ln x.',
        'The graph passes through (1, 0) and (e, 1). The tangent at x = 1 has slope 1, so its equation is y = x − 1. The curve is below this tangent for x > 0.',
        'Compared growth (croissances comparées): lim(x→+∞) ln x / x = 0, and more generally ln x / xⁿ → 0 for every integer n ≥ 1. Also lim(x→0⁺) x ln x = 0. The logarithm grows slower than any power of x.'
      ]
    },
    {
      h: '5. Limits at 0 with ln',
      p: [
        'lim(x→0) ln(1 + x)/x = 1. Also ln(1 + x) ≈ x when x is close to 0. Example: ln(1.02) ≈ 0.02, which is about 1.98% (the exact value is about 0.0198).',
        'To find lim(x→0⁺) x ln x, the form is 0×(−∞), which is indeterminate. Write x ln x = ln x/(1/x), use the limit of ln x/x at infinity, or use the known result x ln x → 0.'
      ]
    },
    {
      h: '6. Method for studying a function with ln',
      p: [
        'First find the domain: every expression inside ln must be > 0. Compute the limits at the ends of the domain. Compute f′(x) and simplify using ln properties if needed. Build the table of variations, then the tangent and the asymptotes. For an equation with ln, take the exponential of both sides or use ln a = ln b ⇔ a = b (with a, b > 0).'
      ]
    }
  ],
  formulas: [
    { expr: 'ln(a·b) = ln a + ln b', legend: 'Product rule for logarithms, a > 0 and b > 0. ln(a/b) = ln a − ln b; ln(aⁿ) = n ln a.' },
    { expr: 'ln 1 = 0; ln e = 1', legend: 'Basic values. e ≈ 2.718 is the base of the natural logarithm. ln x = y ⇔ e^y = x for x > 0.' },
    { expr: '(ln x)′ = 1/x; (ln u)′ = u′/u', legend: 'Derivative of ln, valid for x > 0 (or u(x) > 0). u = u(x) is a differentiable function; u′ is its derivative.' },
    { expr: 'lim(x→0⁺) ln x = −∞; lim(x→+∞) ln x = +∞', legend: 'Limits of ln. The vertical line x = 0 is a vertical asymptote (asymptote verticale) of the curve.' },
    { expr: 'lim(x→+∞) ln x / xⁿ = 0', legend: 'Compared growth (croissances comparées), n ≥ 1 integer. The logarithm grows slower than any power of x. Also lim(x→+∞) ln x/x = 0 and lim(x→0⁺) x ln x = 0.' },
    { expr: 'lim(x→0) ln(1 + x)/x = 1', legend: 'Useful limit at 0. For small x, ln(1 + x) ≈ x. x is in radians when other limits are mixed, but here x is a real number near 0.' },
    { expr: 'ln a = ln b ⇔ a = b', legend: 'Equivalence for a > 0 and b > 0. Also ln a = y ⇔ a = e^y. Used to solve equations with logarithms.' }
  ],
  example: {
    title: 'Worked example: study f(x) = x ln x',
    problem: [
      'Let f(x) = x ln x. (a) Find the domain. (b) Find f′(x) and the point where f′(x) = 0. (c) Find the minimum value of f and the limits at the ends of the domain.'
    ],
    steps: [
      'Domain: ln x needs x > 0, so the domain is ]0, +∞[.',
      'Derivative: use the product rule with u = x (u′ = 1) and v = ln x (v′ = 1/x). f′(x) = 1 × ln x + x × (1/x) = ln x + 1.',
      'Solve f′(x) = 0: ln x + 1 = 0, so ln x = −1, so x = e⁻¹ ≈ 0.368. For 0 < x < e⁻¹, ln x < −1 and f′(x) < 0; for x > e⁻¹, f′(x) > 0. So f has a minimum at x = e⁻¹.',
      'Minimum value: f(e⁻¹) = e⁻¹ × ln(e⁻¹) = e⁻¹ × (−1) = −1/e ≈ −0.368. This is the lowest point of the curve. Also f(1) = 1 × ln 1 = 0.',
      'Limits: lim(x→0⁺) x ln x = 0 (known limit), so the curve approaches the origin (0, 0) without including it. lim(x→+∞) x ln x = +∞ × +∞ = +∞. There is no horizontal asymptote.'
    ]
  },
  exam: 'What the exam asks: find the domain with ln, expand or simplify with ln rules, compute a derivative (ln u)′, solve an equation with ln, and use the limits ln x/x→0 and x ln x→0 at 0.',
  quiz: [
    {
      type: 'calc',
      q: 'Let f(x) = ln(2x + 3). Find f′(1). Give the value as a decimal or a fraction (for example 0.4).',
      answer: 0.4,
      unit: '',
      tolerance: 0.01,
      explain: 'Use (ln u)′ = u′/u with u = 2x + 3, so u′ = 2. Thus f′(x) = 2/(2x + 3). At x = 1: f′(1) = 2/(2×1 + 3) = 2/5 = 0.4. The domain needs 2x + 3 > 0, which is true at x = 1.'
    },
    {
      type: 'mcq',
      q: 'True or false? For all a > 0 and b > 0, ln(a + b) = ln a + ln b. Choose the correct reason.',
      options: [
        'True, because ln turns every operation into a sum.',
        'False, because the correct rule is ln(a·b) = ln a + ln b; for a = b = 1, ln 2 ≠ 0.',
        'True, when a and b are both greater than 1.',
        'False, because ln(a + b) is always 0.'
      ],
      correct: 1,
      explain: 'The logarithm turns a product into a sum: ln(a·b) = ln a + ln b. It does not do that for a sum. Counterexample: a = b = 1 gives ln(1 + 1) = ln 2 ≈ 0.693, while ln 1 + ln 1 = 0 + 0 = 0. These are not equal.'
    },
    {
      type: 'mcq',
      q: 'Why is the function f(x) = ln x defined only for x > 0?',
      options: [
        'Because ln x = y means e^y = x, and e^y is always positive for every real y.',
        'Because the curve has a vertical asymptote at x = 0.',
        'Because ln x is always negative for x < 0.',
        'Because the derivative 1/x is positive.'
      ],
      correct: 0,
      explain: 'By definition, ln x is the exponent y such that e^y = x. The exponential e^y is always strictly positive for every real number y. So e^y can never equal 0 or a negative number. That is why ln x exists only for x > 0. The vertical asymptote at x = 0 is a consequence of the domain, not the reason.'
    }
  ],
  cards: [
    { q: 'What is the domain of ln x, and what are ln 1 and ln e?', a: 'Domain: ]0, +∞[. ln 1 = 0 and ln e = 1. ln x = y means e^y = x; for ln(u(x)), solve u(x) > 0.' },
    { q: 'Give the main properties of ln.', a: 'ln(ab) = ln a + ln b; ln(a/b) = ln a − ln b; ln(aⁿ) = n ln a; ln(√a) = ½ ln a; ln(1/a) = −ln a, for a, b > 0. ln(a + b) has no simple rule.' },
    { q: 'Give the derivative of ln x and of ln u(x).', a: '(ln x)′ = 1/x for x > 0. (ln u)′ = u′/u for u(x) > 0. Example: (ln(2x + 1))′ = 2/(2x + 1).' },
    { q: 'Give the limits of ln x and the compared growth limits.', a: 'At 0⁺: −∞ (vertical asymptote x = 0). At +∞: +∞. Compared growth: ln x/xⁿ → 0 at +∞; ln x/x → 0; x ln x → 0 at 0⁺; ln(1 + x)/x → 1 at 0.' },
    { q: 'For f(x) = x ln x, where is the minimum and what is its value?', a: 'f′(x) = ln x + 1 = 0 gives x = e⁻¹ ≈ 0.368. f′ < 0 before and > 0 after, so it is a minimum. f(e⁻¹) = −1/e ≈ −0.368.' }
  ]
},
{
  id: 'maths-exp',
  group: 'maths',
  unit: 'maths',
  chapter: 'Fonctions exponentielle',
  subject: 'Maths',
  title: 'Exponentielle: study, curves, growth',
  purpose: [
    'The exponential (exponentielle) e^x is the inverse function of ln x.',
    'It models growth and decay, and it grows faster than every polynomial (croissances comparées).'
  ],
  steps: [
    {
      h: '1. Definition and values',
      p: [
        'For every real x, y = e^x is the unique number y > 0 such that ln y = x. So the domain of exp is R, and its range is ]0, +∞[.',
        'Values: e⁰ = 1, e¹ = e ≈ 2.718, e⁻¹ = 1/e ≈ 0.368. For every x > 0: e^{ln x} = x. For every real x: ln(e^x) = x. The curves of ln and exp are symmetric about the line y = x.'
      ]
    },
    {
      h: '2. Properties of the exponential',
      p: [
        'e^{a+b} = e^a · e^b. e^{a−b} = e^a/e^b. (e^a)ⁿ = e^{n a}. e^{-a} = 1/e^a. These rules turn sums in the exponent into products.',
        'The function exp is strictly increasing on R because its derivative is e^x > 0. Also e^x = e^y ⇔ x = y, and e^x < e^y ⇔ x < y. This is useful for solving inequalities.'
      ]
    },
    {
      h: '3. Derivative of the exponential',
      p: [
        '(e^x)′ = e^x. For a composite function: (e^u)′ = u′ e^u. Example: (e^{3x+1})′ = 3e^{3x+1}; (e^{−x²})′ = −2x e^{−x²}.',
        'The derivative of e^x is e^x itself. At x = 0, the slope is e⁰ = 1, so the tangent to y = e^x at (0, 1) is y = x + 1. The curve is above this tangent.'
      ]
    },
    {
      h: '4. Limits and asymptote (asymptote)',
      p: [
        'lim(x→−∞) e^x = 0, so the x-axis y = 0 is a horizontal asymptote (asymptote horizontale) as x→−∞. lim(x→+∞) e^x = +∞.',
        'Useful limits at 0: lim(x→0) (e^x − 1)/x = 1, and e^x ≈ 1 + x when x is close to 0. Example: e^{0.02} ≈ 1.0202.'
      ]
    },
    {
      h: '5. Compared growth (croissances comparées)',
      p: [
        'For every integer n ≥ 1: lim(x→+∞) e^x/xⁿ = +∞ and lim(x→−∞) xⁿ e^x = 0. The exponential grows faster than any polynomial.',
        'Example with numbers: at x = 5, e⁵ ≈ 148.4 and x² = 25. At x = 10, e¹⁰ ≈ 22026 and x² = 100. The exponential is already much larger. At the other end, e^{-10} ≈ 0.000045, very close to 0.'
      ]
    },
    {
      h: '6. Method for studying a function with exp',
      p: [
        'Domain is usually R. Find the limits at ±∞ (factor out the dominant term if needed). Compute f′; remember (e^u)′ = u′e^u. Since e^u > 0 always, the sign of f′ is the sign of u′. Build the table of variations, find the asymptotes, and use x e^{-x}→0 at +∞ when the exponential is in the denominator.'
      ]
    }
  ],
  formulas: [
    { expr: 'e^{a+b} = e^a·e^b', legend: 'Exponent rule, a and b real numbers. e^{a−b} = e^a/e^b; (e^a)ⁿ = e^{n a}; e^{-a} = 1/e^a.' },
    { expr: '(e^x)′ = e^x; (e^u)′ = u′e^u', legend: 'Derivative of exp. u = u(x) is a differentiable function; u′ = u′(x). Since e^u > 0, the sign of the derivative is the sign of u′.' },
    { expr: 'lim(x→−∞) e^x = 0; lim(x→+∞) e^x = +∞', legend: 'Limits of exp. The x-axis y = 0 is a horizontal asymptote as x→−∞.' },
    { expr: 'lim(x→+∞) e^x/xⁿ = +∞', legend: 'Compared growth (croissances comparées), n ≥ 1 integer. Also lim(x→−∞) xⁿe^x = 0 and, at 0, lim(x→0)(e^x − 1)/x = 1.' },
    { expr: 'e^{ln x} = x; ln(e^x) = x', legend: 'Inverse relations. First for x > 0; second for every real x. The curves y = e^x and y = ln x are symmetric about y = x.' },
    { expr: 'e^x ≈ 1 + x', legend: 'Near 0, x is small and in radians when compared with trig functions. Example: e^{0.02} ≈ 1.0202 (exact 1.020201...).' }
  ],
  example: {
    title: 'Worked example: study f(x) = (x + 1)e^{-x}',
    problem: [
      'Let f(x) = (x + 1)e^{-x} on R. (a) Find f′(x). (b) Find the maximum of f. (c) Find the limits at ±∞ and the asymptote.'
    ],
    steps: [
      'Domain: R. Derive the product with u = x + 1 (u′ = 1) and v = e^{-x} (v′ = −e^{-x}). f′(x) = 1·e^{-x} + (x + 1)(−e^{-x}) = e^{-x}(1 − x − 1) = −x e^{-x}.',
      'Sign of f′: e^{-x} > 0 for all x, so f′(x) has the sign of −x. For x < 0, f′ > 0 (increasing); for x > 0, f′ < 0 (decreasing). So f has a maximum at x = 0.',
      'Maximum value: f(0) = (0 + 1)e⁰ = 1 × 1 = 1. Check another point: f(1) = 2e⁻¹ ≈ 2 × 0.368 = 0.736 < 1. Good.',
      'Limits: as x→−∞, x + 1→−∞ and e^{-x}→+∞, so f(x)→−∞. As x→+∞, use the compared growth x e^{-x}→0 and e^{-x}→0, so f(x) = x e^{-x} + e^{-x} → 0. The x-axis y = 0 is a horizontal asymptote at +∞.',
      'Summary: f increases on ]−∞, 0], decreases on [0, +∞[, maximum 1 at x = 0, and f(x) approaches 0 from above when x→+∞.'
    ]
  },
  exam: 'What the exam asks: use exponent rules, compute a derivative with (e^u)′, find limits at ±∞ with compared growth, study a function with exp, and solve e^x = a or e^{u} ≥ a.',
  quiz: [
    {
      type: 'calc',
      q: 'Let f(x) = x e^{-2x}. Find f′(0).',
      answer: 1,
      unit: '',
      tolerance: 0.01,
      explain: 'Use the product rule with u = x (u′ = 1) and v = e^{-2x} (v′ = −2e^{-2x}). f′(x) = 1·e^{-2x} + x(−2e^{-2x}) = e^{-2x}(1 − 2x). At x = 0: f′(0) = e⁰(1 − 0) = 1. The common error is to forget v′ = −2e^{-2x}.'
    },
    {
      type: 'mcq',
      q: 'True or false? For large x, e^x grows slower than x^10. Choose the correct reason.',
      options: [
        'True, because x^10 is a polynomial and polynomials are always larger.',
        'False, because by compared growth e^x/xⁿ → +∞ for every integer n, so e^x beats x^10.',
        'True, because e^x is between 0 and 1.',
        'False, because e^x and x^10 have the same limit.'
      ],
      correct: 1,
      explain: 'The compared growth rule says that for every integer n ≥ 1, e^x/xⁿ→+∞ as x→+∞. So eventually e^x is larger than any fixed power xⁿ, including x^10. For small x, x^10 may be smaller or larger, but the question is about large x. The ratio e^x/x^10 keeps growing without bound.'
    },
    {
      type: 'mcq',
      q: 'Why does the curve y = e^x never touch the x-axis?',
      options: [
        'Because e^x > 0 for every real x, and e^x→0 only as x→−∞, without reaching 0.',
        'Because e^x = 0 at x = 0.',
        'Because the curve has a vertical asymptote.',
        'Because e^x is a polynomial.'
      ],
      correct: 0,
      explain: 'For every real x, e^x is a power of e with a positive base, so e^x > 0. It never equals 0. When x goes to −∞, e^x gets as close to 0 as we want, so the x-axis is a horizontal asymptote, but the curve stays above it. That is why there is no intersection with y = 0.'
    }
  ],
  cards: [
    { q: 'What is the domain of e^x, its range, and the values e⁰ and e¹?', a: 'Domain R; range ]0, +∞[. e⁰ = 1, e¹ = e ≈ 2.718. y = e^x ⇔ x = ln y (for y > 0), so exp and ln are inverse functions.' },
    { q: 'Give the exponent rules.', a: 'e^{a+b} = e^a e^b; e^{a−b} = e^a/e^b; (e^a)ⁿ = e^{na}; e^{-a} = 1/e^a; e^0 = 1. Also e^{ln x} = x (x > 0) and ln(e^x) = x.' },
    { q: 'Give the derivative of e^x and of e^u.', a: '(e^x)′ = e^x. (e^u)′ = u′e^u. Example: (e^{3x+1})′ = 3e^{3x+1}. Since e^u > 0, the sign of the derivative is the sign of u′.' },
    { q: 'Give the limits of e^x and the compared growth results.', a: 'At −∞: 0 (horizontal asymptote y = 0). At +∞: +∞. Compared growth: e^x/xⁿ→+∞ at +∞; xⁿe^x→0 at −∞; (e^x − 1)/x→1 at 0; e^x ≈ 1 + x near 0.' },
    { q: 'For f(x) = (x + 1)e^{-x}, where is the maximum and what are the limits?', a: 'f′(x) = −x e^{-x}; f′ > 0 for x < 0 and < 0 for x > 0, so maximum at x = 0 with f(0) = 1. As x→−∞, f→−∞; as x→+∞, f→0 (horizontal asymptote y = 0).' }
  ]
}
);
window.STUDY_LESSONS = window.STUDY_LESSONS || [];
window.STUDY_LESSONS.push(
{
  id: 'maths-suites',
  group: 'maths',
  unit: 'maths',
  chapter: 'Suites numériques',
  subject: 'Maths',
  title: 'Suites 1: arithmetic and geometric sequences',
  purpose: [
    'A sequence (suite) is a list of numbers u₀, u₁, u₂, ... with a rule for each term.',
    'You will learn arithmetic (arithmétique) and geometric (géométrique) sequences, their general terms, and their sums.'
  ],
  steps: [
    {
      h: '1. What a sequence is',
      p: [
        'A sequence is a function from the natural numbers (or from n ≥ n₀) to real numbers. We write uₙ for the term at index n. The index n is always a whole number: 0, 1, 2, ...',
        'A sequence can be given by a formula (uₙ = 2n + 1), by a recurrence (uₙ₊₁ = uₙ + 2), or by a list. Monotone means always going one way: increasing (croissante) if uₙ₊₁ ≥ uₙ for every n, decreasing (décroissante) if uₙ₊₁ ≤ uₙ.'
      ]
    },
    {
      h: '2. Arithmetic sequences (suites arithmétiques)',
      p: [
        'A sequence is arithmetic when we add the same number r each time: uₙ₊₁ = uₙ + r. The number r is the common difference (raison). If r > 0, the sequence is strictly increasing; if r < 0, it is strictly decreasing.',
        'General term: uₙ = u₀ + n r. More generally, uₙ = u_p + (n − p) r for any p. Example: u₀ = 3 and r = 2 gives u₁ = 5, u₂ = 7, and u₁₀ = 3 + 10×2 = 23.'
      ]
    },
    {
      h: '3. Sum of an arithmetic sequence',
      p: [
        'Sum of consecutive terms = (number of terms) × (first term + last term)/2. For terms from u₀ to uₙ there are n + 1 terms: Sₙ = (n + 1)(u₀ + uₙ)/2.',
        'Example: for u₀ = 3, r = 2, terms u₀ to u₁₀: S₁₀ = 11 × (3 + 23)/2 = 11 × 13 = 143. This is the same as the average of the first and last term, multiplied by how many terms there are.'
      ]
    },
    {
      h: '4. Geometric sequences (suites géométriques)',
      p: [
        'A sequence is geometric when we multiply by the same number q each time: uₙ₊₁ = q uₙ. The number q is the common ratio (raison). General term: uₙ = u₀ qⁿ.',
        'Monotonicity for positive terms: if u₀ > 0 and q > 1, increasing; if u₀ > 0 and 0 < q < 1, decreasing; if q = 1, constant. If q < 0, the terms alternate in sign, so the sequence is not monotone. For q > 0, uₙ₊₁ − uₙ = uₙ(q − 1), which gives the sign easily.'
      ]
    },
    {
      h: '5. Sum of a geometric sequence and limit of qⁿ',
      p: [
        'For q ≠ 1, the sum of terms from u₀ to uₙ is Sₙ = u₀(1 − q^{n+1})/(1 − q) = u₀(q^{n+1} − 1)/(q − 1). For q = 1, Sₙ = (n + 1)u₀.',
        'Limit of qⁿ as n→+∞: if −1 < q < 1, qⁿ→0; if q = 1, qⁿ = 1; if q > 1, qⁿ→+∞; if q ≤ −1, the sequence does not have a limit (it alternates, and for q = −1 it stays ±1).',
        'If |q| < 1, the infinite sum of all terms starting at u₀ is u₀/(1 − q). Example: u₀ = 8, q = 1/2 gives total 8/(1 − 1/2) = 16.'
      ]
    },
    {
      h: '6. Finding n in a geometric sequence',
      p: [
        'To find the smallest n such that uₙ > M, write u₀ qⁿ > M, take ln of both sides (q > 0): n ln q > ln(M/u₀). If q > 1, ln q > 0, so n > ln(M/u₀)/ln q. Keep the whole number n.',
        'Example: u₀ = 500, q = 1.1, when does uₙ > 1000? 500×1.1ⁿ > 1000 → 1.1ⁿ > 2 → n > ln 2/ln 1.1 ≈ 7.27, so the first whole n is 8. Check: 500×1.1⁷ ≈ 974.4 (< 1000), 500×1.1⁸ ≈ 1071.8 (> 1000).'
      ]
    }
  ],
  formulas: [
    { expr: 'uₙ₊₁ = uₙ + r; uₙ = u₀ + n·r', legend: 'Arithmetic sequence (suite arithmétique). r = common difference (raison); u₀ = first term; n = index; uₙ = term at index n.' },
    { expr: 'Sₙ = (n + 1)(u₀ + uₙ)/2', legend: 'Sum of the first n + 1 terms of an arithmetic sequence. Number of terms = n + 1; u₀ = first term; uₙ = last term.' },
    { expr: 'uₙ₊₁ = q·uₙ; uₙ = u₀·qⁿ', legend: 'Geometric sequence (suite géométrique). q = common ratio (raison); u₀ = first term; n = index; uₙ = term at index n.' },
    { expr: 'Sₙ = u₀(1 − q^{n+1})/(1 − q)', legend: 'Sum of the first n + 1 terms of a geometric sequence, for q ≠ 1. Number of terms = n + 1; q = common ratio. If q = 1, Sₙ = (n + 1)u₀.' },
    { expr: '−1 < q < 1 ⇒ qⁿ → 0', legend: 'Limit of a geometric power. If q = 1, qⁿ = 1; if q > 1, qⁿ → +∞; if q ≤ −1, qⁿ has no limit. If |q| < 1, the total sum is u₀/(1 − q).' },
    { expr: 'uₙ > M ⇔ n > ln(M/u₀)/ln q', legend: 'For u₀ > 0 and q > 1. M = target value; ln = natural logarithm. Take the smallest whole number n that satisfies the inequality.' }
  ],
  example: {
    title: 'Worked example: geometric growth with numbers',
    problem: [
      'A culture starts with u₀ = 500 bacteria. Each hour the number is multiplied by q = 1.1. (a) Find u₃. (b) Find the sum of the first 5 terms u₀ to u₄. (c) After how many whole hours does the number pass 1000?'
    ],
    steps: [
      '(a) The sequence is geometric with u₀ = 500 and q = 1.1. u₃ = 500 × 1.1³ = 500 × 1.331 = 665.5, so about 665 bacteria if we need a whole number. (The model allows decimals.)',
      '(b) Sum of 5 terms u₀ to u₄: S₄ = 500 × (1 − 1.1⁵)/(1 − 1.1). Compute 1.1⁵ = 1.61051. Numerator: 500 × (1 − 1.61051) = 500 × (−0.61051) = −305.255. Denominator: 1 − 1.1 = −0.1. So S₄ = −305.255/(−0.1) = 3052.55.',
      '(c) Solve 500 × 1.1ⁿ > 1000. Divide by 500: 1.1ⁿ > 2. Take ln: n ln 1.1 > ln 2, so n > ln 2/ln 1.1 ≈ 0.6931/0.09531 ≈ 7.27.',
      'The smallest whole number is n = 8. Check: u₇ = 500 × 1.1⁷ ≈ 974.4 (below 1000), u₈ = 500 × 1.1⁸ ≈ 1071.8 (above 1000). So after 8 hours.'
    ]
  },
  exam: 'What the exam asks: prove a sequence is arithmetic or geometric, find its common difference or ratio, compute a term or a sum, find the smallest n with an inequality (using ln), and study monotonicity.',
  quiz: [
    {
      type: 'calc',
      q: 'A geometric sequence has u₀ = 100 and q = 1.2. Find u₃.',
      answer: 172.8,
      unit: '',
      tolerance: 0.1,
      explain: 'For a geometric sequence, uₙ = u₀ qⁿ. Here u₃ = 100 × (1.2)³. Compute (1.2)³ = 1.2 × 1.2 × 1.2 = 1.44 × 1.2 = 1.728. Then u₃ = 100 × 1.728 = 172.8.'
    },
    {
      type: 'mcq',
      q: 'True or false? Every geometric sequence with q > 0 is increasing. Choose the correct reason.',
      options: [
        'True, because multiplying by a positive number always makes the terms larger.',
        'False, because with u₀ > 0 and 0 < q < 1 the terms decrease; for example u₀ = 10 and q = 0.5 gives 10, 5, 2.5, ...',
        'True, because q > 0 means q > 1.',
        'False, because every geometric sequence is decreasing.'
      ],
      correct: 1,
      explain: 'For positive terms, uₙ₊₁ − uₙ = uₙ(q − 1). It is positive only when q > 1. If u₀ > 0 and 0 < q < 1, then q − 1 < 0, so the sequence decreases. Counterexample: u₀ = 10, q = 0.5 gives 10, 5, 2.5, 1.25, ... decreasing. If u₀ is negative, the direction also changes.'
    },
    {
      type: 'mcq',
      q: 'Why does the infinite sum of a geometric sequence with |q| < 1 converge to u₀/(1 − q)?',
      options: [
        'Because q^{n+1} → 0, so the finite sum u₀(1 − q^{n+1})/(1 − q) approaches u₀/(1 − q).',
        'Because all the terms eventually become zero and the sum stops growing.',
        'Because q must equal 1 for the formula to work.',
        'Because the sequence is arithmetic when |q| < 1.'
      ],
      correct: 0,
      explain: 'The sum of the first n + 1 terms is Sₙ = u₀(1 − q^{n+1})/(1 − q). When |q| < 1, q^{n+1}→0 as n→+∞. So the numerator approaches u₀ × 1 = u₀, and the sum approaches u₀/(1 − q). The terms do not become exactly zero, but they become smaller and smaller, and the total stays finite.'
    }
  ],
  cards: [
    { q: 'Give the general term and sum formula for an arithmetic sequence.', a: 'uₙ = u₀ + n r, where r is the common difference (raison). Sum of u₀ to uₙ: Sₙ = (n + 1)(u₀ + uₙ)/2. If r > 0, increasing; if r < 0, decreasing.' },
    { q: 'Give the general term and sum formula for a geometric sequence.', a: 'uₙ = u₀ qⁿ, where q is the common ratio (raison). For q ≠ 1: Sₙ = u₀(1 − q^{n+1})/(1 − q). For q = 1: Sₙ = (n + 1)u₀.' },
    { q: 'When does a geometric sequence with positive terms increase or decrease?', a: 'For u₀ > 0: increasing if q > 1, decreasing if 0 < q < 1, constant if q = 1. If q < 0 the terms alternate in sign and the sequence is not monotone.' },
    { q: 'Give the limit of qⁿ for each case of q.', a: '|q| < 1 → qⁿ→0. q = 1 → qⁿ = 1. q > 1 → qⁿ→+∞. q ≤ −1 → no limit. If |q| < 1, the sum of all terms from u₀ is u₀/(1 − q).' },
    { q: 'How do you find the smallest n such that u₀qⁿ > M (q > 1)?', a: 'Divide by u₀: qⁿ > M/u₀. Take ln: n > ln(M/u₀)/ln q. Choose the smallest whole number n. Example: 500×1.1ⁿ > 1000 gives n > 7.27, so n = 8.' }
  ]
},
{
  id: 'maths-recurrence',
  group: 'maths',
  unit: 'maths',
  chapter: 'Suites numériques',
  subject: 'Maths',
  title: 'Suites 2: monotonicity, convergence, U(n+1)=f(U(n))',
  purpose: [
    'Study sequences defined by a recurrence (suite récurrente) uₙ₊₁ = f(uₙ).',
    'You will prove monotonicity and convergence, and find a limit using a fixed point (point fixe).'
  ],
  steps: [
    {
      h: '1. A recurrence (récurrence) defines the next term',
      p: [
        'A sequence is defined by a starting value u₀ and a rule uₙ₊₁ = f(uₙ). To compute the terms, apply the rule again and again: u₁ = f(u₀), u₂ = f(u₁), and so on.',
        'Example: u₀ = 1 and uₙ₊₁ = ½(uₙ + 2/uₙ). This is the ancient method for computing √2. u₁ = 1.5, u₂ ≈ 1.4167, u₃ ≈ 1.41422. The terms get closer and closer to √2 ≈ 1.41421.'
      ]
    },
    {
      h: '2. Prove monotonicity (monotonie)',
      p: [
        'To prove the sequence is increasing, show uₙ₊₁ − uₙ ≥ 0 for every n. To prove it is decreasing, show uₙ₊₁ − uₙ ≤ 0. You can also use mathematical induction (récurrence): check for u₀, then assume it is true for n and prove it for n + 1.',
        'For positive terms, compare uₙ₊₁/uₙ with 1: if the ratio is ≥ 1, the sequence is increasing; if ≤ 1, decreasing. Another way: if uₙ₊₁ = f(uₙ), and f is increasing, the sign of u₁ − u₀ decides the monotonicity for the whole sequence.'
      ]
    },
    {
      h: '3. Bounded sequences and convergence',
      p: [
        'A sequence is bounded above (majorée) if there is a number M with uₙ ≤ M for every n. It is bounded below (minorée) if there is a number m with uₙ ≥ m for every n. It is bounded if both.',
        'The key theorem: every increasing sequence that is bounded above converges (has a finite limit). Every decreasing sequence that is bounded below converges. Increasing + not bounded above → +∞; decreasing + not bounded below → −∞.'
      ]
    },
    {
      h: '4. Finding the limit: the fixed point (point fixe)',
      p: [
        'If uₙ → ℓ and f is continuous, then uₙ₊₁ = f(uₙ) gives ℓ = f(ℓ). So the limit must be a fixed point of f. Solve the equation f(ℓ) = ℓ.',
        'The equation may have several roots. Choose the one that fits the bounds of the sequence and its first terms. Example: uₙ₊₁ = (uₙ + 2/uₙ)/2 gives ℓ = (ℓ + 2/ℓ)/2 → 2ℓ = ℓ + 2/ℓ → ℓ² = 2 → ℓ = √2 or −√2. Since the terms are positive, ℓ = √2.'
      ]
    },
    {
      h: '5. Recurrence uₙ₊₁ = a uₙ + b',
      p: [
        'Find the fixed point: ℓ = aℓ + b → ℓ = b/(1 − a) (when a ≠ 1). Then set vₙ = uₙ − ℓ. Check: vₙ₊₁ = uₙ₊₁ − ℓ = a uₙ + b − (aℓ + b) = a(uₙ − ℓ) = a vₙ.',
        'So vₙ is geometric with ratio a: vₙ = aⁿ v₀ = aⁿ(u₀ − ℓ). Therefore uₙ = ℓ + (u₀ − ℓ)aⁿ. If |a| < 1, then aⁿ→0 and uₙ→ℓ for every starting value u₀.',
        'Example: u₀ = 0 and uₙ₊₁ = 0.5uₙ + 3. Fixed point: ℓ = 0.5ℓ + 3 → ℓ = 6. Then uₙ = 6 + (0 − 6)(0.5)ⁿ = 6 − 6(0.5)ⁿ. Terms: u₁ = 3, u₂ = 4.5, u₃ = 5.25, and uₙ → 6.'
      ]
    },
    {
      h: '6. Method for a recurrence exercise',
      p: [
        'Step 1: compute u₁ and u₂ (and u₃) to guess the behavior. Step 2: prove monotonicity by uₙ₊₁ − uₙ, by induction, or by a ratio. Step 3: prove boundedness (often 0 ≤ uₙ ≤ 2 or similar). Step 4: conclude convergence with the theorem. Step 5: find ℓ from ℓ = f(ℓ) and choose the right root.'
      ]
    }
  ],
  formulas: [
    { expr: 'uₙ₊₁ = f(uₙ)', legend: 'Recurrence (suite récurrente). f = function applied to the previous term; u₀ = starting value; n = index.' },
    { expr: 'ℓ = f(ℓ)', legend: 'Fixed point equation (point fixe). If uₙ converges to ℓ and f is continuous, the limit must satisfy this equation.' },
    { expr: 'vₙ = uₙ − ℓ; vₙ₊₁ = a·vₙ', legend: 'Auxiliary geometric sequence for uₙ₊₁ = a uₙ + b. ℓ = b/(1 − a) is the fixed point; v₀ = u₀ − ℓ; vₙ = aⁿ(u₀ − ℓ).' },
    { expr: 'uₙ = ℓ + (u₀ − ℓ)·aⁿ', legend: 'Explicit form of uₙ₊₁ = a uₙ + b, with ℓ = b/(1 − a). If |a| < 1, then aⁿ→0 and uₙ→ℓ.' },
    { expr: 'Increasing + bounded above ⇒ converges', legend: 'A sequence that is increasing (croissante) and bounded above (majorée) has a finite limit. A decreasing sequence bounded below also converges.' },
    { expr: 'uₙ₊₁ − uₙ', legend: 'Difference used to test monotonicity. If it is ≥ 0 for every n, the sequence is increasing; if ≤ 0, decreasing.' }
  ],
  example: {
    title: 'Worked example: u₀ = 0 and uₙ₊₁ = 0.5uₙ + 3',
    problem: [
      'A sequence is defined by u₀ = 0 and uₙ₊₁ = 0.5uₙ + 3 for n ≥ 0. (a) Compute u₁, u₂, u₃. (b) Find the fixed point ℓ and prove uₙ = 6 − 6(0.5)ⁿ. (c) Find the limit.'
    ],
    steps: [
      '(a) u₁ = 0.5×0 + 3 = 3. u₂ = 0.5×3 + 3 = 1.5 + 3 = 4.5. u₃ = 0.5×4.5 + 3 = 2.25 + 3 = 5.25. The terms increase and seem to approach 6.',
      '(b) Fixed point: ℓ = 0.5ℓ + 3 → 0.5ℓ = 3 → ℓ = 6. Let vₙ = uₙ − 6. Then vₙ₊₁ = uₙ₊₁ − 6 = 0.5uₙ + 3 − 6 = 0.5uₙ − 3 = 0.5(uₙ − 6) = 0.5vₙ. So vₙ is geometric with ratio 0.5 and v₀ = u₀ − 6 = −6.',
      'Therefore vₙ = −6 × (0.5)ⁿ, and uₙ = vₙ + 6 = 6 − 6(0.5)ⁿ. Check n = 2: 6 − 6×0.25 = 6 − 1.5 = 4.5. Good.',
      '(c) Since |0.5| < 1, (0.5)ⁿ→0. So uₙ→6 − 6×0 = 6. The sequence is increasing (uₙ₊₁ − uₙ = 3(0.5)ⁿ > 0) and bounded above by 6, so it converges to 6.'
    ]
  },
  exam: 'What the exam asks: compute first terms, prove monotonicity and boundedness (often by induction), use the convergence theorem, solve ℓ = f(ℓ), and transform uₙ₊₁ = a uₙ + b into a geometric sequence.',
  quiz: [
    {
      type: 'calc',
      q: 'A sequence is defined by u₀ = 2 and uₙ₊₁ = 0.25uₙ + 3. Find its limit ℓ.',
      answer: 4,
      unit: '',
      tolerance: 0.01,
      explain: 'If the sequence converges to ℓ, then ℓ = 0.25ℓ + 3. Subtract 0.25ℓ: 0.75ℓ = 3, so ℓ = 3/0.75 = 4. Check with the explicit form: ℓ = b/(1 − a) = 3/(1 − 0.25) = 3/0.75 = 4. Since |0.25| < 1, the sequence converges to 4 from u₀ = 2.'
    },
    {
      type: 'mcq',
      q: 'True or false? For every starting value u₀, the sequence uₙ₊₁ = 0.8uₙ + 2 converges. Choose the correct reason.',
      options: [
        'True, because |0.8| < 1, so uₙ = 10 + (u₀ − 10)(0.8)ⁿ and (0.8)ⁿ → 0.',
        'False, because u₀ can be negative, and then the sequence goes to −∞.',
        'True, because every recurrence sequence converges.',
        'False, because 0.8 is less than 1 and every decreasing sequence goes to 0.'
      ],
      correct: 0,
      explain: 'The fixed point is ℓ = 2/(1 − 0.8) = 10. Set vₙ = uₙ − 10; then vₙ₊₁ = 0.8vₙ, so vₙ = (u₀ − 10)(0.8)ⁿ and uₙ = 10 + (u₀ − 10)(0.8)ⁿ. Since |0.8| < 1, (0.8)ⁿ→0 for every starting value u₀, even if u₀ is negative or larger than 10. So the limit is always 10.'
    },
    {
      type: 'mcq',
      q: 'Why is the limit ℓ of a recurrence uₙ₊₁ = f(uₙ) a fixed point of f?',
      options: [
        'Because if uₙ→ℓ then uₙ₊₁→ℓ too, and continuity gives f(uₙ)→f(ℓ), so ℓ = f(ℓ).',
        'Because every function has a fixed point.',
        'Because uₙ₊₁ is always larger than uₙ.',
        'Because f(ℓ) is always equal to 0.'
      ],
      correct: 0,
      explain: 'The sequence (uₙ₊₁) is just the same sequence shifted by one place, so it has the same limit ℓ. If f is continuous, uₙ→ℓ implies f(uₙ)→f(ℓ). But f(uₙ) = uₙ₊₁→ℓ. Therefore f(ℓ) = ℓ. Without continuity, you cannot pass the limit inside f.'
    }
  ],
  cards: [
    { q: 'How do you prove a sequence uₙ₊₁ = f(uₙ) is increasing or decreasing?', a: 'Study the sign of uₙ₊₁ − uₙ (≥0 increasing, ≤0 decreasing). For positive terms, compare uₙ₊₁/uₙ with 1. Induction or the monotonicity of f can also help.' },
    { q: 'State the convergence theorem for monotone sequences.', a: 'An increasing sequence that is bounded above converges. A decreasing sequence that is bounded below converges. Monotone + bounded → finite limit.' },
    { q: 'How do you find the limit of uₙ₊₁ = f(uₙ)?', a: 'If f is continuous, solve ℓ = f(ℓ). This is the fixed point (point fixe). If there are several roots, choose the one compatible with the first terms and the bounds.' },
    { q: 'How do you solve uₙ₊₁ = a uₙ + b?', a: 'Fixed point ℓ = b/(1 − a) (a ≠ 1). Set vₙ = uₙ − ℓ: it is geometric with ratio a, so uₙ = ℓ + (u₀ − ℓ)aⁿ. If |a| < 1, uₙ→ℓ.' },
    { q: 'For u₀ = 0 and uₙ₊₁ = 0.5uₙ + 3, give uₙ and the limit.', a: 'ℓ = 0.5ℓ + 3 gives ℓ = 6. Then uₙ = 6 − 6(0.5)ⁿ; terms 3, 4.5, 5.25, ...; limit 6 because (0.5)ⁿ→0.' }
  ]
}
);
window.STUDY_LESSONS = window.STUDY_LESSONS || [];
window.STUDY_LESSONS.push(
{
  id: 'maths-primitives',
  group: 'maths',
  unit: 'maths',
  chapter: 'Primitives et calcul intégral',
  subject: 'Maths',
  title: 'Primitives 1: standard forms and integration by parts',
  purpose: [
    'A primitive (primitive) is a function whose derivative is the function you start with.',
    'Primitives let you compute definite integrals (intégrales) and areas, using tables and integration by parts (intégration par parties).'
  ],
  steps: [
    {
      h: '1. What a primitive (primitive) is',
      p: [
        'F is a primitive of f on an interval I when F′(x) = f(x) for every x in I. If F is one primitive, then every primitive has the form F(x) + C, where C is a constant. The constant disappears when you differentiate.',
        'Example: f(x) = 2x has primitives x² + C. f(x) = 3x² has primitives x³ + C. To check a primitive, differentiate it; you must get f back.'
      ]
    },
    {
      h: '2. Standard primitives (primitives usuelles)',
      p: [
        'For n ≠ −1: a primitive of xⁿ is xⁿ⁺¹/(n + 1). For 1/x: ln|x|. For e^x: e^x. For cos x: sin x. For sin x: −cos x. For 1/√x: 2√x.',
        'Composite forms, with u = u(x) and u′ its derivative: a primitive of u′uⁿ is uⁿ⁺¹/(n + 1) (n ≠ −1); of u′/u is ln|u|; of u′e^u is e^u; of u′/√u is 2√u; of u′ cos u is sin u; of u′ sin u is −cos u.',
        'Example: ∫(2x + 1)³ dx = (2x + 1)⁴/(4×2) + C = (2x + 1)⁴/8 + C. The factor 2 comes from u′ = 2. Always check by differentiating.'
      ]
    },
    {
      h: '3. Definite integral (intégrale définie)',
      p: [
        'If F is a primitive of f on [a, b], then ∫ from a to b of f(x) dx = [F(x)] from a to b = F(b) − F(a). The constant C cancels: (F(b) + C) − (F(a) + C) = F(b) − F(a).',
        'Properties: ∫(f + g) = ∫f + ∫g; ∫k f = k∫f; ∫ from b to a = −∫ from a to b; ∫ from a to c = ∫ from a to b + ∫ from b to c. Example: ∫ from 0 to 2 of 2x dx = [x²]₀² = 4 − 0 = 4.'
      ]
    },
    {
      h: '4. Integration by parts (intégration par parties)',
      p: [
        'Formula: ∫ from a to b of u(x)v′(x) dx = [u(x)v(x)] from a to b − ∫ from a to b of u′(x)v(x) dx. It is the integral version of the product rule.',
        'How to choose u and v′: pick u so that u′ is simpler than u (for example u = ln x or u = x), and pick v′ something you can integrate easily (for example e^x, cos x, or 1). Example: ∫ x e^x dx, take u = x (u′ = 1) and v′ = e^x (v = e^x).',
        'Sometimes you must do it twice (for x² e^x) or solve for the integral when it comes back (for e^x sin x).'
      ]
    },
    {
      h: '5. Method for an integral exercise',
      p: [
        'Step 1: look for the form u′uⁿ, u′/u, u′e^u, u′/√u, or a trigonometric form. Step 2: if the integrand is a product of two different types (polynomial × exp, polynomial × ln, polynomial × trig), try integration by parts. Step 3: write u, u′, v′, and v clearly. Step 4: compute the bracket and the remaining integral. Step 5: check the sign and simplify.'
      ]
    }
  ],
  formulas: [
    { expr: 'F′(x) = f(x)', legend: 'Definition of a primitive (primitive) F of f on an interval I. Every primitive is F(x) + C, where C is a real constant.' },
    { expr: '∫ from a to b of f(x) dx = F(b) − F(a)', legend: 'Definite integral (intégrale définie). F is any primitive of f; a and b are the limits (bornes); the constant C cancels.' },
    { expr: '∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C (n ≠ −1)', legend: 'Primitive of a power. For n = −1: ∫(1/x) dx = ln|x| + C. C = constant of integration.' },
    { expr: '∫ (u′/u) dx = ln|u| + C; ∫ u′e^u dx = e^u + C', legend: 'Composite primitives. u = u(x) is differentiable; u′ = u′(x). Also ∫u′uⁿ = uⁿ⁺¹/(n + 1) + C and ∫u′/√u = 2√u + C.' },
    { expr: '∫ₐᵇ u v′ dx = [u v]ₐᵇ − ∫ₐᵇ u′v dx', legend: 'Integration by parts (intégration par parties). u and v are differentiable on [a, b]; choose u to simplify when differentiated and v′ easy to integrate.' },
    { expr: '∫ₐᵇ (αf + βg) dx = α∫ₐᵇ f dx + β∫ₐᵇ g dx', legend: 'Linearity of the integral. α and β are constants. Also ∫ₐᵇ f = −∫ᵦᵃ f and ∫ₐᶜ f = ∫ₐᵇ f + ∫ᵦᶜ f.' }
  ],
  example: {
    title: 'Worked example: integral of x·e^x from 0 to 1',
    problem: [
      'Compute I = ∫ from 0 to 1 of x e^x dx, using integration by parts.'
    ],
    steps: [
      'Choose u = x and v′ = e^x. Then u′ = 1 and v = e^x.',
      'Apply the formula: I = [x e^x] from 0 to 1 − ∫ from 0 to 1 of 1·e^x dx.',
      'Compute the bracket: [x e^x]₀¹ = (1×e¹) − (0×e⁰) = e − 0 = e.',
      'Compute the remaining integral: ∫ from 0 to 1 of e^x dx = [e^x]₀¹ = e¹ − e⁰ = e − 1.',
      'So I = e − (e − 1) = e − e + 1 = 1. The exact value is 1. Numerically the integrand x e^x is positive on ]0, 1], so a positive area of 1 square unit makes sense.'
    ]
  },
  exam: 'What the exam asks: find a primitive using the standard table, compute a definite integral, use integration by parts with a correct choice of u and v′, and check by differentiating.',
  quiz: [
    {
      type: 'calc',
      q: 'Compute ∫ from 0 to 1 of e^{2x} dx. Give the value to two decimal places.',
      answer: 3.19,
      unit: '',
      tolerance: 0.05,
      explain: 'A primitive of e^{2x} is e^{2x}/2, because the derivative of e^{2x}/2 is (1/2)×2e^{2x} = e^{2x}. So ∫₀¹ e^{2x} dx = [e^{2x}/2]₀¹ = (e²/2) − (e⁰/2) = (e² − 1)/2. With e² ≈ 7.389, this is (7.389 − 1)/2 = 3.1945 ≈ 3.19.'
    },
    {
      type: 'mcq',
      q: 'True or false? If F and G are primitives of the same function f on an interval I, then G(x) = F(x) + C for some constant C. Choose the correct reason.',
      options: [
        'True, because (G − F)′ = f − f = 0, and a function with zero derivative on an interval is constant.',
        'False, because primitives can differ by any function.',
        'True, because all primitives are equal at every point.',
        'False, because the constant C changes with x.'
      ],
      correct: 0,
      explain: 'If F′ = f and G′ = f, then (G − F)′ = G′ − F′ = 0 on the interval I. A function whose derivative is zero on an interval is constant, so G(x) − F(x) = C for some real number C. That is why we write "+ C" for the family of all primitives.'
    },
    {
      type: 'mcq',
      q: 'Why do we write "+ C" when giving all primitives of a function?',
      options: [
        'Because adding a constant does not change the derivative, so F(x) + C is a primitive for every real C.',
        'Because the integral needs a variable C to be defined.',
        'Because the derivative of a constant is 1.',
        'Because C makes the function continuous.'
      ],
      correct: 0,
      explain: 'The derivative of a constant is 0, so (F(x) + C)′ = F′(x) = f(x) for every real number C. Different values of C give different primitives, all with the same derivative. For a definite integral the C cancels, which is why the result is a single number.'
    }
  ],
  cards: [
    { q: 'What is a primitive (primitive) of f, and how many are there?', a: 'F is a primitive of f on I when F′ = f on I. If F is one primitive, all primitives are F(x) + C, where C is a real constant.' },
    { q: 'Give primitives of xⁿ, 1/x, e^x, sin x, cos x.', a: '∫xⁿ dx = xⁿ⁺¹/(n + 1) + C (n ≠ −1); ∫(1/x) dx = ln|x| + C; ∫e^x dx = e^x + C; ∫sin x dx = −cos x + C; ∫cos x dx = sin x + C.' },
    { q: 'Give the composite primitives with u and u′.', a: '∫u′uⁿ dx = uⁿ⁺¹/(n + 1) + C; ∫(u′/u) dx = ln|u| + C; ∫u′e^u dx = e^u + C; ∫(u′/√u) dx = 2√u + C; ∫u′ cos u dx = sin u + C.' },
    { q: 'Give the definite integral formula and the integration by parts formula.', a: '∫ₐᵇ f(x)dx = F(b) − F(a). By parts: ∫ₐᵇ u v′ dx = [u v]ₐᵇ − ∫ₐᵇ u′v dx. Choose u to simplify when differentiated, and v′ easy to integrate.' },
    { q: 'Compute ∫₀¹ x e^x dx.', a: 'Take u = x, v′ = e^x, so u′ = 1, v = e^x. ∫₀¹ x e^x dx = [x e^x]₀¹ − ∫₀¹ e^x dx = e − (e − 1) = 1.' }
  ]
},
{
  id: 'maths-integrales',
  group: 'maths',
  unit: 'maths',
  chapter: 'Primitives et calcul intégral',
  subject: 'Maths',
  title: 'Integral 2: area, average value, curves',
  purpose: [
    'Use the integral to compute an area (aire) between a curve and the x-axis, or between two curves.',
    'Compute the average value (valeur moyenne) of a function on an interval.'
  ],
  steps: [
    {
      h: '1. Area under a positive curve',
      p: [
        'If f(x) ≥ 0 and continuous on [a, b], the area between the curve y = f(x), the x-axis, and the lines x = a and x = b is A = ∫ from a to b of f(x) dx. The result is in square units.',
        'If the axes are in centimetres, 1 unit of area (unité d’aire, u.a.) is 1 cm². If one unit on the axes is 2 cm, then 1 u.a. = 2×2 = 4 cm². Always convert at the end if the question asks for cm².'
      ]
    },
    {
      h: '2. Area between two curves and negative functions',
      p: [
        'If f(x) ≥ g(x) on [a, b], the area between the two curves is A = ∫ from a to b of (f(x) − g(x)) dx. Find the intersection points to know the limits.',
        'If f(x) ≤ 0 on [a, b], the integral is negative. The geometric area is −∫ from a to b of f(x) dx. If the curve crosses the x-axis, split the interval at each zero and add the absolute values of the areas.'
      ]
    },
    {
      h: '3. Average value (valeur moyenne)',
      p: [
        'The average value of f on [a, b] is f_moy = (1/(b − a)) · ∫ from a to b of f(x) dx. It is the constant height whose rectangle has the same area as the area under the curve.',
        'Example: f(x) = x on [0, 2]. ∫ from 0 to 2 of x dx = [x²/2]₀² = 2. The average value is 2/(2 − 0) = 1. The rectangle of width 2 and height 1 has area 2, the same as the triangle under y = x.'
      ]
    },
    {
      h: '4. Order and inequalities',
      p: [
        'If f(x) ≤ g(x) on [a, b], then ∫ from a to b of f ≤ ∫ from a to b of g. This is useful to compare integrals without computing them.',
        'If m ≤ f(x) ≤ M on [a, b], then m(b − a) ≤ ∫ from a to b of f(x) dx ≤ M(b − a). This is the mean value inequality (inégalité de la moyenne).'
      ]
    },
    {
      h: '5. Method for an area exercise',
      p: [
        'Step 1: find the intersection points of the curves or the zeros of f. Step 2: decide the limits a and b. Step 3: check which curve is above the other, or the sign of f. Step 4: write the integral of the difference (or of f) and compute a primitive. Step 5: evaluate and convert to cm² if needed. Step 6: if a function is even or odd on a symmetric interval, use symmetry to simplify.'
      ]
    }
  ],
  formulas: [
    { expr: 'A = ∫ₐᵇ f(x) dx', legend: 'Area (aire) between y = f(x), the x-axis, and x = a, x = b, when f(x) ≥ 0 on [a, b]. The result is in units of area (u.a.).' },
    { expr: 'A = ∫ₐᵇ (f(x) − g(x)) dx', legend: 'Area between two curves when f(x) ≥ g(x) on [a, b]. a and b are the intersection x-values or the given limits. If g is above f, use (g − f).' },
    { expr: 'f_moy = (1/(b − a))·∫ₐᵇ f(x) dx', legend: 'Average value (valeur moyenne) of f on [a, b]. b − a = length of the interval; f_moy has the same unit as f.' },
    { expr: '∫ₐᵇ c dx = c(b − a)', legend: 'Integral of a constant c on [a, b]. The rectangle has height c and width b − a. This is the geometric meaning of the integral.' },
    { expr: 'm(b − a) ≤ ∫ₐᵇ f ≤ M(b − a)', legend: 'Mean value inequality, when m ≤ f(x) ≤ M on [a, b]. Used to bound an integral without computing it. m and M are constants.' },
    { expr: '1 u.a. = (unit length on x) × (unit length on y)', legend: 'Graph unit conversion. Example: if 1 unit = 2 cm on both axes, 1 u.a. = 2 cm × 2 cm = 4 cm².' }
  ],
  example: {
    title: 'Worked example: area between y = x and y = x²',
    problem: [
      '(a) Find the area between the curves y = x and y = x² for 0 ≤ x ≤ 1, in units of area. (b) Find the average value of f(x) = x² on [0, 2].'
    ],
    steps: [
      '(a) Find the intersections: x = x² → x² − x = 0 → x(x − 1) = 0, so x = 0 or x = 1. On [0, 1], x ≥ x² (for example x = 0.5 gives 0.5 > 0.25), so y = x is above y = x².',
      'Area: A = ∫ from 0 to 1 of (x − x²) dx = [x²/2 − x³/3] from 0 to 1 = (1/2 − 1/3) − (0 − 0) = 3/6 − 2/6 = 1/6 ≈ 0.167 u.a.',
      '(b) First compute the integral: ∫ from 0 to 2 of x² dx = [x³/3] from 0 to 2 = 8/3 − 0 = 8/3 ≈ 2.667.',
      'Average value on [0, 2]: f_moy = (1/(2 − 0)) × (8/3) = (1/2) × (8/3) = 8/6 = 4/3 ≈ 1.333. Since x² goes from 0 to 4 on [0, 2], an average of 1.333 is reasonable.'
    ]
  },
  exam: 'What the exam asks: compute an area under a curve or between two curves, find intersection points, handle negative parts, compute an average value, and convert units of area.',
  quiz: [
    {
      type: 'calc',
      q: 'Find the average value of f(x) = 2x on the interval [0, 3].',
      answer: 3,
      unit: '',
      tolerance: 0.01,
      explain: 'First compute the integral: ∫₀³ 2x dx = [x²]₀³ = 9 − 0 = 9. Then divide by the length of the interval: f_moy = (1/(3 − 0)) × 9 = 9/3 = 3. Check: f goes from 0 to 6 on [0, 3], and for this straight line the average is the midpoint value 3.'
    },
    {
      type: 'mcq',
      q: 'True or false? If f(x) ≤ 0 on [a, b], then the area between the curve and the x-axis is ∫ₐᵇ f(x) dx. Choose the correct reason.',
      options: [
        'True, because area is always given directly by the integral.',
        'False, because the integral is negative or zero when f ≤ 0, so the area is −∫ₐᵇ f(x) dx.',
        'False, because the area is 0 when f is negative.',
        'True, because the integral of a negative function is positive.'
      ],
      correct: 1,
      explain: 'The definite integral counts area below the x-axis as negative. If f(x) ≤ 0 on [a, b], then ∫ₐᵇ f(x) dx ≤ 0. A geometric area must be positive, so we take A = −∫ₐᵇ f(x) dx. For example, ∫₀¹ (−x) dx = −1/2, but the area is 1/2.'
    },
    {
      type: 'mcq',
      q: 'Why do we divide the integral by (b − a) to get the average value?',
      options: [
        'Because the integral gives the total accumulation (area), and dividing by the interval length gives the constant height with the same area.',
        'Because the integral always has units of length.',
        'Because dividing by (b − a) makes the function continuous.',
        'Because the derivative of the integral is (b − a).'
      ],
      correct: 0,
      explain: 'The integral ∫ₐᵇ f(x) dx is the total area under the curve on [a, b]. A rectangle with width (b − a) and height h has area h(b − a). Setting this equal to the integral gives h = (1/(b − a))∫ₐᵇ f(x) dx. So the average value is the height of the rectangle with the same area.'
    }
  ],
  cards: [
    { q: 'Give the area formula under a positive curve and between two curves.', a: 'If f ≥ 0 on [a, b]: A = ∫ₐᵇ f(x) dx. If f ≥ g: A = ∫ₐᵇ (f − g) dx. Find intersection points for the limits. If f ≤ 0, area = −∫ₐᵇ f.' },
    { q: 'Give the average value formula.', a: 'f_moy = (1/(b − a))·∫ₐᵇ f(x) dx. It is the constant height of a rectangle with the same area as the region under the curve.' },
    { q: 'How do you convert units of area from a graph?', a: '1 unit of area (u.a.) = (length of one unit on x-axis) × (length of one unit on y-axis). Example: if 1 unit = 2 cm on both axes, 1 u.a. = 4 cm².' },
    { q: 'What is the area between y = x and y = x² on [0, 1]?', a: 'They intersect at x = 0 and x = 1, and x ≥ x² on [0, 1]. A = ∫₀¹ (x − x²) dx = [x²/2 − x³/3]₀¹ = 1/2 − 1/3 = 1/6 ≈ 0.167 u.a.' },
    { q: 'What is the average value of x² on [0, 2]?', a: '∫₀² x² dx = [x³/3]₀² = 8/3. Divide by 2 − 0 = 2: f_moy = (1/2)(8/3) = 4/3 ≈ 1.333.' }
  ]
}
);
window.STUDY_LESSONS = window.STUDY_LESSONS || [];
window.STUDY_LESSONS.push(
{
  id: 'maths-complexes',
  group: 'maths',
  unit: 'maths',
  chapter: 'Nombres complexes',
  subject: 'Maths',
  title: 'Complexes 1: algebraic, modulus, argument, forms',
  purpose: [
    'A complex number (nombre complexe) has a real part and an imaginary part, written z = a + ib.',
    'You will learn the modulus (module), argument (argument), conjugate (conjugué), and the trigonometric and exponential forms.'
  ],
  steps: [
    {
      h: '1. Algebraic form (forme algébrique)',
      p: [
        'A complex number is z = a + i b, where a and b are real numbers and i² = −1. We write a = Re(z) (real part, partie réelle) and b = Im(z) (imaginary part, partie imaginaire). Two complex numbers are equal when both their real parts and their imaginary parts are equal.',
        'The conjugate (conjugué) of z = a + i b is z̄ = a − i b. Example: if z = 3 − 2i, then Re(z) = 3, Im(z) = −2, and z̄ = 3 + 2i. The point M(z) has coordinates (a, b) in the complex plane (plan complexe).'
      ]
    },
    {
      h: '2. Operations in algebraic form',
      p: [
        'Addition and subtraction: add or subtract the real parts and the imaginary parts separately.',
        'Product: (a + ib)(c + id) = (ac − bd) + i(ad + bc). Use i² = −1 to replace i² by −1.',
        'Quotient: multiply numerator and denominator by the conjugate of the denominator: z/z′ = z z̄′/(z′ z̄′) = z z̄′/|z′|², when z′ ≠ 0. Example: (1 + i)/(1 − i) = (1 + i)²/((1 − i)(1 + i)) = (1 + 2i + i²)/2 = (2i)/2 = i.',
        'Also z·z̄ = a² + b², a positive real number. The conjugate of a sum is the sum of the conjugates; the conjugate of a product is the product of the conjugates.'
      ]
    },
    {
      h: '3. Modulus (module) and argument (argument)',
      p: [
        'The modulus of z = a + ib is |z| = √(a² + b²). It is the distance from the origin O to the point M(z). Example: |3 + 4i| = √(9 + 16) = 5. Also |z|² = z z̄.',
        'The argument θ = arg(z) is the angle between the positive x-axis and the vector OM, measured in radians. It is defined up to 2π. We choose θ such that cos θ = a/|z| and sin θ = b/|z|, with z ≠ 0.',
        'Useful values: |1| = 1, arg 1 = 0; |i| = 1, arg i = π/2; |−1| = 1, arg(−1) = π; |−i| = 1, arg(−i) = −π/2; |1 + i| = √2, arg(1 + i) = π/4; |√3 + i| = 2, arg(√3 + i) = π/6. Always check the quadrant to choose the angle.'
      ]
    },
    {
      h: '4. Trigonometric and exponential forms',
      p: [
        'If z has modulus r = |z| and argument θ, then z = r(cos θ + i sin θ) = r e^{iθ}. This is the trigonometric form and the exponential form. Conversely, r = √(a² + b²) and θ satisfies cos θ = a/r, sin θ = b/r.',
        'Products and quotients are easy in exponential form: z z′ = r r′ e^{i(θ+θ′)}, so |z z′| = |z||z′| and arg(z z′) = θ + θ′ [2π]. And z/z′ = (r/r′) e^{i(θ−θ′)} for z′ ≠ 0.',
        'Power: zⁿ = rⁿ e^{i n θ} for n a positive integer (and for negative n with z ≠ 0). This is De Moivre’s formula (formule de Moivre): (cos θ + i sin θ)ⁿ = cos(nθ) + i sin(nθ).'
      ]
    },
    {
      h: '5. Method for converting a complex number',
      p: [
        'Step 1: compute r = √(a² + b²). Step 2: factor r: z = r(a/r + i b/r). Step 3: find θ with cos θ = a/r and sin θ = b/r, using the quadrant of (a, b). Step 4: write z = r e^{iθ}. To go back: a = r cos θ, b = r sin θ. For a product, multiply moduli and add arguments; for a power, raise the modulus and multiply the argument by n.'
      ]
    }
  ],
  formulas: [
    { expr: 'z = a + i b; z̄ = a − i b', legend: 'Algebraic form (forme algébrique) and conjugate (conjugué). a = Re(z) real part; b = Im(z) imaginary part; i² = −1.' },
    { expr: '|z| = √(a² + b²); z·z̄ = |z|²', legend: 'Modulus (module) of z. It is the distance OM in the complex plane (plan complexe). |z| ≥ 0 and |z| = 0 only for z = 0.' },
    { expr: 'z = r(cos θ + i sin θ) = r e^{iθ}', legend: 'Trigonometric and exponential forms. r = |z| > 0; θ = arg(z), angle in radians, defined modulo 2π. cos θ = a/r, sin θ = b/r.' },
    { expr: '|z·z′| = |z|·|z′|; arg(z·z′) = θ + θ′ [2π]', legend: 'Product in exponential form: z z′ = r r′ e^{i(θ+θ′)}. For quotient: |z/z′| = |z|/|z′| and arg(z/z′) = θ − θ′ [2π].' },
    { expr: 'zⁿ = rⁿ e^{i n θ}', legend: 'Power of a complex number (De Moivre). n = integer; r = |z|; θ = arg(z). Arg of zⁿ is nθ modulo 2π.' },
    { expr: 'e^{iθ} = cos θ + i sin θ', legend: 'Euler’s formula. Useful values: e^{iπ} = −1, e^{iπ/2} = i, e^{iπ/4} = (√2/2)(1 + i). θ in radians.' }
  ],
  example: {
    title: 'Worked example: z = 1 + i√3',
    problem: [
      'Let z = 1 + i√3. (a) Find |z| and arg(z). (b) Write z in exponential form. (c) Compute z² in algebraic form using the exponential form, and check by expanding directly.'
    ],
    steps: [
      '(a) Modulus: |z| = √(1² + (√3)²) = √(1 + 3) = √4 = 2.',
      'Argument: cos θ = a/|z| = 1/2 and sin θ = b/|z| = √3/2. The point (1, √3) is in the first quadrant, so θ = π/3. Thus arg(z) = π/3.',
      '(b) Exponential form: z = 2 e^{iπ/3}. Check: 2(cos π/3 + i sin π/3) = 2(1/2 + i√3/2) = 1 + i√3. Good.',
      '(c) z² = (2 e^{iπ/3})² = 2² e^{i 2π/3} = 4(cos 2π/3 + i sin 2π/3). We know cos 2π/3 = −1/2 and sin 2π/3 = √3/2, so z² = 4(−1/2 + i√3/2) = −2 + 2i√3.',
      'Direct check: (1 + i√3)² = 1 + 2i√3 + (i√3)² = 1 + 2i√3 + i²·3 = 1 + 2i√3 − 3 = −2 + 2i√3. They match.'
    ]
  },
  exam: 'What the exam asks: compute modulus and argument, convert between algebraic, trigonometric, and exponential forms, simplify products, quotients, and powers, and use conjugates to divide.',
  quiz: [
    {
      type: 'calc',
      q: 'Let z = 1 − i√3. Find |z|.',
      answer: 2,
      unit: '',
      tolerance: 0.01,
      explain: 'The real part is a = 1 and the imaginary part is b = −√3. The modulus is |z| = √(a² + b²) = √(1² + (−√3)²) = √(1 + 3) = √4 = 2. Note that the modulus is always positive; do not take the sign of b into account. Here arg(z) = −π/3.'
    },
    {
      type: 'mcq',
      q: 'True or false? If z = z̄, then z is a real number. Choose the correct reason.',
      options: [
        'True, because a + ib = a − ib implies 2ib = 0, so b = 0 and z = a.',
        'False, because a complex number can equal its conjugate and still have an imaginary part.',
        'True, because the conjugate of every complex number is real.',
        'False, because z = z̄ is only possible when z = 0.'
      ],
      correct: 0,
      explain: 'Write z = a + ib. Then z̄ = a − ib. If z = z̄, the imaginary parts must be equal: b = −b, so 2b = 0 and b = 0. Therefore z = a, a real number. The real numbers are exactly the complex numbers that equal their own conjugate. z = 0 is one example, but not the only one: 5 = 5̄ too.'
    },
    {
      type: 'mcq',
      q: 'Why do we multiply the numerator and denominator by the conjugate of the denominator when dividing complex numbers?',
      options: [
        'To make the denominator real, using z·z̄ = |z|², so the quotient can be written in algebraic form.',
        'To change the modulus of the quotient.',
        'Because the conjugate of a sum is always 1.',
        'To make the argument of the quotient equal to zero.'
      ],
      correct: 0,
      explain: 'For z/z′ with z′ ≠ 0, multiply top and bottom by z̄′: (z z̄′)/(z′ z̄′). The denominator z′ z̄′ = |z′|² is a positive real number. Now separate the real and imaginary parts of the numerator and divide both by |z′|². This gives the algebraic form. The quotient itself does not change, because we multiplied by z̄′/z̄′ = 1.'
    }
  ],
  cards: [
    { q: 'What are the algebraic form, real part, imaginary part, and conjugate of z?', a: 'z = a + ib with a = Re(z) and b = Im(z), i² = −1. Conjugate: z̄ = a − ib. Equal complex numbers have equal real parts and equal imaginary parts. z z̄ = a² + b².' },
    { q: 'Give the modulus and argument of z = a + ib, and the useful values.', a: '|z| = √(a² + b²); θ = arg(z) with cos θ = a/|z| and sin θ = b/|z|. Useful: |1+i| = √2, arg = π/4; |√3+i| = 2, arg = π/6; |i| = 1, arg = π/2.' },
    { q: 'Give the trigonometric and exponential forms of a complex number.', a: 'z = r(cos θ + i sin θ) = r e^{iθ}, where r = |z| and θ = arg(z). Back: a = r cos θ, b = r sin θ. Euler: e^{iθ} = cos θ + i sin θ.' },
    { q: 'How do you multiply, divide, and raise complex numbers to a power?', a: 'Product: moduli multiply, arguments add. Quotient: moduli divide, arguments subtract. Power: zⁿ = rⁿ e^{inθ}; arg(zⁿ) = nθ [2π].' },
    { q: 'For z = 1 + i√3, give the modulus, argument, and z².', a: '|z| = √(1 + 3) = 2; arg = π/3; z = 2e^{iπ/3}; z² = 4e^{i2π/3} = −2 + 2i√3.' }
  ]
},
{
  id: 'maths-complexes-2',
  group: 'maths',
  unit: 'maths',
  chapter: 'Nombres complexes',
  subject: 'Maths',
  title: 'Complexes 2: second-degree equations and geometry',
  purpose: [
    'Solve quadratic equations in C, including those with negative discriminant (discriminant).',
    'Use complex numbers to compute lengths, angles, and shapes in the plane.'
  ],
  steps: [
    {
      h: '1. Second-degree equation in C',
      p: [
        'The equation a z² + b z + c = 0 (a ≠ 0, a, b, c real) has discriminant Δ = b² − 4ac. The roots are z = (−b ± √Δ)/(2a), where the square root is taken in C.',
        'If Δ > 0: two real roots (−b ± √Δ)/(2a). If Δ = 0: one double real root −b/(2a). If Δ < 0: √Δ = i√(−Δ), so the roots are z = (−b ± i√(−Δ))/(2a). They are conjugates: z₂ = z̄₁.',
        'Relations: sum z₁ + z₂ = −b/a; product z₁ z₂ = c/a. Factorisation: a z² + b z + c = a(z − z₁)(z − z₂). Example: z² − 2z + 5 = 0 has Δ = 4 − 20 = −16, roots (2 ± 4i)/2 = 1 ± 2i. Sum = 2, product = 1 + 4 = 5.'
      ]
    },
    {
      h: '2. Geometry in the complex plane (plan complexe)',
      p: [
        'The point M(z) has coordinates (Re z, Im z). The vector AB has affix z_B − z_A. The length AB = |z_B − z_A|. The midpoint of [AB] has affix (z_A + z_B)/2.',
        'If z_A, z_B, z_C are three points with A ≠ B, the angle (AB, AC) is arg((z_C − z_A)/(z_B − z_A)). The modulus of this quotient is AC/AB.'
      ]
    },
    {
      h: '3. Testing a triangle or aligned points',
      p: [
        'Points A, B, C are collinear (alignés) when (z_C − z_A)/(z_B − z_A) is a real number (argument 0 or π). The lines (AB) and (AC) are perpendicular when this quotient is a pure imaginary number (argument π/2 or −π/2).',
        'A triangle is isosceles when two side lengths are equal; right-angled when two vectors are perpendicular. A right isosceles triangle needs both.',
        'Example: A(1), B(3), C(1 + 2i). z_B − z_A = 2, z_C − z_A = 2i. Ratio z_C − z_A over z_B − z_A = 2i/2 = i, pure imaginary, so the angle at A is 90°. Lengths: AB = |2| = 2, AC = |2i| = 2. The triangle is right isosceles.'
      ]
    },
    {
      h: '4. Circles, rotations, translations',
      p: [
        'Circle with center Ω(ω) and radius R: the set of points M(z) with |z − ω| = R. The circle is the set of points at the same distance R from the center.',
        'Translation by vector t: z′ = z + t. Rotation about the center Ω(ω) with angle θ: z′ − ω = e^{iθ}(z − ω). This rotates the point M around Ω by the angle θ.',
        'In the exam, a rotation with angle π/2 corresponds to multiplying by i; angle π to multiplying by −1; angle −π/2 to multiplying by −i.'
      ]
    },
    {
      h: '5. Method for a complex geometry exercise',
      p: [
        'Step 1: write the affixes and compute the needed differences z_B − z_A, z_C − z_A. Step 2: compute the modulus for distances and the argument for angles. Step 3: to test a right angle, compute the quotient and check if it is pure imaginary; to test aligned points, check if it is real. Step 4: for a circle, translate the equation into |z − ω| = R and read the center and radius. Step 5: state the conclusion in geometry words.'
      ]
    }
  ],
  formulas: [
    { expr: 'Δ = b² − 4a·c; z = (−b ± √Δ)/(2a)', legend: 'Quadratic equation a z² + b z + c = 0, with real coefficients a, b, c (a ≠ 0). Δ = discriminant (real number); roots z in C.' },
    { expr: 'If Δ < 0: z = (−b ± i√(−Δ))/(2a)', legend: 'Two conjugate complex roots (racines conjuguées). Example: Δ = −16 gives √(−16) = 4i. The two roots are z and z̄.' },
    { expr: 'z₁ + z₂ = −b/a; z₁·z₂ = c/a', legend: 'Sum and product of the roots. Useful to check the roots and to factorise: a z² + b z + c = a(z − z₁)(z − z₂).' },
    { expr: 'AB = |z_B − z_A|', legend: 'Distance between points A(z_A) and B(z_B). The vector AB has affix z_B − z_A; the midpoint has affix (z_A + z_B)/2.' },
    { expr: 'angle(AB, AC) = arg((z_C − z_A)/(z_B − z_A))', legend: 'Oriented angle at A, in radians modulo 2π. The modulus of the quotient is AC/AB. Quotient real ⇒ A, B, C collinear; quotient pure imaginary ⇒ (AB) ⊥ (AC).' },
    { expr: '|z − ω| = R', legend: 'Circle with center Ω(ω) and radius R. z is a point on the circle; ω = affix of the center; R > 0 in the same length unit.' },
    { expr: 'z′ − ω = e^{iθ}(z − ω)', legend: 'Rotation about Ω(ω) with angle θ. z = affix before, z′ = affix after; θ in radians. Translation: z′ = z + t, where t is the affix of the translation vector.' }
  ],
  example: {
    title: 'Worked example: equation and geometry with conjugate roots',
    problem: [
      'Solve z² − 2z + 5 = 0 in C. Let A and B be the points with affixes the two roots. Find the distance AB and the midpoint of [AB].'
    ],
    steps: [
      'Coefficients: a = 1, b = −2, c = 5. Discriminant: Δ = b² − 4ac = (−2)² − 4×1×5 = 4 − 20 = −16.',
      'Since Δ < 0, the roots are complex conjugates: z = (−b ± i√(−Δ))/(2a) = (2 ± i√16)/2 = (2 ± 4i)/2 = 1 ± 2i. So z₁ = 1 + 2i and z₂ = 1 − 2i.',
      'Check: sum = (1 + 2i) + (1 − 2i) = 2 = −b/a. Product = (1 + 2i)(1 − 2i) = 1² + 2² = 5 = c/a. Good.',
      'Points: A(1, 2) and B(1, −2). The distance AB = |z₁ − z₂| = |(1 + 2i) − (1 − 2i)| = |4i| = 4. So AB = 4 units.',
      'Midpoint affix: (z₁ + z₂)/2 = (2)/2 = 1. The midpoint is the point (1, 0) on the real axis. The two points are symmetric about the real axis, as expected for conjugate roots.'
    ]
  },
  exam: 'What the exam asks: solve a quadratic equation in C, use sum and product of roots, compute a distance or angle from affixes, prove points are aligned or lines perpendicular, and find the center and radius of a circle.',
  quiz: [
    {
      type: 'calc',
      q: 'Solve z² + 4z + 13 = 0 in C. One root is z = −2 + 3i. Find |z|, the modulus of this root, to two decimal places.',
      answer: 3.61,
      unit: '',
      tolerance: 0.02,
      explain: 'First check the roots: Δ = 4² − 4×1×13 = 16 − 52 = −36. So z = (−4 ± i√36)/2 = (−4 ± 6i)/2 = −2 ± 3i. The root −2 + 3i has modulus |z| = √((−2)² + 3²) = √(4 + 9) = √13 ≈ 3.606. To two decimals: 3.61.'
    },
    {
      type: 'mcq',
      q: 'True or false? A quadratic equation with real coefficients and Δ < 0 has two conjugate complex roots. Choose the correct reason.',
      options: [
        'True, because √Δ = i√(−Δ), so the roots are (−b ± i√(−Δ))/(2a), which are conjugates.',
        'False, because a negative discriminant means there are no roots in C.',
        'True, because the two roots are always real when Δ < 0.',
        'False, because the roots are equal when Δ < 0.'
      ],
      correct: 0,
      explain: 'When Δ < 0, −Δ > 0 and we can write √Δ = i√(−Δ). The quadratic formula gives z = (−b ± i√(−Δ))/(2a). The two roots have the same real part −b/(2a) and opposite imaginary parts. Therefore they are conjugates: z₂ = z̄₁. They exist in C, even though they are not real.'
    },
    {
      type: 'mcq',
      q: 'Why is the quotient (z_C − z_A)/(z_B − z_A) useful in geometry with complex numbers?',
      options: [
        'Its modulus gives the ratio AC/AB and its argument gives the oriented angle at A; real means collinear, pure imaginary means perpendicular.',
        'Because it is always a real number.',
        'Because its modulus is always 1.',
        'Because it gives the area of triangle ABC directly.'
      ],
      correct: 0,
      explain: 'The affix of vector AB is z_B − z_A, and of AC is z_C − z_A. Dividing one by the other gives a complex number whose modulus is |AC|/|AB| (the ratio of lengths) and whose argument is the oriented angle (AB, AC). If the quotient is real, the angle is 0 or π, so the points are aligned. If it is pure imaginary, the angle is ±π/2, so the lines are perpendicular.'
    }
  ],
  cards: [
    { q: 'How do you solve az² + bz + c = 0 in C when Δ < 0?', a: 'Δ = b² − 4ac. If Δ < 0, √Δ = i√(−Δ), so z = (−b ± i√(−Δ))/(2a). The two roots are conjugates. For Δ > 0 two real roots; for Δ = 0 one double root.' },
    { q: 'Give the sum and product of the roots of az² + bz + c = 0.', a: 'z₁ + z₂ = −b/a and z₁·z₂ = c/a. Factorisation: a z² + b z + c = a(z − z₁)(z − z₂). Useful to check roots.' },
    { q: 'How do you compute a distance, midpoint, and angle with complex affixes?', a: 'AB = |z_B − z_A|; midpoint = (z_A + z_B)/2; angle(AB, AC) = arg((z_C − z_A)/(z_B − z_A)). The modulus of the quotient is AC/AB.' },
    { q: 'How do you prove points are aligned or lines are perpendicular in C?', a: 'Compute (z_C − z_A)/(z_B − z_A). If it is real, A, B, C are collinear. If it is pure imaginary, (AB) and (AC) are perpendicular.' },
    { q: 'Give the complex equations for a circle, a translation, and a rotation.', a: 'Circle center Ω(ω), radius R: |z − ω| = R. Translation by t: z′ = z + t. Rotation about Ω(ω) by angle θ: z′ − ω = e^{iθ}(z − ω).' }
  ]
}
);
window.STUDY_LESSONS = window.STUDY_LESSONS || [];
window.STUDY_LESSONS.push(
{
  id: 'maths-espace',
  group: 'maths',
  unit: 'maths',
  chapter: 'Géométrie dans l’espace',
  subject: 'Maths',
  title: 'Geometry 1: vectors, dot product, cross product',
  purpose: [
    'Work with vectors (vecteurs) and points in 3D space (l’espace).',
    'You will learn the dot product (produit scalaire) and the cross product (produit vectoriel), with angles, areas, and coplanarity.'
  ],
  steps: [
    {
      h: '1. Points and vectors in space',
      p: [
        'A point in space has three coordinates: A(x_A, y_A, z_A). The vector AB = (x_B − x_A, y_B − y_A, z_B − z_A). Its norm (norme) is |AB| = √(Δx² + Δy² + Δz²), which is the distance AB.',
        'Example: A(1, 2, 0) and B(3, 2, 4). AB = (2, 0, 4) and AB = √(4 + 0 + 16) = √20 = 2√5 ≈ 4.47. The unit is the unit of the coordinates.'
      ]
    },
    {
      h: '2. Dot product (produit scalaire)',
      p: [
        'For u = (x, y, z) and v = (x′, y′, z′): u·v = x x′ + y y′ + z z′. The result is a real number, not a vector. Also u·v = |u||v| cos θ, where θ is the angle between u and v.',
        'Two nonzero vectors are orthogonal (orthogonaux) when u·v = 0. The angle satisfies cos θ = u·v/(|u||v|). Example: u = (2, −1, 2), v = (1, 2, 2). u·v = 2×1 + (−1)×2 + 2×2 = 2 − 2 + 4 = 4. |u| = √(4 + 1 + 4) = 3 and |v| = √(1 + 4 + 4) = 3, so cos θ = 4/9 and θ ≈ 63.6°.'
      ]
    },
    {
      h: '3. Cross product (produit vectoriel)',
      p: [
        'The cross product u × v is a vector perpendicular to both u and v. In coordinates: u × v = (y z′ − z y′, z x′ − x z′, x y′ − y x′). Check the order: first component uses y, z; second uses z, x; third uses x, y.',
        'The norm is |u × v| = |u||v| sin θ. It equals the area of the parallelogram built on u and v. The area of triangle ABC is ½|AB × AC|. Two vectors are parallel (colinéaires) when u × v = 0.',
        'Example: u = (1, 0, 0) and v = (0, 1, 0). u × v = (0×0 − 0×1, 0×0 − 1×0, 1×1 − 0×0) = (0, 0, 1). The cross product points along the z-axis, perpendicular to the xy-plane.'
      ]
    },
    {
      h: '4. Coplanar vectors and points',
      p: [
        'Three vectors u, v, w are coplanar (coplanaires) when one of them is a linear combination of the other two, or when their scalar triple product is zero. In coordinates: det(u, v, w) = u·(v × w) = 0.',
        'Equivalently, the determinant of the 3×3 matrix with rows (or columns) u, v, w is zero. Four points A, B, C, D are coplanar when the vectors AB, AC, AD are coplanar.',
        'If u·(v × w) ≠ 0, the three vectors form a basis (base) of space, and the parallelepiped they build has volume |u·(v × w)|.'
      ]
    },
    {
      h: '5. Method for a vector exercise',
      p: [
        'Step 1: compute the coordinates of the vectors from the points. Step 2: for a dot product use x x′ + y y′ + z z′; for orthogonality check it is 0. Step 3: for an angle compute |u|, |v|, and u·v, then use cos θ. Step 4: for a cross product use the formula or the determinant and simplify. Step 5: for area use ½|cross|; for coplanarity compute the determinant.'
      ]
    }
  ],
  formulas: [
    { expr: 'AB = (x_B − x_A, y_B − y_A, z_B − z_A)', legend: 'Components of vector AB in space. x_A, y_A, z_A = coordinates of A; x_B, y_B, z_B = coordinates of B.' },
    { expr: '|u| = √(x² + y² + z²)', legend: 'Norm (length) of vector u = (x, y, z). The distance AB = |AB|. The result is in coordinate length units.' },
    { expr: 'u·v = x x′ + y y′ + z z′', legend: 'Dot product (produit scalaire) of u = (x, y, z) and v = (x′, y′, z′). The result is a real number. u·v = |u||v| cos θ.' },
    { expr: 'cos θ = (u·v)/(|u||v|)', legend: 'Angle θ between nonzero vectors u and v, in radians. u and v are orthogonal when u·v = 0 (θ = π/2).' },
    { expr: 'u × v = (y z′ − z y′, z x′ − x z′, x y′ − y x′)', legend: 'Cross product (produit vectoriel) of u and v. The result is a vector perpendicular to both. u and v are parallel when u × v = 0.' },
    { expr: '|u × v| = |u||v| sin θ', legend: 'Norm of the cross product = area of the parallelogram built on u and v. Area of triangle ABC = ½|AB × AC|.' },
    { expr: 'u·(v × w) = 0', legend: 'Coplanarity condition for u, v, w. If the scalar triple product is 0, the three vectors lie in the same plane (coplanaires). Its absolute value is the volume of the parallelepiped.' }
  ],
  example: {
    title: 'Worked example: triangle in space with numbers',
    problem: [
      'In an orthonormal frame (repère orthonormé), A(1, 0, 0), B(0, 1, 0), C(0, 0, 1). (a) Find AB·AC and the angle at A. (b) Find AB × AC and the area of triangle ABC.'
    ],
    steps: [
      'Vectors: AB = B − A = (−1, 1, 0). AC = C − A = (−1, 0, 1).',
      '(a) Dot product: AB·AC = (−1)(−1) + 1×0 + 0×1 = 1. Norms: |AB| = √(1 + 1 + 0) = √2; |AC| = √(1 + 0 + 1) = √2.',
      'So cos θ = (AB·AC)/(|AB||AC|) = 1/(√2×√2) = 1/2. Therefore θ = π/3 = 60°.',
      '(b) Cross product AB × AC: first component = 1×1 − 0×0 = 1; second = 0×(−1) − (−1)×1 = 0 + 1 = 1; third = (−1)×0 − 1×(−1) = 0 + 1 = 1. So AB × AC = (1, 1, 1).',
      'Area of triangle = ½|AB × AC| = ½√(1² + 1² + 1²) = √3/2 ≈ 0.866 square units. The parallelogram built on AB and AC has area √3 ≈ 1.732 square units.'
    ]
  },
  exam: 'What the exam asks: compute coordinates and lengths in space, dot and cross products, an angle, the area of a triangle, a coplanarity determinant, and prove that vectors are orthogonal or parallel.',
  quiz: [
    {
      type: 'calc',
      q: 'Let u = (1, 2, 2) and v = (2, −1, 0). Compute |u × v|. Give the value to two decimal places.',
      answer: 6.71,
      unit: '',
      tolerance: 0.02,
      explain: 'First compute the cross product: u × v = (y z′ − z y′, z x′ − x z′, x y′ − y x′) = (2×0 − 2×(−1), 2×2 − 1×0, 1×(−1) − 2×2) = (2, 4, −5). Then |u × v| = √(2² + 4² + (−5)²) = √(4 + 16 + 25) = √45 ≈ 6.708. To two decimals: 6.71.'
    },
    {
      type: 'mcq',
      q: 'True or false? If u·v = 0 for two nonzero vectors, then u × v = 0. Choose the correct reason.',
      options: [
        'True, because zero dot product means the vectors are parallel.',
        'False, because u·v = 0 means u and v are perpendicular; then |u × v| = |u||v| sin(π/2) = |u||v| ≠ 0, for example (1,0,0) and (0,1,0) give (0,0,1).',
        'True, because the cross product is always zero when the angle is 90°.',
        'False, because u × v = 0 only when one vector is zero.'
      ],
      correct: 1,
      explain: 'A zero dot product means cos θ = 0, so the nonzero vectors are orthogonal (θ = 90°). Then |u × v| = |u||v| sin 90° = |u||v|, which is not zero. Example: u = (1, 0, 0) and v = (0, 1, 0) have u·v = 0 and u × v = (0, 0, 1). The cross product is zero when the vectors are parallel, not perpendicular.'
    },
    {
      type: 'mcq',
      q: 'Why is |u × v| equal to the area of the parallelogram built on u and v?',
      options: [
        'Because area = base × height = |u| × |v| sin θ, and |u × v| = |u||v| sin θ.',
        'Because the cross product is always a unit vector.',
        'Because the area of a parallelogram is always the dot product.',
        'Because |u × v| = |u| + |v|.'
      ],
      correct: 0,
      explain: 'Take u as the base of the parallelogram; its length is |u|. The height is the perpendicular distance from the end of v to the line of u, which is |v| sin θ, where θ is the angle between u and v. So the area is |u| × |v| sin θ. Since |u × v| = |u||v| sin θ, the norm of the cross product is exactly this area.'
    }
  ],
  cards: [
    { q: 'How do you compute AB, |u|, and a distance in space?', a: 'AB = (x_B − x_A, y_B − y_A, z_B − z_A). For u = (x, y, z), |u| = √(x² + y² + z²). The distance AB = |AB|.' },
    { q: 'Give the dot product formula and the angle formula.', a: 'u·v = x x′ + y y′ + z z′ = |u||v| cos θ. So cos θ = (u·v)/(|u||v|). u and v are orthogonal when u·v = 0.' },
    { q: 'Give the cross product formula and its geometric meanings.', a: 'u × v = (y z′ − z y′, z x′ − x z′, x y′ − y x′). It is perpendicular to u and v; |u × v| = |u||v| sin θ = parallelogram area; triangle area = ½|cross|; u × v = 0 means parallel.' },
    { q: 'How do you test if three vectors are coplanar?', a: 'Compute u·(v × w), the scalar triple product. If it is 0, they are coplanar (coplanaires). If not, they form a basis and |u·(v × w)| is the volume of the parallelepiped.' },
    { q: 'For A(1,0,0), B(0,1,0), C(0,0,1), give AB·AC, the angle at A, and the triangle area.', a: 'AB = (−1,1,0), AC = (−1,0,1); dot = 1; norms √2 each; cos θ = 1/2 → θ = 60° = π/3. AB×AC = (1,1,1), area = ½√3 = √3/2 ≈ 0.866.' }
  ]
},
{
  id: 'maths-espace-2',
  group: 'maths',
  unit: 'maths',
  chapter: 'Géométrie dans l’espace',
  subject: 'Maths',
  title: 'Geometry 2: lines, planes, and distances',
  purpose: [
    'Find the equation of a plane (plan) and a parametric representation of a line (droite) in space.',
    'Compute intersections and distances, especially the distance from a point to a plane.'
  ],
  steps: [
    {
      h: '1. Equation of a plane (plan)',
      p: [
        'A plane has a Cartesian equation (équation cartésienne) a x + b y + c z + d = 0, where (a, b, c) ≠ (0, 0, 0). The vector n = (a, b, c) is a normal vector (vecteur normal): it is perpendicular to the plane.',
        'If the plane passes through A(x_A, y_A, z_A) and has normal n = (a, b, c), then its equation is a(x − x_A) + b(y − y_A) + c(z − z_A) = 0. If you know three non-collinear points A, B, C, a normal is n = AB × AC.'
      ]
    },
    {
      h: '2. Parametric representation of a line (droite)',
      p: [
        'A line through A(x_A, y_A, z_A) with direction vector (vecteur directeur) u = (u_x, u_y, u_z) is the set of points M(x, y, z) with x = x_A + t u_x, y = y_A + t u_y, z = z_A + t u_z, where t is a real parameter.',
        'Each value of t gives one point on the line. A point M belongs to the line if there is one value of t that works in all three equations at once. Note: a point has coordinates with commas; the vector notation uses parentheses and commas too, so read the context.'
      ]
    },
    {
      h: '3. Intersection of a line and a plane',
      p: [
        'Substitute the parametric expressions x(t), y(t), z(t) into the plane equation. You get an equation in t: A t + B = 0.',
        'If A ≠ 0, there is one solution t: the line cuts the plane at one point. If A = 0 and B ≠ 0, there is no solution: the line is parallel to the plane (and not inside it). If A = 0 and B = 0, every t works: the line lies in the plane.',
        'For a line perpendicular to a plane, the direction u is parallel to the normal n (u = k n). If two planes are perpendicular, their normals are orthogonal: n₁·n₂ = 0.'
      ]
    },
    {
      h: '4. Distance from a point to a plane',
      p: [
        'For the plane a x + b y + c z + d = 0 and the point A(x_A, y_A, z_A), the distance is d(A, plan) = |a x_A + b y_A + c z_A + d| / √(a² + b² + c²). The numerator is the absolute value, so the distance is positive.',
        'Example: plane x + y + z − 1 = 0 and O(0, 0, 0). Numerator |0 + 0 + 0 − 1| = 1; denominator √(1 + 1 + 1) = √3. Distance = 1/√3 ≈ 0.577 units.',
        'The distance from a point A to a line through M with direction u is d(A, droite) = |AM × u|/|u|. The distance between two parallel planes is the distance from any point of one plane to the other.'
      ]
    },
    {
      h: '5. Method for a plane or line exercise',
      p: [
        'Step 1: for a plane, find a point and a normal vector. Use the cross product if you have two direction vectors in the plane. Step 2: expand a(x − x_A) + b(y − y_A) + c(z − z_A) = 0 and simplify to a x + b y + c z + d = 0. Step 3: for a line, write the point and direction vector. Step 4: for an intersection, substitute the line into the plane and solve for t. Step 5: for a distance, use the formula or the cross product.'
      ]
    }
  ],
  formulas: [
    { expr: 'a x + b y + c z + d = 0', legend: 'Cartesian equation of a plane (plan). x, y, z = coordinates of a point in the plane; n = (a, b, c) is a normal vector (vecteur normal), perpendicular to the plane; a, b, c not all zero.' },
    { expr: 'a(x − x_A) + b(y − y_A) + c(z − z_A) = 0', legend: 'Equation of the plane through A(x_A, y_A, z_A) with normal n = (a, b, c). If three points A, B, C are given, take n = AB × AC.' },
    { expr: 'x = x_A + t·u_x; y = y_A + t·u_y; z = z_A + t·u_z', legend: 'Parametric representation of a line (droite). A = point on the line; u = (u_x, u_y, u_z) = direction vector (vecteur directeur); t = real parameter.' },
    { expr: 'd(A, plan) = |a x_A + b y_A + c z_A + d| / √(a² + b² + c²)', legend: 'Distance from point A(x_A, y_A, z_A) to the plane a x + b y + c z + d = 0. The numerator is an absolute value; the result is a positive length.' },
    { expr: 'd(A, droite) = |AM × u| / |u|', legend: 'Distance from point A to the line through M with direction vector u. AM = M − A; × is the cross product; | | is the norm.' },
    { expr: 'u = k·n', legend: 'A line with direction u is perpendicular to a plane with normal n when u and n are parallel (k is a nonzero real number). If n₁·n₂ = 0, the two planes are perpendicular.' }
  ],
  example: {
    title: 'Worked example: plane through three points and a line',
    problem: [
      'A(1, 0, 0), B(0, 1, 0), C(0, 0, 1). (a) Find the plane (ABC). (b) Find the distance from O(0, 0, 0) to this plane. (c) Find where the line through O with direction u = (1, 1, 1) meets the plane.'
    ],
    steps: [
      '(a) AB = (−1, 1, 0) and AC = (−1, 0, 1). Normal: n = AB × AC = (1×1 − 0×0, 0×(−1) − (−1)×1, (−1)×0 − 1×(−1)) = (1, 1, 1). Using A(1, 0, 0): 1(x − 1) + 1(y − 0) + 1(z − 0) = 0, so the plane is x + y + z − 1 = 0.',
      'Check: B(0,1,0) gives 0 + 1 + 0 − 1 = 0; C(0,0,1) gives 0 + 0 + 1 − 1 = 0. Both points satisfy the equation, so the plane is correct.',
      '(b) Distance from O: d = |1×0 + 1×0 + 1×0 − 1| / √(1² + 1² + 1²) = |−1|/√3 = 1/√3 ≈ 0.577 units.',
      '(c) Line through O with u = (1, 1, 1): x = t, y = t, z = t. Substitute into the plane: t + t + t − 1 = 0 → 3t = 1 → t = 1/3.',
      'The intersection point is (1/3, 1/3, 1/3). Check: 1/3 + 1/3 + 1/3 − 1 = 0. Good.'
    ]
  },
  exam: 'What the exam asks: find a plane equation from points or a normal vector, write a parametric line, find the intersection of a line and a plane, test parallel or perpendicular positions, and compute a distance.',
  quiz: [
    {
      type: 'calc',
      q: 'Find the distance from A(2, 1, 3) to the plane x + 2y + 2z − 6 = 0. Give the value to three decimal places.',
      answer: 1.333,
      unit: '',
      tolerance: 0.02,
      explain: 'Use d = |a x_A + b y_A + c z_A + d| / √(a² + b² + c²) with (a, b, c) = (1, 2, 2), d = −6 and A(2, 1, 3). Numerator: |1×2 + 2×1 + 2×3 − 6| = |2 + 2 + 6 − 6| = 4. Denominator: √(1 + 4 + 4) = √9 = 3. So d = 4/3 ≈ 1.333 units.'
    },
    {
      type: 'mcq',
      q: 'True or false? If a line has direction vector u and a plane has normal vector n, and u·n = 0, then the line is parallel to the plane or lies in the plane. Choose the correct reason.',
      options: [
        'True, because u is perpendicular to the normal n, so u is perpendicular to every direction of the plane; the line is parallel to the plane (or inside it).',
        'False, because u·n = 0 means the line is perpendicular to the plane.',
        'False, because u·n = 0 always means the line cuts the plane at one point.',
        'True, because u·n = 0 means the line is always inside the plane.'
      ],
      correct: 0,
      explain: 'The normal n is perpendicular to every vector in the plane. If u·n = 0, then u is also perpendicular to n, so u is parallel to the plane. A line with direction parallel to the plane is either parallel to the plane (no intersection) or lies in the plane (all its points are in the plane). It cannot cut the plane at one point. To tell the two cases apart, test one point of the line in the plane equation.'
    },
    {
      type: 'mcq',
      q: 'Why is n = (a, b, c) perpendicular to the plane a x + b y + c z + d = 0?',
      options: [
        'Because for any two points A and B in the plane, n·AB = a(x_B − x_A) + b(y_B − y_A) + c(z_B − z_A) = 0, so n is perpendicular to every direction in the plane.',
        'Because (a, b, c) are always the coordinates of the origin.',
        'Because the plane equation has no constant term.',
        'Because n·AB is always equal to d.'
      ],
      correct: 0,
      explain: 'Take two points A and B in the plane. Both satisfy the equation: a x_A + b y_A + c z_A + d = 0 and a x_B + b y_B + c z_B + d = 0. Subtract the first from the second: a(x_B − x_A) + b(y_B − y_A) + c(z_B − z_A) = 0. The left side is n·AB. So n is perpendicular to AB for every pair A, B in the plane, which means n is a normal vector to the plane.'
    }
  ],
  cards: [
    { q: 'How do you write the equation of a plane with normal n = (a,b,c) through A?', a: 'a(x − x_A) + b(y − y_A) + c(z − z_A) = 0. Expanded: a x + b y + c z + d = 0, where n = (a, b, c) is the normal vector. With three points A, B, C, take n = AB × AC.' },
    { q: 'Give the parametric representation of a line through A with direction u.', a: 'x = x_A + t u_x, y = y_A + t u_y, z = z_A + t u_z, with t real. A is a point on the line; u = (u_x, u_y, u_z) is the direction vector.' },
    { q: 'How do you find where a line meets a plane?', a: 'Substitute x(t), y(t), z(t) into the plane equation and solve for t. One solution: one intersection point. No solution: line parallel to plane. Every t: line lies in plane.' },
    { q: 'Give the formula for the distance from A to a plane.', a: 'd = |a x_A + b y_A + c z_A + d| / √(a² + b² + c²) for the plane a x + b y + c z + d = 0. The result is positive and uses absolute value in the numerator.' },
    { q: 'What are the conditions for parallel or perpendicular planes and lines?', a: 'Line perpendicular to plane: direction u parallel to normal n. Two planes perpendicular: n₁·n₂ = 0. Two planes parallel: normals proportional. Line parallel to plane: u·n = 0.' }
  ]
}
);
window.STUDY_LESSONS = window.STUDY_LESSONS || [];
window.STUDY_LESSONS.push(
{
  id: 'maths-probas',
  group: 'maths',
  unit: 'maths',
  chapter: 'Probabilités et statistiques',
  subject: 'Maths',
  title: 'Probability 1: counting, conditional probability, independence',
  purpose: [
    'Count outcomes with the tools of combinatorics (dénombrement).',
    'Compute probabilities (probabilités), conditional probabilities (probabilité conditionnelle), and test independence (indépendance).'
  ],
  steps: [
    {
      h: '1. Counting (dénombrement): order matters or not',
      p: [
        'Multiplication principle (principe multiplicatif): if a choice has p possibilities and the next choice has q possibilities, the total is p×q. Example: 3 shirts and 4 trousers give 3×4 = 12 outfits.',
        'Permutations: the number of ways to arrange n different objects in a line is n! = n(n − 1)...×1. Example: 5 people in a queue: 5! = 120 orders. Arrangements of k objects chosen from n (order matters): A(n, k) = n!/(n − k)! = n(n − 1)...(n − k + 1).',
        'Combinations (combinaisons): choose k objects from n, order does not matter. C(n, k) = n!/[k!(n − k)!]. Example: choose 3 students from 7: C(7, 3) = 7!/(3!4!) = 35. Useful values: C(n, 0) = C(n, n) = 1; C(n, 1) = n; C(n, k) = C(n, n − k).'
      ]
    },
    {
      h: '2. Probability on a finite sample space',
      p: [
        'When all outcomes are equally likely (équiprobables), P(A) = (number of outcomes in A)/(total number of outcomes). P(A) is always between 0 and 1. P(∅) = 0 and P(Ω) = 1, where Ω is the whole sample space (univers).',
        'For two events A and B: P(A ∪ B) = P(A) + P(B) − P(A ∩ B). If A and B are disjoint (incompatibles, A ∩ B = ∅), then P(A ∪ B) = P(A) + P(B). The complement event Ā has P(Ā) = 1 − P(A). Often P(at least one) = 1 − P(none) is the fastest route.'
      ]
    },
    {
      h: '3. Conditional probability (probabilité conditionnelle)',
      p: [
        'P(A | B) is the probability of A given that B has already happened. For P(B) > 0: P(A | B) = P(A ∩ B)/P(B). It changes the sample space from Ω to B.',
        'Multiplication rule: P(A ∩ B) = P(A | B) P(B) = P(B | A) P(A). This is the rule for "A and B both happen" without replacement, or successive steps in a tree.',
        'Total probability (probabilités totales): if B₁, B₂, ..., Bₙ form a partition of Ω, then P(A) = Σ P(A | Bᵢ) P(Bᵢ). A tree diagram (arbre pondéré) shows the stages and their conditional probabilities; multiply along a branch and add branches that give the event.'
      ]
    },
    {
      h: '4. Independence (indépendance)',
      p: [
        'A and B are independent when P(A ∩ B) = P(A) P(B). If P(B) > 0, this is equivalent to P(A | B) = P(A): knowing B does not change the probability of A.',
        'Do not confuse independent with disjoint (incompatible). Two disjoint events with positive probabilities cannot be independent, because P(A ∩ B) = 0 but P(A)P(B) > 0.',
        'For a repeated experiment with replacement, the stages are independent: multiply probabilities. Without replacement, the stages are not independent: the second probability is conditional.'
      ]
    },
    {
      h: '5. Worked method with an urn (urne)',
      p: [
        'Describe the urn and the number of draws. Without replacement: the total decreases after the first draw, and the second probability is conditional. With replacement: the urn returns to its initial state, so the draws are independent.',
        'Always write the event in words, then in symbols, then use the formula. For "at least one", use the complement.'
      ]
    }
  ],
  formulas: [
    { expr: 'n! = n(n − 1)...×2×1', legend: 'Factorial of a whole number n (0! = 1). It counts the arrangements (permutations) of n different objects in a line.' },
    { expr: 'C(n, k) = n!/[k!(n − k)!]', legend: 'Number of combinations (combinaisons): choose k objects from n without order and without replacement. C(n, k) = C(n, n − k).' },
    { expr: 'P(A) = favourable outcomes / total outcomes', legend: 'Probability in the equally likely case (équiprobable). P(A) is always between 0 and 1. Favourable outcomes are the outcomes in event A.' },
    { expr: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)', legend: 'Union of two events. A ∪ B = A or B or both; A ∩ B = A and B. If A and B are disjoint (incompatibles), P(A ∩ B) = 0.' },
    { expr: 'P(A | B) = P(A ∩ B)/P(B)', legend: 'Conditional probability (probabilité conditionnelle) of A given B, with P(B) > 0. Also P(A ∩ B) = P(A | B)P(B).' },
    { expr: 'P(A) = Σ P(A | Bᵢ)·P(Bᵢ)', legend: 'Total probability, when B₁, ..., Bₙ partition the sample space Ω. Use a tree: multiply along a branch, add the branches that make A.' },
    { expr: 'P(A ∩ B) = P(A)·P(B)', legend: 'Independence (indépendance). Equivalent to P(A | B) = P(A) when P(B) > 0. Not the same as disjoint events.' }
  ],
  example: {
    title: 'Worked example: an urn with 3 red and 2 blue balls',
    problem: [
      'An urn has 3 red balls and 2 blue balls (5 balls total). We draw 2 balls one after the other, without replacement. (a) Find P(second red | first red). (b) Find P(both red). (c) Find P(at least one red). (d) Compare P(both red) when drawing with replacement.'
    ],
    steps: [
      '(a) After a red ball is drawn first, 2 red and 2 blue balls remain: 4 balls total. So P(second red | first red) = 2/4 = 1/2 = 0.5.',
      '(b) First red: P(R₁) = 3/5 = 0.6. Then P(R₂ | R₁) = 2/4 = 0.5. Multiplication rule: P(both red) = P(R₁) × P(R₂ | R₁) = (3/5) × (1/2) = 3/10 = 0.3.',
      '(c) Use the complement: P(at least one red) = 1 − P(no red) = 1 − P(two blue). P(first blue) = 2/5; then 1 blue remains among 4 balls, so P(second blue | first blue) = 1/4. P(two blue) = (2/5) × (1/4) = 2/20 = 1/10 = 0.1. So P(at least one red) = 1 − 0.1 = 0.9.',
      '(d) With replacement, the urn is the same for the second draw. The draws are independent. P(both red) = (3/5) × (3/5) = 9/25 = 0.36, which is larger than 0.3 because the first red ball is put back.'
    ]
  },
  exam: 'What the exam asks: count with combinations or arrangements, compute probabilities with a union or complement, use conditional probability and a tree, apply total probability, and check independence.',
  quiz: [
    {
      type: 'calc',
      q: 'A bag has 4 red balls and 6 blue balls. We draw 2 balls one after the other, without replacement. Find P(both red) as a decimal to three decimal places.',
      answer: 0.133,
      unit: '',
      tolerance: 0.005,
      explain: 'There are 10 balls total. P(first red) = 4/10. After one red is removed, 3 red balls remain among 9 balls, so P(second red | first red) = 3/9. Multiply: P(both red) = (4/10) × (3/9) = 12/90 = 2/15 ≈ 0.1333. To three decimals: 0.133. If you used 4/10 × 4/10, that would be with replacement.'
    },
    {
      type: 'mcq',
      q: 'True or false? If A and B are independent with P(A) > 0 and P(B) > 0, then A and B cannot be disjoint (incompatible). Choose the correct reason.',
      options: [
        'True, because disjoint events have P(A ∩ B) = 0, but independence would require P(A ∩ B) = P(A)P(B) > 0, a contradiction.',
        'False, because independent events are always disjoint.',
        'True, because disjoint events always have probability 0.',
        'False, because P(A ∩ B) = 0 also means independence.'
      ],
      correct: 0,
      explain: 'If A and B are disjoint, they cannot happen at the same time: A ∩ B = ∅, so P(A ∩ B) = 0. If they were also independent, we would need P(A ∩ B) = P(A)P(B). But P(A) > 0 and P(B) > 0 give P(A)P(B) > 0, which cannot equal 0. So two events with positive probabilities that are independent are never disjoint. Independent means one does not affect the other; disjoint means they cannot happen together.'
    },
    {
      type: 'mcq',
      q: 'Why do we multiply along the branches of a probability tree (arbre pondéré)?',
      options: [
        'Because each branch probability is conditional on the previous outcomes, and P(A ∩ B) = P(A | B)P(B).',
        'Because probabilities on branches are always equal.',
        'Because we add the probabilities on a single path.',
        'Because the branches are always independent, even without replacement.'
      ],
      correct: 0,
      explain: 'A path from the root to a leaf represents a sequence of events: for example A then B. The second branch carries P(B | A), not P(B). The multiplication rule P(A ∩ B) = P(A | B)P(B) says the probability of the whole path is the product of its branch probabilities. After you find several paths for the same event, you add their probabilities. Without replacement, the branches are conditional, not independent.'
    }
  ],
  cards: [
    { q: 'Give the formulas for factorials, arrangements, and combinations.', a: 'n! = n(n−1)...×1 (0! = 1). Arrangements (order matters): A(n,k) = n!/(n−k)!. Combinations (order does not matter): C(n,k) = n!/[k!(n−k)!]. Example: C(7,3) = 35.' },
    { q: 'Give the formulas for P(A∪B), the complement, and the equiprobable case.', a: 'P(A∪B) = P(A) + P(B) − P(A∩B). P(Ā) = 1 − P(A). If outcomes are equally likely, P(A) = favourable/total. If A and B are disjoint, P(A∩B) = 0.' },
    { q: 'Give the conditional probability formula and the multiplication rule.', a: 'P(A|B) = P(A∩B)/P(B) for P(B) > 0. P(A∩B) = P(A|B)P(B) = P(B|A)P(A). On a tree, multiply along a path and add paths for the event.' },
    { q: 'What does independence mean? Is it the same as disjoint?', a: 'A and B are independent when P(A∩B) = P(A)P(B), or P(A|B) = P(A). Disjoint means P(A∩B) = 0. With positive probabilities, disjoint events are not independent. With replacement, draws are independent; without replacement, they are not.' },
    { q: 'For an urn with 3 red and 2 blue balls, drawing 2 without replacement, find P(both red) and P(at least one red).', a: 'P(both red) = (3/5)×(2/4) = 3/10 = 0.3. P(at least one red) = 1 − P(two blue) = 1 − (2/5)(1/4) = 1 − 0.1 = 0.9.' }
  ]
},
{
  id: 'maths-stats',
  group: 'maths',
  unit: 'maths',
  chapter: 'Probabilités et statistiques',
  subject: 'Maths',
  title: 'Probability 2: random variables, expectation, affine fit',
  purpose: [
    'Work with random variables (variables aléatoires), expectation (espérance), variance, and standard deviation (écart type).',
    'Find the least-squares line (ajustement affine) and the correlation coefficient (coefficient de corrélation) for data with numbers.'
  ],
  steps: [
    {
      h: '1. Discrete random variable (variable aléatoire)',
      p: [
        'A discrete random variable X takes values x₁, x₂, ..., xₖ with probabilities p₁, p₂, ..., pₖ. The probabilities are positive and add up to 1: Σpᵢ = 1.',
        'Expectation (espérance): E(X) = Σ xᵢ pᵢ. It is the average value if the experiment is repeated many times. It has the same unit as X.',
        'Variance (variance): V(X) = Σ(xᵢ − E(X))² pᵢ = E(X²) − [E(X)]², where E(X²) = Σ xᵢ² pᵢ. Standard deviation (écart type): σ(X) = √V(X). It measures the spread, in the same unit as X.'
      ]
    },
    {
      h: '2. Linear transformation and example numbers',
      p: [
        'If Y = aX + b, then E(Y) = aE(X) + b and V(Y) = a²V(X), so σ(Y) = |a|σ(X). Adding a constant does not change the spread; multiplying by a multiplies the standard deviation by |a|.',
        'Example: X takes 0, 1, 2 with probabilities 0.2, 0.5, 0.3. Check: 0.2 + 0.5 + 0.3 = 1. E(X) = 0×0.2 + 1×0.5 + 2×0.3 = 0 + 0.5 + 0.6 = 1.1. E(X²) = 0²×0.2 + 1²×0.5 + 2²×0.3 = 0 + 0.5 + 1.2 = 1.7. V(X) = 1.7 − 1.1² = 1.7 − 1.21 = 0.49, so σ(X) = √0.49 = 0.7.'
      ]
    },
    {
      h: '3. Affine fit (ajustement affine): the regression line',
      p: [
        'We have n points (xᵢ, yᵢ). Plot them in a scatter plot (nuage de points). If the cloud is roughly a straight line, we find the least-squares line (droite de régression par la méthode des moindres carrés) y = a x + b.',
        'Compute the means x̄ = (Σxᵢ)/n and ȳ = (Σyᵢ)/n. Compute Var(x) = (Σxᵢ²)/n − x̄², Cov(x, y) = (Σxᵢ yᵢ)/n − x̄ ȳ, and Var(y) = (Σyᵢ²)/n − ȳ².',
        'Slope: a = Cov(x, y)/Var(x). Intercept: b = ȳ − a x̄. The line always passes through the mean point (x̄, ȳ). Use the line to estimate y for a given x; an estimate inside the data range is an interpolation, outside is an extrapolation (more risky).'
      ]
    },
    {
      h: '4. Correlation coefficient (coefficient de corrélation)',
      p: [
        'r = Cov(x, y)/(σₓ σ_y), where σₓ = √Var(x) and σ_y = √Var(y). Always −1 ≤ r ≤ 1. If r is close to 1, there is a strong positive linear relation; close to −1, a strong negative linear relation; close to 0, a weak linear relation.',
        'A high |r| does not prove that x causes y. There may be another hidden factor, and a nonlinear relation can still have r near 0. Always look at the scatter plot too.'
      ]
    },
    {
      h: '5. Method for an affine fit table',
      p: [
        'Step 1: make columns x, y, x², y², x y and add them up. Step 2: compute x̄, ȳ, Var(x), Var(y), Cov(x, y). Step 3: a = Cov/Var(x), b = ȳ − a x̄, so y = a x + b. Step 4: r = Cov/(σₓ σ_y). Step 5: interpret: positive or negative, strong or weak; use the line for the requested estimate and give the unit.'
      ]
    }
  ],
  formulas: [
    { expr: 'E(X) = Σ xᵢ·pᵢ', legend: 'Expectation (espérance) of a discrete random variable X. xᵢ = value; pᵢ = probability of xᵢ; Σpᵢ = 1. Same unit as X.' },
    { expr: 'V(X) = E(X²) − [E(X)]²; σ(X) = √V(X)', legend: 'Variance and standard deviation (écart type). E(X²) = Σxᵢ²pᵢ. V(X) is in the square of the unit of X; σ(X) is in the same unit as X.' },
    { expr: 'E(aX + b) = aE(X) + b; σ(aX + b) = |a|σ(X)', legend: 'Linear transformation of a random variable. a and b are real constants; |a| = absolute value of a; σ = standard deviation.' },
    { expr: 'Cov(x, y) = (Σxᵢyᵢ)/n − x̄·ȳ', legend: 'Covariance of a data series. n = number of points; x̄ and ȳ = means; xᵢ, yᵢ = coordinates of point i.' },
    { expr: 'a = Cov(x,y)/Var(x); b = ȳ − a·x̄', legend: 'Least-squares line y = a x + b (ajustement affine). a = slope; b = intercept; Var(x) = (Σxᵢ²)/n − x̄². The line passes through (x̄, ȳ).' },
    { expr: 'r = Cov(x, y)/(σₓ·σ_y)', legend: 'Correlation coefficient (coefficient de corrélation), −1 ≤ r ≤ 1. σₓ = standard deviation of x; σ_y = standard deviation of y. |r| close to 1 means a strong linear relation.' }
  ],
  example: {
    title: 'Worked example: expectation, spread, and an affine fit',
    problem: [
      '(a) X takes values 0, 1, 2 with probabilities 0.2, 0.5, 0.3. Find E(X) and σ(X). (b) For the data x = 1, 2, 3, 4, 5 and y = 8, 11, 15, 18, 22, find the least-squares line y = a x + b, the correlation coefficient r, and estimate y for x = 6.'
    ],
    steps: [
      '(a) E(X) = 0×0.2 + 1×0.5 + 2×0.3 = 1.1. E(X²) = 0²×0.2 + 1²×0.5 + 4×0.3 = 1.7. V(X) = 1.7 − 1.1² = 1.7 − 1.21 = 0.49. So σ(X) = √0.49 = 0.7.',
      '(b) n = 5. Sums: Σx = 15, Σy = 74, Σx² = 1 + 4 + 9 + 16 + 25 = 55, Σxy = 1×8 + 2×11 + 3×15 + 4×18 + 5×22 = 8 + 22 + 45 + 72 + 110 = 257, Σy² = 64 + 121 + 225 + 324 + 484 = 1218.',
      'Means: x̄ = 15/5 = 3; ȳ = 74/5 = 14.8. Var(x) = 55/5 − 3² = 11 − 9 = 2. Cov(x,y) = 257/5 − 3×14.8 = 51.4 − 44.4 = 7. Var(y) = 1218/5 − 14.8² = 243.6 − 219.04 = 24.56.',
      'Slope: a = Cov/Var(x) = 7/2 = 3.5. Intercept: b = ȳ − a x̄ = 14.8 − 3.5×3 = 14.8 − 10.5 = 4.3. So y = 3.5x + 4.3.',
      'Correlation: σₓ = √2 ≈ 1.414 and σ_y = √24.56 ≈ 4.956. r = 7/(1.414 × 4.956) = 7/7.008 ≈ 0.999. This is a very strong positive linear relation. Check: the line passes through (3, 14.8): 3.5×3 + 4.3 = 14.8. Good.',
      'Estimate for x = 6: y = 3.5×6 + 4.3 = 21 + 4.3 = 25.3. This is an extrapolation just beyond the data (x goes up to 5), so treat it with care.'
    ]
  },
  exam: 'What the exam asks: compute E(X), V(X), σ(X), use E(aX + b), build a table of sums, find a, b, and r, interpret the correlation, and use the line to estimate a value with its unit.',
  quiz: [
    {
      type: 'calc',
      q: 'A random variable X takes values 1, 2, 3 with probabilities 0.2, 0.5, 0.3. Find E(X).',
      answer: 2.1,
      unit: '',
      tolerance: 0.01,
      explain: 'E(X) = Σ xᵢ pᵢ = 1×0.2 + 2×0.5 + 3×0.3 = 0.2 + 1.0 + 0.9 = 2.1. Check that the probabilities add to 1: 0.2 + 0.5 + 0.3 = 1. The expectation has the same unit as X (here no unit).'
    },
    {
      type: 'mcq',
      q: 'True or false? The mean point (x̄, ȳ) always lies on the least-squares line y = a x + b. Choose the correct reason.',
      options: [
        'True, because b = ȳ − a x̄, so a x̄ + b = ȳ.',
        'False, because the line only passes through the first and last data points.',
        'False, because the mean point is not defined for a scatter plot.',
        'True, because the slope a is always 0.'
      ],
      correct: 0,
      explain: 'The intercept is defined as b = ȳ − a x̄. Substitute x = x̄ into the line: y = a x̄ + b = a x̄ + (ȳ − a x̄) = ȳ. So the point (x̄, ȳ) satisfies the line equation and lies on the least-squares line. This is a useful check after computing a and b.'
    },
    {
      type: 'mcq',
      q: 'Why does a correlation coefficient r close to 1 not prove that x causes y?',
      options: [
        'Because r measures only the strength of a linear association; both variables may depend on a hidden factor, and extrapolation can mislead.',
        'Because r close to 1 means there is no relation between x and y.',
        'Because r can only be negative.',
        'Because x always causes y when the points are close to a line.'
      ],
      correct: 0,
      explain: 'The correlation coefficient r measures how close the points are to a straight line (linear association), not cause and effect. For example, ice cream sales and swimming accidents both rise in summer because of the hot weather; one does not cause the other. A high |r| also does not guarantee that the line predicts well outside the observed range (extrapolation).'
    }
  ],
  cards: [
    { q: 'Give the formulas for E(X), V(X), and σ(X).', a: 'E(X) = Σxᵢpᵢ; E(X²) = Σxᵢ²pᵢ; V(X) = E(X²) − [E(X)]²; σ(X) = √V(X). Σpᵢ = 1. V is in squared units; σ is in the same unit as X.' },
    { q: 'How do E and σ change for Y = aX + b?', a: 'E(aX + b) = aE(X) + b; V(aX + b) = a²V(X); σ(aX + b) = |a|σ(X). Adding b shifts the mean, not the spread; multiplying by a scales the spread by |a|.' },
    { q: 'Give the formulas for Cov(x,y), slope a, intercept b, and correlation r.', a: 'Cov = (Σxᵢyᵢ)/n − x̄ȳ; Var(x) = (Σxᵢ²)/n − x̄²; a = Cov/Var(x); b = ȳ − a x̄; r = Cov/(σₓσ_y). The line y = ax + b passes through (x̄, ȳ).' },
    { q: 'What does the correlation coefficient r tell you, and what does it not tell you?', a: '−1 ≤ r ≤ 1. |r| close to 1: strong linear relation (positive if r > 0, negative if r < 0). |r| close to 0: weak linear relation. It does not prove cause and effect or that extrapolation is safe.' },
    { q: 'For X = 0,1,2 with p = 0.2, 0.5, 0.3, give E(X) and σ(X).', a: 'E = 0×0.2 + 1×0.5 + 2×0.3 = 1.1. E(X²) = 0.5 + 1.2 = 1.7. V = 1.7 − 1.21 = 0.49; σ = √0.49 = 0.7.' }
  ]
}
);
window.STUDY_LESSONS = window.STUDY_LESSONS || [];
window.STUDY_LESSONS.push(
{
  id: 'maths-equations-diff',
  group: 'maths',
  unit: 'maths',
  chapter: 'Équations différentielles',
  subject: 'Maths',
  title: 'Differential equations: first and second order',
  purpose: [
    'An equation differentielle (équation différentielle) links a function y and its derivatives.',
    'You will solve first-order equations y′ = a y + b and second-order equations y″ + a y′ + b y = 0, using initial conditions.'
  ],
  steps: [
    {
      h: '1. First-order equation y′ = a y',
      p: [
        'The equation y′ = a y, where a is a real constant, has general solutions y(x) = C e^{a x}, with C a real constant. Check: y′ = C a e^{a x} = a y.',
        'An initial condition (condition initiale) such as y(0) = y₀ fixes C: y₀ = C e⁰ = C. Example: y′ = 2y with y(0) = 3 gives y(x) = 3 e^{2x}.',
        'If a > 0, the solutions grow; if a < 0, they decay to 0 as x→+∞. This is the equation of radioactive decay, RC discharge, and many growth models.'
      ]
    },
    {
      h: '2. First-order equation y′ = a y + b (a ≠ 0)',
      p: [
        'Look for a constant particular solution (solution particulière) y_p: if y = y_p is constant, then y′ = 0 and 0 = a y_p + b, so y_p = −b/a.',
        'The general solution is y(x) = C e^{a x} − b/a. The constant C is found with the initial condition. Equivalently, set z = y + b/a; then z′ = a z, so z = C e^{a x}.',
        'Example: y′ = 0.5y + 2 with y(0) = 0. Particular solution: y_p = −2/0.5 = −4. General: y = C e^{0.5x} − 4. At x = 0: 0 = C − 4, so C = 4. Solution: y(x) = 4 e^{0.5x} − 4. Check: y′ = 2e^{0.5x}; and 0.5y + 2 = 2e^{0.5x} − 2 + 2 = 2e^{0.5x}. Good.'
      ]
    },
    {
      h: '3. Second-order equation y″ + a y′ + b y = 0',
      p: [
        'This is a linear homogeneous second-order equation (équation homogène du second ordre) with constant real coefficients a and b. We look for solutions of the form y = e^{r x}. Substitution gives the characteristic equation (équation caractéristique): r² + a r + b = 0.',
        'Let Δ = a² − 4b be the discriminant of the characteristic equation.',
        'If Δ > 0: two distinct real roots r₁ and r₂. General solution: y = A e^{r₁x} + B e^{r₂x}.',
        'If Δ = 0: one double root r = −a/2. General solution: y = (A + B x) e^{r x}.',
        'If Δ < 0: two conjugate complex roots α ± iβ, with α = −a/2 and β = √(−Δ)/2. General solution: y = e^{αx}(A cos βx + B sin βx). A and B are real constants fixed by the initial conditions y(0) and y′(0).'
      ]
    },
    {
      h: '4. The special equation y″ + ω² y = 0',
      p: [
        'Here a = 0 and b = ω² > 0, so Δ = −4ω² < 0, α = 0, and β = ω. The general solution is y = A cos(ωx) + B sin(ωx).',
        'This describes oscillations (oscillations) without damping: the period is T = 2π/ω. In physics, this is the ideal LC circuit or a mass on a spring with no friction.'
      ]
    },
    {
      h: '5. Finding the constants A and B',
      p: [
        'Write the general solution, then use y(0) = y₀ to get one equation. Differentiate y to get y′, then use y′(0) = v₀ to get a second equation. Solve the two equations for A and B.',
        'Example with Δ > 0: y″ − 3y′ + 2y = 0. Characteristic r² − 3r + 2 = 0 = (r − 1)(r − 2), roots 1 and 2. General: y = A e^x + B e^{2x}. With y(0) = 1 and y′(0) = 0: A + B = 1 and A + 2B = 0. Subtract: B = −1, then A = 2. So y = 2e^x − e^{2x}.'
      ]
    },
    {
      h: '6. Method for a differential equation exercise',
      p: [
        'Step 1: identify the order and type (y′ = ay, y′ = ay + b, or y″ + ay′ + by = 0). Step 2: write the general solution using the correct case (Δ > 0, = 0, < 0). Step 3: use the initial conditions to find the constants. Step 4: check by substituting into the equation. In physics, the same methods solve RC, RL, and RLC equations.'
      ]
    }
  ],
  formulas: [
    { expr: 'y′ = a·y ⇒ y = C·e^{a x}', legend: 'First-order homogeneous equation. a = real constant; C = real constant fixed by an initial condition; x = variable.' },
    { expr: 'y′ = a·y + b ⇒ y = C·e^{a x} − b/a', legend: 'First-order equation with constant b, a ≠ 0. Particular solution y_p = −b/a; C is fixed by an initial condition.' },
    { expr: 'r² + a·r + b = 0; Δ = a² − 4b', legend: 'Characteristic equation (équation caractéristique) for y″ + a y′ + b y = 0. r = unknown root; a, b = real coefficients; Δ = discriminant.' },
    { expr: 'Δ > 0: y = A·e^{r₁x} + B·e^{r₂x}', legend: 'General solution when the characteristic equation has two distinct real roots r₁, r₂. A and B are real constants fixed by y(0) and y′(0).' },
    { expr: 'Δ = 0: y = (A + B·x)·e^{r x}', legend: 'General solution for a double root r = −a/2. A and B are real constants fixed by the initial conditions.' },
    { expr: 'Δ < 0: y = e^{αx}(A·cos βx + B·sin βx)', legend: 'General solution for conjugate complex roots α ± iβ. α = −a/2; β = √(−Δ)/2; A, B real constants. When a = 0, α = 0 (pure oscillations).' },
    { expr: 'y″ + ω²y = 0 ⇒ y = A cos(ωx) + B sin(ωx)', legend: 'Undamped oscillations. ω = angular frequency (rad per unit of x); period T = 2π/ω. A and B are fixed by y(0) and y′(0).' }
  ],
  example: {
    title: 'Worked example: second-order equation with initial conditions',
    problem: [
      'Solve y″ − 3y′ + 2y = 0 with y(0) = 1 and y′(0) = 0.'
    ],
    steps: [
      'Characteristic equation: r² − 3r + 2 = 0. Discriminant: Δ = (−3)² − 4×1×2 = 9 − 8 = 1 > 0. Roots: r = (3 ± 1)/2, so r₁ = 1 and r₂ = 2.',
      'General solution: y(x) = A e^{x} + B e^{2x}.',
      'Initial condition y(0) = 1: A e⁰ + B e⁰ = A + B = 1.',
      'Derivative: y′(x) = A e^{x} + 2B e^{2x}. At x = 0: A + 2B = 0.',
      'Solve: from A + B = 1, A = 1 − B. Substitute in A + 2B = 0: 1 − B + 2B = 0 → 1 + B = 0 → B = −1. Then A = 1 − (−1) = 2.',
      'Solution: y(x) = 2e^{x} − e^{2x}. Check: y(0) = 2 − 1 = 1; y′(0) = 2 − 2 = 0. Also y″ = 2e^x − 4e^{2x}, and y″ − 3y′ + 2y = (2e^x − 4e^{2x}) − 3(2e^x − 2e^{2x}) + 2(2e^x − e^{2x}) = 0. Good.'
    ]
  },
  exam: 'What the exam asks: verify that a function is a solution, solve y′ = ay + b with an initial condition, solve y″ + ay′ + by = 0 using the characteristic equation, and find constants A and B.',
  quiz: [
    {
      type: 'calc',
      q: 'Solve y′ = 3y with y(0) = 2. Give y(1) to two decimal places.',
      answer: 40.17,
      unit: '',
      tolerance: 0.1,
      explain: 'The general solution of y′ = 3y is y(x) = C e^{3x}. The initial condition y(0) = 2 gives C = 2, so y(x) = 2 e^{3x}. At x = 1: y(1) = 2 e³. Since e³ ≈ 20.0855, y(1) ≈ 40.171. To two decimals: 40.17.'
    },
    {
      type: 'mcq',
      q: 'True or false? y = C e^{2x} is the general solution of y″ − 4y = 0. Choose the correct reason.',
      options: [
        'False, because the characteristic equation r² − 4 = 0 has roots r = 2 and r = −2, so the general solution is y = A e^{2x} + B e^{−2x}.',
        'True, because e^{2x} is a solution of y″ − 4y = 0.',
        'True, because C covers all possible solutions.',
        'False, because the equation y″ − 4y = 0 has no solutions.'
      ],
      correct: 0,
      explain: 'The characteristic equation is r² − 4 = 0, so r = 2 or r = −2. Two distinct real roots give the general solution y = A e^{2x} + B e^{−2x}. The function C e^{2x} is a solution for each C, but it is only one family: it cannot represent terms with e^{−2x}. For instance, e^{−2x} also satisfies y″ − 4y = 0, and it is not of the form C e^{2x}.'
    },
    {
      type: 'mcq',
      q: 'Why does the equation y″ + ω²y = 0 describe oscillations with period T = 2π/ω?',
      options: [
        'Because y = A cos(ωx) + B sin(ωx) repeats when ωx increases by 2π, which happens for x = T = 2π/ω.',
        'Because the characteristic equation has real roots ±ω.',
        'Because cos(ωx) is always increasing.',
        'Because y(0) is always 0.'
      ],
      correct: 0,
      explain: 'For y″ + ω²y = 0, the characteristic equation is r² + ω² = 0, with roots ±iω. The general solution is y = A cos(ωx) + B sin(ωx). The cosine and sine both repeat when their angle increases by 2π: ω(x + T) = ωx + 2π gives ωT = 2π, so T = 2π/ω. The function repeats its values and its shape every T.'
    }
  ],
  cards: [
    { q: 'Give the general solution of y′ = a y and of y′ = a y + b.', a: 'y′ = ay: y = C e^{ax}. y′ = ay + b (a ≠ 0): particular constant solution y_p = −b/a, general y = C e^{ax} − b/a. C is fixed by the initial condition.' },
    { q: 'How do you solve y″ + a y′ + b y = 0?', a: 'Write the characteristic equation r² + ar + b = 0 and compute Δ = a² − 4b. Δ > 0: y = A e^{r₁x} + B e^{r₂x}. Δ = 0: y = (A + Bx)e^{rx}. Δ < 0: y = e^{αx}(A cos βx + B sin βx), α = −a/2, β = √(−Δ)/2.' },
    { q: 'What is the general solution of y″ + ω² y = 0, and its period?', a: 'y = A cos(ωx) + B sin(ωx), period T = 2π/ω. It describes undamped oscillations (for example ideal LC circuit). A and B come from y(0) and y′(0).' },
    { q: 'Solve y″ − 3y′ + 2y = 0 with y(0) = 1 and y′(0) = 0.', a: 'Characteristic r² − 3r + 2 = 0 has roots 1 and 2. y = A e^x + B e^{2x}. A + B = 1 and A + 2B = 0 give B = −1, A = 2. So y = 2e^x − e^{2x}.' },
    { q: 'Solve y′ = 3y with y(0) = 2.', a: 'y = C e^{3x}; y(0) = 2 gives C = 2, so y = 2e^{3x}. At x = 1, y(1) = 2e³ ≈ 40.17.' }
  ]
}
);
window.STUDY_LESSONS = window.STUDY_LESSONS || [];
window.STUDY_LESSONS.push(
{
  id: 'phys-rc',
  group: 'physique',
  unit: 'physique',
  chapter: 'Dipôle RC',
  subject: 'Physique',
  title: 'Dipôle RC: charging, discharging, time constant',
  purpose: [
    'Study the dipôle RC (a resistor and a capacitor in series) during charging and discharging.',
    'You will set up the differential equation, use the time constant τ = RC, and compute voltage, current, and energy.'
  ],
  steps: [
    {
      h: '1. The capacitor (condensateur) and the dipôle RC',
      p: [
        'A capacitor stores electric charge q. The voltage across it is u_C and its capacitance (capacité) is C, in farads (F). We have q = C·u_C. The current that enters the positive plate is i = dq/dt = C·du_C/dt.',
        'A dipôle RC is a resistor R (in ohms, Ω) in series with a capacitor C. With a DC source of voltage E, Kirchhoff’s voltage law gives E = u_R + u_C, and Ohm’s law gives u_R = R·i.'
      ]
    },
    {
      h: '2. Charging (charge) through the resistor',
      p: [
        'At t = 0, the capacitor is empty: u_C(0) = 0. The switch closes and the source E charges C through R. The differential equation is RC·du_C/dt + u_C = E.',
        'Solution: u_C(t) = E(1 − e^{−t/τ}) and i(t) = (E/R)e^{−t/τ}, where τ = R·C is the time constant (constante de temps), in seconds.',
        'At t = 0: u_C = 0 and i = E/R (maximum current). As t grows, u_C approaches E and i approaches 0. At t = τ: u_C = 0.632E (63% charged) and i = 0.368(E/R). At t = 5τ: u_C ≈ 0.993E, practically fully charged.'
      ]
    },
    {
      h: '3. Discharging (décharge) through the resistor',
      p: [
        'Remove the source and connect the capacitor to the resistor. The capacitor is the source: u_C drives the current. The equation is RC·du_C/dt + u_C = 0.',
        'Solution: u_C(t) = U₀ e^{−t/τ}, where U₀ is the voltage at the start of discharge. The current is i(t) = −(U₀/R)e^{−t/τ}; the minus sign shows it flows in the opposite direction.',
        'At t = τ: u_C = 0.368U₀ (about 37% left). At t = 5τ: u_C ≈ 0.0067U₀, practically zero. The same τ = RC controls both charging and discharging.'
      ]
    },
    {
      h: '4. Energy stored in the capacitor',
      p: [
        'The energy stored in the capacitor when its voltage is u_C is E_e = ½·C·u_C², in joules (J). At full charge u_C = E, so E_e = ½·C·E².',
        'During charging, the source supplies energy; half of it is stored in the capacitor and half is dissipated as heat in the resistor (for an ideal source and capacitor). This is why charging is not 100% efficient in energy terms.'
      ]
    },
    {
      h: '5. Reading a graph and finding τ',
      p: [
        'Charging curve: starts at 0, rises quickly at first, then flattens toward E. Discharging curve: starts at U₀, falls quickly, then flattens toward 0.',
        'To find τ from a graph: find the time when u_C reaches 0.63E (charging) or 0.37U₀ (discharging). Or draw the tangent at t = 0: on the charging curve it meets the asymptote u_C = E at t = τ.',
        'Check units: R in Ω times C in F gives seconds. 1 kΩ × 1 µF = 10³ × 10⁻⁶ s = 10⁻³ s = 1 ms.'
      ]
    }
  ],
  formulas: [
    { expr: 'q = C·u_C; i = C·du_C/dt', legend: 'Capacitor equations. q = charge (C, coulombs); C = capacitance (F, farads); u_C = voltage across the capacitor (V); i = current (A).' },
    { expr: 'RC·du_C/dt + u_C = E', legend: 'Charging differential equation. R = resistance (Ω); C = capacitance (F); E = source voltage (V); u_C = capacitor voltage (V); t = time (s).' },
    { expr: 'u_C(t) = E(1 − e^{−t/τ}); i(t) = (E/R)e^{−t/τ}', legend: 'Charging solution. τ = R·C = time constant (s); at t = 0, u_C = 0 and i = E/R; at t = τ, u_C = 0.632E.' },
    { expr: 'τ = R·C', legend: 'Time constant (constante de temps) of the dipôle RC, in seconds. R in Ω; C in F. Example: 10 kΩ × 10 µF = 0.1 s.' },
    { expr: 'u_C(t) = U₀·e^{−t/τ}', legend: 'Discharging solution. U₀ = voltage at the start of discharge (V); τ = RC (s); at t = τ, u_C = 0.368U₀; at t = 5τ, u_C ≈ 0.0067U₀.' },
    { expr: 'E_e = ½·C·u_C²', legend: 'Energy stored in the capacitor (J). C = capacitance (F); u_C = voltage across the capacitor (V). At full charge, E_e = ½CE².' }
  ],
  example: {
    title: 'Worked example: R = 10 kΩ, C = 10 µF, E = 12 V',
    problem: [
      'A capacitor C = 10 µF charges through R = 10 kΩ from a 12 V source. (a) Find τ. (b) Find u_C and i at t = τ. (c) Find u_C at t = 5τ. (d) Find the energy stored at full charge.'
    ],
    steps: [
      '(a) Convert: R = 10 kΩ = 10 000 Ω, C = 10 µF = 10×10⁻⁶ F. τ = R·C = 10 000 × 10×10⁻⁶ = 0.1 s = 100 ms.',
      '(b) At t = τ = 0.1 s: u_C = E(1 − e⁻¹) = 12 × (1 − 0.368) = 12 × 0.632 = 7.586 V. Current: i = (E/R)e⁻¹ = (12/10 000) × 0.368 = 0.0012 × 0.368 = 0.000441 A = 0.441 mA.',
      '(c) At t = 5τ = 0.5 s: u_C = 12 × (1 − e⁻⁵) = 12 × (1 − 0.00674) = 12 × 0.99326 = 11.919 V. This is 99.3% of 12 V, so the capacitor is practically fully charged.',
      '(d) At full charge, u_C = E = 12 V. E_e = ½ × 10×10⁻⁶ × (12)² = ½ × 10×10⁻⁶ × 144 = 720×10⁻⁶ J = 0.72 mJ.',
      'Check: i(0) = E/R = 12/10 000 = 1.2 mA. The current starts at 1.2 mA and falls to 0.441 mA at t = τ. This matches the graph.'
    ]
  },
  exam: 'What the exam asks: establish the RC differential equation, verify the solution, compute τ = RC, find u_C(t) and i(t), read τ from a graph, and compute the stored energy.',
  quiz: [
    {
      type: 'calc',
      q: 'A dipôle RC has R = 4.7 kΩ and C = 2.2 µF. Find the time constant τ in milliseconds.',
      answer: 10.34,
      unit: 'ms',
      tolerance: 0.2,
      explain: 'Convert to SI units: R = 4.7 kΩ = 4.7×10³ Ω and C = 2.2 µF = 2.2×10⁻⁶ F. τ = R·C = 4.7×10³ × 2.2×10⁻⁶ = 10.34×10⁻³ s = 10.34 ms. Multiply Ω by F to get seconds, then multiply by 1000 to get milliseconds.'
    },
    {
      type: 'mcq',
      q: 'True or false? When a capacitor is fully charged through a resistor from a DC source, the current in the circuit is maximum. Choose the correct reason.',
      options: [
        'False, because at full charge u_C = E, so the voltage across R is E − u_C = 0 and the current is zero; the current is maximum at t = 0 (E/R).',
        'True, because the capacitor stores more charge at the end.',
        'True, because the current increases with time during charging.',
        'False, because the current is always zero in a dipôle RC.'
      ],
      correct: 0,
      explain: 'The current is i = (E − u_C)/R. At t = 0, u_C = 0, so i = E/R (maximum). As the capacitor charges, u_C rises and E − u_C falls, so the current decreases. At full charge u_C = E, giving i = 0. The charge is maximum at the end, but the current is zero.'
    },
    {
      type: 'mcq',
      q: 'Why does the charging current decrease as the capacitor charges?',
      options: [
        'Because u_C increases, so the voltage across the resistor E − u_C decreases, and i = (E − u_C)/R decreases.',
        'Because the capacitance C decreases with time.',
        'Because the source voltage E decreases with time.',
        'Because the resistance R increases as it gets warm.'
      ],
      correct: 0,
      explain: 'The source voltage E is constant and equals u_R + u_C. The resistor voltage is u_R = E − u_C. As charge builds up, u_C rises toward E, so u_R decreases. Ohm’s law i = u_R/R gives a smaller current. At t = 0, u_C = 0 and the current is largest, E/R. This is why the charging curve of u_C bends and flattens.'
    }
  ],
  cards: [
    { q: 'Give the capacitor relation between charge, voltage, and current.', a: 'q = C·u_C and i = dq/dt = C·du_C/dt. q in coulombs (C), C in farads (F), u_C in volts (V), i in amperes (A).' },
    { q: 'Give the charging equations of a dipôle RC and the value at t = τ.', a: 'u_C(t) = E(1 − e^{−t/τ}); i(t) = (E/R)e^{−t/τ}; τ = RC. At t = τ: u_C = 0.632E; at t = 5τ: about 0.993E. At t = 0: i = E/R.' },
    { q: 'Give the discharging equation and the value at t = τ.', a: 'u_C(t) = U₀ e^{−t/τ}; i(t) = −(U₀/R)e^{−t/τ}; τ = RC. At t = τ: u_C = 0.368U₀; at t = 5τ: about 0.0067U₀.' },
    { q: 'Give the energy stored in a capacitor and a numerical check.', a: 'E_e = ½C u_C². For C = 10 µF at u_C = 12 V: E_e = ½ × 10×10⁻⁶ × 144 = 0.72 mJ. At full charge from E, E_e = ½CE².' },
    { q: 'For R = 10 kΩ, C = 10 µF, E = 12 V, find τ and u_C at t = τ.', a: 'τ = RC = 10 000 × 10×10⁻⁶ = 0.1 s = 100 ms. u_C(τ) = 12(1 − e⁻¹) = 7.586 V; i(τ) = 1.2 mA × 0.368 = 0.441 mA.' }
  ]
},
{
  id: 'phys-rl',
  group: 'physique',
  unit: 'physique',
  chapter: 'Dipôle RL',
  subject: 'Physique',
  title: 'Dipôle RL: current build-up and cut-off',
  purpose: [
    'Study the dipôle RL: a resistor R and a coil (bobine) of inductance L in series.',
    'You will find the time constant τ = L/R, the current during build-up and cut-off, and the magnetic energy.'
  ],
  steps: [
    {
      h: '1. The coil (bobine) and its inductance',
      p: [
        'A coil opposes any change of current through it. Its voltage is u_L = L·di/dt, where L is the inductance (inductance), in henries (H). For a constant current (DC), di/dt = 0, so an ideal coil behaves like a wire.',
        'A real coil has a small resistance r; in the exercises, R is the total resistance of the circuit (resistor plus coil if asked). The dipôle RL is R and L in series with a source E.'
      ]
    },
    {
      h: '2. Build-up of current (établissement du courant)',
      p: [
        'At t = 0 the switch closes, and the coil opposes the sudden rise: i(0) = 0. Kirchhoff’s law gives E = u_R + u_L = R·i + L·di/dt, so L·di/dt + R·i = E.',
        'Solution: i(t) = (E/R)(1 − e^{−t/τ}), with τ = L/R. The coil voltage is u_L = E·e^{−t/τ}. The steady current is I∞ = E/R.',
        'At t = τ: i = 0.632 I∞ and u_L = 0.368E. At t = 5τ: i ≈ 0.993 I∞, practically steady. The current takes time to rise; it never jumps instantly.'
      ]
    },
    {
      h: '3. Cut-off of current (rupture du courant)',
      p: [
        'When the source is removed and the coil is connected to a resistor R, the coil keeps the current flowing. The circuit equation is L·di/dt + R·i = 0.',
        'Solution: i(t) = I₀·e^{−t/τ}, where I₀ is the current just before opening and τ = L/R. The voltage across the coil is u_L = −R·i = −R·I₀ e^{−t/τ}.',
        'The induced voltage can be large if the current falls very fast (small τ or abrupt opening). A freewheel diode (diode de roue libre) across the coil gives the current a path and protects the switch.'
      ]
    },
    {
      h: '4. Magnetic energy (énergie magnétique)',
      p: [
        'A coil carrying current I stores magnetic energy E_m = ½·L·i², in joules (J). At steady current I∞ = E/R, E_m = ½·L·(E/R)².',
        'When the current is cut off, this energy is dissipated as heat in the resistance (and in the spark or diode). The coil releases the energy slowly through the resistor, which is why the current decays exponentially.'
      ]
    },
    {
      h: '5. Reading the curve and checking τ',
      p: [
        'Build-up: starts at 0, rises fast, flattens at I∞ = E/R. The tangent at t = 0 meets the horizontal asymptote I∞ at t = τ. Or read the time when i = 0.63I∞.',
        'Cut-off: starts at I₀, falls toward 0. At t = τ, i = 0.37I₀. Unit check: L in H, R in Ω gives L/R in seconds. Example: 0.5 H / 20 Ω = 0.025 s = 25 ms.'
      ]
    }
  ],
  formulas: [
    { expr: 'u_L = L·di/dt', legend: 'Voltage across an ideal coil (bobine). L = inductance (H, henries); i = current (A); t = time (s); di/dt = rate of change of current (A/s).' },
    { expr: 'L·di/dt + R·i = E', legend: 'Build-up differential equation of the dipôle RL. R = total resistance (Ω); L = inductance (H); E = source voltage (V); i = current (A).' },
    { expr: 'i(t) = (E/R)(1 − e^{−t/τ})', legend: 'Current build-up. I∞ = E/R = steady current (A); τ = L/R = time constant (s). At t = τ, i = 0.632 I∞.' },
    { expr: 'τ = L/R', legend: 'Time constant (constante de temps) of the dipôle RL, in seconds. L in henries (H); R in ohms (Ω). Example: L = 0.5 H, R = 20 Ω gives τ = 0.025 s.' },
    { expr: 'i(t) = I₀·e^{−t/τ}', legend: 'Current cut-off (rupture). I₀ = current at the start of cut-off (A); τ = L/R (s). At t = τ, i = 0.368 I₀.' },
    { expr: 'E_m = ½·L·i²', legend: 'Magnetic energy stored in the coil (J). L = inductance (H); i = current (A). At steady current, E_m = ½L(E/R)².' }
  ],
  example: {
    title: 'Worked example: R = 20 Ω, L = 0.5 H, E = 10 V',
    problem: [
      'A dipôle RL has R = 20 Ω, L = 0.5 H and is connected to a 10 V source. (a) Find τ and the steady current I∞. (b) Find i and u_L at t = τ. (c) Find the magnetic energy at steady current.'
    ],
    steps: [
      '(a) τ = L/R = 0.5/20 = 0.025 s = 25 ms. Steady current: I∞ = E/R = 10/20 = 0.5 A.',
      '(b) At t = τ = 0.025 s: i = I∞(1 − e⁻¹) = 0.5 × (1 − 0.368) = 0.5 × 0.632 = 0.316 A. Coil voltage: u_L = E e^{−t/τ} = 10 × e⁻¹ = 10 × 0.368 = 3.68 V.',
      '(c) At steady current i = I∞ = 0.5 A: E_m = ½ × 0.5 × (0.5)² = ½ × 0.5 × 0.25 = 0.0625 J = 62.5 mJ.',
      'Check at t = 0: i = 0 so u_R = 0 and u_L = E = 10 V. At t = 5τ = 0.125 s: i = 0.5(1 − e⁻⁵) = 0.5 × 0.9933 = 0.497 A, almost 0.5 A. Good.'
    ]
  },
  exam: 'What the exam asks: establish the RL differential equation, compute τ = L/R and I∞ = E/R, find i(t) and u_L(t), read τ from a curve, compute magnetic energy, and explain the role of a freewheel diode.',
  quiz: [
    {
      type: 'calc',
      q: 'A dipôle RL has L = 0.2 H, R = 40 Ω, and is connected to a DC source E = 12 V. Find the steady current I∞ in amperes.',
      answer: 0.3,
      unit: 'A',
      tolerance: 0.01,
      explain: 'After a long time the current is steady: di/dt = 0, so the coil voltage u_L = L di/dt is 0. All the source voltage is across R: E = R·I∞. Therefore I∞ = E/R = 12/40 = 0.3 A. The time constant is τ = L/R = 0.2/40 = 0.005 s = 5 ms; it controls how fast the current reaches 0.3 A.'
    },
    {
      type: 'mcq',
      q: 'True or false? At the instant the switch is closed in an RL circuit, the current jumps at once to E/R. Choose the correct reason.',
      options: [
        'False, because the coil opposes the change of current: i(0) = 0, then i rises exponentially with τ = L/R toward E/R.',
        'True, because a coil has no resistance.',
        'True, because the current is always E/R from t = 0.',
        'False, because the current stays 0 for ever in a dipôle RL.'
      ],
      correct: 0,
      explain: 'Before closing, i = 0. The coil voltage is u_L = L di/dt. A sudden jump in current would make di/dt infinite and require an infinite voltage, which is impossible. So i(0) = 0 and the current rises smoothly: i(t) = (E/R)(1 − e^{−t/τ}). At t = τ it is at 63% of E/R, and only after about 5τ is it practically steady.'
    },
    {
      type: 'mcq',
      q: 'Why is a freewheel diode (diode de roue libre) placed across a coil in a circuit with a switch?',
      options: [
        'Because when the switch opens, the coil keeps the current flowing; the diode gives it a path and avoids a very high induced voltage u_L = L di/dt that could destroy the switch.',
        'Because the diode increases the inductance of the coil.',
        'Because the diode makes the current rise instantly when the switch closes.',
        'Because the diode stores magnetic energy inside the coil.'
      ],
      correct: 0,
      explain: 'When the switch opens quickly, the current through the coil tries to drop to zero in a very short time. Then di/dt is large and negative, so u_L = L di/dt is large and can create a spark or damage the switch. A freewheel diode placed across the coil (in reverse bias during normal operation) becomes conducting when the polarity reverses. It lets the current decay slowly through the coil resistance and the diode, protecting the circuit. The magnetic energy is then dissipated as heat.'
    }
  ],
  cards: [
    { q: 'Give the coil voltage relation and the RL build-up differential equation.', a: 'u_L = L di/dt. Build-up: L di/dt + R i = E, where L = inductance (H), R = total resistance (Ω), E = source voltage (V), i = current (A).' },
    { q: 'Give the build-up current and τ for a dipôle RL.', a: 'i(t) = (E/R)(1 − e^{−t/τ}); τ = L/R; steady current I∞ = E/R. At t = τ, i = 0.632I∞; at t = 5τ, about 0.993I∞. The current starts at 0.' },
    { q: 'Give the cut-off current and the coil voltage during cut-off.', a: 'i(t) = I₀ e^{−t/τ}; u_L = −R i = −R I₀ e^{−t/τ}; τ = L/R. At t = τ, i = 0.368I₀. I₀ is the current at the start of cut-off.' },
    { q: 'Give the magnetic energy stored in a coil, with the example values.', a: 'E_m = ½L i². For L = 0.5 H and i = 0.5 A: E_m = ½ × 0.5 × 0.25 = 0.0625 J = 62.5 mJ.' },
    { q: 'Why is a freewheel diode used with a coil?', a: 'When the switch opens, the coil keeps the current flowing. The diode gives the current a path and limits the induced voltage u_L = L di/dt, which could destroy the switch. It also lets the magnetic energy dissipate safely.' }
  ]
}
);
window.STUDY_LESSONS = window.STUDY_LESSONS || [];
window.STUDY_LESSONS.push(
{
  id: 'phys-rlc',
  group: 'physique',
  unit: 'physique',
  chapter: 'Dipôle RLC',
  subject: 'Physique',
  title: 'Dipôle RLC: free oscillations and resonance',
  purpose: [
    'Study the dipôle RLC: a capacitor C, a coil L, and a resistor R in a circuit.',
    'You will find the proper period (période propre) T₀ = 2π√(LC), the energy exchange, the damping (amortissement), and resonance.'
  ],
  steps: [
    {
      h: '1. Free oscillations in the ideal LC circuit (oscillations libres)',
      p: [
        'Charge the capacitor with a source, then connect it to a coil (bobine) alone: this is an LC circuit. The capacitor discharges into the coil, the coil charges the capacitor in the opposite direction, and the process repeats. This is a free oscillation (oscillation libre).',
        'The differential equation is L·d²q/dt² + q/C = 0, or with u_C = q/C: d²u_C/dt² + u_C/(LC) = 0. This has the form y″ + ω₀² y = 0 with ω₀ = 1/√(LC).',
        'The proper angular frequency is ω₀ = 1/√(LC) (rad/s), the proper period (période propre) is T₀ = 2π√(LC), and the proper frequency is f₀ = 1/T₀ = 1/(2π√(LC)).'
      ]
    },
    {
      h: '2. Energy exchange in the ideal circuit',
      p: [
        'Total energy E = E_e + E_m = ½·C·u_C² + ½·L·i². In an ideal LC circuit, energy is conserved: it passes from the capacitor (electric) to the coil (magnetic) and back.',
        'At the moment u_C is maximum (U_m), i = 0 and E = ½C U_m². When u_C = 0, the current is maximum (I_m) and E = ½L I_m². So ½C U_m² = ½L I_m².'
      ]
    },
    {
      h: '3. Real circuit: damping (amortissement)',
      p: [
        'Every real coil has resistance, so some energy is dissipated as heat. The oscillations are damped (amorties): the amplitude decreases with time.',
        'With a small resistance, the period is close to T₀. With a large resistance, the discharge is not oscillating (régime apériodique): u_C falls back to 0 without going negative.',
        'There are two main regimes: pseudo-periodic (damped oscillations) and aperiodic (no oscillation). Between them is the critical damping case.'
      ]
    },
    {
      h: '4. Forced oscillations and resonance (résonance)',
      p: [
        'When a source with a sinusoidal voltage of frequency f drives a series RLC circuit, the circuit oscillates at frequency f (forced oscillations, oscillations forcées).',
        'Resonance occurs when f = f₀, the proper frequency of the circuit. For a series RLC, the impedance is minimum at resonance and equals R, so the current amplitude is maximum: I_max = U/R.',
        'In an RLC parallel circuit, the voltage is maximum at resonance. The sharpness of the resonance depends on R: a smaller R gives a sharper and higher peak.'
      ]
    },
    {
      h: '5. Method for an RLC exercise',
      p: [
        'Step 1: compute T₀ = 2π√(LC) with L in H and C in F. Check units: L×C in s². Step 2: compute f₀ = 1/T₀ in Hz. Step 3: for energy, use ½CU_m² or ½LI_m². Step 4: at resonance in series RLC, set f = f₀ and use I = U/R. Step 5: if asked about damping, say that R dissipates energy and lowers the amplitude.'
      ]
    }
  ],
  formulas: [
    { expr: 'T₀ = 2π·√(L·C)', legend: 'Proper period (période propre) of an LC or RLC circuit, in seconds. L = inductance (H); C = capacitance (F). T₀ is the period of free oscillations with no resistance.' },
    { expr: 'f₀ = 1/T₀ = 1/(2π·√(L·C))', legend: 'Proper frequency (fréquence propre), in hertz (Hz). T₀ = proper period (s); L in H; C in F. Resonance occurs when the driving frequency f = f₀.' },
    { expr: 'E = ½·C·u_C² + ½·L·i²', legend: 'Total energy of the RLC circuit (J). C = capacitance (F); u_C = capacitor voltage (V); L = inductance (H); i = current (A). Conserved in the ideal LC case.' },
    { expr: '½·C·U_m² = ½·L·I_m²', legend: 'In the ideal LC circuit, the maximum electric energy (when u_C = U_m, i = 0) equals the maximum magnetic energy (when i = I_m, u_C = 0). U_m in V; I_m in A.' },
    { expr: 'I = U/R at resonance', legend: 'Series RLC driven at f = f₀. U = RMS or amplitude of the source voltage (V); R = resistance (Ω); I = current amplitude (A). At resonance, the coil and capacitor effects cancel.' },
    { expr: 'ω₀ = 1/√(L·C)', legend: 'Proper angular frequency (rad/s). L = inductance (H); C = capacitance (F). T₀ = 2π/ω₀.' }
  ],
  example: {
    title: 'Worked example: L = 0.1 H, C = 10 µF',
    problem: [
      'A circuit has a coil L = 0.1 H and a capacitor C = 10 µF. (a) Find the proper period T₀ and proper frequency f₀. (b) The capacitor is charged to U_m = 10 V. Find the energy in the circuit. (c) The circuit is connected to a 10 V source in series with R = 10 Ω at resonance. Find the current.'
    ],
    steps: [
      '(a) L·C = 0.1 × 10×10⁻⁶ = 1×10⁻⁶ s². √(LC) = √(1×10⁻⁶) = 1×10⁻³ s. T₀ = 2π × 1×10⁻³ = 6.283×10⁻³ s = 6.283 ms. f₀ = 1/T₀ = 1/(6.283×10⁻³) = 159.15 Hz.',
      '(b) At U_m = 10 V, i = 0, so all the energy is electric: E = ½ × 10×10⁻⁶ × (10)² = ½ × 10×10⁻⁶ × 100 = 5×10⁻⁴ J = 0.5 mJ.',
      '(c) At resonance f = f₀ = 159.15 Hz, the series RLC behaves like the resistor R alone: I = U/R = 10/10 = 1 A.',
      'Check: T₀ = 6.283 ms, so in one period the capacitor discharges twice (positive and negative). The energy 0.5 mJ goes back and forth between the capacitor and the coil.'
    ]
  },
  exam: 'What the exam asks: compute T₀ and f₀, explain the energy exchange, describe damping, find the current at resonance, and read a resonance curve.',
  quiz: [
    {
      type: 'calc',
      q: 'A circuit has L = 0.1 H and C = 1 µF. Find the proper period T₀ in milliseconds to two decimal places.',
      answer: 1.99,
      unit: 'ms',
      tolerance: 0.03,
      explain: 'Convert C = 1 µF = 1×10⁻⁶ F. L·C = 0.1 × 1×10⁻⁶ = 1×10⁻⁷ s². √(LC) = √(1×10⁻⁷) = 3.162×10⁻⁴ s. T₀ = 2π × 3.162×10⁻⁴ = 1.987×10⁻³ s = 1.987 ms. To two decimals: 1.99 ms. The proper frequency is f₀ = 1/T₀ ≈ 503 Hz.'
    },
    {
      type: 'mcq',
      q: 'True or false? In an ideal LC circuit with no resistance, the total energy is constant while the energy passes between the capacitor and the coil. Choose the correct reason.',
      options: [
        'True, because there is no resistor to dissipate energy, so ½C u_C² + ½L i² stays constant.',
        'False, because the capacitor uses up all its energy and the coil stores nothing.',
        'False, because the total energy is zero when the current is maximum.',
        'True, because the current is constant in time.'
      ],
      correct: 0,
      explain: 'With no resistance there is no Joule heating, so total energy E = ½C u_C² + ½L i² is conserved. When the capacitor is fully charged, i = 0 and E = ½CU_m². When the capacitor is empty, u_C = 0 and all energy is magnetic: E = ½LI_m². Energy oscillates between electric and magnetic forms, but the total stays constant. In a real circuit R > 0, so total energy decreases as heat.'
    },
    {
      type: 'mcq',
      q: 'Why is the current maximum at resonance in a series RLC circuit?',
      options: [
        'Because at f = f₀ the effects of the coil (L) and the capacitor (C) on the impedance cancel, so the impedance is minimum and equals R; I = U/R is maximum.',
        'Because the resistance R becomes zero at resonance.',
        'Because the source voltage becomes infinite at resonance.',
        'Because the capacitor and coil stop working at f = f₀.'
      ],
      correct: 0,
      explain: 'In a series RLC circuit, the voltage across the coil leads the current and the voltage across the capacitor lags it. At the proper frequency f₀ = 1/(2π√(LC)), the effects of L and C on the impedance are equal in size and opposite, so they cancel. The impedance is then minimum and equals R. For a fixed source voltage U, Ohm’s law I = U/Z gives the largest current when Z is smallest: I_max = U/R at f = f₀.'
    }
  ],
  cards: [
    { q: 'Give the proper period and frequency of an LC / RLC circuit.', a: 'T₀ = 2π√(LC); f₀ = 1/T₀ = 1/(2π√(LC)); ω₀ = 1/√(LC). L in H, C in F, T₀ in s, f₀ in Hz. Resonance occurs when the driving frequency f = f₀.' },
    { q: 'Give the total energy of an RLC circuit and the ideal-case equality.', a: 'E = ½C u_C² + ½L i². Ideal LC: E constant, and ½C U_m² = ½L I_m². In a real circuit, R dissipates energy and oscillations are damped.' },
    { q: 'What is resonance in a series RLC circuit?', a: 'At f = f₀, the effects of L and C cancel, the impedance is minimum and equals R, and the current is maximum: I_max = U/R. For example U = 10 V, R = 10 Ω gives I = 1 A.' },
    { q: 'For L = 0.1 H and C = 10 µF, find T₀, f₀, and energy at U_m = 10 V.', a: 'LC = 1×10⁻⁶ s²; T₀ = 2π×10⁻³ = 6.283 ms; f₀ = 159.15 Hz; E = ½ × 10×10⁻⁶ × 100 = 0.5 mJ.' },
    { q: 'What are the two regimes of a real RLC discharge?', a: 'Pseudo-periodic (damped oscillations) when R is small: amplitude falls but it oscillates. Aperiodic when R is large: u_C returns to 0 without oscillating. Resistance dissipates energy as heat.' }
  ]
},
{
  id: 'phys-ondes',
  group: 'physique',
  unit: 'physique',
  chapter: 'Ondes',
  subject: 'Physique',
  title: 'Ondes: mechanical and light waves',
  purpose: [
    'Understand a progressive wave (onde progressive), its speed, period, and wavelength (longueur d’onde).',
    'Use diffraction and interference (interférences) to find a wavelength (longueur d’onde) or a slit width with numbers, including light (ondes lumineuses).'
  ],
  steps: [
    {
      h: '1. Mechanical progressive wave (onde mécanique progressive)',
      p: [
        'A wave is a disturbance that travels through a medium without transporting matter. A progressive wave travels from one point to another. A transverse wave (onde transversale) oscillates perpendicular to the direction of travel (a rope); a longitudinal wave (onde longitudinale) oscillates along the direction of travel (sound in air).',
        'The wave speed (célérité) is v = d/Δt, where d is the distance travelled in time Δt. Example: sound in air at room temperature travels about 340 m/s; in water about 1500 m/s. The speed depends on the medium, not on the frequency.'
      ]
    },
    {
      h: '2. Periodic wave: period, frequency, wavelength',
      p: [
        'A periodic wave repeats. The period (période) T is the duration of one cycle (in s); the frequency (fréquence) is f = 1/T (in Hz). The wavelength (longueur d’onde) λ is the distance between two consecutive points in phase (two crests), in metres.',
        'In one period the wave travels one wavelength: λ = v·T = v/f. Equivalently v = λ·f = λ/T. Example: a source at f = 680 Hz in air with v = 340 m/s gives λ = 340/680 = 0.5 m and T = 1/680 = 0.00147 s = 1.47 ms.',
        'Two points separated by a distance that is a whole number of wavelengths (d = kλ) are in phase (en phase). If d = (k + ½)λ, they are in opposite phase (en opposition de phase).'
      ]
    },
    {
      h: '3. Diffraction (diffraction)',
      p: [
        'When a wave passes through an opening or past an obstacle with size a comparable to its wavelength (a ≈ λ), it spreads out: this is diffraction. Diffraction is more pronounced when a is small compared with λ; if a ≫ λ, the wave goes almost straight.',
        'For a slit of width a and light of wavelength λ, the angular half-width (écart angulaire) of the central bright spot is θ ≈ λ/a (θ in radians, small angle). The angular width of the central spot is 2θ.',
        'Example: λ = 600 nm = 600×10⁻⁹ m and a = 0.10 mm = 0.10×10⁻³ m. θ = 600×10⁻⁹ / 0.10×10⁻³ = 6.0×10⁻³ rad. In degrees: θ = 6.0×10⁻³ × 180/π ≈ 0.344°.'
      ]
    },
    {
      h: '4. Interference (interférences) with two slits (fentes de Young)',
      p: [
        'Two coherent sources (same frequency and constant phase difference) produce interference: at some points waves add (constructive, franges brillantes), at others they cancel (destructive, franges sombres).',
        'With two slits separated by a at distance D from the screen (D ≫ a), the distance between two consecutive bright fringes (interfrange) is i = λ·D/a.',
        'Example: λ = 600 nm, D = 2.0 m, a = 0.50 mm = 0.50×10⁻³ m. i = (600×10⁻⁹ × 2.0)/(0.50×10⁻³) = 1.2×10⁻⁶ / 0.5×10⁻³ = 2.4×10⁻³ m = 2.4 mm. So bright fringes are 2.4 mm apart.'
      ]
    },
    {
      h: '5. Light waves (ondes lumineuses)',
      p: [
        'Light is an electromagnetic wave; for example visible light has wavelengths from about 400 nm (violet) to 700 nm (red). In vacuum (and in air, to a good approximation), light travels at c = 3.00×10⁸ m/s.',
        'Light shows diffraction and interference, which proves its wave nature. A laser gives a coherent beam, so it is used for Young’s interference experiment and diffraction through a slit.',
        'A spectrum (spectre) can be obtained by spreading light with a prism or a diffraction grating (réseau). The wavelength determines the color.'
      ]
    }
  ],
  formulas: [
    { expr: 'v = d/Δt', legend: 'Wave speed (célérité). d = distance travelled (m); Δt = time (s); v in m/s. The speed depends on the medium.' },
    { expr: 'f = 1/T; λ = v·T = v/f', legend: 'Periodic wave. T = period (s); f = frequency (Hz); λ = wavelength (m); v = speed (m/s). Two points separated by kλ are in phase; by (k + ½)λ, in opposite phase.' },
    { expr: 'θ ≈ λ/a', legend: 'Diffraction by a slit: angular half-width of the central spot, in radians. λ = wavelength (m); a = slit width (m). Valid for small angles; the full width is 2θ.' },
    { expr: 'i = λ·D/a', legend: 'Young’s two-slit interference: fringe spacing (interfrange) i, in metres. λ = light wavelength (m); D = distance from slits to screen (m); a = distance between the two slits (m).' },
    { expr: 'c = 3.00×10⁸ m/s', legend: 'Speed of light in vacuum and approximately in air. c = speed (m/s). For visible light, λ is between about 400 nm and 700 nm.' },
    { expr: '1 nm = 10⁻⁹ m; 180° = π rad', legend: 'Conversions often needed: nanometres to metres for wavelengths; radians to degrees for diffraction angles. 1 rad = 180/π ≈ 57.3°.' }
  ],
  example: {
    title: 'Worked example: sound wavelength and light diffraction',
    problem: [
      '(a) A sound source has frequency f = 680 Hz and v = 340 m/s. Find λ and T. (b) Light of λ = 600 nm passes through a slit a = 0.10 mm. Find θ in radians and degrees. (c) In a Young experiment, λ = 600 nm, D = 2.0 m, a = 0.50 mm. Find i.'
    ],
    steps: [
      '(a) λ = v/f = 340/680 = 0.5 m. T = 1/f = 1/680 = 1.47×10⁻³ s = 1.47 ms. Check: v = λ/T → 0.5/0.00147 ≈ 340 m/s. Good.',
      '(b) Convert: λ = 600 nm = 600×10⁻⁹ m; a = 0.10 mm = 0.10×10⁻³ m. θ = λ/a = (600×10⁻⁹)/(0.10×10⁻³) = 6.0×10⁻³ rad. In degrees: 6.0×10⁻³ × 180/π = 6.0×10⁻³ × 57.3 ≈ 0.344°.',
      '(c) Convert: a = 0.50 mm = 0.50×10⁻³ m; D = 2.0 m. i = λD/a = (600×10⁻⁹ × 2.0)/(0.50×10⁻³) = (1.2×10⁻⁶)/(5.0×10⁻⁴) = 2.4×10⁻³ m = 2.4 mm.',
      'Interpretation: the sound wavelength 0.5 m is large (like a door), so sound diffracts easily around obstacles. The light wavelength 600 nm is tiny, so diffraction is visible only through a very narrow slit (a ≈ 0.1 mm).'
    ]
  },
  exam: 'What the exam asks: compute v, λ, T, or f; identify the nature of a wave; use θ = λ/a for diffraction and i = λD/a for interference; explain why light diffracts only through small openings.',
  quiz: [
    {
      type: 'calc',
      q: 'A periodic wave has frequency f = 250 Hz and wavelength λ = 1.4 m. Find its speed v.',
      answer: 350,
      unit: 'm/s',
      tolerance: 1,
      explain: 'Use v = λ·f. Here λ = 1.4 m and f = 250 Hz = 250 s⁻¹. v = 1.4 × 250 = 350 m/s. Check units: m × s⁻¹ = m/s. This is a typical speed of sound in air.'
    },
    {
      type: 'mcq',
      q: 'True or false? Diffraction of a wave is more noticeable when the slit width a is much larger than the wavelength λ. Choose the correct reason.',
      options: [
        'False, because diffraction is strong when a is comparable to λ or smaller; when a ≫ λ, the wave travels almost straight and θ ≈ λ/a is very small.',
        'True, because a larger slit spreads the wave more.',
        'True, because θ = λ/a increases when a increases.',
        'False, because diffraction never happens for light.'
      ],
      correct: 0,
      explain: 'The angular spread of the central diffraction spot is θ ≈ λ/a. If a is large compared with λ (a ≫ λ), θ is tiny: the wave goes nearly straight through the opening. Diffraction becomes clear when a is close to λ (or smaller), because then θ is large. This is why sound (λ ≈ 0.5 m) diffracts around a doorway, while light (λ ≈ 600 nm) does not spread noticeably through it.'
    },
    {
      type: 'mcq',
      q: 'Why can we see bright and dark fringes in Young’s two-slit experiment?',
      options: [
        'Because at a bright fringe the two waves arrive in phase and add (constructive interference); at a dark fringe they arrive in opposite phase and cancel (destructive interference).',
        'Because one slit is brighter than the other slit.',
        'Because light from the two slits has different colours.',
        'Because the slits absorb all the light between them.'
      ],
      correct: 0,
      explain: 'The two slits act as coherent sources: they emit waves with the same frequency and a constant phase difference. At a point on the screen, the path difference from the two slits decides the result. If the path difference is a whole number of wavelengths (kλ), the waves arrive in phase and add: a bright fringe. If it is a half-integer number [(k + ½)λ], they arrive in opposite phase and cancel: a dark fringe. The spacing of bright fringes is i = λD/a.'
    }
  ],
  cards: [
    { q: 'Give the wave speed and periodic wave formulas.', a: 'v = d/Δt; f = 1/T; λ = vT = v/f. Points separated by kλ are in phase; by (k + ½)λ, in opposite phase. Example: f = 680 Hz, v = 340 m/s → λ = 0.5 m, T = 1.47 ms.' },
    { q: 'Give the diffraction formula and what it means.', a: 'θ ≈ λ/a (radians), angular half-width of the central spot for a slit of width a. Diffraction is strong when a ≈ λ or a < λ; if a ≫ λ, θ is tiny and the wave goes almost straight.' },
    { q: 'Give Young’s interference fringe spacing formula and an example.', a: 'i = λD/a. For λ = 600 nm, D = 2.0 m, a = 0.50 mm: i = (600×10⁻⁹ × 2.0)/(0.50×10⁻³) = 2.4×10⁻³ m = 2.4 mm.' },
    { q: 'What is the speed of light, and what are typical visible wavelengths?', a: 'c = 3.00×10⁸ m/s in vacuum (≈ in air). Visible light: about 400 nm (violet) to 700 nm (red). Light shows diffraction and interference, which proves it is a wave.' },
    { q: 'For light λ = 600 nm through a slit a = 0.10 mm, find θ in rad and in degrees.', a: 'θ = λ/a = 600×10⁻⁹ / 0.10×10⁻³ = 6.0×10⁻³ rad. In degrees: 6.0×10⁻³ × 180/π ≈ 0.344°.' }
  ]
}
);
window.STUDY_LESSONS = window.STUDY_LESSONS || [];
window.STUDY_LESSONS.push(
{
  id: 'phys-nucleaire',
  group: 'physique',
  unit: 'physique',
  chapter: 'Nucléaire',
  subject: 'Physique',
  title: 'Nucléaire: radioactivity and nuclear energy',
  purpose: [
    'Understand radioactivity (radioactivité), isotopes, and nuclear reactions.',
    'Use the decay law (loi de décroissance), half-life (demi-vie), and binding energy (énergie de liaison) with real numbers.'
  ],
  steps: [
    {
      h: '1. The nucleus (noyau), isotopes, and notation',
      p: [
        'The nucleus contains Z protons and N neutrons, with A = Z + N the mass number (nombre de masse). Notation: A Z X, where X is the chemical symbol. For example, carbon-14 is 14 6 C: Z = 6 protons, N = 8 neutrons.',
        'Isotopes (isotopes) are nuclei of the same element (same Z) with different numbers of neutrons (different A). Example: carbon-12 (6 protons, 6 neutrons) and carbon-14 (6 protons, 8 neutrons).',
        'A nucleon (nucléon) is a proton or a neutron. The strong nuclear force holds nucleons together; it is short-range and overcomes the electric repulsion between protons.'
      ]
    },
    {
      h: '2. Radioactivity (radioactivité): alpha, beta, gamma',
      p: [
        'An unstable nucleus decays spontaneously, emitting radiation. The three main types: alpha (α): emission of a helium nucleus 4 2 He; beta minus (β⁻): emission of an electron 0 −1 e (a neutron becomes a proton); beta plus (β⁺): emission of a positron 0 +1 e (a proton becomes a neutron); gamma (γ): emission of a high-energy photon.',
        'Decay laws (conservation of A and Z, Loi de Soddy): alpha: A Z X → A−4 Z−2 Y + 4 2 He. Beta minus: A Z X → A Z+1 Y + 0 −1 e. Beta plus: A Z X → A Z−1 Y + 0 +1 e. Gamma: A Z X* → A Z X + γ (the nucleus loses energy, A and Z do not change).',
        'Example: carbon-14 beta decay: 14 6 C → 14 7 N + 0 −1 e. Check: A: 14 = 14 + 0; Z: 6 = 7 + (−1). Good.'
      ]
    },
    {
      h: '3. Decay law (loi de décroissance) and half-life (demi-vie)',
      p: [
        'The number of remaining nuclei follows N(t) = N₀·e^{−λt}, where λ is the decay constant (constante radioactive), in s⁻¹ (or h⁻¹, y⁻¹). Activity A(t) = λN(t) = A₀ e^{−λt}, in becquerels (Bq): 1 Bq = 1 decay per second.',
        'Half-life (demi-vie) t₁/₂ is the time for half of the nuclei to decay: N(t₁/₂) = N₀/2. This gives t₁/₂ = ln 2/λ, so λ = ln 2/t₁/₂.',
        'After n half-lives, the remaining fraction is (1/2)ⁿ and the activity is A₀/2ⁿ. Example: carbon-14 has t₁/₂ = 5730 years, so λ = ln 2/5730 = 1.21×10⁻⁴ y⁻¹. After 3 half-lives (17 190 years), 1/8 = 12.5% remains.'
      ]
    },
    {
      h: '4. Binding energy (énergie de liaison) and mass defect',
      p: [
        'The mass of a nucleus is less than the total mass of its separate protons and neutrons. The difference is the mass defect (défaut de masse): Δm = [Z·m_p + (A − Z)·m_n] − m_noyau.',
        'The binding energy is E_l = Δm·c², the energy needed to separate all nucleons. Using atomic mass units: 1 u = 1.66054×10⁻²⁷ kg and 1 u·c² = 931.5 MeV. So E_l (MeV) = Δm (u) × 931.5.',
        'More useful is the binding energy per nucleon (énergie de liaison par nucléon): E_l/A. A higher value means a more stable nucleus. Example: helium-4, 4 2 He, with m_p = 1.00728 u, m_n = 1.00867 u, m_noyau = 4.00151 u: Δm = 2×1.00728 + 2×1.00867 − 4.00151 = 0.03039 u. E_l = 0.03039 × 931.5 = 28.31 MeV. Per nucleon: 28.31/4 = 7.08 MeV/nucleon.'
      ]
    },
    {
      h: '5. Nuclear reactions: fission, fusion, and controlling them',
      p: [
        'Fission (fission): a heavy nucleus (like uranium-235) splits into two lighter nuclei after absorbing a neutron, releasing energy. Example: 235 92 U + 1 0 n → 141 56 Ba + 92 36 Kr + 3 1 0 n + energy. A chain reaction (réaction en chaîne) happens if enough neutrons cause more fissions; control rods absorb neutrons in a reactor.',
        'Fusion (fusion): two light nuclei join to form a heavier one, releasing energy (this happens in the Sun). Example: 2 1 H + 3 1 H → 4 2 He + 1 0 n + energy. Fusion needs very high temperature to overcome electric repulsion.',
        'Both fission and fusion release energy because the products have a higher binding energy per nucleon (are more stable) than the reactants; the mass loss Δm turns into energy by E = Δm·c². This is the origin of nuclear energy.'
      ]
    }
  ],
  formulas: [
    { expr: 'A = Z + N; notation: A Z X', legend: 'Nucleus notation. A = mass number (protons + neutrons); Z = atomic number (protons); N = number of neutrons; X = chemical symbol.' },
    { expr: 'N(t) = N₀·e^{−λt}', legend: 'Decay law (loi de décroissance). N₀ = initial number of nuclei; N(t) = nuclei left at time t; λ = decay constant (constante radioactive), in s⁻¹ if t is in seconds; t = time.' },
    { expr: 'A(t) = λ·N(t) = A₀·e^{−λt}', legend: 'Activity: number of decays per second, in becquerels (Bq). A₀ = initial activity; λ = decay constant; N = number of remaining nuclei.' },
    { expr: 't₁/₂ = ln 2 / λ', legend: 'Half-life (demi-vie): time for half the nuclei to decay, in the same time unit as λ. After n half-lives, fraction left = (1/2)ⁿ.' },
    { expr: 'Δm = [Z·m_p + (A − Z)·m_n] − m_noyau', legend: 'Mass defect (défaut de masse). m_p = proton mass (1.00728 u); m_n = neutron mass (1.00867 u); m_noyau = nucleus mass (u); A = mass number; Z = number of protons.' },
    { expr: 'E_l = Δm·c²; E_l (MeV) = Δm (u) × 931.5', legend: 'Binding energy (énergie de liaison). Δm = mass defect (u); c = speed of light; 1 u·c² = 931.5 MeV. Binding energy per nucleon = E_l/A (in MeV per nucleon).' },
    { expr: 'A Z X → A−4 Z−2 Y + 4 2 He (alpha)', legend: 'Alpha decay. A and Z are conserved: helium-4 nucleus (2 protons, 2 neutrons) is emitted. Beta minus: A Z X → A Z+1 Y + 0 −1 e.' }
  ],
  example: {
    title: 'Worked example: carbon-14 and technetium-99m',
    problem: [
      '(a) Carbon-14 has t₁/₂ = 5730 years. Find λ in y⁻¹. (b) Technetium-99m has t₁/₂ = 6.00 h. A sample has A₀ = 800 MBq. Find λ in h⁻¹ and the activity after 18 h.'
    ],
    steps: [
      '(a) λ = ln 2/t₁/₂ = 0.6931/5730 = 1.21×10⁻⁴ y⁻¹ (per year). Check: after 5730 years, N = N₀e^{−λt} = N₀e^{−ln2} = N₀/2. Good.',
      '(b) λ = ln 2/6.00 = 0.6931/6.00 = 0.1155 h⁻¹. Time t = 18 h is 18/6 = 3 half-lives.',
      'After 3 half-lives, the activity is divided by 2³ = 8: A = 800/8 = 100 MBq. Or with the formula: A = 800×e^{−0.1155×18} = 800×e^{−2.079} = 800×0.125 = 100 MBq. Good.',
      'Check with another time: after 6 h (1 half-life), A = 400 MBq; after 12 h, 200 MBq; after 18 h, 100 MBq. Consistent.'
    ]
  },
  exam: 'What the exam asks: write a nuclear equation with conservation of A and Z, identify alpha, beta, or gamma decay, compute λ, t₁/₂, activity, or a remaining fraction, and compute mass defect, binding energy, and energy per nucleon.',
  quiz: [
    {
      type: 'calc',
      q: 'A radioactive sample has half-life t₁/₂ = 8 days. What fraction of the initial nuclei remains after 24 days? Give a decimal.',
      answer: 0.125,
      unit: '',
      tolerance: 0.01,
      explain: '24 days divided by 8 days gives 3 half-lives. Each half-life leaves half of the nuclei: after 1 half-life 1/2, after 2 half-lives 1/4, after 3 half-lives 1/8 = 0.125. Using λ: λ = ln2/8 = 0.0866 day⁻¹; N/N₀ = e^{−λ×24} = e^{−2.079} = 0.125. So 12.5% remains.'
    },
    {
      type: 'mcq',
      q: 'True or false? After two half-lives, the activity of a sample is one quarter of its initial activity. Choose the correct reason.',
      options: [
        'True, because activity A = λN is proportional to the number of nuclei N, and N is divided by 2 twice (N₀/4), so A = A₀/4.',
        'False, because the activity stays the same while the mass decreases.',
        'False, because after two half-lives the activity is zero.',
        'True, because after two half-lives exactly two nuclei remain.'
      ],
      correct: 0,
      explain: 'Half-life is the time for N to be halved. After one half-life N₁ = N₀/2. After a second half-life N₂ = N₁/2 = N₀/4. Activity A = λN with λ constant, so A₂ = λN₂ = λN₀/4 = A₀/4. The activity never becomes exactly zero in theory; it just keeps getting smaller.'
    },
    {
      type: 'mcq',
      q: 'Why is energy released in a nuclear fission or fusion reaction?',
      options: [
        'Because the total mass of the products is slightly less than the mass of the reactants; this mass defect Δm is converted into energy E = Δm·c², and the products are more stable (more binding energy per nucleon).',
        'Because the number of nucleons disappears during the reaction.',
        'Because electrons are destroyed and turned into heat.',
        'Because the binding energy per nucleon is lower in the products.'
      ],
      correct: 0,
      explain: 'In fission and fusion, the total number of nucleons A is conserved, but the total rest mass decreases slightly. The missing mass Δm is the mass defect, converted to energy by E = Δm c². The products have a higher binding energy per nucleon than the reactants, so they are more tightly bound and more stable. Iron-56 is near the maximum of binding energy per nucleon: fusion of light nuclei and fission of heavy nuclei both move toward it and release energy.'
    }
  ],
  cards: [
    { q: 'What are isotopes, and how is a nucleus written?', a: 'Notation A Z X: A = number of nucleons, Z = number of protons, N = A − Z = number of neutrons. Isotopes: same Z, different A (different number of neutrons). Example: 14 6 C has 6 protons and 8 neutrons.' },
    { q: 'Give the alpha and beta minus decay equations.', a: 'Alpha: A Z X → A−4 Z−2 Y + 4 2 He. Beta minus: A Z X → A Z+1 Y + 0 −1 e. In both, A and Z are conserved. Beta plus: A Z X → A Z−1 Y + 0 +1 e. Gamma: A and Z do not change.' },
    { q: 'Give the decay law, activity, and half-life formulas.', a: 'N(t) = N₀ e^{−λt}; A(t) = λN = A₀ e^{−λt} (becquerels); t₁/₂ = ln2/λ. After n half-lives, fraction left = (1/2)ⁿ. Example: 18 h with t₁/₂ = 6 h is 3 half-lives, so A = A₀/8.' },
    { q: 'Give the mass defect and binding energy formulas.', a: 'Δm = [Z m_p + (A − Z)m_n] − m_noyau; E_l = Δm c²; 1 u·c² = 931.5 MeV. Binding energy per nucleon = E_l/A. Example: He-4 has Δm = 0.03039 u, E_l = 28.31 MeV, 7.08 MeV/nucleon.' },
    { q: 'You have a 800 MBq sample of Tc-99m (t₁/₂ = 6 h). What is its activity after 18 h?', a: '18 h = 3 half-lives. A = 800/2³ = 800/8 = 100 MBq. λ = ln2/6 = 0.1155 h⁻¹.' }
  ]
},
{
  id: 'phys-induction',
  group: 'physique',
  unit: 'physique',
  chapter: 'Électricité et électromagnétisme',
  subject: 'Physique',
  title: 'Electricity and electromagnetism: fields, Laplace, induction',
  purpose: [
    'Learn the electric field (champ électrique) and magnetic field (champ magnétique), the force de Laplace, and electromagnetic induction (induction).',
    'Use Faraday’s law (loi de Faraday) to compute an induced emf (force électromotrice) and a Laplace force.'
  ],
  steps: [
    {
      h: '1. Electric field (champ électrique)',
      p: [
        'A charge Q creates an electric field around it. The force on a charge q placed in a field E is F = q·E. Field lines go away from a positive charge and toward a negative charge. The electric field is in V/m or N/C.',
        'In a uniform field between two parallel plates, E = U/d, where U is the voltage (V) and d the distance between the plates (m). A charge q experiences the constant force F = qE. Example: U = 100 V, d = 5.0 cm = 0.050 m, so E = 100/0.050 = 2000 V/m.'
      ]
    },
    {
      h: '2. Magnetic field (champ magnétique) and the force de Laplace',
      p: [
        'A magnetic field B is created by magnets or currents. Its unit is the tesla (T). Field lines are closed loops; near a straight wire they are circles around the wire.',
        'A straight wire of length ℓ carrying current I in a magnetic field B experiences the Laplace force (force de Laplace): F = B·I·ℓ·sin θ, where θ is the angle between the wire and the field. If the wire is perpendicular to B, sin θ = 1 and F = B·I·ℓ.',
        'Example: B = 0.50 T, I = 4.0 A, ℓ = 0.20 m, perpendicular: F = 0.50 × 4.0 × 0.20 = 0.40 N. The direction is given by the right-hand rule (règle des trois doigts).'
      ]
    },
    {
      h: '3. Magnetic flux (flux magnétique) and Faraday’s law (loi de Faraday)',
      p: [
        'The magnetic flux through a surface of area S is Φ = B·S·cos θ, where θ is the angle between B and the normal to the surface. Unit: weber (Wb), 1 Wb = 1 T·m². If B is perpendicular to the surface, Φ = B·S.',
        'Faraday’s law: any change of flux through a circuit induces an electromotive force (force électromotrice, f.é.m.) e = −N·dΦ/dt, where N is the number of turns in the coil. The minus sign expresses Lenz’s law (loi de Lenz): the induced current opposes the change of flux that created it.',
        'For a coil of N turns and area S where B changes from B₁ to B₂ in time Δt: e = −N·S·(B₂ − B₁)/Δt (for B perpendicular to the coil). Example: N = 100, S = 0.010 m², B goes from 0 to 0.50 T in 0.10 s: e = 100 × 0.010 × 0.50/0.10 = 5.0 V.'
      ]
    },
    {
      h: '4. A rod moving on rails (tige sur rails): induction and Laplace together',
      p: [
        'A metal rod of length L moves with speed v on two parallel rails in a magnetic field B perpendicular to the plane. The area of the circuit changes, so the flux changes, and an emf appears: e = B·L·v.',
        'If the circuit has resistance R, the induced current is I = e/R = B·L·v/R. The current in the rod produces a Laplace force F = B·I·L that opposes the motion (Lenz’s law).',
        'Example: B = 0.50 T, L = 0.20 m, v = 3.0 m/s: e = 0.50 × 0.20 × 3.0 = 0.30 V. With R = 2.0 Ω: I = 0.30/2.0 = 0.15 A. Laplace force: F = 0.50 × 0.15 × 0.20 = 0.015 N, opposite to v.'
      ]
    },
    {
      h: '5. Energy and method',
      p: [
        'Induction converts mechanical energy into electrical energy (generator, dynamo). The mechanical work done against the Laplace force equals the electrical energy produced (energy conservation). That is why the induced force always opposes the motion.',
        'Method: for a Laplace force, use F = B I ℓ sin θ (perpendicular case: F = B I ℓ). For an emf, compute the flux change ΔΦ per turn and divide by Δt, then multiply by N. For a moving rod, use e = BLv. Then Ohm’s law I = e/R and F = BIL for the opposing force.'
      ]
    }
  ],
  formulas: [
    { expr: 'F = q·E; E = U/d', legend: 'Electric force on charge q (coulombs, C) in an electric field E (V/m). In a uniform field between plates, U = voltage (V) and d = plate separation (m).' },
    { expr: 'F = B·I·ℓ·sin θ', legend: 'Force de Laplace on a straight wire. B = magnetic field (T, tesla); I = current (A); ℓ = length of wire in the field (m); θ = angle between wire and field. If perpendicular, F = B·I·ℓ (newtons, N).' },
    { expr: 'Φ = B·S·cos θ', legend: 'Magnetic flux (flux magnétique), in webers (Wb). B = magnetic field (T); S = area of the surface (m²); θ = angle between B and the normal to the surface. If B is perpendicular to the surface, Φ = B·S.' },
    { expr: 'e = −N·dΦ/dt', legend: 'Faraday’s law (loi de Faraday): induced emf (f.é.m.), in volts (V). N = number of turns; Φ = magnetic flux per turn (Wb); t = time (s). The minus sign is Lenz’s law: induction opposes the change of flux.' },
    { expr: 'e = B·L·v', legend: 'Emf induced in a rod of length L moving with speed v perpendicular to a magnetic field B. B in T; L in m; v in m/s; e in V. Then I = e/R and the Laplace force is F = B·I·L, opposite to v.' },
    { expr: 'e = N·S·(B₂ − B₁)/Δt', legend: 'Average emf in a coil of N turns and area S when the field perpendicular to it changes from B₁ to B₂ in time Δt. Magnitude only; use Lenz’s law for the direction.' }
  ],
  example: {
    title: 'Worked example: moving rod and changing flux',
    problem: [
      '(a) A rod L = 0.20 m moves at v = 3.0 m/s on rails in B = 0.50 T, perpendicular to the plane. The circuit resistance is R = 2.0 Ω. Find e, I, and the Laplace force. (b) A coil of N = 100 turns and area 0.010 m² is in a perpendicular field that rises from 0 to 0.50 T in 0.10 s. Find the average emf.'
    ],
    steps: [
      '(a) Emf: e = B·L·v = 0.50 × 0.20 × 3.0 = 0.30 V. Current: I = e/R = 0.30/2.0 = 0.15 A.',
      'Laplace force on the rod: F = B·I·L = 0.50 × 0.15 × 0.20 = 0.015 N. By Lenz’s law it acts opposite to the velocity v; an outside agent must pull the rod to keep it moving.',
      '(b) Flux per turn at the start: Φ₁ = 0. At the end: Φ₂ = B·S = 0.50 × 0.010 = 0.0050 Wb. Change per turn: ΔΦ = 0.0050 Wb in Δt = 0.10 s.',
      'Average emf: e = N·ΔΦ/Δt = 100 × 0.0050/0.10 = 0.50/0.10 = 5.0 V.',
      'Energy check (a): electrical power = e·I = 0.30 × 0.15 = 0.045 W. Mechanical power against Laplace force = F·v = 0.015 × 3.0 = 0.045 W. Equal, as energy conservation requires.'
    ]
  },
  exam: 'What the exam asks: compute an electric or magnetic field, a Laplace force, a magnetic flux, an induced emf with Faraday’s law, the current in a moving rod, and explain Lenz’s law with energy conservation.',
  quiz: [
    {
      type: 'calc',
      q: 'A straight wire of length ℓ = 0.50 m carries a current I = 4.0 A perpendicular to a magnetic field B = 0.20 T. Find the Laplace force F in newtons.',
      answer: 0.4,
      unit: 'N',
      tolerance: 0.01,
      explain: 'The wire is perpendicular to the field, so sin θ = 1. F = B·I·ℓ = 0.20 × 4.0 × 0.50 = 0.40 N. Check units: T × A × m = N. If the wire were parallel to the field, sin θ = 0 and F = 0.'
    },
    {
      type: 'mcq',
      q: 'True or false? A coil at rest in a constant uniform magnetic field has no induced emf. Choose the correct reason.',
      options: [
        'True, because the flux Φ = B·S·cos θ does not change with time, so dΦ/dt = 0 and e = −N dΦ/dt = 0.',
        'False, because a constant field always induces an emf.',
        'False, because the coil has N turns, so e = N·B is never zero.',
        'True, because a magnetic field cannot pass through a coil.'
      ],
      correct: 0,
      explain: 'Faraday’s law says the induced emf depends on the rate of change of flux: e = −N dΦ/dt. If the coil is at rest and B is constant, B, S, and θ stay fixed, so Φ = B S cos θ is constant. Then dΦ/dt = 0 and e = 0. To induce an emf, something must change: the field B, the area S of the circuit, or the orientation θ. That is why a rod must move or the field must vary.'
    },
    {
      type: 'mcq',
      q: 'Why does an external force have to pull a rod moving on rails in a magnetic field?',
      options: [
        'Because the induced current creates a Laplace force that opposes the motion (Lenz’s law); the work done against it is converted into electrical energy.',
        'Because the rod becomes magnetic and sticks to the rails.',
        'Because the induced current pushes the rod forward, so a brake is needed.',
        'Because gravity always pulls the rod backward.'
      ],
      correct: 0,
      explain: 'When the rod moves, the flux through the circuit changes, so an emf e = BLv appears and drives an induced current I = e/R. This current in the magnetic field produces a Laplace force F = BIL. By Lenz’s law, this force is opposite to the velocity: it slows the rod. To keep the rod moving at constant speed, an external force must balance it. The mechanical power Fv equals the electrical power eI; mechanical energy is converted into electrical energy (and heat in R if there is resistance).'
    }
  ],
  cards: [
    { q: 'Give the electric force formula and the uniform-field relation.', a: 'F = qE (force in N, q in C, E in V/m). Between parallel plates: E = U/d, U = voltage (V), d = separation (m). Example U = 100 V, d = 0.050 m → E = 2000 V/m.' },
    { q: 'Give the force de Laplace formula.', a: 'F = B·I·ℓ·sin θ. B in T; I in A; ℓ in m (length in the field); θ = angle between wire and field. If perpendicular: F = B·I·ℓ. Example: 0.50 T × 4.0 A × 0.20 m = 0.40 N.' },
    { q: 'Give the magnetic flux and Faraday’s law.', a: 'Φ = B·S·cos θ (webers, Wb). e = −N dΦ/dt, where N = number of turns, t = time, e in volts. The minus sign is Lenz’s law: the induced current opposes the flux change.' },
    { q: 'Give the moving-rod formulas and an example.', a: 'e = B·L·v; I = e/R; F = B·I·L (opposes v). For B = 0.50 T, L = 0.20 m, v = 3.0 m/s: e = 0.30 V. With R = 2.0 Ω: I = 0.15 A; F = 0.015 N.' },
    { q: 'A 100-turn coil of area 0.010 m² sees B rise from 0 to 0.50 T in 0.10 s. Find the average emf.', a: 'ΔΦ per turn = 0.50 × 0.010 = 0.0050 Wb. e = N ΔΦ/Δt = 100 × 0.0050/0.10 = 5.0 V.' }
  ]
},
{
  id: 'phys-mecanique',
  group: 'physique',
  unit: 'physique',
  chapter: 'Mécanique',
  subject: 'Physique',
  title: 'Mécanique: kinematics, Newton’s laws, work and energy',
  purpose: [
    'Describe motion with kinematics (cinématique): position, velocity, acceleration.',
    'Apply Newton’s laws (lois de Newton) and use work and energy (travail et énergie) with numbers, including motion in a uniform field (champ uniforme).'
  ],
  steps: [
    {
      h: '1. Kinematics (cinématique): position, velocity, acceleration',
      p: [
        'Motion is described in a reference frame (référentiel). The position x(t) gives the position at time t. Velocity is v = dx/dt (in m/s); acceleration is a = dv/dt (in m/s²).',
        'Uniform motion: a = 0, v is constant, x = x₀ + v·t. Uniformly accelerated motion: a is constant, v = v₀ + a·t, and x = x₀ + v₀·t + ½·a·t².',
        'In a uniformly accelerated motion, a useful relation without time: v² − v₀² = 2·a·(x − x₀). Example: from rest (v₀ = 0) with a = 3.125 m/s² over d = 100 m, v² = 2×3.125×100 = 625, so v = 25 m/s.'
      ]
    },
    {
      h: '2. Newton’s laws (lois de Newton)',
      p: [
        'First law (inertia, principe d’inertie): if the sum of forces on a body is zero, its center of mass stays at rest or moves with constant velocity. Second law: ΣF = m·a, where ΣF is the vector sum of forces (N), m the mass (kg), a the acceleration (m/s²). Third law: if A acts on B, B acts on A with an equal and opposite force.',
        'Weight (poids): P = m·g, directed downward, with g ≈ 9.81 m/s² (often taken as 10 m/s² in exercises). The normal force from a surface and the weight are not an action-reaction pair: both act on the same body.',
        'On a horizontal surface with friction, the normal force R_N = m·g (if no vertical acceleration), and friction f = μ·R_N, where μ is the coefficient of friction. Example: m = 1200 kg, a = 3.125 m/s², no friction: the driving force is F = m·a = 1200 × 3.125 = 3750 N.'
      ]
    },
    {
      h: '3. Work (travail) and power',
      p: [
        'Work of a constant force: W = F·d·cos θ, where F is the force (N), d the displacement (m), and θ the angle between the force and the displacement. Unit: joule (J). If θ = 0, W = F·d; if θ = 90°, W = 0; if θ = 180°, W = −F·d.',
        'The work of the weight between heights h₁ and h₂ is W = m·g·(h₁ − h₂). Going down (h₁ > h₂) gives positive work; going up gives negative work.',
        'Power (puissance): P = W/Δt, in watts (W), where Δt is the duration (s). Example: F = 3750 N over d = 100 m: W = 3750 × 100 = 375 000 J = 375 kJ.'
      ]
    },
    {
      h: '4. Kinetic and potential energy; conservation',
      p: [
        'Kinetic energy (énergie cinétique): E_c = ½·m·v². Gravitational potential energy (énergie potentielle de pesanteur): E_pp = m·g·h (relative to a chosen origin).',
        'Mechanical energy: E_m = E_c + E_pp. If only conservative forces (weight) do work, E_m is conserved: E_c + E_pp = constant. If friction acts, E_m decreases by the work of friction, which becomes heat: ΔE_m = W_friction < 0.',
        'Work-energy theorem (théorème de l’énergie cinétique): the sum of the work of all forces equals the change of kinetic energy: ΣW = E_c(final) − E_c(initial) = ½mv² − ½mv₀².',
        'Example: a ball m = 0.5 kg falls from rest through h = 20 m. With g = 10 m/s², just before landing: ½mv² = mgh, so v = √(2gh) = √(2×10×20) = √400 = 20 m/s.'
      ]
    },
    {
      h: '5. Motion in a uniform field (champ uniforme)',
      p: [
        'Near the Earth’s surface, the gravitational field g is uniform. A projectile launched at speed v₀ and angle α to the horizontal has: horizontal motion with constant velocity (x = v₀ cos α · t) and vertical motion with acceleration −g (y = v₀ sin α · t − ½·g·t²).',
        'The trajectory is a parabola. The horizontal range on a flat ground is R = v₀² sin(2α)/g, and the maximum height is H = (v₀ sin α)²/(2g). At the highest point the vertical velocity is 0, but the horizontal velocity stays v₀ cos α.',
        'For a charged particle in a uniform electric field E between plates, the force qE is constant. The particle follows a parabola if its initial velocity is perpendicular to E. Energy conservation gives qU = ΔE_c when the particle crosses a potential difference U.'
      ]
    }
  ],
  formulas: [
    { expr: 'v = dx/dt; a = dv/dt', legend: 'Kinematics (cinématique). x = position (m); t = time (s); v = velocity (m/s); a = acceleration (m/s²).' },
    { expr: 'v = v₀ + a·t; x = x₀ + v₀·t + ½·a·t²', legend: 'Uniformly accelerated motion (a constant). v₀ = initial velocity (m/s); x₀ = initial position (m); a in m/s²; t in s.' },
    { expr: 'v² − v₀² = 2·a·(x − x₀)', legend: 'Relation without time for constant acceleration. v = final velocity (m/s); v₀ = initial velocity (m/s); x − x₀ = displacement (m); a = acceleration (m/s²).' },
    { expr: 'ΣF = m·a; P = m·g', legend: 'Newton’s second law. ΣF = vector sum of forces (N); m = mass (kg); a = acceleration (m/s²). Weight P = m·g (N), g ≈ 9.81 m/s² (often 10 in exercises).' },
    { expr: 'W = F·d·cos θ; P = W/Δt', legend: 'Work of a constant force (J) and power (W). F = force (N); d = displacement (m); θ = angle between force and displacement; Δt = duration (s).' },
    { expr: 'E_c = ½·m·v²; E_pp = m·g·h', legend: 'Kinetic and gravitational potential energy (J). m = mass (kg); v = speed (m/s); g = gravitational field (m/s²); h = height (m). Mechanical energy E_m = E_c + E_pp is constant if only weight does work.' },
    { expr: 'ΣW = ½·m·v² − ½·m·v₀²', legend: 'Work-energy theorem (théorème de l’énergie cinétique): total work of all forces (J) equals the change in kinetic energy. v₀ = initial speed; v = final speed (m/s).' },
    { expr: 'R = v₀²·sin(2α)/g; H = (v₀·sin α)²/(2g)', legend: 'Projectile in a uniform field. v₀ = initial speed (m/s); α = launch angle above horizontal; g = field (m/s²); R = horizontal range (m); H = maximum height (m).' }
  ],
  example: {
    title: 'Worked example: car acceleration and falling ball',
    problem: [
      '(a) A car of mass m = 1200 kg starts from rest and reaches v = 25 m/s over d = 100 m with constant acceleration. Find a, the duration t, the driving force F (no friction), and the work W. (b) A ball of mass 0.5 kg falls from rest through 20 m with g = 10 m/s². Find its speed at the ground.'
    ],
    steps: [
      '(a) Use v² − v₀² = 2ad with v₀ = 0: a = v²/(2d) = 25²/(2×100) = 625/200 = 3.125 m/s².',
      'Duration: v = a·t → t = v/a = 25/3.125 = 8.0 s. Check: x = ½at² = ½ × 3.125 × 64 = 100 m. Good.',
      'Force: Newton’s second law, ΣF = ma → F = 1200 × 3.125 = 3750 N.',
      'Work: W = F·d (force and displacement are in the same direction) = 3750 × 100 = 375 000 J = 375 kJ. Average power: P = W/t = 375 000/8.0 = 46 875 W ≈ 46.9 kW.',
      '(b) Mechanical energy is conserved (weight only): mgh = ½mv² → v = √(2gh) = √(2×10×20) = √400 = 20 m/s. The mass 0.5 kg cancels, so the speed does not depend on the mass (no air friction).'
    ]
  },
  exam: 'What the exam asks: use kinematics formulas for uniform or accelerated motion, apply Newton’s second law to find a force or acceleration, compute work, kinetic or potential energy, apply energy conservation, and describe a projectile in a uniform field.',
  quiz: [
    {
      type: 'calc',
      q: 'A ball of mass 0.5 kg is dropped from rest from a height of 20 m. Taking g = 10 m/s² and ignoring air friction, find its speed when it reaches the ground.',
      answer: 20,
      unit: 'm/s',
      tolerance: 0.5,
      explain: 'Mechanical energy is conserved: at the top E_m = mgh (v = 0); at the ground E_m = ½mv² (h = 0). So ½mv² = mgh. The mass cancels: v² = 2gh = 2 × 10 × 20 = 400, hence v = √400 = 20 m/s. Note that 0.5 kg is not needed for the speed, but it would be used for the kinetic energy: E_c = ½ × 0.5 × 400 = 100 J.'
    },
    {
      type: 'mcq',
      q: 'True or false? A car moving at constant velocity on a straight horizontal road has zero net force. Choose the correct reason.',
      options: [
        'True, because constant velocity means acceleration a = 0, so by Newton’s second law ΣF = m·a = 0.',
        'False, because the engine always produces a net force.',
        'False, because the weight of the car is a force, so the net force cannot be zero.',
        'True, because no forces act on the car at all.'
      ],
      correct: 0,
      explain: 'Constant velocity means the velocity vector does not change, so the acceleration is a = 0. Newton’s second law ΣF = ma then gives ΣF = 0: the forces balance. The driving force equals the resistance (friction and air resistance) in size, and the normal force balances the weight. Forces do act on the car, but their vector sum is zero. If the net force were not zero, the car would speed up or slow down.'
    },
    {
      type: 'mcq',
      q: 'Why does a passenger feel pushed forward when a bus brakes suddenly?',
      options: [
        'Because the passenger tends to keep moving with the bus’s original velocity (inertia, first law); the bus slows down but the passenger keeps going forward relative to it.',
        'Because a forward force pushes the passenger from behind when the bus brakes.',
        'Because the passenger’s weight increases when the bus brakes.',
        'Because the bus exerts a forward force on the passenger by Newton’s third law.'
      ],
      correct: 0,
      explain: 'Before braking, the bus and the passenger move forward together. When the bus brakes, passengers continue moving forward because of inertia (first law, principle of inertia), unless a force stops them. Relative to the braking bus, they move forward. There is no extra forward force pushing them: the seat belt or a handrail provides the backward force needed to slow them with the bus.'
    }
  ],
  cards: [
    { q: 'Give the kinematics formulas for constant acceleration.', a: 'v = v₀ + at; x = x₀ + v₀t + ½at²; v² − v₀² = 2a(x − x₀). v₀ initial velocity, x₀ initial position, a acceleration, t time. For a = 0: constant velocity.' },
    { q: 'Give Newton’s second law and the weight formula.', a: 'ΣF = m·a (force in N, mass in kg, acceleration in m/s²). Weight P = m·g, g ≈ 9.81 m/s² (often 10 in exercises). Example: m = 1200 kg, a = 3.125 m/s² → F = 3750 N.' },
    { q: 'Give the work and power formulas.', a: 'W = F·d·cos θ (J), θ = angle between force and displacement. P = W/Δt (W). Example: F = 3750 N over 100 m → W = 375 kJ; in 8 s, P = 46.9 kW.' },
    { q: 'Give kinetic and potential energy, and the work-energy theorem.', a: 'E_c = ½mv²; E_pp = mgh; E_m = E_c + E_pp is constant if only weight does work. ΣW = ½mv² − ½mv₀². Falling from rest: v = √(2gh). For h = 20 m, g = 10: v = 20 m/s.' },
    { q: 'For a projectile in a uniform field, what is constant and what changes?', a: 'Horizontal: constant velocity v₀ cos α, x = v₀ cos α·t. Vertical: acceleration −g, y = v₀ sin α·t − ½gt². Range R = v₀² sin(2α)/g; max height H = (v₀ sin α)²/(2g). At the top, vertical velocity is 0 but horizontal velocity is unchanged.' }
  ]
}
);
