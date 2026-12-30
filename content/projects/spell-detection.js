const folder = 'assets/projects/spell-detection';

/** @type {import('./index.js').Project} */
export const spellDetection = {
  id: 'spell-detection',
  name: 'Spell detection',
  summary: 'Wave the wand or say the spell, and real hardware reacts.',
  icon: `${folder}/icon.svg`,

  description:
    'An edge AI system that runs computer vision and speech recognition on a phone, with no cloud. An Arduino answers in under a second with a servo, LEDs and an LED matrix.',

  pictures: [
    {
      src: `${folder}/diagram.svg`,
      alt: 'Drawing of a wand, a phone spotting the spell, and a circuit board lighting up in reply',
      caption: 'From the wand to the hardware',
      isDrawing: true,
    },
  ],

  facts: [
    { label: 'My part', value: 'MQTT pipeline, live dashboard' },
    { label: 'Built with', value: 'Python, Flask, Kotlin, MQTT' },
    { label: 'Made at', value: 'Qualcomm Multiverse Hackathon' },
    { label: 'When', value: 'April 2026' },
  ],

  links: [
    { text: 'Watch the demo', url: 'https://youtu.be/m5UrVXUDBwA' },
    { text: 'See the code', url: 'https://github.com/BenMiller0/computer_vision_spell_casting' },
  ],
};
