const folder = 'assets/projects/spell-detection';

/** @type {import('./index.js').Project} */
export const spellDetection = {
  id: 'spell-detection',
  name: 'Spell detection',
  summary: 'Wave the wand or say the spell, and real hardware reacts.',
  sticker: 'assets/stickers/wand.svg',
  icon: `${folder}/icon.svg`,

  features: [
    {
      name: 'Sees and hears spells',
      description:
        'Computer vision and speech recognition run on a Galaxy S25 Ultra, with no cloud involved.',
      icon: `${folder}/feature-phone.svg`,
    },
    {
      name: 'MQTT pipeline',
      description:
        'The phone publishes each spell to a broker, so sensing and hardware stay separate and fast.',
      icon: `${folder}/feature-pipeline.svg`,
    },
    {
      name: 'Live dashboard',
      description:
        'A Python and Flask page streams each spell, its confidence score and the hardware state.',
      icon: `${folder}/feature-dashboard.svg`,
    },
    {
      name: 'Real hardware',
      description:
        'An Arduino UNO Q answers in under a second with a servo, LEDs and an LED matrix.',
      icon: `${folder}/feature-hardware.svg`,
    },
  ],

  diagram: {
    src: `${folder}/diagram.svg`,
    alt: 'Drawing of a wand, a phone spotting the spell, and a circuit board lighting up in reply',
  },

  facts: [
    { label: 'Made at', value: 'Qualcomm Multiverse Hackathon' },
    { label: 'When', value: 'April 2026' },
    { label: 'My part', value: 'MQTT pipeline, live dashboard' },
    { label: 'Built with', value: 'Python, Flask, Kotlin, MQTT' },
  ],

  links: [
    { text: 'Watch the demo', url: 'https://youtu.be/m5UrVXUDBwA' },
    { text: 'See the code', url: 'https://github.com/BenMiller0/computer_vision_spell_casting' },
  ],
};
