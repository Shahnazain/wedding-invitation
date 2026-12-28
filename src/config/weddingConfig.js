export const weddingConfig = {
  couple: {
    groomFirst: 'Mohammed Afzal',
    groomShort: 'Afzal',
    brideFirst: 'Afeefa',
    brideShort: 'Afeefa',
    displayUpperGroom: 'Mohammed Afzal',
    displayUpperBride: 'Afeefa',
    ampersand: '&',
  },

  cover: {
    bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    lead: 'Together with their families',
    title: 'A Wedding Invitation',
    inviteShort: 'Invite you to their wedding',
    invitationLine1: 'Request the pleasure of your presence',
    invitationLine2: 'as they begin their journey together.',
    tapPrompt: 'Tap the seal to open',
    scrollHint: 'Scroll to explore',
  },

  saveTheDate: {
    label: 'Save the Date',
    dayOfMonth: '17',
    month: 'JANUARY',
    year: '2027',
    fullGregorian: '17 JANUARY 2027',
    weekday: 'SUNDAY',
    hijri: "9 SHA'BAN 1448 AH",
    romanticLine: 'Two hearts, one beautiful beginning.',
  },

  verse: {
    arabic: 'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
    translation:
      'And among His signs is that He created for you mates from among yourselves, that you may dwell in tranquility with them, and He has put love and mercy between your hearts.',
    reference: 'SURAH AR-RUM · 30:21',
  },

  families: {
    heading: 'With the Blessings of Our Families',
    groom: {
      sectionLabel: "GROOM'S FAMILY",
      name: 'Mohammed Afzal',
      relation: 'Son of',
      parents: 'Zainudheen & Souda',
      house: 'Thazhathethil House,',
      place: 'Tirur.',
    },
    bride: {
      sectionLabel: "BRIDE'S FAMILY",
      name: 'Afeefa',
      relation: 'Daughter of',
      parents: 'Ashraf & Asmabi',
      house: 'Mannaravalappil House,',
      place: 'Edappal.',
    },
    ceremony: {
      label: 'WEDDING CEREMONY',
      date: 'Sunday, 17 January 2027',
      hijri: "9 Sha'ban 1448 AH",
      time: '10:00 AM',
    },
  },

  countdown: {
    heading: 'Counting Down to Forever',
    targetIso: '2027-01-17T10:00:00+05:30',
    timezone: 'Asia/Kolkata',
    completedMessage: 'Today marks the beginning of forever.',
    units: [
      { key: 'days', label: 'Days' },
      { key: 'hours', label: 'Hours' },
      { key: 'minutes', label: 'Minutes' },
      { key: 'seconds', label: 'Seconds' },
    ],
  },

  venue: {
    heading: 'Where We Celebrate',
    name: 'AMANATH CONVENTION CENTRE',
    addressLine1: 'Meeshappadi, Iringavoor,',
    addressLine2: 'Tirur, Kerala 676103.',
    fullAddress: 'Amanath Convention Centre, Meeshappadi, Iringavoor, Tirur, Kerala 676103',
    buttonLabel: 'Open in Google Maps',
    buttonSublabel: 'Tap here to see location & route',
    directionsLabel: 'Start Directions',
    copyLabel: 'Copy Address',
    copiedLabel: 'Address Copied',
    // Universal cross-platform Google Maps URLs (work on Android, iOS & WhatsApp browsers without maps.app.goo.gl failures)
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Amanath+Convention+Centre+Meeshappadi+Iringavoor+Tirur+Kerala+676103',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Amanath+Convention+Centre+Meeshappadi+Iringavoor+Tirur+Kerala+676103',
  },

  closing: {
    messageLine1: 'Your presence will make our celebration',
    messageLine2: 'even more special.',
    signature: 'With love and gratitude',
  },

  pages: [
    { id: 'cover', path: '/', label: 'Cover', ariaLabel: 'Page 1: Opening Invitation' },
    { id: 'couple', path: '/couple', label: 'Save the Date', ariaLabel: 'Page 2: The Couple and Wedding Date' },
    { id: 'families', path: '/families', label: 'Families', ariaLabel: 'Page 3: The Families and Ceremony' },
    { id: 'venue', path: '/venue', label: 'Countdown & Venue', ariaLabel: 'Page 4: Countdown and Venue' },
  ],
};

