/* Sur – सुर
 * Public & Private Cloud Edition with Share Links and Author Names.
 */
(function () {
  'use strict';

  /* ---------- constants ---------- */
  const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxOISRTHOTSNI1zBageSWrnXIUDBvGLCRVB8JC5kZoj0UISEP1YLGpWSP9zoDW7T7yJ/exec';

  const KEY = 'sur.v1';
  // App release version. Shown in the footer of the Settings page.
  // On each release, bump this AND the CACHE name in sw.js so users get fresh assets.
  const APP_VERSION = '25';
  const CLOUD_COLLECTION_ID = 'cloud-collection';
  const MY_STUTIS_COLLECTION_ID = 'c-mine';
  const MY_STUTIS_COLLECTION_NAME = 'My Stutis · मेरी स्तुतियाँ';
  const DELETED_ITEMS_COLLECTION_ID = 'deleted-items';
  const TRASH_RETENTION_MS = 30 * 24 * 60 * 60 * 1000;
  const RETIRED_SAMPLE_IDS = new Set(['s-ganesh-1', 's-navratri-1', 's-rajbhog-1', 's-aarti-1']);
  const LANGS = [
    ['hi', 'Hindi', 'हिन्दी'], ['sa', 'Sanskrit', 'संस्कृत'], ['mr', 'Marathi', 'मराठी'],
    ['gu', 'Gujarati', 'ગુજરાતી'], ['pa', 'Punjabi', 'ਪੰਜਾਬੀ'], ['ne', 'Nepali', 'नेपाली'],
    ['bn', 'Bengali', 'বাংলা'], ['as', 'Assamese', 'असमीया'], ['or', 'Odia', 'ଓଡ଼ିଆ'],
    ['raj', 'Rajasthani', 'राजस्थानी'], ['bho', 'Bhojpuri', 'भोजपुरी'], ['mai', 'Maithili', 'मैथिली']
  ];
  const OCR = { hi: 'hin', sa: 'san', mr: 'mar', gu: 'guj', pa: 'pan', ne: 'nep', bn: 'ben', as: 'asm', or: 'ori', raj: 'hin', bho: 'hin', mai: 'hin' };
  const RULES = { raj: 'hi', bho: 'hi', mai: 'hi' };
  const CATEGORIES = [['stuti', 'Stuti'], ['aarti', 'Aarti'], ['chalisa', 'Chalisa'], ['bhajan', 'Bhajan'], ['mantra', 'Mantra'], ['other', 'Other']];
  const ADMIN_PASSPHRASE = 'pspspspsps';

  const UI_LANGS = [
    ['en', 'English', 'English'],
    ['hi', 'Hindi', 'हिन्दी']
  ];

  const TRANSLATIONS = {
    en: {
      start: 'Start',
      done: 'Done',
      read: 'Read',
      edit: 'Edit',
      library: 'Library',
      add: 'Make',
      yourPrayers: 'Your prayers, in your order.',
      yourSequence: 'Sequence',
      sequenceOptions: 'Options',
      hideSequence: 'Hide',
      showSequence: 'Show',
      noSequenceItems: 'No stutis selected yet',
      sequenceItemCount: '{} stutis',
      sequenceItemCountSingular: '{} stuti',
      chooseCollection: 'Choose a collection to explore.',
      addToYourSur: 'Add to your Sur',
      removeFromYourSur: 'Remove from your Sur',
      removedFromSur: 'Removed from your Sur',
      backHome: 'Back to Home',
      hideTopMenu: 'Hide top menu',
      showTopMenu: 'Show top menu',
      stutiCount: '{} stutis',
      stutiCountSingular: '{} stuti',
      addToSequence: 'Add to your sequence',
      addToSequenceDesc: 'Pick from whole collections or single stutis.',
      nothingYet: 'Nothing yet. Add items below.',
      writeNew: 'Write a new stuti',
      buildSur: 'Build your Sur',
      editSur: 'Edit your Sur',
      selectRead: 'Select what to read',
      quickRead: 'Quick Read',
      quickReadDesc: 'Choose a single stuti to read right now.',
      nothingToRead: 'Nothing to read yet',
      completed: 'Completed',
      startAgain: 'Start again',
      chooseAnother: 'Choose another',
      search: 'Search...',
      all: 'All',
      collections: 'Collections',
      addToCollections: 'Add to collections',
      chooseCollections: 'Choose collections',
      addCommunityCopyDesc: 'A private copy stays in My Stutis. You can also add it to other collections.',
      noOtherCollections: 'No other collections yet. This copy will still be saved in My Stutis.',
      addedToCollections: 'Added to your collections.',
      noStutis: 'No stutis here yet.',
      noMatches: 'No matches.',
      noCollectionsYet: 'No collections yet.',
      language: 'Language',
      category: 'Category',
      deity: 'Deity',
      title: 'Title',
      theme: 'Theme',
      private: 'Private',
      public: 'Public',
      publicOption: 'Public (Publish to Cloud for everyone)',
      privateOption: 'Private (Keep on this device only)',
      publisherName: 'Publisher name',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      undo: 'Undo',
      copy: 'Copy',
      shareLink: 'Share Link',
      whatsappShare: 'Share on WhatsApp',
      whatsappShareMessage: 'Come to Sur and read this stuti: {}',
      shareLinkCopied: 'Share link copied.',
      shareLinkInvalid: 'This share link is incomplete or invalid. Ask the sender to share it again.',
      shareLinkUnsupported: 'This share link needs a newer browser. Update your browser and try again.',
      shareLinkGenerationFailed: 'Could not prepare the share link. Please try again.',
      copyLinkManually: 'Select the link and copy it.',
      exportJSON: 'Export JSON',
      importJSON: 'Import JSON',
      close: 'Close',
      back: 'Back',
      next: 'Next',
      addPage: '+ Add page',
      removePage: 'Remove page',
      original: 'Original',
      english: 'English',
      both: 'Both',
      dark: 'Dark',
      light: 'Light',
      settings: 'Settings',
      createCollection: '+ Collection',
      enterCollectionName: 'Enter collection name',
      deleteCollectionConfirm: 'Move collection "{}" to Deleted Items? Its stutis will stay in My Stutis. You can restore the collection for 30 days.',
      deletedItems: 'Deleted Items',
      deletedItemsCount: '{} items',
      openDeletedItems: 'Open Deleted Items',
      trashStuti: 'Stuti',
      trashCollection: 'Collection',
      restore: 'Restore',
      deletedExpires: 'Permanently deleted in {} days',
      stutiMovedToTrash: 'Stuti moved to Deleted Items.',
      collectionMovedToTrash: 'Collection moved to Deleted Items.',
      restoredFromTrash: 'Restored.',
      trashEmpty: 'Nothing in Deleted Items.',
      trashItemExpired: 'This item has expired from Deleted Items.',
      wholeCollection: 'Add all',
      wholeCollectionDesc: 'Whole collection · {} stutis',
      pages: 'page',
      pages_plural: 'pages',
      by: 'By',
      deleteConfirm: 'Move this stuti to Deleted Items? You can restore it for 30 days.',
      hideCommunityStutiConfirm: 'Hide this community stuti on this device for 30 days? It will not be deleted from the Community Library.',
      addFirst: 'Add something first',
      stuti: 'stuti',
      of: 'of',
      home: 'Home',
      libraryTitle: 'Library',
      moveUp: 'Move up',
      moveDown: 'Move down',
      removeFromSequence: 'Remove',
      selectTitle: 'Select what to read',
      addTitle: 'Add new stuti',
      editTitle: 'Edit stuti',
      settingsTitle: 'Settings',
      pageLabel: 'Page',
      resume: 'Continue',
      appearance: 'Appearance',
      seeAllPrayers: 'See all prayers',
      adminMode: 'Admin mode',
      adminPassword: 'Enter admin password',
      adminUnlocked: 'Admin mode is unlocked for this tab.',
      adminLocked: 'Enter the admin password to edit or delete any stuti.',
      lockAdmin: 'Lock admin mode',
      unlockAdmin: 'Unlock admin mode',
      adminNote: 'This passphrase is part of the app code and is not a secure authentication system.',
      camera: 'Camera',
      uploadPhoto: 'Upload Photo',
      cropImage: 'Crop Image',
      cropExtract: 'Crop & Extract Text',
      typePageContent: 'Type page content…',
      englishTranslitPlaceholder: 'English transliteration (auto-generated, editable)',
      textLabel: 'Text',
      editable: 'editable',
      addedToSur: 'Added to your Sur',
      copiedToLibrary: 'Copied to your library',
      pleaseAddTitle: 'Please add a title',
      addAtLeastOnePage: 'Add at least one page',
      pleaseEnterAuthor: 'Please enter your name for publishing',
      update: 'Update',
      updatingCloud: 'Updating Community Library...',
      cloudUpdated: 'Community Library stutis updated!',
      cloudUpdateFailed: 'Failed to update Community Library',
      viewCount: '{} views',
      viewCountSingular: '{} view',
      uniqueViewCount: '{} unique viewers',
      hideReaderControls: 'Hide top controls',
      showReaderControls: 'Show top controls'
    },
    hi: {
      start: 'शुरू',
      done: 'हो गया',
      read: 'पढ़ें',
      edit: 'संपादित करें',
      library: 'लाइब्रेरी',
      add: 'बनाएँ',
      yourPrayers: 'आपकी प्रार्थनाएं, आपके क्रम में।',
      yourSequence: 'क्रम',
      sequenceOptions: 'विकल्प',
      hideSequence: 'छिपाएँ',
      showSequence: 'दिखाएँ',
      noSequenceItems: 'अभी कोई स्तुति नहीं चुनी',
      sequenceItemCount: '{} स्तुतियाँ',
      sequenceItemCountSingular: '{} स्तुति',
      chooseCollection: 'देखने के लिए एक संग्रह चुनें।',
      addToYourSur: 'अपने सुर में जोड़ें',
      removeFromYourSur: 'अपने सुर से हटाएँ',
      removedFromSur: 'आपके सुर से हटा दिया गया',
      backHome: 'होम पर वापस जाएँ',
      hideTopMenu: 'ऊपर का मेनू छिपाएँ',
      showTopMenu: 'ऊपर का मेनू दिखाएँ',
      stutiCount: '{} स्तुतियाँ',
      stutiCountSingular: '{} स्तुति',
      addToSequence: 'अपने क्रम में जोड़ें',
      addToSequenceDesc: 'पूरे संग्रह या किसी एक स्तुति से चुनें।',
      nothingYet: 'अभी कुछ नहीं। नीचे से आइटम जोड़ें।',
      writeNew: '+ नई स्तुति लिखें',
      buildSur: 'अपना सुर बनाएं',
      editSur: 'अपना सुर संपादित करें',
      selectRead: 'पढ़ने के लिए चुनें',
      quickRead: 'तुरंत पढ़ें',
      quickReadDesc: 'अभी एक स्तुति चुनकर पढ़ें।',
      nothingToRead: 'पढ़ने के लिए कुछ नहीं',
      completed: 'पूर्ण हो गया',
      startAgain: 'फिर से शुरू करें',
      chooseAnother: 'दूसरा चुनें',
      search: 'खोजें...',
      all: 'सभी',
      collections: 'संग्रह',
      addToCollections: 'संग्रहों में जोड़ें',
      chooseCollections: 'संग्रह चुनें',
      addCommunityCopyDesc: 'निजी कॉपी मेरी स्तुतियों में रहेगी। आप इसे अन्य संग्रहों में भी जोड़ सकते हैं।',
      noOtherCollections: 'अभी कोई अन्य संग्रह नहीं है। कॉपी मेरी स्तुतियों में सहेजी जाएगी।',
      addedToCollections: 'आपके संग्रहों में जोड़ दिया गया।',
      noStutis: 'यहां अभी कोई स्तुति नहीं है।',
      noMatches: 'कोई परिणाम नहीं मिला।',
      noCollectionsYet: 'अभी कोई संग्रह नहीं है।',
      language: 'भाषा',
      category: 'श्रेणी',
      deity: 'देवता',
      title: 'शीर्षक',
      theme: 'थीम',
      private: 'निजी',
      public: 'सार्वजनिक',
      publicOption: 'सार्वजनिक (सभी के लिए क्लाउड पर प्रकाशित करें)',
      privateOption: 'निजी (केवल इसी डिवाइस पर रखें)',
      publisherName: 'प्रकाशक का नाम',
      save: 'सहेजें',
      cancel: 'रद्द करें',
      delete: 'हटाएं',
      undo: 'वापस लें',
      copy: 'कॉपी',
      shareLink: 'लिंक साझा करें',
      whatsappShare: 'WhatsApp पर साझा करें',
      whatsappShareMessage: 'सुर पर आएँ और यह स्तुति पढ़ें: {}',
      shareLinkCopied: 'साझा करने का लिंक कॉपी हो गया।',
      shareLinkInvalid: 'यह साझा लिंक अधूरा या अमान्य है। भेजने वाले से इसे फिर से साझा करने को कहें।',
      shareLinkUnsupported: 'इस साझा लिंक के लिए नया ब्राउज़र चाहिए। कृपया अपना ब्राउज़र अपडेट करें।',
      shareLinkGenerationFailed: 'साझा लिंक तैयार नहीं हो सका। कृपया फिर से कोशिश करें।',
      copyLinkManually: 'लिंक चुनें और कॉपी करें।',
      exportJSON: 'JSON निर्यात',
      importJSON: 'JSON आयात',
      close: 'बंद करें',
      back: 'पीछे',
      next: 'आगे',
      addPage: '+ पेज जोड़ें',
      removePage: 'पेज हटाएं',
      original: 'मूल',
      english: 'अंग्रेजी',
      both: 'दोनों',
      dark: 'अंधेरा',
      light: 'रोशनी',
      settings: 'सेटिंग्स',
      createCollection: '+ संग्रह',
      enterCollectionName: 'संग्रह का नाम दर्ज करें',
      deleteCollectionConfirm: '"{}" संग्रह को हटाए गए आइटम में भेजें? इसकी स्तुतियाँ मेरे स्तुति संग्रह में रहेंगी। संग्रह 30 दिनों तक वापस पाया जा सकता है।',
      deletedItems: 'हटाए गए आइटम',
      deletedItemsCount: '{} आइटम',
      openDeletedItems: 'हटाए गए आइटम खोलें',
      trashStuti: 'स्तुति',
      trashCollection: 'संग्रह',
      restore: 'वापस लाएँ',
      deletedExpires: '{} दिनों में स्थायी रूप से हटेगा',
      stutiMovedToTrash: 'स्तुति हटाए गए आइटम में भेजी गई।',
      collectionMovedToTrash: 'संग्रह हटाए गए आइटम में भेजा गया।',
      restoredFromTrash: 'वापस लाया गया।',
      trashEmpty: 'हटाए गए आइटम खाली हैं।',
      trashItemExpired: 'यह आइटम हटाए गए आइटम से स्थायी रूप से हट चुका है।',
      wholeCollection: 'सब जोड़ें',
      wholeCollectionDesc: 'पूरा संग्रह · {} स्तुतियाँ',
      pages: 'पेज',
      pages_plural: 'पेज',
      by: 'द्वारा',
      deleteConfirm: 'इस स्तुति को हटाए गए आइटम में भेजें? इसे 30 दिनों तक वापस पाया जा सकता है।',
      hideCommunityStutiConfirm: 'इस सामुदायिक स्तुति को 30 दिनों के लिए केवल इस डिवाइस से छिपाएँ? यह सामुदायिक लाइब्रेरी से नहीं हटेगी।',
      addFirst: 'पहले कुछ जोड़ें',
      stuti: 'स्तुति',
      of: 'में से',
      home: 'होम',
      libraryTitle: 'लाइब्रेरी',
      moveUp: 'ऊपर करें',
      moveDown: 'नीचे करें',
      removeFromSequence: 'हटाएँ',
      selectTitle: 'पढ़ने के लिए चुनें',
      addTitle: 'नई स्तुति जोड़ें',
      editTitle: 'स्तुति संपादित करें',
      settingsTitle: 'सेटिंग्स',
      pageLabel: 'पेज',
      resume: 'जारी रखें',
      appearance: 'दिखावट',
      seeAllPrayers: 'सभी स्तुतियाँ देखें',
      adminMode: 'व्यवस्थापक मोड',
      adminPassword: 'व्यवस्थापक पासवर्ड दर्ज करें',
      adminUnlocked: 'इस टैब के लिए व्यवस्थापक मोड खुला है।',
      adminLocked: 'किसी भी स्तुति को संपादित या हटाने के लिए व्यवस्थापक पासवर्ड दर्ज करें।',
      lockAdmin: 'व्यवस्थापक मोड लॉक करें',
      unlockAdmin: 'व्यवस्थापक मोड अनलॉक करें',
      adminNote: 'यह पासफ़्रेज़ ऐप कोड का हिस्सा है और सुरक्षित प्रमाणीकरण प्रणाली नहीं है।',
      camera: 'कैमरा',
      uploadPhoto: 'फोटो अपलोड करें',
      cropImage: 'फोटो क्रॉप करें',
      cropExtract: 'क्रॉप करें और टेक्स्ट निकालें',
      typePageContent: 'पेज का पाठ यहाँ लिखें…',
      englishTranslitPlaceholder: 'अंग्रेजी लिप्यंतरण (स्वतः जनरेट, संपादन योग्य)',
      textLabel: 'पाठ',
      editable: 'संपादन योग्य',
      addedToSur: 'आपके सुर में जोड़ा गया',
      copiedToLibrary: 'आपकी लाइब्रेरी में कॉपी किया गया',
      pleaseAddTitle: 'कृपया एक शीर्षक दर्ज करें',
      addAtLeastOnePage: 'कम से कम एक पेज जोड़ें',
      pleaseEnterAuthor: 'प्रकाशन के लिए अपना नाम दर्ज करें',
      update: 'अपडेट',
      updatingCloud: 'क्लाउड कम्युनिटी अपडेट हो रही है...',
      cloudUpdated: 'क्लाउड कम्युनिटी स्तुतियाँ अपडेट हुईं!',
      cloudUpdateFailed: 'क्लाउड कम्युनिटी अपडेट करने में विफल',
      viewCount: '{} बार देखा गया',
      viewCountSingular: '{} बार देखा गया',
      uniqueViewCount: '{} अलग दर्शक',
      hideReaderControls: 'ऊपर के विकल्प छिपाएँ',
      showReaderControls: 'ऊपर के विकल्प दिखाएँ'
    }
  };

  const t = (key) => {
    const lang = S.settings.uiLang || 'en';
    return TRANSLATIONS[lang][key] || TRANSLATIONS.en[key] || key;
  };

  const KNOWN_TRANSLATIONS = {
    'Deleted Items': 'हटाए गए आइटम',
    'Stuti': 'स्तुति',
    'Aarti': 'आरती',
    'Chalisa': 'चालीसा',
    'Bhajan': 'भजन',
    'Mantra': 'मंत्र',
    'Other': 'अन्य',
    'Hindi': 'हिन्दी',
    'Sanskrit': 'संस्कृत',
    'English': 'अंग्रेजी',
    'Marathi': 'मराठी',
    'Gujarati': 'गुजराती',
    'Punjabi': 'पंजाबी',
    'Bengali': 'बांग्ला',
    'Nepali': 'नेपाली',
    'Assamese': 'असमिया',
    'Odia': 'ओडिया',
    'Rajasthani': 'राजस्थानी',
    'Bhojpuri': 'भोजपुरी',
    'Maithili': 'मैथिली',
    'Ganesh Ji': 'गणेश जी',
    'Navratri Stuti': 'नवरात्रि स्तुति',
    'Raj Bhog': 'राज भोग',
    'Community Library': 'कम्युनिटी लाइब्रेरी',
    'Cloud Community Library': 'कम्युनिटी लाइब्रेरी',
    'Update': 'अपडेट',
    'My Stutis': 'मेरी स्तुतियाँ',
    'By': 'द्वारा',
    'page': 'पेज',
    'pages': 'पेज',
    'स्तुति': 'Stuti',
    'आरती': 'Aarti',
    'चालीसा': 'Chalisa',
    'भजन': 'Bhajan',
    'मंत्र': 'Mantra',
    'अन्य': 'Other',
    'हिन्दी': 'Hindi',
    'संस्कृत': 'Sanskrit',
    'अंग्रेजी': 'English',
    'मराठी': 'Marathi',
    'गुजराती': 'Gujarati',
    'पंजाबी': 'Punjabi',
    'बांग्ला': 'Bengali',
    'नेपाली': 'Nepali',
    'असमिया': 'Assamese',
    'असमीया': 'Assamese',
    'ओडिया': 'Odia',
    'राजस्थानी': 'Rajasthani',
    'भोजपुरी': 'Bhojpuri',
    'मैथिली': 'Maithili',
    'गणेश जी': 'Ganesh Ji',
    'नवरात्रि स्तुति': 'Navratri Stuti',
    'राज भोग': 'Raj Bhog',
    'कम्युनिटी लाइब्रेरी': 'Community Library',
    'क्लाउड कम्युनिटी लाइब्रेरी': 'Community Library',
    'अपडेट': 'Update',
    'मेरी स्तुतियाँ': 'My Stutis',
    'द्वारा': 'By',
    'पेज': 'page'
  };

  // Simple translation function for user-created content
  async function translateText(text, targetLang) {
    if (!text || targetLang === 'en') return text;
    if (KNOWN_TRANSLATIONS[text]) return KNOWN_TRANSLATIONS[text];
    
    // Try to translate using Google Translate (unofficial API)
    try {
      const response = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`);
      const data = await response.json();
      if (data && data[0] && data[0][0] && data[0][0][0]) {
        return data[0][0][0];
      }
    } catch (e) {
      console.warn('Translation failed:', e);
    }
    
    return text;
  }

  // Synchronous translation for display (uses cache or returns original)
  const translateDisplay = (text) => {
    if (!text || typeof text !== 'string') return text;
    
    const lang = S.settings.uiLang || 'en';
    
    // 1. Bilingual split format: "English · Hindi"
    if (text.includes(' · ')) {
      const parts = text.split(' · ');
      if (parts.length === 2) {
        const hasDevanagari0 = /[ऀ-ॿ]/.test(parts[0]);
        const hasDevanagari1 = /[ऀ-ॿ]/.test(parts[1]);
        if (!hasDevanagari0 && hasDevanagari1) {
          return lang === 'hi' ? parts[1].trim() : parts[0].trim();
        } else if (hasDevanagari0 && !hasDevanagari1) {
          return lang === 'hi' ? parts[0].trim() : parts[1].trim();
        }
      }
    }
    
    // 2. Exact match in dictionary
    if (KNOWN_TRANSLATIONS[text]) {
      const trans = KNOWN_TRANSLATIONS[text];
      const transIsHindi = /[ऀ-ॿ]/.test(trans);
      if (lang === 'hi' && transIsHindi) return trans;
      if (lang === 'en' && !transIsHindi) return trans;
    }
    
    // If language matches text language, return as-is
    const isHindi = /[ऀ-ॿ]/.test(text);
    if (lang === 'hi' && isHindi) return text;
    if (lang === 'en' && !isHindi) return text;
    
    // 3. For custom English to Hindi phrases
    if (lang === 'hi' && !isHindi) {
      const wordsToHindi = [
        ['Community Library', 'कम्युनिटी लाइब्रेरी'],
        ['Navratri Stuti', 'नवरात्रि स्तुति'],
        ['Ganesh Ji', 'गणेश जी'],
        ['Raj Bhog', 'राज भोग'],
        ['My Stutis', 'मेरी स्तुतियाँ'],
        ['Chalisa', 'चालीसा'],
        ['Bhajan', 'भजन'],
        ['Mantra', 'मंत्र'],
        ['Aarti', 'आरती'],
        ['Stutis', 'स्तुतियाँ'],
        ['Stuti', 'स्तुति'],
        ['Ganesh', 'गणेश'],
        ['Durga', 'दुर्गा'],
        ['Shiva', 'शिव'],
        ['Krishna', 'कृष्ण'],
        ['Ram', 'राम'],
        ['Hanuman', 'हनुमान'],
        ['Navratri', 'नवरात्रि'],
        ['Raj', 'राज'],
        ['Bhog', 'भोग'],
        ['Cloud', 'क्लाउड'],
        ['My', 'मेरी'],
        ['Ji', 'जी']
      ];
      
      let result = text;
      for (const [en, hi] of wordsToHindi) {
        result = result.replace(new RegExp('\\b' + en + '\\b', 'gi'), hi);
      }
      return result;
    }
    
    // 4. For Hindi to English custom transliteration
    if (lang === 'en' && isHindi && window.Translit) {
      const roman = window.Translit.transliterate(text, 'hi', 'standard');
      return roman.replace(/\b\w/g, (c) => c.toUpperCase());
    }
    
    return text;
  };

  const categoryName = (category) => {
    const name = (CATEGORIES.find(([id]) => id === category) || [category, category])[1];
    return translateDisplay(name);
  };

  /* ---------- helpers ---------- */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const uid = () => (window.crypto && crypto.randomUUID) ? crypto.randomUUID()
    : 'id-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const ensureArray = (val) => Array.isArray(val) ? val : (val ? [val] : []);

  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    if (props) {
      for (const [k, v] of Object.entries(props)) {
        if (v == null || v === false) continue;
        if (k === 'class') el.className = v;
        else if (k === 'text') el.textContent = v;
        else if (k === 'value') el.value = v;
        else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
        else if (v === true) el.setAttribute(k, '');
        else el.setAttribute(k, v);
      }
    }
    for (const kid of kids.flat(2)) {
      if (kid == null || kid === false) continue;
      el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    }
    return el;
  }
  const btn = (label, onclick, cls) => h('button', { class: 'btn ' + (cls || ''), type: 'button', onclick, text: label });
  const link = (label, href, cls) => h('a', { class: 'btn ' + (cls || ''), href, text: label });

  function toast(msg, action = null) {
    let timer;
    const dismiss = () => {
      clearTimeout(timer);
      t.classList.remove('show');
      setTimeout(() => t.remove(), 300);
    };
    const t = h('div', { class: 'toast', role: 'status', 'aria-live': 'polite' },
      h('span', { text: msg }),
      action ? h('button', {
        class: 'toast-action',
        type: 'button',
        text: action.label,
        onclick: () => {
          dismiss();
          action.onClick();
        }
      }) : null);
    document.body.append(t);
    setTimeout(() => t.classList.add('show'), 10);
    timer = setTimeout(dismiss, action ? 6000 : 2400);
  }

  function showConfirmDialog(message, onConfirm) {
    const titleId = 'confirm-title-' + uid();
    const messageId = 'confirm-message-' + uid();
    const previousFocus = document.activeElement;
    let cancelButton;
    let deleteButton;
    const dialog = h('div', {
      class: 'dialog-backdrop',
      onclick: (event) => {
        if (event.target === dialog) close();
      }
    });
    const close = () => {
      document.removeEventListener('keydown', onKeyDown);
      dialog.remove();
      if (previousFocus?.isConnected) previousFocus.focus();
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        close();
      } else if (event.key === 'Tab') {
        const first = cancelButton;
        const last = deleteButton;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    cancelButton = btn(t('cancel'), close, 'ghost');
    deleteButton = btn(t('delete'), () => {
      close();
      onConfirm();
    }, 'danger');
    dialog.append(h('section', {
      class: 'dialog-card',
      role: 'alertdialog',
      'aria-modal': 'true',
      'aria-labelledby': titleId,
      'aria-describedby': messageId
    },
      h('h2', { id: titleId, text: t('delete') }),
      h('p', { id: messageId, text: message }),
      h('div', { class: 'row dialog-actions' }, cancelButton, deleteButton)));
    document.addEventListener('keydown', onKeyDown);
    document.body.append(dialog);
    cancelButton.focus();
  }

  async function copyShareLink(url) {
    try {
      await navigator.clipboard.writeText(url);
      toast(t('shareLinkCopied'));
    } catch (error) {
      console.warn('Could not copy share link:', error);
      showShareLinkDialog(url);
    }
  }

  async function copyStutiShareLink(stuti) {
    try {
      await copyShareLink(await generateShareLink(stuti));
    } catch (error) {
      console.error('Could not prepare stuti share link:', error);
      toast(t('shareLinkGenerationFailed'));
    }
  }

  async function shareStutiOnWhatsApp(stuti, popup) {
    try {
      const shareUrl = await generateShareLink(stuti);
      const message = `${t('whatsappShareMessage').replace('{}', translateDisplay(stuti.title))}\n${shareUrl}`;
      const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
      if (popup) popup.location.replace(whatsappUrl);
      else window.location.href = whatsappUrl;
    } catch (error) {
      popup?.close();
      console.error('Could not prepare stuti WhatsApp share:', error);
      toast(t('shareLinkGenerationFailed'));
    }
  }

  function whatsappShareButton(stuti) {
    const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    icon.setAttribute('viewBox', '0 0 24 24');
    icon.setAttribute('aria-hidden', 'true');
    icon.setAttribute('focusable', 'false');
    icon.classList.add('whatsapp-icon');
    const bubble = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    bubble.setAttribute('d', 'M12 2a10 10 0 0 0-8.7 15L2 22l5.2-1.4A10 10 0 1 0 12 2Z');
    const phone = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    phone.setAttribute('d', 'M7.4 8.2c.4 3.6 4.8 8 8.4 8.4l1.2-1.5-2.2-1.1-1.2.9a8.4 8.4 0 0 1-3.3-3.3l.9-1.2-1.1-2.2Z');
    icon.append(bubble, phone);
    return h('a', {
      class: 'btn small icon-button whatsapp-share',
      href: '#',
      title: t('whatsappShare'),
      'aria-label': t('whatsappShare'),
      onclick: (event) => {
        event.preventDefault();
        shareStutiOnWhatsApp(stuti, window.open('about:blank', '_blank'));
      }
    }, icon);
  }

  function showShareLinkDialog(url) {
    const previousFocus = document.activeElement;
    const input = h('input', {
      type: 'text',
      value: url,
      readonly: true,
      'aria-label': t('shareLink')
    });
    const dialog = h('div', {
      class: 'dialog-backdrop',
      onclick: (event) => {
        if (event.target === dialog) close();
      }
    });
    const close = () => {
      document.removeEventListener('keydown', onKeyDown);
      dialog.remove();
      if (previousFocus?.isConnected) previousFocus.focus();
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') close();
    };
    const copyButton = btn(t('copy'), async () => {
      try {
        await navigator.clipboard.writeText(url);
        close();
        toast(t('shareLinkCopied'));
      } catch (error) {
        console.warn('Could not copy share link from dialog:', error);
        input.focus();
        input.select();
        toast(t('copyLinkManually'));
      }
    }, 'primary');
    dialog.append(h('section', {
      class: 'dialog-card',
      role: 'dialog',
      'aria-modal': 'true',
      'aria-label': t('shareLink')
    },
      h('h2', { text: t('shareLink') }),
      input,
      h('div', { class: 'row dialog-actions' },
        btn(t('close'), close, 'ghost'),
        copyButton)));
    document.addEventListener('keydown', onKeyDown);
    document.body.append(dialog);
    setTimeout(() => {
      input.focus();
      input.select();
    }, 0);
  }

  function showCreateCollectionDialog(onCreated = () => {}) {
    const nameInput = h('input', { type: 'text', placeholder: t('enterCollectionName') });
    const dialog = h('div', { class: 'dialog', style: 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.8);display:flex;align-items:center;justify-content:center;z-index:1000' },
      h('div', { class: 'card', style: 'padding:20px;max-width:400px;width:90%' },
        h('h2', { text: t('createCollection') }),
        nameInput,
        h('div', { class: 'row', style: 'margin-top:20px' },
          btn(t('cancel'), () => dialog.remove(), 'ghost'),
          btn(t('save'), () => {
            const name = nameInput.value.trim();
            if (!name) return toast('Please enter a collection name');
            if (S.collections.some((c) => c.name.toLowerCase() === name.toLowerCase())) {
              return toast('A collection with that name already exists');
            }
            S.collections.push({ id: 'c-' + uid(), name, builtin: false });
            saveLocal();
            toast('Collection created: ' + name);
            dialog.remove();
            onCreated();
          }, 'primary')
        )
      )
    );
    document.body.append(dialog);
    setTimeout(() => nameInput.focus(), 100);
  }

  function showCommunityCollectionDialog(stuti, onAdded = () => {}) {
    const existingCopy = S.customStutis.find((item) => item.sourceCommunityId === stuti.id);
    const destinations = editableCollections().filter((collection) => collection.id !== MY_STUTIS_COLLECTION_ID);
    const selectedIds = new Set(ensureArray(existingCopy?.collectionId).filter((id) => id !== MY_STUTIS_COLLECTION_ID));
    const options = destinations.map((collection) => {
      const checkbox = h('input', {
        type: 'checkbox',
        checked: selectedIds.has(collection.id),
        onchange: (event) => {
          if (event.target.checked) selectedIds.add(collection.id);
          else selectedIds.delete(collection.id);
        }
      });
      return h('label', { class: 'collection-picker-option' },
        checkbox,
        h('span', { text: `${translateDisplay(collection.name)} (${stutisIn(collection.id).length})` }));
    });
    if (!options.length) {
      options.push(h('p', { class: 'muted', text: t('noOtherCollections') }));
    }

    const dialog = h('div', {
      class: 'dialog-backdrop',
      onclick: (event) => {
        if (event.target === dialog) close();
      }
    });
    const close = () => dialog.remove();
    const save = () => {
      let copy = existingCopy;
      if (!copy) {
        copy = clone(stuti);
        copy.id = uid();
        copy.isPrivate = true;
        copy.sourceCommunityId = stuti.id;
        S.customStutis.push(copy);
      }
      copy.collectionId = [...new Set([MY_STUTIS_COLLECTION_ID, ...selectedIds])];
      const savedCopy = S.stutis.find((item) => item.id === copy.id);
      if (savedCopy && savedCopy !== copy) savedCopy.collectionId = copy.collectionId;
      else if (!savedCopy) S.stutis.push(copy);
      saveLocal();
      close();
      toast(t('addedToCollections'));
      onAdded();
    };
    const myCollection = colOf(MY_STUTIS_COLLECTION_ID);
    dialog.append(h('section', {
      class: 'dialog-card',
      role: 'dialog',
      'aria-modal': 'true',
      'aria-label': t('chooseCollections')
    },
      h('h2', { text: t('chooseCollections') }),
      h('p', { class: 'muted', text: t('addCommunityCopyDesc') }),
      h('div', { class: 'collection-picker-list' },
        h('label', { class: 'collection-picker-option' },
          h('input', { type: 'checkbox', checked: true, disabled: true }),
          h('span', { text: translateDisplay(myCollection?.name || MY_STUTIS_COLLECTION_NAME) })),
        ...options),
      h('div', { class: 'row dialog-actions' },
        btn(t('cancel'), close, 'ghost'),
        btn(t('save'), save, 'primary'))));
    document.body.append(dialog);
  }

  function canDeleteCollection(collection) {
    return collection.id !== MY_STUTIS_COLLECTION_ID
      && collection.id !== CLOUD_COLLECTION_ID
      && collection.id !== DELETED_ITEMS_COLLECTION_ID;
  }

  function deleteCollection(collection, onDeleted = () => {}) {
    if (!canDeleteCollection(collection)) return;
    const message = t('deleteCollectionConfirm').replace('{}', translateDisplay(collection.name));
    showConfirmDialog(message, () => {
      const containedStutiIds = new Set(stutisIn(collection.id).map((stuti) => stuti.id));
      const membershipIds = [...new Set([...S.stutis, ...S.customStutis]
        .filter((stuti) => ensureArray(stuti.collectionId).includes(collection.id))
        .map((stuti) => stuti.id))];
      const pathEntries = S.path
        .map((step, index) => ({ step, index }))
        .filter(({ step }) => step.type === 'collection' && step.id === collection.id)
        .map(({ step, index }) => ({ step: clone(step), index }));
      const trashEntry = {
        trashId: uid(),
        type: 'collection',
        item: clone(collection),
        deletedAt: Date.now(),
        collectionIndex: S.collections.findIndex((item) => item.id === collection.id),
        membershipIds,
        pathEntries
      };
      S.trash.push(trashEntry);
      S.collections = S.collections.filter((item) => item.id !== collection.id);
      ensureMyStutisCollection(S.collections);
      const customStutiIds = new Set(S.customStutis.map((stuti) => stuti.id));
      S.stutis.forEach((stuti) => {
        stuti.collectionId = ensureArray(stuti.collectionId).filter((id) => id !== collection.id);
        if (containedStutiIds.has(stuti.id) || customStutiIds.has(stuti.id)) {
          addCollectionMembership(stuti, MY_STUTIS_COLLECTION_ID);
        }
      });
      S.customStutis.forEach((stuti) => {
        stuti.collectionId = ensureArray(stuti.collectionId).filter((id) => id !== collection.id);
        addCollectionMembership(stuti, MY_STUTIS_COLLECTION_ID);
      });
      const retainedOverrides = S.stutis
        .filter((stuti) => containedStutiIds.has(stuti.id) && !customStutiIds.has(stuti.id))
        .map((stuti) => clone(stuti));
      S.customStutis.push(...retainedOverrides);
      S.path = S.path.filter((step) => step.type !== 'collection' || step.id !== collection.id);
      cleanPath();
      saveLocal();
      scheduleTrashPurge();
      renderSequenceDock();
      toast(t('collectionMovedToTrash'), {
        label: t('undo'),
        onClick: () => {
          if (restoreTrashItem(trashEntry.trashId)) route();
        }
      });
      onDeleted();
    });
  }

  function deleteStuti(stuti, onDeleted = () => {}) {
    const isFromCloud = ensureArray(stuti.collectionId).includes(CLOUD_COLLECTION_ID);
    const message = t(isFromCloud ? 'hideCommunityStutiConfirm' : 'deleteConfirm');
    showConfirmDialog(message, () => {
      const stutiIndex = S.stutis.findIndex((item) => item.id === stuti.id);
      const customIndex = S.customStutis.findIndex((item) => item.id === stuti.id);
      const pathEntries = S.path
        .map((step, index) => ({ step, index }))
        .filter(({ step }) => step.type === 'stuti' && step.id === stuti.id)
        .map(({ step, index }) => ({ step: clone(step), index }));
      const trashEntry = {
        trashId: uid(),
        type: 'stuti',
        item: clone(stuti),
        deletedAt: Date.now(),
        stutiIndex,
        customIndex,
        wasCustom: customIndex >= 0,
        pathEntries
      };
      S.trash.push(trashEntry);
      S.customStutis = S.customStutis.filter((item) => item.id !== stuti.id);
      S.deletedSeedIds = [...new Set([...S.deletedSeedIds, stuti.id])];
      S.stutis = S.stutis.filter((item) => item.id !== stuti.id);
      S.path = S.path.filter((step) => step.type !== 'stuti' || step.id !== stuti.id);
      cleanPath();
      saveLocal();
      scheduleTrashPurge();
      renderSequenceDock();
      toast(t('stutiMovedToTrash'), {
        label: t('undo'),
        onClick: () => {
          if (restoreTrashItem(trashEntry.trashId)) route();
        }
      });
      onDeleted();
    });
  }

  function ensureMyStutisCollection(collections) {
    let collection = collections.find((item) => item.id === MY_STUTIS_COLLECTION_ID);
    if (!collection) {
      collection = { id: MY_STUTIS_COLLECTION_ID, name: MY_STUTIS_COLLECTION_NAME, builtin: false };
      collections.push(collection);
    }
    collection.name = MY_STUTIS_COLLECTION_NAME;
    collection.builtin = false;
    return collection;
  }

  function ensureDeletedItemsCollection(collections) {
    let collection = collections.find((item) => item.id === DELETED_ITEMS_COLLECTION_ID);
    if (!collection) {
      collection = { id: DELETED_ITEMS_COLLECTION_ID, name: 'Deleted Items', builtin: true };
      collections.push(collection);
    }
    collection.name = 'Deleted Items';
    collection.builtin = true;
    return collection;
  }

  function purgeExpiredTrash() {
    const previousCount = S.trash.length;
    S.trash = S.trash.filter((item) => Date.now() - Number(item.deletedAt) < TRASH_RETENTION_MS);
    return S.trash.length !== previousCount;
  }

  function addCollectionMembership(stuti, collectionId) {
    stuti.collectionId = [...new Set([...ensureArray(stuti.collectionId), collectionId])];
  }

  /* ---------- state ---------- */
  function fresh() {
    const seed = clone(window.SUR_SEED || { collections: [], stutis: [] });
    ensureMyStutisCollection(seed.collections);
    ensureDeletedItemsCollection(seed.collections);
    return {
      v: 1, collections: seed.collections, stutis: seed.stutis, customStutis: [], deletedSeedIds: [], trash: [], path: [], pos: null,
      settings: { view: 'both', size: 24, theme: 'light', style: 'standard', uiLang: 'en', sequenceDockHidden: false, readerControlsHidden: false, collectionMenuHidden: false }
    };
  }

  let expiredTrashOnLoad = false;
  let S = loadLocal();
  let trashPurgeTimer = null;
  if (expiredTrashOnLoad) saveLocal();
  scheduleTrashPurge();

  function loadLocal() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const d = JSON.parse(raw);
        d.settings = Object.assign(fresh().settings, d.settings || {});
        // Remove old authorName from settings for backwards compatibility
        if (d.settings.authorName) delete d.settings.authorName;
        d.collections = Array.isArray(d.collections) ? d.collections : fresh().collections;
        d.stutis = Array.isArray(d.stutis) ? d.stutis : [];
        d.customStutis = Array.isArray(d.customStutis) ? d.customStutis : [];
        d.deletedSeedIds = Array.isArray(d.deletedSeedIds) ? d.deletedSeedIds : [];
        d.trash = Array.isArray(d.trash) ? d.trash.filter((item) => item
          && typeof item.trashId === 'string'
          && ['stuti', 'collection'].includes(item.type)
          && item.item
          && Number.isFinite(Number(item.deletedAt))) : [];
        ensureMyStutisCollection(d.collections);
        ensureDeletedItemsCollection(d.collections);
        const unexpiredTrash = d.trash.filter((item) => Date.now() - Number(item.deletedAt) < TRASH_RETENTION_MS);
        expiredTrashOnLoad = unexpiredTrash.length !== d.trash.length;
        d.trash = unexpiredTrash;
        const customStutiIds = new Set(d.customStutis.map((stuti) => stuti.id));
        d.customStutis.forEach((stuti) => addCollectionMembership(stuti, MY_STUTIS_COLLECTION_ID));
        d.stutis.forEach((stuti) => {
          if (customStutiIds.has(stuti.id)) addCollectionMembership(stuti, MY_STUTIS_COLLECTION_ID);
        });

        // Filter out deleted seed stutis
        if (d.deletedSeedIds.length > 0) {
          d.stutis = d.stutis.filter(s => !d.deletedSeedIds.includes(s.id));
        }
        d.stutis = d.stutis.filter((s) => !RETIRED_SAMPLE_IDS.has(s.id)
          || d.customStutis.some((custom) => custom.id === s.id));
        return d;
      }
    } catch (e) {}
    return fresh();
  }

  function scheduleTrashPurge() {
    clearTimeout(trashPurgeTimer);
    if (!S.trash.length) return;
    const expiresAt = Math.min(...S.trash.map((item) => Number(item.deletedAt) + TRASH_RETENTION_MS));
    const delay = Math.max(0, Math.min(expiresAt - Date.now(), 2147483647));
    trashPurgeTimer = setTimeout(() => {
      if (purgeExpiredTrash()) {
        saveLocal();
        if (location.hash.includes(DELETED_ITEMS_COLLECTION_ID)) route();
      }
      scheduleTrashPurge();
    }, delay);
  }

  function restoreTrashItem(trashId) {
    const trashIndex = S.trash.findIndex((item) => item.trashId === trashId);
    if (trashIndex < 0) return false;
    const entry = S.trash[trashIndex];
    if (Date.now() - Number(entry.deletedAt) >= TRASH_RETENTION_MS) {
      S.trash.splice(trashIndex, 1);
      saveLocal();
      scheduleTrashPurge();
      toast(t('trashItemExpired'));
      return false;
    }

    if (entry.type === 'stuti') {
      if (stutiOf(entry.item.id)) return false;
      const stutiIndex = Math.max(0, Math.min(Number(entry.stutiIndex) || 0, S.stutis.length));
      S.stutis.splice(stutiIndex, 0, clone(entry.item));
      if (entry.wasCustom && !S.customStutis.some((stuti) => stuti.id === entry.item.id)) {
        const customIndex = Math.max(0, Math.min(Number(entry.customIndex) || 0, S.customStutis.length));
        S.customStutis.splice(customIndex, 0, clone(entry.item));
      }
      S.deletedSeedIds = S.deletedSeedIds.filter((id) => id !== entry.item.id);
    } else if (entry.type === 'collection') {
      if (colOf(entry.item.id)) return false;
      const collectionIndex = Math.max(0, Math.min(Number(entry.collectionIndex) || 0, S.collections.length));
      S.collections.splice(collectionIndex, 0, clone(entry.item));
      const membershipIds = new Set(Array.isArray(entry.membershipIds) ? entry.membershipIds : []);
      [...S.stutis, ...S.customStutis].forEach((stuti) => {
        if (membershipIds.has(stuti.id)) addCollectionMembership(stuti, entry.item.id);
      });
    } else {
      return false;
    }

    S.trash.splice(trashIndex, 1);
    const pathEntries = Array.isArray(entry.pathEntries) ? entry.pathEntries.slice()
      .sort((a, b) => Number(a.index) - Number(b.index)) : [];
    pathEntries.forEach(({ step, index }) => {
      if (step && Number.isFinite(Number(index))) {
        S.path.splice(Math.max(0, Math.min(Number(index), S.path.length)), 0, clone(step));
      }
    });
    cleanPath();
    saveLocal();
    scheduleTrashPurge();
    renderSequenceDock();
    return true;
  }

  function saveLocal() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); }
    catch (e) {}
  }
  
  async function saveLocalWithBackup() {
    saveLocal();
    // Backup to Google Sheets in background (don't wait)
    backupToGoogle().catch(e => console.error('Auto-backup failed:', e));
  }

  /* ---------- Google Sheets backup ---------- */
  async function backupToGoogle() {
    try {
      let backupId = localStorage.getItem('sur-backup-id');
      if (!backupId) {
        backupId = 'user-backup-' + uid();
        localStorage.setItem('sur-backup-id', backupId);
      }

      const backupData = {
        id: backupId,
        user_data: JSON.stringify({
          customStutis: S.customStutis,
          deletedSeedIds: S.deletedSeedIds,
          settings: S.settings,
          path: S.path,
          pos: S.pos,
          backupDate: new Date().toISOString()
        }),
        is_backup: true
      };
      
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(backupData)
      });

      // no-cors responses are opaque, so a resolved fetch does not confirm a write.
      return response.type === 'opaque' ? null : response.ok;
    } catch (e) {
      console.error('Backup error:', e);
      return false;
    }
  }
  
  async function restoreFromGoogle() {
    try {
      const backupId = localStorage.getItem('sur-backup-id');
      if (!backupId) {
        toast('No backup found');
        return false;
      }
      
      const response = await fetch(GOOGLE_SCRIPT_URL);
      const data = await response.json();
      
      if (!data || !Array.isArray(data)) {
        toast('Could not fetch backup');
        return false;
      }
      
      const backup = data.find(row => row.id === backupId);
      if (!backup) {
        toast('Backup not found in Google Sheets');
        return false;
      }

      const userData = typeof backup.user_data === 'string'
        ? JSON.parse(backup.user_data)
        : backup.user_data;
      if (!userData || typeof userData !== 'object' || Array.isArray(userData)) {
        throw new Error('Backup data is invalid');
      }
      const customStutis = userData.customStutis ?? [];
      const deletedSeedIds = userData.deletedSeedIds ?? [];
      const path = userData.path ?? [];
      const settings = userData.settings ?? {};
      if (!Array.isArray(customStutis) || !Array.isArray(deletedSeedIds)
        || customStutis.some(stuti => !stuti || typeof stuti !== 'object' || typeof stuti.id !== 'string')
        || deletedSeedIds.some(id => typeof id !== 'string')
        || !Array.isArray(path) || path.some(step => !step || !['collection', 'stuti'].includes(step.type)
          || typeof step.id !== 'string')
        || !settings || typeof settings !== 'object' || Array.isArray(settings)) {
        throw new Error('Backup data is incomplete or invalid');
      }

      const oldCustomIds = new Set(S.customStutis.map(stuti => stuti.id));
      ensureMyStutisCollection(S.collections);
      S.customStutis = customStutis.map((stuti) => {
        addCollectionMembership(stuti, MY_STUTIS_COLLECTION_ID);
        return stuti;
      });
      S.deletedSeedIds = deletedSeedIds;
      S.settings = Object.assign(fresh().settings, settings);
      S.path = path;
      S.pos = userData.pos || null;

      const restoredStutis = new Map(S.stutis
        .filter(stuti => !oldCustomIds.has(stuti.id) && !S.deletedSeedIds.includes(stuti.id))
        .map(stuti => [stuti.id, stuti]));
      S.customStutis.forEach(stuti => restoredStutis.set(stuti.id, stuti));
      S.stutis = Array.from(restoredStutis.values());
      cleanPath();
      
      saveLocal();
      toast('Restored from Google Sheets!');
      return true;
    } catch (e) {
      console.error('Restore error:', e);
      toast('Restore failed: ' + e.message);
      return false;
    }
  }

  /* ---------- cloud & share handling ---------- */
  let isFetchingCloud = false;
  async function fetchCloudStutis(showFeedback = false) {
    if (isFetchingCloud) return false;
    isFetchingCloud = true;
    if (showFeedback) toast(t('updatingCloud'));
    try {
      ensureCloudCollection();
      let migratedPublicStutis = false;
      S.customStutis.forEach((stuti) => {
        const collectionIds = ensureArray(stuti.collectionId);
        if (isPublicStuti(stuti) && !collectionIds.includes(CLOUD_COLLECTION_ID)) {
          stuti.collectionId = [...collectionIds, CLOUD_COLLECTION_ID];
          migratedPublicStutis = true;
        }
      });
      if (migratedPublicStutis) saveLocal();

      const response = await fetch(GOOGLE_SCRIPT_URL);
      const data = await response.json();
      
      if (!data || !Array.isArray(data)) {
        if (showFeedback) toast(t('cloudUpdateFailed'));
        return false;
      }
      
      const cloudStutis = [];
      for (const row of data) {
        if (row.is_backup || row.user_data || String(row.id || '').startsWith('user-backup-')
          || S.deletedSeedIds.includes(row.id)) continue;

        let pages;
        try {
          pages = typeof row.pages === 'string' ? JSON.parse(row.pages) : row.pages;
        } catch (error) {
          console.warn('Skipping cloud stuti with invalid page data:', row.id, error);
          continue;
        }
        if (!row.id || !String(row.title || '').trim() || !Array.isArray(pages) || !pages.length
          || pages.some((page) => !page || typeof page.text !== 'string')) {
          console.warn('Skipping incomplete cloud stuti:', row.id);
          continue;
        }

        cloudStutis.push({
          id: row.id,
          title: row.title,
          deity: row.deity || '',
          category: row.category || 'stuti',
          lang: row.language || 'hi',
          authorName: row.author_name || 'Anonymous',
          collectionId: CLOUD_COLLECTION_ID,
          pages,
          isPublic: true,
          views: Math.max(0, Number(row.views) || 0),
          uniqueViews: Math.max(0, Number(row.uniqueViews ?? row.unique_views) || 0)
        });
      }

      // Merge all stutis: seed + custom + cloud
      // Latest cloud rows populate the cloud community collection
      const map = new Map();
      (window.SUR_SEED?.stutis || []).forEach(s => map.set(s.id, s));
      S.customStutis.forEach(s => map.set(s.id, s));
      cloudStutis.forEach(s => {
        const local = S.customStutis.find(c => c.id === s.id);
        if (local && local.collectionId) {
          s.collectionId = [...new Set([...ensureArray(local.collectionId), CLOUD_COLLECTION_ID])];
        }
        map.set(s.id, s);
      });

      S.stutis = Array.from(map.values());
      cleanPath();
      saveLocal();
      route();
      if (showFeedback) toast(t('cloudUpdated'));
      return true;
    } catch(e) {
      console.error('Fetch cloud error:', e);
      if (showFeedback) toast(t('cloudUpdateFailed'));
      return false;
    } finally {
      isFetchingCloud = false;
      const routeQuery = location.hash.includes('?')
        ? location.hash.slice(location.hash.indexOf('?') + 1)
        : '';
      const requestedStutiId = new URLSearchParams(routeQuery).get('s');
      if (requestedStutiId && !stutiOf(requestedStutiId)) route();
    }
  }

  function initCloud() {
    try {
      fetchCloudStutis();
      checkImportLink();
    } catch (e) {
      console.error('Cloud connection error:', e);
    }
  }

  async function saveToCloud(rec) {
    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: rec.id,
          title: rec.title,
          deity: rec.deity,
          category: rec.category,
          language: rec.lang,
          author_name: rec.authorName || 'Anonymous',
          pages: rec.pages
        })
      });
      // no-cors responses are opaque, so a resolved fetch does not confirm a write.
      return response.type === 'opaque' ? null : response.ok;
    } catch (e) {
      console.error('Save to cloud failed:', e);
      return false;
    }
  }

  function recordStutiView(stuti) {
    if (!isPublicStuti(stuti) || !stuti.id) return;
    const body = new URLSearchParams({ action: 'view', id: stuti.id });
    const visitorId = getVisitorId();
    if (visitorId) body.set('visitor_id', visitorId);
    fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
      body
    }).catch((error) => console.warn('Could not record stuti view:', error));
  }

  function getVisitorId() {
    const key = 'sur.visitor.v1';
    try {
      let visitorId = localStorage.getItem(key);
      if (!visitorId) {
        visitorId = uid();
        localStorage.setItem(key, visitorId);
      }
      return visitorId;
    } catch (error) {
      console.warn('Could not save anonymous visitor ID:', error);
      return '';
    }
  }

  async function checkImportLink() {
    const queryParams = new URLSearchParams(window.location.search);
    const hashQuery = window.location.hash.includes('?')
      ? window.location.hash.slice(window.location.hash.indexOf('?') + 1)
      : '';
    const sharedData = queryParams.get('share') || new URLSearchParams(hashQuery).get('share');
    if (sharedData) {
      try {
        const decoded = await decodeShareData(sharedData);
        if (decoded && typeof decoded.title === 'string' && Array.isArray(decoded.pages)
          && decoded.pages.length && decoded.pages.every((page) => page && typeof page.text === 'string')) {
          // Import as private local copy
          const imported = clone(decoded);
          imported.id = uid(); // Generate new ID
          imported.isPrivate = true;
          imported.collectionId = [MY_STUTIS_COLLECTION_ID];
          
          S.customStutis.push(imported);
          S.stutis.push(imported);
          saveLocalWithBackup();
          toast(`Imported "${decoded.title}" into your library!`);
          
          // Clear the share parameter from URL
          window.history.replaceState({}, document.title, window.location.pathname + '#/library');
          route();
        } else {
          console.error('Invalid decoded data:', decoded);
          toast(t('shareLinkInvalid'));
        }
      } catch (e) {
        console.error('Import error:', e);
        toast(e.message === 'Share-link compression is not supported.'
          ? t('shareLinkUnsupported')
          : t('shareLinkInvalid'));
      }
    }
  }

  async function decodeShareData(value) {
    const raw = String(value);
    const compressed = raw.startsWith('z1_');
    const encoded = compressed ? raw.slice(3) : raw;
    const variants = [...new Set([encoded.replace(/\s/g, ''), encoded.replace(/ /g, '+')])];
    let lastError = new Error('Invalid share data');
    for (const variant of variants) {
      const base64Url = variant.replace(/[^A-Za-z0-9_+\/-]/g, '');
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      if (!base64 || base64.length % 4 === 1) continue;
      try {
        const binary = atob(base64 + '='.repeat((4 - base64.length % 4) % 4));
        let bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
        if (compressed) {
          if (typeof DecompressionStream !== 'function') {
            throw new Error('Share-link compression is not supported.');
          }
          const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
          bytes = new Uint8Array(await new Response(stream).arrayBuffer());
        }
        return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
      } catch (error) {
        lastError = error;
      }
    }
    throw lastError;
  }

  async function generateShareLink(stuti) {
    const url = new URL(window.location.href);
    url.search = '';
    const isSeedStuti = window.SUR_SEED?.stutis?.some((item) => item.id === stuti.id) === true;
    if (stuti.isPublic === true || isSeedStuti) {
      url.hash = `/read?s=${encodeURIComponent(stuti.id)}`;
      return url.toString();
    }

    const exportData = {
      title: stuti.title,
      deity: stuti.deity,
      category: stuti.category,
      lang: stuti.lang,
      authorName: stuti.authorName,
      pages: stuti.pages
    };
    const bytes = new TextEncoder().encode(JSON.stringify(exportData));
    let payload = bytes;
    let prefix = '';
    if (typeof CompressionStream === 'function') {
      const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'));
      const compressed = new Uint8Array(await new Response(stream).arrayBuffer());
      if (compressed.length < bytes.length) {
        payload = compressed;
        prefix = 'z1_';
      }
    }
    let binary = '';
    payload.forEach((byte) => { binary += String.fromCharCode(byte); });
    const encoded = prefix + btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    url.searchParams.set('share', encoded);
    url.hash = '/library';
    return url.toString();
  }
  
  function cleanPath() {
    S.path = S.path.filter((st) => st.type === 'collection'
      ? st.id !== DELETED_ITEMS_COLLECTION_ID && S.collections.some((c) => c.id === st.id)
      : S.stutis.some((x) => x.id === st.id));
  }

  const colOf = (id) => S.collections.find((c) => c.id === id);
  const stutiOf = (id) => S.stutis.find((x) => x.id === id);
  const isPublicStuti = (stuti) => stuti.isPublic === true || stuti.isPrivate !== true;
  const stutiViewsLabel = (stuti) => {
    if (!isPublicStuti(stuti)) return '';
    const views = Math.max(0, Math.floor(Number(stuti.views) || 0));
    const uniqueViews = Math.max(0, Math.floor(Number(stuti.uniqueViews) || 0));
    const viewLabel = (views === 1 ? t('viewCountSingular') : t('viewCount')).replace('{}', views);
    const uniqueLabel = t('uniqueViewCount').replace('{}', uniqueViews);
    return `${viewLabel} · ${uniqueLabel}`;
  };
  const stutisIn = (cid) => cid === CLOUD_COLLECTION_ID
    ? S.stutis.filter(isPublicStuti)
    : S.stutis.filter((x) => ensureArray(x.collectionId).includes(cid));
  const collectionsOf = (stuti) => ensureArray(stuti.collectionId).map(colOf).filter(Boolean);
  const editableCollections = () => S.collections.filter((c) => c.id !== CLOUD_COLLECTION_ID
    && c.id !== DELETED_ITEMS_COLLECTION_ID);
  function ensureCloudCollection() {
    let collection = S.collections.find((item) => item.id === CLOUD_COLLECTION_ID);
    if (!collection) {
      collection = { id: CLOUD_COLLECTION_ID, name: 'Community Library', builtin: false };
      S.collections.push(collection);
    }
    collection.name = 'Community Library';
    collection.builtin = false;
  }
  const langName = (c) => {
    const lang = (LANGS.find((l) => l[0] === c) || [c, c])[1];
    return translateDisplay(lang);
  };
  function buildQueue() {
    const q = [];
    for (const st of S.path) {
      if (st.type === 'stuti') { const x = stutiOf(st.id); if (x) q.push(x); }
      else q.push(...stutisIn(st.id));
    }
    return q;
  }
  const autoRoman = (text, lang) => window.Translit ? window.Translit.transliterate(text, RULES[lang] || lang, S.settings.style) : text;
  const romanOf = (st, pg) => (pg.translit ? pg.translit : autoRoman(pg.text, st.lang));
  function applyTheme() {
    document.documentElement.dataset.theme = S.settings.theme;
    const themeColor = $('meta[name="theme-color"]');
    if (themeColor) themeColor.content = S.settings.theme === 'dark' ? '#181b19' : '#f4f0e8';
  }

  function renderLangToggle(includeAddShortcut = true) {
    return h('div', { class: 'lang-toggle' },
      h('button', { class: 'btn small ghost', type: 'button',
        title: S.settings.uiLang === 'en' ? 'Switch to Hindi' : 'Switch to English',
        'aria-label': S.settings.uiLang === 'en' ? 'Switch language to Hindi' : 'Switch language to English',
        onclick: () => {
        S.settings.uiLang = S.settings.uiLang === 'en' ? 'hi' : 'en';
        saveLocal();
        window.location.reload();
      }, text: S.settings.uiLang === 'en' ? 'हिन्दी' : 'English' }),
      includeAddShortcut ? link(t('addTitle'), '#/add', 'small ghost add-shortcut') : null);
  }

  /* ---------- router ---------- */
  let cleanups = [];
  let sudoMode = false;
  let readerViewRoute = null;
  let recordedReaderViews = new Set();
  function route() {
    cleanups.forEach((f) => { try { f(); } catch (e) {} });
    cleanups = [];
    const routeHash = location.hash || '#/';
    if (routeHash !== readerViewRoute) {
      readerViewRoute = routeHash;
      recordedReaderViews = new Set();
    }
    document.body.classList.remove('reading');
    applyTheme();
    const hash = location.hash.slice(1) || '/';
    const [path, qs] = hash.split('?');
    const params = new URLSearchParams(qs || '');
    const app = $('#app');
    app.replaceChildren();
    if (path === '/') viewHome(app);
    else if (path.startsWith('/collection/')) {
      try {
        viewCollection(app, decodeURIComponent(path.slice('/collection/'.length)));
      } catch (e) {
        console.error('Invalid collection URL:', e);
        toast('Invalid collection link');
        location.hash = '#/';
      }
    }
    else if (path === '/path') viewPath(app, false);
    else if (path === '/select') viewSelect(app);
    else if (path === '/library') viewLibrary(app);
    else if (path === '/add') viewEdit(app, null);
    else if (path.startsWith('/edit/')) {
      try {
        viewEdit(app, decodeURIComponent(path.slice(6)));
      } catch (e) {
        console.error('Invalid edit URL:', e);
        toast('Invalid stuti link');
        location.hash = '#/library';
      }
    }
    else if (path === '/read') viewRead(app, params, recordedReaderViews);
    else if (path === '/settings') viewSettings(app);
    else viewHome(app);
    renderSequenceDock();
    updateSequenceDockLayout();
    const navTitles = {
      '/': t('home'),
      '/library': t('libraryTitle'),
      '/add': t('add'),
      '/settings': t('settingsTitle')
    };
    document.querySelectorAll('#nav a').forEach((a) => {
      const r = a.dataset.route;
      if (navTitles[r]) a.textContent = navTitles[r];
      const current = r === path || (r === '/add' && path.startsWith('/edit'))
        || (r === '/' && (path === '/path' || path.startsWith('/collection/')));
      a.classList.toggle('on', current);
      if (current) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);

  /* ---------- Home ---------- */
  function stepInfo(step) {
    if (step.type === 'collection') {
      const c = colOf(step.id);
      return c ? { name: translateDisplay(c.name), sub: `${t('wholeCollectionDesc').replace('{}', stutisIn(c.id).length)}` } : null;
    }
    const x = stutiOf(step.id);
    if (!x) return null;
    const names = collectionsOf(x).map((c) => translateDisplay(c.name)).join(', ');
    return { name: translateDisplay(x.title), sub: `${names ? names + ' · ' : ''}${x.pages.length} ${x.pages.length === 1 ? t('pages') : t('pages_plural')}` };
  }

  function viewHome(app) {
    ensureCloudCollection();
    cleanPath();
    const collections = S.collections;
    const grid = h('div', { class: 'collection-grid' },
      collections.map((collection) => {
        const count = collection.id === DELETED_ITEMS_COLLECTION_ID
          ? S.trash.length
          : stutisIn(collection.id).length;
        const countText = collection.id === DELETED_ITEMS_COLLECTION_ID
          ? t('deletedItemsCount').replace('{}', count)
          : count === 1
          ? t('stutiCountSingular').replace('{}', count)
          : t('stutiCount').replace('{}', count);
        const tile = h('a', {
            class: 'btn collection-tile',
            href: '#/collection/' + encodeURIComponent(collection.id),
            'aria-label': `${translateDisplay(collection.name)}, ${countText}`
          },
          h('span', { class: 'collection-tile-title', text: translateDisplay(collection.name) }),
          h('span', { class: 'collection-tile-count', text: countText }),
          h('span', { class: 'collection-tile-arrow', 'aria-hidden': 'true', text: '→' }));
        return h('div', { class: 'collection-tile-wrap' },
          tile,
          canDeleteCollection(collection)
            ? h('button', {
              class: 'btn small ghost collection-delete',
              type: 'button',
              'aria-label': `${t('delete')} ${translateDisplay(collection.name)}`,
              text: '×',
              onclick: (event) => {
                event.preventDefault();
                event.stopPropagation();
                deleteCollection(collection, () => route());
              }
            })
            : null);
      }));

    app.append(h('div', { class: 'screen home-screen' },
      renderLangToggle(),
      h('div', { class: 'hero' },
        h('div', { class: 'logo', text: 'सुर' }),
        h('p', { class: 'muted', text: t('yourPrayers') })),
      h('section', { class: 'home-categories' },
        h('div', { class: 'row between home-collection-heading' },
          h('h1', { class: 'home-section-title', text: t('chooseCollection') }),
          btn(t('createCollection'), () => showCreateCollectionDialog(() => route()), 'small ghost')),
        grid)));
  }

  function viewDeletedItems(app) {
    if (purgeExpiredTrash()) saveLocal();
    scheduleTrashPurge();
    const list = h('div', { class: 'deleted-items-list' });

    function draw() {
      const entries = S.trash.slice().sort((a, b) => Number(b.deletedAt) - Number(a.deletedAt));
      if (!entries.length) {
        list.replaceChildren(h('p', { class: 'muted card', text: t('trashEmpty') }));
        return;
      }
      list.replaceChildren(...entries.map((entry) => {
        const isStuti = entry.type === 'stuti';
        const title = isStuti ? entry.item.title : entry.item.name;
        const daysLeft = Math.max(0, Math.ceil(
          (Number(entry.deletedAt) + TRASH_RETENTION_MS - Date.now()) / (24 * 60 * 60 * 1000)
        ));
        return h('section', { class: 'card deleted-item' },
          h('div', { class: 'deleted-item-info' },
            h('b', { text: `${t(isStuti ? 'trashStuti' : 'trashCollection')}: ${translateDisplay(title)}` }),
            h('span', { class: 'muted', text: t('deletedExpires').replace('{}', daysLeft) })),
          btn(t('restore'), () => {
            if (restoreTrashItem(entry.trashId)) {
              toast(t('restoredFromTrash'));
              draw();
            }
          }, 'small'));
      }));
    }

    app.append(h('div', { class: 'screen' },
      renderLangToggle(),
      h('div', { class: 'row between' },
        h('h1', { text: t('deletedItems') }),
        link(t('backHome'), '#/', 'small ghost')),
      list));
    draw();
  }

  function viewCollection(app, collectionId) {
    const collection = colOf(collectionId);
    if (!collection) {
      toast('Collection not found');
      location.hash = '#/';
      return;
    }
    if (collectionId === DELETED_ITEMS_COLLECTION_ID) {
      viewDeletedItems(app);
      return;
    }

    const items = stutisIn(collectionId);
    const count = items.length;
    const countText = count === 1
      ? t('stutiCountSingular').replace('{}', count)
      : t('stutiCount').replace('{}', count);
    const list = h('div', { class: 'collection-stuti-list' });

    function renderItems() {
      list.replaceChildren(...items.map((stuti) => {
        const included = S.path.some((step) => step.type === 'stuti'
          ? step.id === stuti.id
          : stutisIn(step.id).some((item) => item.id === stuti.id));
        const checkbox = h('input', {
          type: 'checkbox',
          checked: included,
          'aria-label': `${included ? t('removeFromYourSur') : t('addToYourSur')}: ${translateDisplay(stuti.title)}`,
          onchange: (event) => {
            setStutiInSur(stuti.id, event.target.checked);
            saveLocal();
            toast(event.target.checked ? t('addedToSur') : t('removedFromSur'));
            renderItems();
          }
        });
        const readHref = `#/read?s=${encodeURIComponent(stuti.id)}&c=${encodeURIComponent(collectionId)}`;
        const viewLabel = stutiViewsLabel(stuti);
        return h('article', { class: 'collection-stuti-card' },
          link(translateDisplay(stuti.title), readHref, 'collection-stuti-title'),
          h('div', { class: 'collection-stuti-meta muted', text:
            `${categoryName(stuti.category || 'stuti')} · ${langName(stuti.lang)} · ${stuti.pages.length} ${stuti.pages.length === 1 ? t('pages') : t('pages_plural')}${viewLabel ? ' · ' + viewLabel : ''}` }),
          h('div', { class: 'collection-stuti-actions' },
            whatsappShareButton(stuti),
            collectionId === CLOUD_COLLECTION_ID
              ? h('button', {
                class: 'btn small collection-picker-trigger',
                type: 'button',
                text: t('collections'),
                title: t('addToCollections'),
                'aria-label': t('addToCollections'),
                onclick: () => showCommunityCollectionDialog(stuti, () => route())
              })
              : null,
            h('label', { class: 'collection-stuti-toggle' },
              checkbox,
              h('span', { text: included ? t('removeFromYourSur') : t('addToYourSur') }))));
      }));
    }

    renderItems();
    const collectionMenuContent = h('div', { class: 'collection-top-menu-content', id: 'collection-top-menu-content' },
      renderLangToggle(),
      btn(t('createCollection'), () => showCreateCollectionDialog(), 'small ghost'),
      canDeleteCollection(collection)
        ? btn(t('delete'), () => deleteCollection(collection, () => { location.hash = '#/'; }), 'small danger')
        : null,
      link(t('backHome'), '#/', 'small ghost collection-back'));
    const collectionMenuToggle = h('button', {
      class: 'btn small ghost collection-menu-toggle',
      type: 'button',
      'aria-controls': 'collection-top-menu-content',
      'aria-expanded': String(!S.settings.collectionMenuHidden),
      onclick: () => {
        S.settings.collectionMenuHidden = S.settings.collectionMenuHidden !== true;
        saveLocal();
        updateCollectionMenuVisibility();
      }
    });
    const collectionControls = h('div', { class: 'collection-top-menu' },
      collectionMenuContent,
      collectionMenuToggle);
    function updateCollectionMenuVisibility() {
      const hidden = S.settings.collectionMenuHidden === true;
      collectionControls.classList.toggle('collection-top-menu-collapsed', hidden);
      collectionMenuToggle.textContent = t(hidden ? 'showTopMenu' : 'hideTopMenu');
      collectionMenuToggle.setAttribute('aria-expanded', String(!hidden));
      collectionMenuToggle.setAttribute('aria-label', t(hidden ? 'showTopMenu' : 'hideTopMenu'));
    }
    updateCollectionMenuVisibility();
    app.append(h('div', { class: 'screen collection-screen' },
      collectionControls,
      h('div', { class: 'hero collection-hero' },
        h('div', { class: 'logo', text: 'सुर' })),
      count
        ? h('p', { class: 'muted collection-count', text: countText })
        : h('p', { class: 'muted collection-empty', text: t('noStutis') }),
      h('h1', { class: 'collection-title', text: translateDisplay(collection.name) }),
      list));
  }

  function setStutiInSur(stutiId, included) {
    if (included) {
      const alreadyIncluded = S.path.some((step) => step.type === 'stuti'
        ? step.id === stutiId
        : stutisIn(step.id).some((stuti) => stuti.id === stutiId));
      if (!alreadyIncluded) S.path.push({ type: 'stuti', id: stutiId });
        renderSequenceDock();
      return;
    }

    const nextPath = [];
    S.path.forEach((step) => {
      if (step.type === 'stuti') {
        if (step.id !== stutiId) nextPath.push(step);
        return;
      }
      const collectionItems = stutisIn(step.id);
      if (!collectionItems.some((stuti) => stuti.id === stutiId)) {
        nextPath.push(step);
        return;
      }
      collectionItems
        .filter((stuti) => stuti.id !== stutiId)
        .forEach((stuti) => nextPath.push({ type: 'stuti', id: stuti.id }));
    });
    S.path = nextPath;
    renderSequenceDock();
  }

  function renderSequenceDock() {
    const title = $('#sequence-dock-title');
    const countLabel = $('#sequence-dock-count');
    const options = $('#sequence-dock-options');
    const toggle = $('#sequence-dock-toggle');
    const items = $('#sequence-dock-items');
    const dock = $('#sequence-dock');
    if (!title || !countLabel || !options || !toggle || !items || !dock) return;

    cleanPath();
    const queue = buildQueue();
    const hidden = S.settings.sequenceDockHidden === true;
    title.textContent = t('yourSequence');
    dock.setAttribute('aria-label', t('yourSequence'));
    countLabel.textContent = t(queue.length === 1 ? 'sequenceItemCountSingular' : 'sequenceItemCount')
      .replace('{}', queue.length);
    options.textContent = t('sequenceOptions');
    toggle.textContent = t(hidden ? 'showSequence' : 'hideSequence');
    toggle.setAttribute('aria-expanded', String(!hidden));
    toggle.setAttribute('aria-label', t(hidden ? 'showSequence' : 'hideSequence'));
    dock.classList.toggle('sequence-dock-collapsed', hidden);
    items.replaceChildren(...(queue.length
      ? queue.map((stuti, index) => link(
        `${index + 1}. ${translateDisplay(stuti.title)}`,
        '#/read?s=' + encodeURIComponent(stuti.id),
        'sequence-dock-item'
      ))
      : [h('span', { class: 'sequence-dock-empty', text: t('noSequenceItems') })]));
    updateSequenceDockLayout();
  }

  function updateSequenceDockLayout() {
    const dock = $('#sequence-dock');
    const nav = $('#nav');
    if (!dock || !nav) return;

    const dockHeight = dock.getBoundingClientRect().height;
    const lowerBar = document.body.classList.contains('reading')
      ? $('.bottombar')
      : nav;
    const lowerBarHeight = lowerBar && getComputedStyle(lowerBar).display !== 'none'
      ? lowerBar.getBoundingClientRect().height
      : 0;
    const bottomSpace = Math.ceil(dockHeight + lowerBarHeight + 20);
    document.documentElement.style.setProperty('--dock-lower-bar-height', `${Math.ceil(lowerBarHeight)}px`);
    document.documentElement.style.setProperty('--bottom-ui-space', `${bottomSpace}px`);
    document.documentElement.style.setProperty('--reader-bottom-space', `${bottomSpace + 20}px`);
  }

  $('#sequence-dock-toggle')?.addEventListener('click', () => {
    S.settings.sequenceDockHidden = S.settings.sequenceDockHidden !== true;
    saveLocal();
    renderSequenceDock();
  });
  window.addEventListener('resize', updateSequenceDockLayout);
  if ('ResizeObserver' in window) {
    const dockLayoutObserver = new ResizeObserver(updateSequenceDockLayout);
    ['#sequence-dock', '#nav'].forEach((selector) => {
      const element = $(selector);
      if (element) dockLayoutObserver.observe(element);
    });
  }

  /* ---------- Path builder ---------- */
  function viewPath(app, welcome) {
    const seqBox = h('section', { class: 'card' });
    const addBox = h('section', { class: 'card' });
    const startRow = h('div', { class: 'row' });

    function renderSeq() {
      seqBox.replaceChildren(h('h2', { text: t('yourSequence') }));
      cleanPath();
      if (!S.path.length) {
        seqBox.append(h('p', { class: 'muted', text: t('nothingYet') }));
      } else {
        const ol = h('ol', { class: 'steps' });
        S.path.forEach((st, i) => {
          const info = stepInfo(st);
          if (!info) return;
          ol.append(h('li', null,
            h('div', { class: 'name' }, h('b', { text: info.name }), h('span', { class: 'muted', text: info.sub || '' })),
            h('button', { class: 'btn small', type: 'button', text: t('moveUp'), disabled: i === 0, onclick: () => move(i, -1) }),
            h('button', { class: 'btn small', type: 'button', text: t('moveDown'), disabled: i === S.path.length - 1, onclick: () => move(i, 1) }),
            h('button', { class: 'btn small danger', type: 'button', text: t('removeFromSequence'), onclick: () => { S.path.splice(i, 1); saveLocal(); redraw(); renderSequenceDock(); } })));
        });
        seqBox.append(ol);
      }
      startRow.replaceChildren(S.path.length
        ? link(t('start'), '#/read', 'primary')
        : h('button', { class: 'btn primary', type: 'button', text: t('start'), disabled: true }));
    }
    function move(i, d) {
      const j = i + d;
      if (j < 0 || j >= S.path.length) return;
      [S.path[i], S.path[j]] = [S.path[j], S.path[i]];
      saveLocal(); redraw(); renderSequenceDock();
    }
    function addStep(type, id) { S.path.push({ type, id }); saveLocal(); redraw(); renderSequenceDock(); }
    function renderAdd() {
      addBox.replaceChildren(h('h2', { text: t('addToSequence') }),
        h('p', { class: 'muted', text: t('addToSequenceDesc') }));
      S.collections.filter((c) => c.id !== DELETED_ITEMS_COLLECTION_ID).forEach((c) => {
        const items = stutisIn(c.id);
        addBox.append(h('details', null,
          h('summary', null,
            h('span', { class: 't', text: `${translateDisplay(c.name)} (${items.length})` }),
            h('button', { class: 'btn small', type: 'button', text: t('wholeCollection'), disabled: !items.length,
              onclick: (e) => { e.preventDefault(); e.stopPropagation(); addStep('collection', c.id); } })),
          items.length
            ? items.map((x) => {
              const viewLabel = stutiViewsLabel(x);
              return h('div', { class: 'item' },
                h('div', { class: 'name' }, h('b', { text: translateDisplay(x.title) }), h('span', { class: 'muted', text: `${langName(x.lang)} · ${x.pages.length} ${x.pages.length === 1 ? t('pages') : t('pages_plural')}${viewLabel ? ' · ' + viewLabel : ''}` })),
                h('button', { class: 'btn small', type: 'button', text: t('addToSequence'), onclick: () => addStep('stuti', x.id) }));
            })
            : h('p', { class: 'muted', text: t('noStutis') })));
      });
      addBox.append(h('div', { class: 'row', style: 'margin-top:10px' }, link(t('writeNew'), '#/add', 'small ghost')));
    }
    function redraw() {
      const open = [...addBox.querySelectorAll('details')].map((d) => d.open);
      renderSeq(); renderAdd();
      addBox.querySelectorAll('details').forEach((d, i) => { d.open = !!open[i]; });
    }

    app.append(h('div', { class: 'screen' },
      renderLangToggle(),
      welcome ? h('div', { class: 'hero' }, h('div', { class: 'logo', text: 'सुर' })) : null,
      h('h1', { text: welcome ? t('buildSur') : t('editSur') }),
      seqBox, startRow, addBox));
    renderSeq(); renderAdd();
  }

  /* ---------- Reader ---------- */
  function viewRead(app, params, recordedViews) {
    const single = params.get('s');
    const queue = single ? [stutiOf(single)].filter(Boolean) : buildQueue();
    if (!queue.length) {
      const loading = single && isFetchingCloud;
      app.append(h('div', { class: 'screen' },
        renderLangToggle(),
        h(loading ? 'p' : 'h1', {
          class: loading ? 'muted' : '',
          text: loading ? t('updatingCloud') : t('nothingToRead'),
          'aria-live': loading ? 'polite' : null
        }),
        loading ? null : link(t('buildSur'), '#/path', 'primary')));
      return;
    }
    document.body.classList.add('reading');
    let qi = 0, pi = 0, done = false;
    if (!single && params.get('resume') === '1' && S.pos && typeof S.pos === 'object') {
      const savedQueueIndex = Number.isInteger(S.pos.qi) && queue[S.pos.qi]?.id === S.pos.sid
        ? S.pos.qi
        : queue.findIndex(stuti => stuti.id === S.pos.sid);
      if (savedQueueIndex >= 0) {
        qi = savedQueueIndex;
        const savedPageIndex = Number.isInteger(S.pos.pi) ? S.pos.pi : 0;
        pi = Math.max(0, Math.min(savedPageIndex, queue[qi].pages.length - 1));
      }
    }
    const total = queue.reduce((a, s) => a + s.pages.length, 0);

    const titleEl = h('div', { class: 'ttl' });
    const subEl = h('div', { class: 'muted' });
    const fill = h('i');
    const stage = h('main', { class: 'stage' });
    const pageLabel = h('span', { class: 'muted' });
    const prevBtn = h('button', { class: 'btn', type: 'button', text: '◀ ' + t('back'), onclick: () => prev() });
    const nextBtn = h('button', { class: 'btn primary', type: 'button', text: t('next') + ' ▶', onclick: () => next() });
    const viewSeg = h('div', { class: 'seg' });

    function renderSeg() {
      viewSeg.replaceChildren(...[['orig', t('original')], ['roman', t('english')], ['both', t('both')]].map(([k, l]) =>
        h('button', { type: 'button', class: S.settings.view === k ? 'on' : '', text: l, onclick: () => { S.settings.view = k; saveLocal(); renderSeg(); draw(); } })));
    }
    const setSize = (d) => { S.settings.size = Math.max(14, Math.min(48, S.settings.size + d)); saveLocal(); draw(); };

    const topbar = h('div', { class: 'topbar' });
    const controlsToggle = h('button', {
      class: 'btn small ghost reader-controls-toggle',
      type: 'button',
      'aria-controls': 'reader-controls-content',
      'aria-expanded': String(!S.settings.readerControlsHidden),
      onclick: () => {
        S.settings.readerControlsHidden = S.settings.readerControlsHidden !== true;
        saveLocal();
        updateReaderControlsVisibility();
      }
    });
    const controlsContent = h('div', { class: 'reader-controls-content', id: 'reader-controls-content' },
      h('div', { class: 'row between reader-controls' },
        renderLangToggle(),
        h('div', { class: 'row reader-actions' },
          h('a', {
            class: 'btn small ghost',
            href: single
              ? (colOf(params.get('c')) ? '#/collection/' + encodeURIComponent(params.get('c')) : '#/library')
              : '#/',
            text: '✕ ' + t('close')
          }),
          h('button', { class: 'btn small', type: 'button', text: 'A−', onclick: () => setSize(-2) }),
          h('button', { class: 'btn small', type: 'button', text: 'A+', onclick: () => setSize(2) }),
          h('button', { class: 'btn small', type: 'button', text: S.settings.theme === 'dark' ? '☀' : '☾',
            onclick: (e) => { S.settings.theme = S.settings.theme === 'dark' ? 'light' : 'dark'; saveLocal(); applyTheme(); e.currentTarget.textContent = S.settings.theme === 'dark' ? '☀' : '☾'; }
          }))),
      h('div', { class: 'reader-title' }, titleEl, subEl),
      h('div', { class: 'progress' }, fill),
      h('div', { class: 'tools' }, viewSeg));
    topbar.append(controlsToggle, controlsContent);

    function updateReaderControlsVisibility() {
      const hidden = S.settings.readerControlsHidden === true;
      topbar.classList.toggle('reader-controls-collapsed', hidden);
      controlsToggle.textContent = t(hidden ? 'showReaderControls' : 'hideReaderControls');
      controlsToggle.setAttribute('aria-expanded', String(!hidden));
      controlsToggle.setAttribute('aria-label', t(hidden ? 'showReaderControls' : 'hideReaderControls'));
    }

    updateReaderControlsVisibility();
    const bottom = h('div', { class: 'bottombar' }, prevBtn, pageLabel, nextBtn);
    app.append(h('div', { class: 'reader' }, topbar, stage, bottom));

    function lines(t) { return String(t).replace(/\s+$/, '').split('\n'); }
    function pageContent(st, pg) {
      const box = h('div', { class: 'text' });
      box.style.fontSize = S.settings.size + 'px';
      const view = S.settings.view;
      const o = lines(pg.text), r = lines(romanOf(st, pg));
      const line = (txt, cls) => (txt.trim() === '' ? h('div', { class: 'gap' }) : h('p', { class: 'ln ' + cls, text: txt }));
      if (view === 'orig') o.forEach((l) => box.append(line(l, 'o')));
      else if (view === 'roman') r.forEach((l) => box.append(line(l, 'o')));
      else if (o.length === r.length) o.forEach((l, i) => { box.append(line(l, 'o')); if (l.trim()) box.append(line(r[i], 'r')); });
      else { o.forEach((l) => box.append(line(l, 'o'))); box.append(h('div', { class: 'gap' })); r.forEach((l) => box.append(line(l, 'r'))); }
      return box;
    }

    function draw() {
      stage.replaceChildren();
      if (done) {
        if (!single) {
          S.pos = null;
          saveLocal();
        }
        stage.append(h('div', { class: 'done' }, h('h2', { text: t('completed') }),
          h('div', { class: 'row', style: 'justify-content:center' },
            btn(t('startAgain'), () => { qi = 0; pi = 0; done = false; recordedViews.clear(); draw(); }, 'primary'),
            link(t('chooseAnother'), '#/select', 'ghost'),
            link(t('home'), '#/', 'ghost'))));
        fill.style.width = '100%'; titleEl.textContent = t('completed'); subEl.textContent = '';
        pageLabel.textContent = ''; nextBtn.disabled = true; prevBtn.disabled = false;
        return;
      }
      const st = queue[qi], pg = st.pages[pi];
      const viewKey = `${qi}:${st.id}`;
      if (!recordedViews.has(viewKey)) {
        recordedViews.add(viewKey);
        recordStutiView(st);
      }
      if (!single) {
        S.pos = { sid: st.id, qi, pi };
        saveLocal();
      }
      const collections = collectionsOf(st);
      titleEl.textContent = translateDisplay(st.title);
      subEl.textContent = `${collections.length ? collections.map((c) => translateDisplay(c.name)).join(', ') + ' · ' : ''}${t('stuti')} ${qi + 1} ${t('of')} ${queue.length}`;
      pageLabel.textContent = `${t('pageLabel')} ${pi + 1}/${st.pages.length}`;
      const before = queue.slice(0, qi).reduce((a, s) => a + s.pages.length, 0) + pi + 1;
      fill.style.width = (before / total * 100) + '%';
      prevBtn.disabled = qi === 0 && pi === 0;
      nextBtn.disabled = false;
      nextBtn.textContent = (qi === queue.length - 1 && pi === st.pages.length - 1) ? t('completed') + ' ✓' : t('next') + ' ▶';
      stage.append(pageContent(st, pg));
    }
    function next() {
      if (done) return;
      const st = queue[qi];
      if (pi < st.pages.length - 1) pi++;
      else if (qi < queue.length - 1) { qi++; pi = 0; }
      else done = true;
      draw(); window.scrollTo(0, 0);
    }
    function prev() {
      if (done) done = false;
      else if (pi > 0) pi--;
      else if (qi > 0) { qi--; pi = queue[qi].pages.length - 1; }
      draw(); window.scrollTo(0, 0);
    }

    renderSeg(); draw();
  }

  /* ---------- Select what to read ---------- */
  function viewSelect(app) {
    const list = h('div');
    
    function draw() {
      list.replaceChildren();
      S.stutis.forEach(s => {
        const buttons = [
          link(t('read'), '#/read?s=' + encodeURIComponent(s.id), 'small primary'),
          whatsappShareButton(s),
          h('button', { class: 'btn small', type: 'button', text: ' ' + t('copy'), onclick: () => {
            const copy = clone(s);
            copy.id = uid();
            copy.isPrivate = true;
            copy.collectionId = ensureArray(copy.collectionId).filter(id => id !== CLOUD_COLLECTION_ID);
            if (ensureArray(s.collectionId).includes(CLOUD_COLLECTION_ID)) copy.sourceCommunityId = s.id;
            addCollectionMembership(copy, MY_STUTIS_COLLECTION_ID);
            S.customStutis.push(copy);
            S.stutis.push(copy);
            saveLocal();
            toast(t('copiedToLibrary'));
            draw();
          }})
        ];
        
        if (!s.isPrivate) {
          buttons.push(h('button', { class: 'btn small', type: 'button', text: ' ' + t('shareLink'), onclick: () => {
            copyStutiShareLink(s);
          }}));
        }
        
        list.append(h('div', { class: 'item' },
          h('div', { class: 'name' },
            h('b', { text: translateDisplay(s.title) }),
            h('span', { class: 'muted', text: `${langName(s.lang)} · ${s.pages.length} ${s.pages.length === 1 ? t('pages') : t('pages_plural')}${stutiViewsLabel(s) ? ' · ' + stutiViewsLabel(s) : ''}` })),
          ...buttons));
      });
    }
    
    app.append(h('div', { class: 'screen' },
      renderLangToggle(),
      h('div', { class: 'hero' },
        h('div', { class: 'logo', text: 'सुर' }),
        h('p', { class: 'muted', text: t('quickReadDesc') })),
      list));
    draw();
  }

  /* ---------- Library ---------- */
  function viewLibrary(app) {
    const q = h('input', { type: 'search', placeholder: t('search') });
    const categoryFilter = h('select', {},
      h('option', { value: '', text: t('all') }),
      CATEGORIES.map(([id]) => h('option', { value: id, text: categoryName(id) })));
    const list = h('div');
    
    function row(x) {
      const authorText = (x.authorName && x.authorName !== 'Local User' && !x.isPrivate) ? t('by') + ' ' + x.authorName + ' · ' : '';
      const isFromCloud = ensureArray(x.collectionId).includes(CLOUD_COLLECTION_ID);
      const isCustom = S.customStutis.some(s => s.id === x.id);
      
      const buttons = [
        link(t('read'), '#/read?s=' + encodeURIComponent(x.id), 'small primary'),
        whatsappShareButton(x),
        h('button', { class: 'btn small', type: 'button', text: ' ' + t('copy'), onclick: () => {
          const copy = clone(x);
          copy.id = uid();
          copy.isPrivate = true;
          copy.collectionId = ensureArray(copy.collectionId).filter(id => id !== CLOUD_COLLECTION_ID);
          if (isFromCloud) copy.sourceCommunityId = x.id;
          addCollectionMembership(copy, MY_STUTIS_COLLECTION_ID);
          S.customStutis.push(copy);
          S.stutis.push(copy);
          saveLocal();
          toast('Copied to your library');
          draw();
        }}),
        isFromCloud ? h('button', {
          class: 'btn small',
          type: 'button',
          text: ' ' + t('addToCollections'),
          onclick: () => showCommunityCollectionDialog(x, draw)
        }) : null,
        !x.isPrivate ? h('button', { class: 'btn small', type: 'button', text: ' ' + t('shareLink'), onclick: () => {
          copyStutiShareLink(x);
        }}) : null
      ];

      if (sudoMode || isCustom) {
        buttons.push(link(t('edit'), '#/edit/' + encodeURIComponent(x.id), 'small'));
      }
      
      buttons.push(h('button', {
        class: 'btn small danger',
        type: 'button',
        text: t('delete'),
        onclick: () => deleteStuti(x, draw)
      }));
      
      return h('div', { class: 'item' },
        h('div', { class: 'name' },
          h('b', { text: translateDisplay(x.title) }),
          h('span', { class: 'muted', text: `${categoryName(x.category || 'stuti')} · ${langName(x.lang)} · ${authorText}${x.pages.length} ${x.pages.length === 1 ? t('pages') : t('pages_plural')}${stutiViewsLabel(x) ? ' · ' + stutiViewsLabel(x) : ''}` })),
        ...buttons.filter(Boolean));
    }
    function draw() {
      const term = q.value.trim().toLowerCase();
      const category = categoryFilter.value;
      list.replaceChildren();
      let renderedCollections = 0;
      const deletedCount = S.trash.length;
      list.append(h('section', { class: 'card deleted-items-entry' },
        h('div', { class: 'row between' },
          h('div', {},
            h('h3', { text: t('deletedItems') }),
            h('p', { class: 'muted', text: t('deletedItemsCount').replace('{}', deletedCount) })),
          link(t('openDeletedItems'), '#/collection/' + DELETED_ITEMS_COLLECTION_ID, 'small ghost'))));
      editableCollections().concat(S.collections.filter((c) => c.id === 'cloud-collection')).forEach((c) => {
        let items = stutisIn(c.id);
        if (category) items = items.filter((s) => (s.category || 'stuti') === category);
        if (term) items = items.filter((s) => (s.title + ' ' + s.deity + ' ' + categoryName(s.category || 'stuti') + ' ' + s.pages.map((p) => p.text).join(' ')).toLowerCase().includes(term));
        if ((term || category) && !items.length) return;
        if (!items.length && c.builtin && !term && !category) return;
        const isCloud = c.id === CLOUD_COLLECTION_ID;
        const headerButtons = (term || category) ? null : h('div', { class: 'row' },
          isCloud ? btn('⟳ ' + t('update'), () => fetchCloudStutis(true), 'small') : null,
          canDeleteCollection(c)
            ? btn('× ' + t('delete'), () => deleteCollection(c, draw), 'small danger')
            : null,
          h('button', { class: 'btn small', type: 'button', text: t('wholeCollection'), disabled: !items.length,
            onclick: () => { S.path.push({ type: 'collection', id: c.id }); saveLocal(); renderSequenceDock(); toast(t('addedToSur')); } }));
        list.append(h('section', { class: 'card' },
          h('div', { class: 'row between' }, h('h3', { text: translateDisplay(c.name) }), headerButtons),
          items.length ? items.map(row) : h('p', { class: 'muted', text: t('noStutis') })));
        renderedCollections++;
      });
      if (!renderedCollections) list.append(h('p', { class: 'muted', text: term || category ? t('noMatches') : t('noCollectionsYet') }));
    }
    q.addEventListener('input', draw);
    categoryFilter.addEventListener('change', draw);
    app.append(h('div', { class: 'screen' },
      renderLangToggle(),
      h('div', { class: 'row between' }, h('h1', { text: t('libraryTitle') }), 
        h('div', { class: 'row' },
          btn(t('createCollection'), () => showCreateCollectionDialog(draw), 'small ghost'),
          link(t('addTitle'), '#/add', 'primary'))),
      q, categoryFilter, list));
    draw();
  }

  /* ---------- Add / edit ---------- */
  function viewEdit(app, id) {
    const existing = id ? stutiOf(id) : null;
    if (id && !existing) {
      toast('Stuti not found');
      location.hash = '#/library';
      return;
    }
    const isAdminEditing = !!existing && sudoMode;
    const isCloudItem = !!existing && ensureArray(existing.collectionId).includes('cloud-collection');
    const isLocallyEditable = !!existing && S.customStutis.some((s) => s.id === existing.id);
    if (existing && !isLocallyEditable && !isAdminEditing) {
      toast('Unlock admin mode in Settings to edit this stuti');
      location.hash = '#/library';
      return;
    }
    const mine = editableCollections().find((c) => !c.builtin) || editableCollections()[0] || S.collections[0];
    const d = existing ? clone(existing)
      : { id: uid(), title: '', deity: '', category: 'stuti', lang: 'hi', isPrivate: false, authorName: '', collectionId: [mine.id], pages: [{ text: '', translit: null }] };
    d.collectionId = ensureArray(d.collectionId).filter((collectionId) => collectionId !== 'cloud-collection');
    if (!d.collectionId.length) d.collectionId = [mine.id];
    addCollectionMembership(d, MY_STUTIS_COLLECTION_ID);
    if (isAdminEditing && !isCloudItem && !isLocallyEditable) d.isPrivate = true;

    const pagesBox = h('div');
    const titleIn = h('input', { type: 'text', placeholder: t('title'), value: d.title, oninput: (e) => { d.title = e.target.value; } });
    const deityIn = h('input', { type: 'text', placeholder: t('deity') + ' (optional)', value: d.deity || '', oninput: (e) => { d.deity = e.target.value; } });
    const authorIn = h('input', { type: 'text', placeholder: t('publisherName'), value: d.authorName, oninput: (e) => { d.authorName = e.target.value; } });
    
    const privacySel = h('select', {
      onchange: (e) => { 
        d.isPrivate = e.target.value === 'private';
        authorIn.style.display = d.isPrivate ? 'none' : 'block';
      }
    },
      h('option', { value: 'public', selected: !d.isPrivate, text: t('publicOption') }),
      h('option', { value: 'private', selected: d.isPrivate, text: t('privateOption') })
    );

    const catSel = h('select', { onchange: (e) => { d.category = e.target.value; } },
      CATEGORIES.map(([c]) => h('option', { value: c, selected: c === d.category, text: categoryName(c) })));

    const langSel = h('select', { onchange: (e) => { d.lang = e.target.value; } },
      LANGS.map(([c, n, nat]) => h('option', { value: c, selected: c === d.lang, text: `${n} · ${nat}` })));

    const collBox = h('div', { class: 'card' });
    function renderCollectionChoices() {
      const selectedIds = ensureArray(d.collectionId);
      collBox.replaceChildren(...editableCollections().map((c) => {
        const checkbox = h('input', {
          type: 'checkbox',
          value: c.id,
          checked: c.id === MY_STUTIS_COLLECTION_ID || selectedIds.includes(c.id),
          disabled: c.id === MY_STUTIS_COLLECTION_ID,
          onchange: (e) => {
            const nextIds = ensureArray(d.collectionId).filter((id) => id !== c.id);
            if (e.target.checked) nextIds.push(c.id);
            if (!nextIds.length) {
              e.target.checked = true;
              return toast('Choose at least one collection');
            }
            d.collectionId = nextIds;
          }
        });
        return h('label', { class: 'row', style: 'margin:0 0 8px' }, checkbox, h('span', { text: `${translateDisplay(c.name)} (${stutisIn(c.id).length})` }));
      }));
      if (!collBox.children.length) collBox.append(h('p', { class: 'muted', text: 'Create a collection from the Library first.' }));
    }

    // Photo upload and OCR
    let cropper = null;
    const fileInput = h('input', { type: 'file', accept: 'image/*', style: 'display: none' });
    const camInput = h('input', { type: 'file', accept: 'image/*', capture: 'environment', style: 'display: none' });
    
    function handleImage(file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = h('img', { src: e.target.result, style: 'max-width:100%;max-height:400px;display:none' });
        const modal = h('div', { class: 'modal', style: 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.8);display:flex;align-items:center;justify-content:center;z-index:1000' },
          h('div', { style: 'background:#1a1a1a;padding:20px;border-radius:8px;max-width:90%;max-height:90%;overflow:auto' },
            h('h3', { text: t('cropImage') }),
            img,
            h('div', { class: 'row', style: 'margin-top:10px' },
              btn(t('cropExtract'), async () => {
                if (cropper) {
                  const canvas = cropper.getCroppedCanvas();
                  const croppedDataUrl = canvas.toDataURL();
                  cropper.destroy();
                  modal.remove();
                  
                  toast('Extracting text from image...');
                  try {
                    const result = await Tesseract.recognize(croppedDataUrl, OCR[d.lang] || 'hin');
                    const extractedText = result.data.text;
                    if (extractedText.trim()) {
                      d.pages[d.pages.length - 1].text += (d.pages[d.pages.length - 1].text ? '\n' : '') + extractedText;
                      renderPages();
                      toast('Text extracted successfully!');
                    } else {
                      toast('No text found in image');
                    }
                  } catch (err) {
                    console.error('OCR error:', err);
                    toast('Failed to extract text from image');
                  }
                }
              }, 'primary'),
              btn('Cancel', () => {
                if (cropper) cropper.destroy();
                modal.remove();
              }, 'ghost')
            )
          )
        );
        document.body.append(modal);
        img.style.display = 'block';
        
        setTimeout(() => {
          cropper = new Cropper(img, {
            viewMode: 1,
            dragMode: 'move',
            autoCropArea: 0.8,
            restore: false,
            guides: true,
            center: true,
            highlight: false,
            cropBoxMovable: true,
            cropBoxResizable: true,
            toggleDragModeOnDblclick: false
          });
        }, 100);
      };
      reader.readAsDataURL(file);
    }
    
    fileInput.addEventListener('change', (e) => {
      if (e.target.files[0]) handleImage(e.target.files[0]);
    });
    
    camInput.addEventListener('change', (e) => {
      if (e.target.files[0]) handleImage(e.target.files[0]);
    });

    function renderPages() {
      pagesBox.replaceChildren();
      d.pages.forEach((pg, i) => {
        const textTa = h('textarea', { rows: 8, placeholder: t('typePageContent') });
        textTa.value = pg.text;
        textTa.addEventListener('input', () => { 
          pg.text = textTa.value;
          updateTranslitPreview();
        });
        
        const translitTa = h('textarea', { rows: 8, placeholder: t('englishTranslitPlaceholder') });
        translitTa.value = pg.translit || autoRoman(pg.text, d.lang);
        translitTa.addEventListener('input', () => { 
          pg.translit = translitTa.value;
        });
        
        const card = h('div', { class: 'page-card' },
          h('b', { text: `${t('pageLabel')} ${i + 1}` }),
          h('div', { class: 'row' },
            btn(t('camera'), () => camInput.click(), 'small ghost'),
            btn(t('uploadPhoto'), () => fileInput.click(), 'small ghost')
          ),
          h('label', { text: t('original') + ' ' + t('textLabel') }),
          textTa,
          h('label', { text: t('english') + ' (' + t('editable') + ')' }),
          translitTa
        );
        pagesBox.append(card);
      });
    }
    
    function updateTranslitPreview() {
      const translitTextareas = pagesBox.querySelectorAll('textarea:nth-of-type(2)');
      d.pages.forEach((pg, i) => {
        if (translitTextareas[i] && !pg.translit) {
          translitTextareas[i].value = autoRoman(pg.text, d.lang);
        }
      });
    }

    const saveBtn = btn(existing ? t('save') : t('save'), async () => {
      // Get transliteration values from the textareas
      const translitTextareas = pagesBox.querySelectorAll('textarea:nth-of-type(2)');
      d.pages.forEach((pg, i) => {
        if (translitTextareas[i]) {
          pg.translit = translitTextareas[i].value.trim() || null;
        }
      });
      
      const pages = d.pages.filter((p) => p.text.trim()).map((p) => ({ text: p.text.replace(/\s+$/, ''), translit: p.translit }));
      if (!d.title.trim()) return toast(t('pleaseAddTitle'));
      if (!pages.length) return toast(t('addAtLeastOnePage'));
      if (!d.isPrivate && !d.authorName.trim()) return toast(t('pleaseEnterAuthor'));
      if (existing && !isLocallyEditable && !sudoMode) return toast('Admin mode is required to edit this stuti');
      if (!d.isPrivate) ensureCloudCollection();

      const rec = {
        id: d.id,
        title: d.title.trim(),
        deity: (d.deity || '').trim(),
        category: d.category,
        lang: d.lang,
        authorName: d.isPrivate ? 'Local User' : d.authorName.trim(),
        collectionId: [...new Set([
          ...ensureArray(d.collectionId),
          MY_STUTIS_COLLECTION_ID,
          ...(!d.isPrivate ? [CLOUD_COLLECTION_ID] : [])
        ])],
        pages,
        isPrivate: d.isPrivate,
        updated: Date.now()
      };
      S.deletedSeedIds = S.deletedSeedIds.filter((deletedId) => deletedId !== rec.id);

      if (d.isPrivate) {
        // Remove existing if editing
        const existingIdx = S.customStutis.findIndex(s => s.id === rec.id);
        if (existingIdx >= 0) S.customStutis.splice(existingIdx, 1);
        const stutiIdx = S.stutis.findIndex(s => s.id === rec.id);
        if (stutiIdx >= 0) S.stutis.splice(stutiIdx, 1);
        
        S.customStutis.push(rec);
        S.stutis.push(rec);
        saveLocal();
        toast('Saved privately on this device!');
      } else {
        // For public stutis, save to cloud and also to local collection
        const cloudResult = await saveToCloud(rec);
        if (cloudResult === true) {
          await fetchCloudStutis();
          toast(`Published to Cloud by ${rec.authorName}!`);
        } else if (cloudResult === null) {
          toast('Publish request sent; the cloud write could not be confirmed.');
        } else {
          // Fallback to local storage if cloud fails
          toast('Cloud save failed - saving locally only');
        }
        
        // Always save to local collection as well for organization
        const existingIdx = S.customStutis.findIndex(s => s.id === rec.id);
        if (existingIdx >= 0) S.customStutis.splice(existingIdx, 1);
        const stutiIdx = S.stutis.findIndex(s => s.id === rec.id);
        if (stutiIdx >= 0) S.stutis.splice(stutiIdx, 1);
        
        S.customStutis.push(rec);
        S.stutis.push(rec);
        saveLocal();
        
      }

      location.hash = '#/library';
    }, 'primary');

    app.append(h('div', { class: 'screen' },
      renderLangToggle(false),
      h('h1', { text: existing ? t('editTitle') : t('addTitle') }),
      h('label', { text: t('title') }), titleIn,
      h('label', { text: t('deity') + ' (optional)' }), deityIn,
      h('label', { text: t('category') }), catSel,
      h('label', { text: t('collections') }), collBox,
      h('label', { text: t('private') + ' / ' + t('public') }), privacySel,
      h('label', { text: t('publisherName') }), authorIn,
      h('label', { text: t('language') }), langSel,
      pagesBox,
      btn(t('addPage'), () => { d.pages.push({ text: '', translit: null }); renderPages(); }, 'small'),
      h('div', { class: 'row form-actions' }, saveBtn),
      fileInput,
      camInput));
    
    // Set initial visibility of author input based on privacy
    authorIn.style.display = d.isPrivate ? 'none' : 'block';
    renderCollectionChoices();
    renderPages();
  }

  /* ---------- Settings ---------- */
  function viewSettings(app) {
    const themeSel = h('select', {
      onchange: (e) => { S.settings.theme = e.target.value; saveLocal(); applyTheme(); }
    }, h('option', { value: 'dark', selected: S.settings.theme === 'dark', text: t('dark') }),
       h('option', { value: 'light', selected: S.settings.theme === 'light', text: t('light') }));

    const passwordInput = h('input', { type: 'password', autocomplete: 'current-password', placeholder: t('adminPassword') });
    const adminStatus = h('p', {
      class: 'muted',
      text: sudoMode ? t('adminUnlocked') : t('adminLocked')
    });
    const adminButton = btn(sudoMode ? t('lockAdmin') : t('unlockAdmin'), () => {
      if (sudoMode) {
        sudoMode = false;
        passwordInput.value = '';
        adminStatus.textContent = t('adminLocked');
        adminButton.textContent = t('unlockAdmin');
        toast(S.settings.uiLang === 'hi' ? 'व्यवस्थापक मोड लॉक किया गया' : 'Admin mode locked');
        return;
      }
      if (passwordInput.value !== ADMIN_PASSPHRASE) {
        passwordInput.value = '';
        passwordInput.focus();
        return toast(S.settings.uiLang === 'hi' ? 'गलत पासवर्ड' : 'Incorrect password');
      }
      sudoMode = true;
      passwordInput.value = '';
      adminStatus.textContent = t('adminUnlocked');
      adminButton.textContent = t('lockAdmin');
      toast(S.settings.uiLang === 'hi' ? 'व्यवस्थापक मोड खुला' : 'Admin mode unlocked');
    }, 'primary');
    passwordInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') adminButton.click();
    });

    app.append(h('div', { class: 'screen' },
      renderLangToggle(),
      h('h1', { text: t('settingsTitle') }),
      h('section', { class: 'card' },
        h('h2', { text: t('appearance') }),
        h('label', { text: t('theme') }), themeSel),
      h('section', { class: 'card' },
        h('h2', { text: t('adminMode') }),
        adminStatus,
        h('label', { text: t('adminPassword') }), passwordInput,
        h('div', { class: 'row', style: 'margin-top:12px' }, adminButton),
        h('p', { class: 'muted', text: t('adminNote') })),
      h('p', { class: 'muted', style: 'text-align:center;margin-top:18px', text: 'Sur v' + APP_VERSION })));
  }

  // Service worker registration for offline support.
  // When a new worker takes control (e.g. after a cache-name bump in sw.js),
  // reload once so open tabs pick up the new assets instead of the old cached ones.
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    let reloadedForNewWorker = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (reloadedForNewWorker) return;
      reloadedForNewWorker = true;
      window.location.reload();
    });
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }

  // Start cloud loading first so direct community links can show a loading state.
  initCloud();
  route();
})();
