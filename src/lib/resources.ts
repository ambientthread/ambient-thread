// Educational guides shown on /resources. Wording is taken from the foundation's
// own revised PDFs; only formatting and punctuation are adjusted for the web.

export type GuideItem = {
  /** Short bold label shown before the text (for example "Location"). */
  label?: string;
  text: string;
  /** Render as a spoken phrase, in quotation marks. */
  quote?: boolean;
  /** Optional link shown right after the text (for example a source citation). */
  link?: { text: string; href: string };
};

export type GuideSection = {
  heading: string;
  /** "list" = tips, "checklist" = tickable checkboxes, "text" = paragraphs,
   *  "groups" = side-by-side sub-lists (see `groups`). */
  kind: "list" | "checklist" | "text" | "groups";
  /** Step number shown in the section badge, as in the PDF. */
  number?: number;
  /** Bullet items ("list" / "checklist") or paragraphs ("text"). */
  items: GuideItem[];
  /** Short bullets shown in two columns on wider screens. */
  columns?: 2;
  /** Sub-lists for "groups" sections. */
  groups?: { heading: string; items: GuideItem[] }[];
};

export type Guide = {
  slug: string;
  title: string;
  /** One-line description for the Resources cards. */
  summary: string;
  /** Short introduction shown under the title. */
  intro: string;
  /** Optional second line under the introduction. */
  tagline?: string;
  /** "stack" = one full-width section per row (default: two-column grid). */
  layout?: "stack";
  sections: GuideSection[];
  /** Closing line from the guide. */
  closing?: string;
  /** Optional line under the closing, ending in a link. */
  closingNote?: { text: string; linkText: string; href: string };
  /** Optional small-print note shown at the bottom of the guide. */
  footnote?: string;
};

