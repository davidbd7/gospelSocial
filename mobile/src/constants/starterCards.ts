import type { BoardCard } from '@/src/types/board';

export const STARTER_BOARD_CARDS: BoardCard[] = [
  {
    id: 'starter-p1',
    type: 'passage',
    payload: {
      reference: 'Philippians 4:6-7',
      verseText: 'Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God. And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.',
      themeLine: 'Peace in every situation',
      bookName: 'Philippians',
      chapter: 4,
    },
    whyLabel: 'From your starter board',
    laneId: 'anxiety_peace',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'starter-d1',
    type: 'devotional',
    payload: {
      title: 'You Are Known',
      body: 'Before you were formed, God knew you. Not just your name or your face, but the deepest parts of your heart. The parts you hide, the parts you\'re still discovering — He knows them all and calls them good. Today, let that truth settle: you don\'t have to perform to be loved. You are already fully known and fully accepted.',
      reflectionQuestions: [
        'What part of yourself do you try to hide from God?',
        'How would your day change if you believed you were fully accepted?',
        'What does it mean to you that God knew you before you were born?',
      ],
      prayerPoints: [
        'Thank God for knowing you completely and loving you still.',
        'Ask for the courage to be honest with God about your struggles.',
        'Pray for a deeper sense of your identity in Christ today.',
      ],
      passageReference: 'Jeremiah 1:5',
    },
    whyLabel: 'Based on your interests',
    laneId: 'identity_worth',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'starter-pr1',
    type: 'prayer',
    payload: {
      prompt: 'Lord, quiet the noise in my mind. Help me to lay down every worry at Your feet. Remind me that You hold my future and that I can rest in Your faithfulness. Give me peace that surpasses my understanding. Amen.',
      theme: 'Peace & Rest',
    },
    whyLabel: 'For your peace of mind',
    laneId: 'anxiety_peace',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'starter-s1',
    type: 'song',
    payload: {
      title: 'Peace Be Still',
      artist: 'The Belonging Co',
      album: 'All The Earth',
      providerUrl: 'https://open.spotify.com/track/4dCkOBGnXfZfGsE2lVDvGq',
      providerName: 'Spotify',
    },
    whyLabel: 'Matches your mood',
    laneId: 'anxiety_peace',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'starter-p2',
    type: 'passage',
    payload: {
      reference: 'Psalm 139:14',
      verseText: 'I will praise thee; for I am fearfully and wonderfully made: marvellous are thy works; and that my soul knoweth right well.',
      themeLine: 'You are wonderfully made',
      bookName: 'Psalms',
      chapter: 139,
    },
    whyLabel: 'You chose Identity & Worth',
    laneId: 'identity_worth',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'starter-d2',
    type: 'devotional',
    payload: {
      title: 'When the Path Is Unclear',
      body: 'Not every season comes with a map. Sometimes God asks us to take the next step without seeing the whole staircase. That\'s not punishment — it\'s invitation. He\'s inviting you to trust Him with the unknown. Your job isn\'t to figure it all out. Your job is to take the next faithful step.',
      reflectionQuestions: [
        'What decision are you waiting for clarity on?',
        'What would it look like to trust God with just the next step?',
      ],
      prayerPoints: [
        'Ask God to reveal the next step He has for you.',
        'Surrender your need for control over the outcome.',
        'Thank God that His plans for you are good.',
      ],
      passageReference: 'Proverbs 3:5-6',
    },
    whyLabel: 'Based on your prompt',
    laneId: 'purpose_calling',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'starter-pr2',
    type: 'prayer',
    payload: {
      prompt: 'Father, I don\'t know what\'s next. But I trust that You do. Help me release my grip on the plan and hold onto Your hand instead. Lead me in the way everlasting. Amen.',
      theme: 'Trust & Guidance',
    },
    whyLabel: 'For your journey',
    laneId: 'purpose_calling',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'starter-s2',
    type: 'song',
    payload: {
      title: 'Graves Into Gardens',
      artist: 'Elevation Worship',
      album: 'Graves Into Gardens',
      providerUrl: 'https://open.spotify.com/track/2j1BfOmVJZNatyDLHbCaEE',
      providerName: 'Spotify',
    },
    whyLabel: 'Uplifting worship',
    laneId: 'forgiveness_healing',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'starter-p3',
    type: 'passage',
    payload: {
      reference: 'Romans 8:28',
      verseText: 'And we know that all things work together for good to them that love God, to them who are the called according to his purpose.',
      themeLine: 'Everything has a purpose',
      bookName: 'Romans',
      chapter: 8,
    },
    whyLabel: 'A foundation verse',
    laneId: 'purpose_calling',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'starter-pr3',
    type: 'prayer',
    payload: {
      prompt: 'God, help me to see others the way You see them. Soften my heart where it\'s grown hard. Give me the grace to forgive, even when it hurts. Free me from bitterness and fill me with Your love. Amen.',
      theme: 'Forgiveness',
    },
    whyLabel: 'For your heart',
    laneId: 'forgiveness_healing',
    createdAt: new Date().toISOString(),
  },
];

export const TODAYS_BOARD_CARDS: BoardCard[] = STARTER_BOARD_CARDS.slice(0, 5);
