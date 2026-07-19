import { GlossaryTerm } from '../types';

export interface DefinedTerm extends GlossaryTerm {
  id: string;
  category: 'Somatic' | 'Relational' | 'Cognitive' | 'Behavioral';
}

export const glossaryTerms: DefinedTerm[] = [
  {
    id: 'term-autonomic',
    term: 'Autonomic',
    definition: 'The automatic control center of your body that handles vital survival functions—like heart rate, digestion, and stress responses—without your conscious thought.',
    narrative: 'It basically has two gears: the "accelerator" (for action, fight, or flight) and the "brakes" (for resting, digesting, or shutting down). Stress gets stored here when the system gets stuck in one gear for too long.',
    category: 'Somatic'
  },
  {
    id: 'term-somatic',
    term: 'Somatic',
    definition: 'Relating to the physical body as an integrated whole, specifically as experienced and felt from the inside out.',
    narrative: 'In trauma resolution, we say "the body keeps the score." A somatic approach uses physical physical sensations, posture, and rhythm to signal safety directly to your brain, bypassing mental chatter.',
    category: 'Somatic'
  },
  {
    id: 'term-vagal',
    term: 'Vagal (Vagal Brake / Vagal Tone)',
    definition: 'Referring to the Vagus Nerve—the massive biological "power cable" running from your brainstem that manages relaxation, pulse deceleration, and social safety.',
    narrative: 'Think of it as your body\'s natural brake pedal. Strong "vagal tone" allows your nerve fibers to quickly slow down a racing heart and secure a calm baseline after you encounter a stress trigger.',
    category: 'Somatic'
  },
  {
    id: 'term-window-of-tolerance',
    term: 'Window of Tolerance',
    definition: 'The optimal emotional and physical zone where you can handle stress comfortably without feeling overwhelmed or completely shut down.',
    narrative: 'When you are inside your window, you feel grounded, calm, and able to think clearly. Stress, exhaustion, or trauma can narrow this window, causing everyday events to push you into immediate panic or numbness.',
    category: 'Somatic'
  },
  {
    id: 'term-hyper-arousal',
    term: 'Hyper-arousal',
    definition: 'The anxious, over-excited state of the nervous system where the body goes into high-alert fight-or-flight survival mode.',
    narrative: 'Characterized by racing thoughts, panic, irritability, high heart rate, and physical tension. Your brain treats everyday stressors as immediate physical threats.',
    category: 'Somatic'
  },
  {
    id: 'term-hypo-arousal',
    term: 'Hypo-arousal',
    definition: 'A protective "shut down" state of the nervous system where the body slows down to preserve energy and defend against overload.',
    narrative: 'Characterized by brain fog, extreme exhaustion, emotional numbness, feeling "spaced-out", or finding yourself unable to get off the couch. It is basic biological immobilization.',
    category: 'Somatic'
  },
  {
    id: 'term-vagus-nerve',
    term: 'Vagus Nerve',
    definition: 'A primary nerve of the parasympathetic nervous system that regulates heart rate, digestion, and the body\'s relaxation response.',
    narrative: 'It acts as your internal brake pedal. Stimulating the vagus nerve—through slow exhalations, cold water splash, or singing—signals to the brain that you are safe, letting your system slow down.',
    category: 'Somatic'
  },
  {
    id: 'term-dorsal-vagal',
    term: 'Dorsal Vagal Collapse',
    definition: 'An extreme biological protection mechanism of shut down or "playing dead" when confronting an inescapable threat.',
    narrative: 'This causes muscle limpness, rapid drop in blood pressure, mental dissociation, and severe fatigue. It is your body\'s default safety fuse when overwhelm feels completely inescapable.',
    category: 'Somatic'
  },
  {
    id: 'term-somatic-posture',
    term: 'Somatic Posture',
    definition: 'The conscious alignment of physical body positioning to send immediate back-and-forth safety cues directly to your brain.',
    narrative: 'Because your brain reads your body\'s stance to decide if you are safe, simple physical actions—like sitting up tall, dropping your shoulders, planting feet on the earthy ground, and looking around—help quiet mental panic.',
    category: 'Somatic'
  },
  {
    id: 'term-anxious-attachment',
    term: 'Anxious Attachment',
    definition: 'An emotional pattern where a person\'s nervous system hyper-scans relationships for signs of distance, abandonment, or rejection.',
    narrative: 'Typically stemming from early inconsistent caregiving, this pattern causes adults to seek deep reassurance, fear silent periods from partners, and feel hyper-vigilant about subtle shifts in interest.',
    category: 'Relational'
  },
  {
    id: 'term-avoidant-attachment',
    term: 'Avoidant Attachment',
    definition: 'An emotional pattern where high closeness or intimacy triggers a defensive urge to escape, withdraw, or rely entirely on oneself.',
    narrative: 'Formed in environments where showing vulnerability was rejected or dismissed, this pattern makes adults view emotional reliance on others as risky, unsafe, or smothering.',
    category: 'Relational'
  },
  {
    id: 'term-disorganized-attachment',
    term: 'Disorganized Attachment',
    definition: 'An emotional pattern caught in a biological dilemma: simultaneously desiring deep connection but fearing it as highly dangerous.',
    narrative: 'This arises when early caregivers were unstable, scary, or sources of direct distress themselves. It leaves the adult system caught in a "come close, but stay away" relational pattern.',
    category: 'Relational'
  },
  {
    id: 'term-complex-trauma',
    term: 'Trauma',
    definition: 'Explains what trauma is and how it affects your mental health. Includes tips for helping yourself, what treatments are available and how to overcome barriers to getting support.',
    narrative: 'Also has tips for supporting someone else who has gone through trauma.',
    category: 'Behavioral'
  },
  {
    id: 'term-childhood-trauma-adults',
    term: 'How Childhood Trauma May Impact Adults',
    definition: 'Unpacks how early adversity—such as emotional neglect, unstable caregiving, or high conflict—leaves behind deeply ingrained nervous system responses and behavioral blueprints.',
    narrative: 'In adulthood, these early wounds often resurface as hyper-vigilance, difficulty trusting others, chronic people-pleasing, fear of abandonment, or somatic symptoms like unexplained tension.',
    category: 'Relational'
  },
  {
    id: 'term-learned-helplessness',
    term: 'Learned Helplessness',
    definition: 'A mental state where a person feels completely powerless to change their situation after experiencing repeated, inescapable stress.',
    narrative: 'This can cause you to feel paralyzed even when real solutions or escape routes become available, due to a deep-seated belief that any attempt to improve things is useless.',
    category: 'Cognitive'
  },
  {
    id: 'term-fawn-response',
    term: 'Fawn Response (People-Pleasing)',
    definition: 'An automatic coping shield where you prioritize the comfort, needs, and moods of others to keep the peace and prevent rejection.',
    narrative: 'This goes beyond kindness; it is a defensive shield. It involves saying "yes" when you mean "no" to control the tension in a room and ensure nobody gets angry or disappointed.',
    category: 'Behavioral'
  },
  {
    id: 'term-healthy-boundaries',
    term: 'Develop Healthy Boundaries',
    definition: 'Parameters we set with others to express what we can accept, tolerate, or participate in. They act as protective guidelines rather than walls, protecting our Window of Tolerance.',
    narrative: 'Cultitvating boundaries involves three key practices: identifying somatic "pinches" of resentment, stating your guidelines with calm, non-apologetic directness, and choosing to hold your space even when others feel temporarily uncomfortable.',
    category: 'Behavioral'
  },
  {
    id: 'term-self-efficacy',
    term: 'Self-Confidence & Agency',
    definition: 'The active psychological belief in your own capacity to observe yourself, set boundaries, and successfully guide your life.',
    narrative: 'While self-esteem evaluates worth, self-confidence and agency focus on competence. It is built through small commitments, protecting boundaries, and navigating triggers.',
    category: 'Cognitive'
  },
  {
    id: 'term-pattern-recognition',
    term: 'Pattern Recognition',
    definition: 'The nervous system\'s tendency to scan the current environment and match it against past threats to forecast outcomes.',
    narrative: 'While vital for survival, an anxious nervous system over-recognizes patterns, mistaking a brief silence from a partner as an absolute guarantee that they are about to leave.',
    category: 'Cognitive'
  },
  {
    id: 'term-self-regulation',
    term: 'Mind & Mood: Adult Self-Regulation',
    definition: 'The strategy and ability of an adult to consciously observe, manage, and shape their emotional state and behavioral responses.',
    narrative: 'This capacity allows adults to navigate intense triggers without immediate blow-ups or shutting down. Safe self-regulation is achieved via physical pauses, cognitive re-evaluation, and somatic release.',
    category: 'Cognitive'
  },
  {
    id: 'term-deep-self-reflection',
    term: 'Deep Self-Reflection',
    definition: 'Deep self-reflection is the intentional practice of stepping back to examine your thoughts, emotions, and behaviors.',
    narrative: 'By acting as a gentle, observational observer of your internal states, you cultivate the space needed between a trigger and your reaction, allowing conscious choice to guide you.',
    category: 'Cognitive'
  }
];