export const GUIDES: Guide[] = [
  {
    slug: "what-is-sound-accessibility",
    title: "What is Sound Accessibility?",
    summary:
      "An introduction to sound accessibility, common barriers, and practical ways to support more inclusive participation.",
    intro: "A beginner\u2019s guide to more accessible everyday listening and communication.",
    tagline: "A practical starting point for making everyday sound, communication, and participation more welcoming.",
    layout: "stack",
    sections: [
      {
        heading: "What sound accessibility means",
        kind: "text",
        number: 1,
        items: [
          {
            text: "Sound accessibility means offering choices in how people experience sound, receive information, and communicate. Participation with sound accessibility in mind does not depend on hearing or processing sound in a particular way.",
          },
          {
            text: "At Ambient Thread Foundation, we focus on everyday comfort, awareness, communication, and connection for people with different hearing and auditory preferences and needs.",
          },
        ],
      },
      {
        heading: "Common barriers",
        kind: "list",
        number: 2,
        columns: 2,
        items: [
          { text: "Loud or overlapping sounds" },
          { text: "Fast-paced speech" },
          { text: "Unclear announcements" },
          { text: "Unexpected sounds" },
          { text: "Poor acoustics and echoes" },
          { text: "Audio-only instructions" },
          { text: "Pressure to respond before someone is ready" },
          { text: "Sounds without a clear source" },
        ],
      },
      {
        heading: "Small adjustments that help",
        kind: "groups",
        number: 3,
        items: [],
        groups: [
          {
            heading: "Individuals",
            items: [
              { text: "Choose the communication options that work for you." },
              { text: "Ask what to expect before an event or visit." },
              { text: "Request written information, a pause, or a quieter option." },
            ],
          },
          {
            heading: "Friends and peers",
            items: [
              { text: "Ask what helps rather than assuming." },
              { text: "Speak one at a time and allow time to respond." },
              { text: "Offer to repeat, rephrase, or write down key details." },
            ],
          },
          {
            heading: "Workplaces and hosts",
            items: [
              { text: "Share schedules and instructions ahead of time." },
              { text: "Provide captions and written alternatives." },
              { text: "Offer quieter spaces and flexible ways to participate." },
            ],
          },
        ],
      },
      {
        heading: "Questions worth asking",
        kind: "list",
        number: 4,
        items: [
          { text: "Is information available in writing?" },
          { text: "Is there a quiet option?" },
          { text: "Are materials and instructions available ahead of time?" },
          { text: "Can I participate without speaking or listening continuously?" },
          { text: "Who can I contact about accessibility?" },
        ],
      },
      {
        heading: "Our approach: Choice. Clarity. Everyday participation.",
        kind: "text",
        number: 5,
        items: [
          {
            text: "There is no single right way to listen. We\u2019re working toward a world where people have more choice in how they participate\u2014and less pressure to hide or repeatedly explain their needs.",
          },
          { text: "Start with one small change. Notice how participation can change when it becomes easier." },
        ],
      },
    ],
    closing: "One small change to start. Endless possibilities.",
    closingNote: {
      text: "Learn about Ambient Thread\u2019s mission and what we\u2019re building at",
      linkText: "AmbientThread.org",
      href: "/#mission",
    },
  },
  {
    slug: "make-everyday-outings-easier",
    title: "Make Everyday Outings Easier",
    summary: "Practical options for planning visits, choosing spaces, and asking for support in busy environments.",
    intro: "Practical options for restaurants, appointments, gatherings, and other busy places.",
    sections: [
      {
        heading: "Why background noise can make conversation and focus harder",
        kind: "text",
        items: [
          {
            text: "Different places ask different things of us. A little planning\u2014and support from the people around you\u2014can create more options for comfort, communication, and connection. Choose what fits your needs today.",
          },
        ],
      },
      {
        heading: "Before you go checklist",
        kind: "checklist",
        items: [
          { text: "Check whether a quieter time or space is available." },
          { text: "Ask about seating, background music, or written information." },
          { text: "Plan where you could pause, step away, or change locations." },
          { text: "Bring the tools you already find helpful." },
        ],
      },
      {
        heading: "When you arrive",
        kind: "list",
        items: [
          { text: "Look for seating away from competing sounds." },
          { text: "Choose a position that supports your preferred listening side, if relevant." },
          { text: "Let companions know what would make communication easier." },
          { text: "Adjust the plan if the space does not work for you." },
        ],
      },
      {
        heading: "Words you can use",
        kind: "list",
        items: [
          { text: "Is there a quieter place we could sit?", quote: true },
          { text: "Could you face me while we talk?", quote: true },
          { text: "Could you say that another way?", quote: true },
          { text: "Could you write down the important details?", quote: true },
          { text: "I\u2019d like a break. Can we pause here?", quote: true },
        ],
      },
      {
        heading: "If you\u2019re going with someone",
        kind: "list",
        items: [
          { text: "Ask what would help." },
          { text: "Be flexible about seating, timing, and changes of plan." },
          { text: "Offer support without asking the person to explain their needs to everyone." },
        ],
      },
      {
        heading: "If the original plan isn\u2019t working",
        kind: "text",
        items: [
          {
            text: "You can take a break, switch locations, communicate another way, or leave. You do not have to push through to make the outing count.",
          },
          { text: "The goal is more choice\u2014not a perfect outing." },
        ],
      },
    ],
  },
  {
    slug: "conversations-in-noisy-places",
    title: "Conversations in Noisy Places",
    summary: "A quick, shared checklist for clearer communication in noisy places.",
    intro: "A quick checklist for you and the people you\u2019re speaking with.",
    sections: [
      {
        heading: "Planning the conversation",
        kind: "list",
        number: 1,
        items: [
          { label: "Location", text: "Find a quieter spot when possible." },
          { label: "Timing", text: "Pick a time with less background noise." },
          { label: "Format", text: "Choose a format that works for everyone." },
        ],
      },
      {
        heading: "Set up a better listening environment",
        kind: "list",
        number: 2,
        items: [
          { text: "Face each other in good lighting." },
          { text: "Reduce competing sounds and include text as an option." },
          { text: "Ask one person to speak at a time." },
        ],
      },
      {
        heading: "Phrases you can use",
        kind: "list",
        number: 3,
        items: [
          { text: "Could you say that again?", quote: true },
          { text: "Could we speak one at a time?", quote: true },
          { text: "Could we pause or move somewhere quieter?", quote: true },
        ],
      },
      {
        heading: "Have backup options",
        kind: "list",
        number: 4,
        items: [
          { text: "Can I text you?", quote: true },
          { text: "Use captions or write it down." },
          { text: "Switch environments when needed." },
        ],
      },
      {
        heading: "Conversation prep checklist",
        kind: "checklist",
        items: [
          { text: "Choose the setup together" },
          { text: "Confirm the format" },
          { text: "Plan a backup" },
          { text: "Bring what helps" },
        ],
      },
    ],
    closing: "Ambient Thread Foundation\u2019s goal is connection, not perfect listening.",
  },
  {
    // Slug matches the imported PDF (public/downloads/tech-pocket-guide-1.pdf) so the download button appears.
    slug: "tech-pocket-guide-1",
    title: "Tech in Your Pocket, Part 1: Listening Modes",
    summary:
      "Your AirPods have three listening modes. A quick, friendly guide to choosing how much of the world you hear.",
    intro: "A quick, friendly guide to choosing how much of the world you hear.",
    tagline: "You\u2019ve got options. Here\u2019s the quick version.",
    sections: [
      {
        heading: "Mode comparison",
        kind: "list",
        items: [
          { label: "Transparency", text: "Lets you hear the world around you, while still enjoying your audio." },
          { label: "Noise Cancellation", text: "Helps block unwanted noise so you can focus on what you\u2019re hearing." },
          { label: "Off", text: "Turns off both features for a more open, natural listening experience." },
        ],
      },
      {
        heading: "Switching between modes",
        kind: "list",
        items: [
          { label: "Open Control Center", text: "On your iPhone or iPad." },
          { label: "Tap the AirPods tile", text: "To open the listening mode options." },
          { label: "Choose your mode", text: "And you\u2019re all set." },
        ],
      },
      {
        heading: "Adaptive customization",
        kind: "text",
        items: [
          {
            text: "Your AirPods can adjust to your surroundings, automatically switching between modes when the environment changes.",
          },
        ],
      },
      {
        heading: "Cycle customization",
        kind: "text",
        items: [
          {
            text: "You can also choose a customized cycle\u2014like Transparency for a while, then Noise Cancellation for focus\u2014based on your day or activity.",
          },
        ],
      },
      {
        heading: "Compatibility notes",
        kind: "text",
        items: [
          {
            text: "These listening modes work with AirPods Pro (1st and 2nd generation), AirPods (3rd generation) and AirPods 4, with the latest software.",
          },
        ],
      },
      {
        heading: "How much world do you want right now?",
        kind: "list",
        items: [
          {
            label: "Noise Cancellation",
            text: "Blocks out external noise to help you focus. Good for: focus time, commutes, a noisy room.",
          },
          {
            label: "Transparency",
            text: "Lets you hear the sounds around you. Good for: walking around, chatting with a barista, staying tuned to your surroundings.",
          },
          {
            label: "Adaptive",
            text: "Blends the other two and automatically adjusts the level of noise control as your environment changes. Good for: days that change from quiet to loud and back.",
          },
        ],
      },
    ],
    closing: "No, you\u2019re not locked into one mode forever.",
    footnote:
      "Ambient Thread Foundation is not affiliated with Apple. Features vary by model and software. This guide is general information and not medical advice. Our app in development is for general wellness and everyday consumer audio customization. It is not a medical device or hearing aid.",
  },
  {
    // Slug matches the imported PDF (public/downloads/tech-pocket-guide-2.pdf) so the download button appears.
    slug: "tech-pocket-guide-2",
    title: "Tech in Your Pocket, Part 2: Sound for Focus, Calm, and Rest",
    summary: "Two free settings already on your iPhone, for building the listening space you like.",
    intro: "Two free settings already on your iPhone, for building the listening space you like.",
    tagline: "Small changes can make a big difference.",
    sections: [
      {
        heading: "Background Sounds",
        kind: "text",
        items: [
          { text: "Apple built soft background sounds into the iPhone to help with focus, calm, and rest." },
        ],
      },
      {
        heading: "Some of the sounds to choose from",
        kind: "list",
        columns: 2,
        items: [
          { text: "Balanced noise" },
          { text: "Bright noise" },
          { text: "Dark noise" },
          { text: "Ocean" },
          { text: "Rain" },
          { text: "Stream" },
          { text: "Boat" },
          { text: "Bus" },
          { text: "Train" },
          { text: "Airplane" },
          { text: "And more" },
        ],
      },
      {
        heading: "How to turn it on",
        kind: "list",
        items: [
          { label: "Step 1", text: "Open Settings." },
          { label: "Step 2", text: "Tap Accessibility \u2192 Audio & Visual \u2192 Background Sounds." },
          { label: "Step 3", text: "Pick a sound and set its volume." },
          { label: "Step 4", text: "Choose whether it plays while other media is playing." },
        ],
      },
      {
        heading: "Own Your Volume",
        kind: "text",
        items: [
          {
            text: "Your iPhone can set a maximum headphone volume. Look in Settings \u2192 Sounds & Haptics \u2192 Headphone Safety \u2192 Reduce Loud Audio.",
          },
        ],
      },
      {
        heading: "Quick Tips",
        kind: "list",
        items: [
          { text: "Try one sound for a week before you switch." },
          { text: "Set the volume low, then adjust." },
          { text: "Use a different sound for work and for winding down." },
        ],
      },
      {
        heading: "Good to know",
        kind: "list",
        items: [
          { text: "Menu names and options vary by iPhone model and iOS version." },
          { text: "Not all features are on every device." },
        ],
      },
    ],
    closing: "Think of it as a dimmer switch for your day, not a fix for anything.",
    footnote:
      "Ambient Thread Foundation is not affiliated with Apple. This guide is general information, not medical advice. Our app in development is for general wellness and everyday consumer audio customization. It is not a medical device or hearing aid. Questions about your hearing? Talk with a licensed healthcare professional.",
  },
  {
    // Slug matches the imported PDF (public/downloads/tech-pocket-guide-3.pdf) so the download button appears.
    slug: "tech-pocket-guide-3",
    title: "Tech in Your Pocket, Part 3: A Five-Minute Hearing Check, and What Comes Next",
    summary: "Your AirPods might be able to tell you when it\u2019s time to see an audiologist.",
    intro: "Your AirPods might be able to tell you when it\u2019s time to see an audiologist.",
    sections: [
      {
        heading: "What it is",
        kind: "text",
        number: 1,
        items: [
          {
            text: "AirPods Pro 2 and AirPods Pro 3 have a built-in Hearing Test for adults 18 and older. It takes about five minutes.",
          },
          {
            text: "You need AirPods Pro 2 or 3, the latest firmware, and a compatible iPhone or iPad with the latest software.",
          },
        ],
      },
      {
        heading: "How to take it",
        kind: "list",
        number: 2,
        items: [
          { label: "01 Find a quiet room", text: "Background noise matters. Choose a comfortable place where you won\u2019t be disturbed." },
          { label: "02 Check the fit", text: "Use a secure, comfortable ear-tip fit. Make sure the AirPods have enough battery." },
          { label: "03 Start the test", text: "With AirPods in, go to Settings \u2192 your AirPods \u2192 Hearing Health \u2192 Take a Hearing Test." },
          { label: "04 Tap for tones", text: "Tap the screen whenever you hear a tone. You\u2019ll hear tones at different volumes." },
        ],
      },
      {
        heading: "Already have an audiogram?",
        kind: "text",
        items: [
          {
            text: "Tap Add Hearing Test Result, then follow the onscreen instructions. After adding the test results, you can access them in the Health app.",
          },
        ],
      },
      {
        heading: "Results, then next steps",
        kind: "list",
        items: [
          {
            text: "Results show a hearing level, a classification, and suggested next steps \u2014 then help you prepare for a professional conversation.",
          },
          { label: "Hearing level \u00b7 dB HL", text: "The quietest sounds you can hear." },
          { label: "Classification", text: "Categories range from normal to profound." },
          {
            text: "Higher numbers mean sounds need to be louder for you to hear them. 10 dB HL can mean very quiet sounds are audible; 60 dB HL means you need louder sounds.",
          },
        ],
      },
      {
        heading: "Common classifications",
        kind: "list",
        items: [
          { label: "Normal", text: "0\u201320 dB HL" },
          { label: "Mild", text: "21\u201340 dB HL" },
          { label: "Moderate", text: "41\u201360 dB HL" },
          { label: "Severe", text: "61\u201380 dB HL" },
          { label: "Profound", text: "81+ dB HL" },
        ],
      },
      {
        heading: "A hearing test isn\u2019t a diagnosis",
        kind: "text",
        items: [
          {
            text: "Only a licensed audiologist or healthcare professional can tell you what\u2019s going on. If your results raise questions, bring them along.",
          },
        ],
      },
      {
        heading: "Bring results to an appointment",
        kind: "text",
        items: [
          {
            text: "Open the Health app and find your hearing test results. Choose the option to save your audiogram as a PDF, then bring it to your appointment or share it with your doctor.",
          },
        ],
      },
      {
        heading: "Questions to ask an audiologist",
        kind: "list",
        items: [
          { text: "Should I have a full hearing evaluation?" },
          { text: "What does my classification mean?" },
          { text: "What type of hearing loss do I have (sensorineural, conductive, or mixed), and is it asymmetrical?" },
          { text: "Do I need to see an ENT specialist as well?" },
          { text: "Am I a candidate for Rx Hearing Aids and what advantages do they offer over my AirPods?" },
        ],
      },
      {
        heading: "About the Hearing Aid feature",
        kind: "text",
        items: [
          {
            text: "AirPods Pro 2 and AirPods Pro 3 also have a Hearing Aid feature. The FDA authorized it as over-the-counter software for adults 18+ with perceived mild to moderate hearing loss. It isn\u2019t available in all regions.",
          },
          {
            text: "To customize sound, it can use results from the AirPods Hearing Test or an audiogram from a hearing healthcare professional.",
          },
          { text: "Not sure it\u2019s right for you? Ask a professional." },
          { text: "Source:", link: { text: "support.apple.com/en-us/120992", href: "https://support.apple.com/en-us/120992" } },
        ],
      },
    ],
    closing: "Small check. A healthier tomorrow.",
    footnote:
      "Ambient Thread Foundation is not affiliated with Apple. Features vary by model and software. This guide is general information, not medical advice. Our app in development is for general wellness and everyday consumer audio customization. It is not a medical device or hearing aid. Questions about your hearing? Talk with a licensed healthcare professional.",
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
