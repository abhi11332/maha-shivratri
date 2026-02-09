import { useEffect, useMemo, useRef, useState } from "react";

const content = {
  hi: {
    brand: "महाशिवरात्रि",
    nav: { history: "इतिहास", why: "महत्त्व", puja: "पूजा-विधि", traditions: "परंपराएं" },
    hero: {
      tag: "THE NIGHT OF SHIVA",
      eyebrow: "एक रात, अनंत अर्थ",
      title: "महाशिवरात्रि",
      subtitle: "शिव, शक्ति और आत्मजागरण का उत्सव",
      lead: "यह केवल पर्व नहीं, भीतर की चुप्पी, तप और प्रकाश से मिलने की रात है।",
      ctaPrimary: "इतिहास देखें",
      ctaSecondary: "पूजा-विधि",
      reel: ["भक्ति", "जागरण", "परिवर्तन"]
    },
    quickCard: {
      title: "आज का सूत्र",
      items: [
        "अंधकार से प्रकाश की ओर",
        "मन, वाणी, कर्म की शुद्धि",
        "शिव-तत्व का आंतरिक अनुभव"
      ]
    },
    history: {
      label: "इतिहास और कथा-सूत्र",
      title: "कथाएं जो महाशिवरात्रि को अर्थ देती हैं",
      intro:
        "अलग-अलग परंपराओं में कथाएं भिन्न हैं, लेकिन हर कथा का केंद्र जागरण, समर्पण और चेतना का उत्थान है।",
      chapters: [
        {
          era: "Chapter I",
          title: "शिव-पार्वती विवाह",
          body: "इसे दिव्य मिलन की रात माना जाता है - प्रेम, संतुलन और गृहस्थ-तप का प्रतीक।",
          image: "/assets/history-marriage.jpg",
          hover: "यह कथा बताती है कि वैराग्य और गृहस्थ धर्म विरोधी नहीं, बल्कि संतुलित जीवन के दो आयाम हैं।",
          deep:
            "कई शैव परंपराओं में यह प्रसंग तप और संबंध के संतुलन का दार्शनिक संकेत है। पर्वत, हिम और योगी-तत्व के बीच पार्वती का तप यह बताता है कि आध्यात्मिक उपलब्धि केवल विरक्ति नहीं, बल्कि प्रतिबद्धता, धैर्य और धर्मसम्मत सहभागिता भी है। इसलिए महाशिवरात्रि में यह कथा केवल विवाह-उत्सव नहीं, चेतना और शक्ति के संयुक्त सिद्धांत के रूप में देखी जाती है।"
        },
        {
          era: "Chapter II",
          title: "नीलकंठ की कथा",
          body: "हलाहल विष को स्वीकार कर शिव ने सृष्टि की रक्षा की - यह त्याग और करुणा का चरम बिंदु है।",
          image: "/assets/history-neelkanth.jpg",
          hover: "नीलकंठ प्रसंग यह सिखाता है कि शक्ति का सर्वोच्च उपयोग संरक्षण और लोककल्याण के लिए होना चाहिए।",
          deep:
            "समुद्र-मंथन प्रसंग में विष को कंठ में धारण करना नियंत्रण का रूपक है: न विष निगलना, न बाहर फैलने देना। इसे मानसिक अनुशासन, प्रतिक्रिया-नियंत्रण और उत्तरदायित्व के मॉडल की तरह देखा जाता है। महाशिवरात्रि की साधना में यह संदेश गहरा है कि कठिन परिस्थितियों में धैर्यपूर्वक विषमता को रूपांतरित करना ही शिव-तत्व का अभ्यास है।"
        },
        {
          era: "Chapter III",
          title: "ज्योतिर्लिंग परंपरा",
          body: "अनंत ज्योति की अवधारणा शिव को निराकार चेतना के रूप में स्थापित करती है।",
          image: "/assets/history-jyotirlinga.jpg",
          hover: "ज्योतिर्लिंग संकेत देता है कि शिव का रूप समय-स्थान से परे, शुद्ध ऊर्जा और चेतना का स्वरूप है।",
          deep:
            "ज्योतिर्लिंग कथाओं में अनंत प्रकाश-स्तंभ का विचार सीमित अहं और असीम सत्ता के अंतर को दर्शाता है। परंपरागत व्याख्या में यह प्रश्न उठता है कि क्या दिव्यता को मापा जा सकता है; उत्तर मिलता है कि नहीं। महाशिवरात्रि की रात इस अवधारणा को ध्यान, मौन और अंतर्मुखता के माध्यम से अनुभवात्मक रूप में जीने का अवसर मानी जाती है।"
        },
        {
          era: "Chapter IV",
          title: "रात्रि जागरण",
          body: "जागरण बाहरी अनुष्ठान से अधिक आंतरिक सतर्कता और ध्यान का अभ्यास है।",
          image: "/assets/history-jagran.jpg",
          hover: "रात्रि भर भजन-जप का उद्देश्य मन को अनुशासित करना और जागरूकता को स्थिर करना है।",
          deep:
            "शैव साधना में रात्रि का महत्व इसलिए है कि बाहरी शोर कम होने पर मन के पैटर्न स्पष्ट दिखते हैं। जागरण को केवल नींद त्यागना नहीं, बल्कि ध्यान, जप, स्वाध्याय और मौन के चक्र से चेतना को एकाग्र करना माना जाता है। इस अनुशासन का उद्देश्य अगले दिन के व्यवहार में स्पष्टता, संयम और करुणा लाना है।"
        }
      ],
      timeline: [
        "प्राचीन शैव परंपराओं से जुड़ा तप और व्रत",
        "मंदिर केंद्रित रात्रि-अभिषेक और भजन परंपरा",
        "समकालीन युग में सामूहिक आध्यात्मिक और सांस्कृतिक उत्सव"
      ]
    },
    why: {
      label: "क्यों मनाते हैं",
      title: "तीन गहरे कारण",
      cards: [
        {
          title: "आध्यात्मिक जागरण",
          body: "ध्यान और जप के माध्यम से चेतना को ऊंचा उठाना।",
          image: "/assets/why-awakening.jpg",
          hover: "महाशिवरात्रि को ध्यान के लिए उपयुक्त माना जाता है क्योंकि मानसिक एकाग्रता और अंतर्मुखता इस रात अधिक गहरी होती है।",
          deep:
            "उपवास, मौन और मंत्र-जप का संयुक्त अभ्यास तंत्रिका-प्रतिक्रियाओं को धीमा करता है और आत्म-निरीक्षण बढ़ाता है। कई साधक इस रात को लंबे ध्यान-सत्रों के लिए चुनते हैं ताकि अस्थिर भावनात्मक पैटर्न साफ दिखें। इसलिए इसे केवल धार्मिक उत्सव नहीं, बल्कि गहन मनो-आध्यात्मिक रीसेट की रात माना जाता है।"
        },
        {
          title: "ऊर्जा का संतुलन",
          body: "शिव-शक्ति मिलन से जीवन में विवेक और शक्ति का मेल।",
          image: "/assets/why-balance.jpg",
          hover: "शिव विवेक का और शक्ति क्रियाशीलता का प्रतीक है - दोनों का संतुलन ही स्थिर प्रगति देता है।",
          deep:
            "शिव का मौन और शक्ति का प्रवाह दो विरोधी नहीं बल्कि पूरक ध्रुव हैं। निर्णय-क्षमता तब प्रभावी होती है जब भीतर स्थिरता और बाहर कर्म-दक्षता साथ चलें। महाशिवरात्रि का दार्शनिक केंद्र यही है कि विवेक के बिना शक्ति अराजक हो सकती है, और शक्ति के बिना विवेक निष्क्रिय।"
        },
        {
          title: "अंतर्मन की शुद्धि",
          body: "व्रत और जागरण से आत्म-अनुशासन और स्पष्टता।",
          image: "/assets/why-purification.jpg",
          hover: "व्रत केवल आहार नियंत्रण नहीं, बल्कि विचार, शब्द और कर्म को संयमित करने का अनुशासन है।",
          deep:
            "शुद्धि का अर्थ दोष-बोध नहीं, बल्कि सजगता से आदतों को परिष्कृत करना है। आहार-संयम, समय-संयम, वाणी-संयम और ध्यान-संयम मिलकर जीवन-शैली को रीबैलेंस करते हैं। यही कारण है कि महाशिवरात्रि के व्रत को आत्म-प्रबंधन की समेकित साधना भी कहा जाता है।"
        }
      ]
    },
    puja: {
      label: "पूजा-विधि",
      title: "रात्रि साधना की क्रमवार यात्रा",
      steps: [
        {
          title: "संकल्प",
          body: "शांत मन और स्पष्ट नीयत के साथ दिन की शुरुआत।",
          image: "/assets/puja-sankalp.jpg",
          hover: "संकल्प में भक्त अपने अभ्यास का उद्देश्य तय करता है - शांति, आत्म-संयम या आध्यात्मिक उन्नति।",
          deep:
            "संकल्प पूजा का मानसिक फ्रेम सेट करता है। जब उद्देश्य स्पष्ट होता है तो जप, अभिषेक और जागरण यांत्रिक नहीं रहते। परंपरागत रूप से संकल्प में स्थान, समय, साधक की पहचान और पूजा-उद्देश्य बोला जाता है, जिससे साधना बिखरती नहीं और अंत तक केंद्रित रहती है।"
        },
        {
          title: "अभिषेक",
          body: "जल, दूध, बेलपत्र आदि से शिवलिंग पूजन।",
          image: "/assets/puja-abhishek.jpg",
          hover: "अभिषेक का अर्थ है अहंकार का शमन और समर्पण की भावना से शिव तत्व का आह्वान।",
          deep:
            "अभिषेक की प्रत्येक सामग्री प्रतीकात्मक अर्थ रखती है: जल शांति, दूध पवित्रता, बेलपत्र संतुलन और धैर्य का संकेत देता है। क्रमबद्ध अर्पण से साधक में लय और विनम्रता आती है। शिवलिंग पर सतत जलधारा ध्यान की सततता का भी रूपक मानी जाती है।"
        },
        {
          title: "मंत्र-जप",
          body: "ॐ नमः शिवाय या महामृत्युंजय मंत्र का ध्यानपूर्वक जाप।",
          image: "/assets/puja-mantra.jpg",
          hover: "नियमित जप सांस, ध्यान और भाव को एक लय में लाता है जिससे मन शांत और स्थिर होता है।",
          deep:
            "मंत्र-जप ध्वनि, श्वास और ध्यान का समकालिक अभ्यास है। धीमी, स्पष्ट और सजग पुनरावृत्ति से मन की अनावश्यक गति कम होती है। परंपरा में जप-माला का उपयोग ध्यान की निरंतरता बनाए रखने के लिए होता है ताकि साधक संख्या से अधिक गुणवत्ता और उपस्थिति पर केंद्रित रहे।"
        },
        {
          title: "जागरण",
          body: "रात्रि भर भजन, ध्यान और मौन चिंतन।",
          image: "/assets/puja-jagran.jpg",
          hover: "जागरण का उद्देश्य रात्रि को जाग्रत चेतना में बदलना है, जहां मन प्रतिक्रियात्मक नहीं, साक्षी भाव में होता है।",
          deep:
            "जागरण का प्रभाव सबसे अधिक तब होता है जब इसमें चरणबद्ध साधना हो: कीर्तन, मंत्र, मौन, और ध्यान। यह संरचना मन को उत्तेजना से स्थिरता की ओर ले जाती है। भोर तक पहुंचते-पहुंचते साधक के भीतर एक स्पष्ट, हल्का और साक्षी भाव विकसित होना इस अभ्यास की केंद्रीय उपलब्धि मानी जाती है।"
        }
      ]
    },
    traditions: {
      label: "भारत की विविध परंपराएं",
      title: "हर क्षेत्र में अलग रंग",
      cards: [
        {
          title: "उत्तर भारत",
          body: "शिव बारात, रात्रि कीर्तन, विस्तृत अभिषेक।",
          image: "/assets/tradition-north.jpg",
          hover: "कई शहरों में शिव बारात लोक-भागीदारी का प्रमुख रूप है जहां भक्ति और सांस्कृतिक उत्सव साथ चलते हैं।",
          deep:
            "उत्तर भारत में महाशिवरात्रि का सार्वजनिक आयाम बहुत मजबूत है। शिव बारात, मंदिर सज्जा, अखंड भजन और रातभर दर्शन की परंपरा सामुदायिक सहभागिता बढ़ाती है। यहां अनुष्ठान और लोक-उत्सव समानांतर चलते हैं, जिससे पर्व धार्मिक के साथ सामाजिक ऊर्जा का भी केंद्र बनता है।"
        },
        {
          title: "दक्षिण भारत",
          body: "विशेष मंदिर अनुष्ठान, नृत्य और संगीत अर्पण।",
          image: "/assets/tradition-south.jpg",
          hover: "दक्षिण भारत के मंदिरों में रात्रि पूजा और शास्त्रीय प्रस्तुति शिव आराधना का महत्वपूर्ण भाग है।",
          deep:
            "दक्षिण भारत की परंपरा में आगम-आधारित पूजा-विधान, अभिषेक के निश्चित चरण और रात्रि आराधना प्रमुख रहते हैं। कई मंदिरों में नादस्वरम, वेदपाठ, और शास्त्रीय नृत्य-संगीत को भी उपासना का अंग माना जाता है। यहां अनुशासन और सौंदर्य का संयोजन विशेष रूप से दिखाई देता है।"
        },
        {
          title: "पूर्व और पश्चिम",
          body: "लोक भजन, समुदायिक जागरण और सांस्कृतिक आयोजन।",
          image: "/assets/tradition-eastwest.jpg",
          hover: "स्थानीय परंपराएं इसे सामूहिक आध्यात्मिक अनुभव बनाती हैं, जहां श्रद्धा और लोक-संस्कृति मिलती है।",
          deep:
            "पूर्व और पश्चिम भारत में स्थानीय भाषाई और लोक-सांस्कृतिक तत्व महाशिवरात्रि को अलग पहचान देते हैं। कहीं सामूहिक भजन-मंडली प्रमुख होती है तो कहीं मेलों और जन-उत्सव का रूप उभरता है। इन क्षेत्रों में पर्व का भाव यही रहता है कि भक्ति केवल मंदिर तक सीमित न होकर समुदाय की साझा चेतना बने।"
        }
      ]
    },
    gallery: {
      label: "दृश्य अनुभव",
      title: "महाशिवरात्रि की सिनेमैटिक झलक",
      photos: [
        { src: "/assets/hero-temple.jpg", alt: "मंदिर दृश्य", caption: "रात्रि में मंदिर की आभा" },
        { src: "/assets/shiva-statue.jpg", alt: "शिव प्रतिमा", caption: "ध्यान और स्थिरता का प्रतीक", position: "center top" },
        { src: "/assets/aarti-lamp.jpg", alt: "आरती दीप", caption: "भक्ति की रोशनी" },
        { src: "/assets/tradition-north.jpg", alt: "मंदिर शिखर", caption: "दिव्यता की ओर आरोहण" }
      ]
    },
    quote: "शिव केवल देवता नहीं, वह चेतना है जहां भय शांत होता है और दृष्टि निर्मल बनती है।",
    audio: { play: "संगीत चलाएं", pause: "संगीत रोकें", hint: "पृष्ठभूमि भक्ति धुन" },
    footer: "महाशिवरात्रि | जागरण से आत्मजागरण तक"
  },
  en: {
    brand: "Mahashivratri",
    nav: { history: "History", why: "Significance", puja: "Rituals", traditions: "Traditions" },
    hero: {
      tag: "THE NIGHT OF SHIVA",
      eyebrow: "One night, infinite meaning",
      title: "Mahashivratri",
      subtitle: "A festival of Shiva, Shakti, and inner awakening",
      lead: "Not just a festival, but a night to meet silence, discipline, and inner light.",
      ctaPrimary: "View History",
      ctaSecondary: "Ritual Flow",
      reel: ["Devotion", "Vigil", "Transformation"]
    },
    quickCard: {
      title: "Core Theme",
      items: [
        "From darkness to light",
        "Purification of mind, speech, and action",
        "Inner experience of Shiva-consciousness"
      ]
    },
    history: {
      label: "History and legend",
      title: "Narratives that shape Mahashivratri",
      intro: "Traditions vary, but every narrative points to awakening, surrender, and elevated awareness.",
      chapters: [
        {
          era: "Chapter I",
          title: "Shiva-Parvati Union",
          body: "Seen as the sacred union of balance, love, and disciplined life.",
          image: "/assets/history-marriage.jpg",
          hover: "This narrative frames spiritual life and worldly life as complementary paths when guided by awareness.",
          deep:
            "In many Shaiva interpretations, this episode is not only about marriage but about integrating austerity with responsibility. Parvati's long tapas and Shiva's ascetic stillness together represent commitment, discipline, and relational dharma. Mahashivratri uses this narrative to present spiritual growth as compatible with ethical participation in life."
        },
        {
          era: "Chapter II",
          title: "Neelkanth Episode",
          body: "Shiva accepting poison symbolizes sacrifice and protection of life.",
          image: "/assets/history-neelkanth.jpg",
          hover: "The episode represents responsibility and restraint: power used to absorb chaos, not amplify it.",
          deep:
            "The symbolism is precise: the toxin is held in the throat, neither swallowed nor released. This is often read as emotional governance and ethical restraint under pressure. In Mahashivratri practice, the lesson is practical: transform turbulence through awareness, instead of reacting in ways that spread further harm."
        },
        {
          era: "Chapter III",
          title: "Jyotirlinga Tradition",
          body: "The infinite column of light represents Shiva as boundless consciousness.",
          image: "/assets/history-jyotirlinga.jpg",
          hover: "Jyotirlinga symbolism emphasizes that divine presence is not confined to form, place, or time.",
          deep:
            "The Jyotirlinga narrative challenges the idea that ultimate reality can be measured or contained. The endless light-column becomes a metaphysical teaching about limitlessness and humility. Mahashivratri frames this as a contemplative opportunity to move from form-based worship to direct inner awareness."
        },
        {
          era: "Chapter IV",
          title: "Night Vigil",
          body: "Vigil means inner alertness, not just staying awake physically.",
          image: "/assets/history-jagran.jpg",
          hover: "The vigil is a discipline to train the mind toward stable awareness and reflective action.",
          deep:
            "Night-time practice is valued because external noise drops and internal patterns become easier to observe. Structured vigil with chanting, silence, and meditation acts as a cognitive discipline, reducing impulsive reactivity. The intended outcome is clearer perception and more conscious action after the ritual night."
        }
      ],
      timeline: [
        "Rooted in early Shaiva austerity and fasting traditions",
        "Temple-centered all-night worship and chanting practices",
        "Modern collective celebrations blending devotion and culture"
      ]
    },
    why: {
      label: "Why celebrate",
      title: "Three deeper reasons",
      cards: [
        {
          title: "Spiritual awakening",
          body: "Raise awareness through meditation and mantra.",
          image: "/assets/why-awakening.jpg",
          hover: "The festival window is often used for focused meditation and deeper inner observation.",
          deep:
            "A combined practice of fasting, silence, and mantra tends to reduce overstimulation and sharpen inner attention. Practitioners use this night for longer meditation cycles to identify thought and emotion patterns with more honesty. That is why Mahashivratri is treated as a concentrated reset point, not only a ritual date."
        },
        {
          title: "Energy balance",
          body: "Union of Shiva-Shakti as wisdom and force in harmony.",
          image: "/assets/why-balance.jpg",
          hover: "The Shiva-Shakti model highlights balance between clarity of mind and strength in action.",
          deep:
            "The framework argues that stillness and dynamism must cooperate. Clarity without action remains inert, while action without clarity becomes destructive. Mahashivratri emphasizes this dual principle as a living discipline for decision-making, relationships, and self-management."
        },
        {
          title: "Inner purification",
          body: "Vow and vigil strengthen discipline and clarity.",
          image: "/assets/why-purification.jpg",
          hover: "Fasting is treated as a full-system discipline involving food, language, attention, and intent.",
          deep:
            "Purification here means refinement, not guilt. Food restraint, speech restraint, intentional routine, and devotional focus together recalibrate behavior. The festival therefore functions as integrated discipline training that links spiritual practice with practical self-regulation."
        }
      ]
    },
    puja: {
      label: "Ritual flow",
      title: "A structured night of sadhana",
      steps: [
        {
          title: "Sankalp",
          body: "Begin with clear intent and composure.",
          image: "/assets/puja-sankalp.jpg",
          hover: "Sankalp defines the purpose of practice and sets the tone for focused worship.",
          deep:
            "Sankalp establishes the cognitive frame of the ritual. Traditional recitation states time, place, practitioner identity, and intention, preventing devotional drift. With clear intent, each later step becomes coherent and purposeful rather than mechanical."
        },
        {
          title: "Abhishek",
          body: "Offer water, milk, bilva leaves, and sacred items.",
          image: "/assets/puja-abhishek.jpg",
          hover: "Abhishek expresses humility and surrender, symbolically cleansing the ego-centric self.",
          deep:
            "Offerings are symbolic systems: water for steadiness, milk for purity, bilva for balance and restraint. Repetitive, mindful pouring cultivates rhythm and humility. In many interpretations, continuous flow over the linga mirrors the continuity of attention in meditation."
        },
        {
          title: "Mantra",
          body: "Chant Om Namah Shivaya or Mahamrityunjaya with focus.",
          image: "/assets/puja-mantra.jpg",
          hover: "Steady mantra repetition aligns breathing, attention, and emotion into one rhythm.",
          deep:
            "Mantra japa synchronizes sound, breath, and attention. Slow, deliberate repetition decreases cognitive noise and emotional volatility. Mala-based counting is traditionally used to maintain continuity and quality of presence rather than speed."
        },
        {
          title: "Vigil",
          body: "Spend the night in bhajan, meditation, and reflection.",
          image: "/assets/puja-jagran.jpg",
          hover: "Night vigil is intended to cultivate awareness and prevent habitual mental drift.",
          deep:
            "An effective vigil usually rotates through chanting, silence, contemplation, and breath-focused meditation. This progression gradually moves the mind from stimulation to steadiness. By dawn, the intended effect is a lighter and more observant inner state."
        }
      ]
    },
    traditions: {
      label: "Regional traditions",
      title: "Different expressions across India",
      cards: [
        {
          title: "North India",
          body: "Shiva processions, extended kirtan, and ritual worship.",
          image: "/assets/tradition-north.jpg",
          hover: "Public processions and all-night chanting build strong collective participation.",
          deep:
            "Northern celebrations often carry a strong public dimension through Shiva Baraat, temple decoration, and overnight darshan streams. Ritual worship and folk celebration run in parallel, creating a shared devotional atmosphere at scale."
        },
        {
          title: "South India",
          body: "Temple liturgy, classical offerings, and sacred music.",
          image: "/assets/tradition-south.jpg",
          hover: "Many southern traditions integrate formal liturgy with music and dance as worship.",
          deep:
            "Southern practice often follows Agamic ritual sequencing with structured abhishek and extended night liturgy. Vedic recitation, classical music, and dance offerings are integrated as devotional acts. The dominant aesthetic is disciplined precision with sacred artistry."
        },
        {
          title: "East and West",
          body: "Folk devotion, community vigils, and local practices.",
          image: "/assets/tradition-eastwest.jpg",
          hover: "Regional folk traditions keep the celebration rooted in local language and culture.",
          deep:
            "Eastern and western regions often express Mahashivratri through language-specific bhajans, local fairs, and community-led vigils. The ritual core stays consistent while forms adapt to regional culture. This keeps devotion accessible and socially rooted."
        }
      ]
    },
    gallery: {
      label: "Visual experience",
      title: "Cinematic frames of Mahashivratri",
      photos: [
        { src: "/assets/hero-temple.jpg", alt: "Temple lights", caption: "Temple radiance at night" },
        { src: "/assets/shiva-statue.jpg", alt: "Shiva statue", caption: "A symbol of stillness", position: "center top" },
        { src: "/assets/aarti-lamp.jpg", alt: "Aarti lamp", caption: "The glow of devotion" },
        { src: "/assets/tradition-north.jpg", alt: "Temple tower", caption: "Ascending toward the divine" }
      ]
    },
    quote: "Shiva is not only a deity; it is a state where fear settles and perception becomes clear.",
    audio: { play: "Play music", pause: "Pause music", hint: "Background devotional track" },
    footer: "Mahashivratri | From vigil to inner awakening"
  }
};

function CinematicCard({ item, className, era, children, onOpen, moreLabel }) {
  const cardTitle = item.title || "Mahashivratri";
  const detailText = item.deep || item.hover;

  return (
    <article className={`${className} cinematic-card`} tabIndex={0}>
      <div className="card-media">
        <img src={item.image} alt={cardTitle} loading="lazy" />
      </div>

      <div className="card-content">
        {era ? <div className="chapter-era">{era}</div> : null}
        {children}
        <p className="hover-info">{item.hover}</p>
        <button type="button" className="card-more-btn" onClick={() => onOpen?.(item)}>
          {moreLabel}
        </button>
      </div>

      <div className="card-hover-panel" aria-hidden="true">
        <img src={item.image} alt="" loading="lazy" />
        <p>{detailText}</p>
      </div>
    </article>
  );
}

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem("mahashivratri_lang") || "hi");
  const [playing, setPlaying] = useState(false);
  const [audioReady, setAudioReady] = useState(true);
  const [activeDetail, setActiveDetail] = useState(null);
  const audioRef = useRef(null);
  const heroRef = useRef(null);
  const waveBarsRef = useRef([]);
  const audioCtxRef = useRef(null);
  const analyserRef = useRef(null);
  const sourceRef = useRef(null);
  const dataRef = useRef(null);
  const rafRef = useRef(null);

  const c = useMemo(() => content[lang], [lang]);
  const detailUi = lang === "hi"
    ? { more: "और पढ़ें", close: "बंद करें", modalLabel: "विस्तृत जानकारी" }
    : { more: "Read More", close: "Close", modalLabel: "Detailed information" };

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("mahashivratri_lang", lang);
  }, [lang]);

  useEffect(() => {
    const el = new Audio("/assets/shiv-parvati.mp3");
    el.loop = true;
    const handleError = () => setAudioReady(false);
    el.addEventListener("error", handleError);
    audioRef.current = el;

    return () => {
      el.pause();
      el.removeEventListener("error", handleError);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const setWaveBar = (el) => {
    if (el) waveBarsRef.current.push(el);
  };

  const setupAnalyser = () => {
    if (!audioRef.current) return false;
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      audioCtxRef.current = new AudioCtx();
      analyserRef.current = audioCtxRef.current.createAnalyser();
      analyserRef.current.fftSize = 64;
      dataRef.current = new Uint8Array(analyserRef.current.frequencyBinCount);
      sourceRef.current = audioCtxRef.current.createMediaElementSource(audioRef.current);
      sourceRef.current.connect(analyserRef.current);
      analyserRef.current.connect(audioCtxRef.current.destination);
    }
    if (audioCtxRef.current.state === "suspended") audioCtxRef.current.resume();
    return true;
  };

  const stopVisuals = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;

    waveBarsRef.current.forEach((bar) => {
      bar.style.height = "8px";
      bar.style.opacity = "0.35";
    });

    if (heroRef.current) {
      heroRef.current.classList.remove("audio-active");
      heroRef.current.style.setProperty("--glow-scale", "1");
      heroRef.current.style.setProperty("--glow-opacity", "0.6");
    }
  };

  const animate = () => {
    if (!analyserRef.current || !dataRef.current) return;

    analyserRef.current.getByteFrequencyData(dataRef.current);
    let sum = 0;

    waveBarsRef.current.forEach((bar, index) => {
      const value = dataRef.current[index % dataRef.current.length] || 0;
      sum += value;
      const h = Math.max(8, (value / 255) * 34);
      bar.style.height = `${h}px`;
      bar.style.opacity = (0.35 + (value / 255) * 0.65).toFixed(2);
    });

    const avg = sum / dataRef.current.length;
    const intensity = avg / 255;

    if (heroRef.current) {
      heroRef.current.classList.add("audio-active");
      heroRef.current.style.setProperty("--glow-scale", (1 + intensity * 0.16).toFixed(3));
      heroRef.current.style.setProperty("--glow-opacity", (0.58 + intensity * 0.4).toFixed(3));
    }

    rafRef.current = requestAnimationFrame(animate);
  };

  const toggleAudio = async () => {
    if (!audioRef.current) {
      setAudioReady(false);
      return;
    }

    if (audioRef.current.paused) {
      const ok = setupAnalyser();
      if (!ok) {
        setAudioReady(false);
        return;
      }

      try {
        await audioRef.current.play();
        setPlaying(true);
        animate();
      } catch {
        setPlaying(false);
        setAudioReady(false);
        stopVisuals();
      }
    } else {
      audioRef.current.pause();
      setPlaying(false);
      stopVisuals();
    }
  };

  useEffect(() => {
    if (!playing) stopVisuals();
  }, [playing]);

  useEffect(() => {
    if (!activeDetail) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [activeDetail]);

  useEffect(() => {
    if (!activeDetail) return undefined;

    const handleEscape = (event) => {
      if (event.key === "Escape") setActiveDetail(null);
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [activeDetail]);

  const openDetail = (item) => {
    setActiveDetail({
      title: item.title,
      image: item.image,
      summary: item.body,
      detail: item.deep || item.hover
    });
  };

  waveBarsRef.current = [];

  return (
    <div className="cinema-shell">
      <div className="cinema-noise" aria-hidden="true"></div>

      <header className="hero" ref={heroRef} style={{ "--hero-image": "url('/assets/hero-temple.jpg')" }}>
        <div className="hero-lights" aria-hidden="true">
          <div className="gold-glow"></div>
          <div className="starfield">
            {Array.from({ length: 14 }).map((_, i) => (
              <span key={i}></span>
            ))}
          </div>
        </div>

        <nav className="nav">
          <div className="brand-wrap">
            <div className="brand">{c.brand}</div>
            <div className="brand-line"></div>
          </div>

          <div className="nav-links">
            <a href="#history">{c.nav.history}</a>
            <a href="#why">{c.nav.why}</a>
            <a href="#puja">{c.nav.puja}</a>
            <a href="#traditions">{c.nav.traditions}</a>
          </div>

          <div className="right-controls">
            <div className="lang-toggle" role="group" aria-label="language toggle">
              <button type="button" className={lang === "hi" ? "lang-btn active" : "lang-btn"} onClick={() => setLang("hi")}>हिंदी</button>
              <button type="button" className={lang === "en" ? "lang-btn active" : "lang-btn"} onClick={() => setLang("en")}>EN</button>
            </div>
            <button type="button" className="audio-btn" onClick={toggleAudio}>{playing ? c.audio.pause : c.audio.play}</button>
          </div>
        </nav>

        <div className="hero-grid">
          <div className="hero-copy">
            <div className="hero-tag">{c.hero.tag}</div>
            <p className="eyebrow">{c.hero.eyebrow}</p>
            <h1>{c.hero.title}</h1>
            <h2>{c.hero.subtitle}</h2>
            <p className="lead">{c.hero.lead}</p>

            <div className="cta-row">
              <a href="#history" className="btn btn-solid">{c.hero.ctaPrimary}</a>
              <a href="#puja" className="btn btn-outline">{c.hero.ctaSecondary}</a>
            </div>

            <div className="reel-strip">
              {c.hero.reel.map((item, idx) => (
                <span key={idx}>{item}</span>
              ))}
            </div>
          </div>

          <aside className="hero-panel">
            <img src="/assets/history-neelkanth.jpg" alt="Shiva" className="panel-image" />
            <div className="panel-content">
              <div className="panel-title">{c.quickCard.title}</div>
              <ul>
                {c.quickCard.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
              <div className="mantra">ॐ नमः शिवाय</div>
            </div>
          </aside>
        </div>

        <div className="audio-rail">
          <span>{audioReady ? c.audio.hint : "Audio file missing: public/assets/shiv-parvati.mp3"}</span>
          <div className="audio-wave" aria-hidden="true">
            {Array.from({ length: 20 }).map((_, i) => (
              <span key={i} ref={setWaveBar}></span>
            ))}
          </div>
        </div>
      </header>

      <main>
        <section id="history" className="section history">
          <div className="section-head">
            <p className="section-label">{c.history.label}</p>
            <h3>{c.history.title}</h3>
            <p>{c.history.intro}</p>
          </div>

          <div className="chapter-grid">
            {c.history.chapters.map((item, idx) => (
              <CinematicCard item={item} className="chapter-card" key={idx} era={item.era} onOpen={openDetail} moreLabel={detailUi.more}>
                <h4>{item.title}</h4>
                <p>{item.body}</p>
              </CinematicCard>
            ))}
          </div>

          <div className="timeline-bar">
            {c.history.timeline.map((point, idx) => (
              <div className="timeline-node" key={idx}>
                <div className="dot"></div>
                <p>{point}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="why" className="section split">
          <div className="section-head">
            <p className="section-label">{c.why.label}</p>
            <h3>{c.why.title}</h3>
          </div>

          <div className="card-grid">
            {c.why.cards.map((card, idx) => (
              <CinematicCard item={card} className="info-card" key={idx} onOpen={openDetail} moreLabel={detailUi.more}>
                <h4>{card.title}</h4>
                <p>{card.body}</p>
              </CinematicCard>
            ))}
          </div>
        </section>

        <section id="puja" className="section">
          <div className="section-head">
            <p className="section-label">{c.puja.label}</p>
            <h3>{c.puja.title}</h3>
          </div>

          <div className="card-grid">
            {c.puja.steps.map((step, idx) => (
              <CinematicCard item={step} className="info-card" key={idx} onOpen={openDetail} moreLabel={detailUi.more}>
                <h4>{`0${idx + 1} · ${step.title}`}</h4>
                <p>{step.body}</p>
              </CinematicCard>
            ))}
          </div>
        </section>

        <section id="traditions" className="section split">
          <div className="section-head">
            <p className="section-label">{c.traditions.label}</p>
            <h3>{c.traditions.title}</h3>
          </div>

          <div className="card-grid">
            {c.traditions.cards.map((card, idx) => (
              <CinematicCard item={card} className="info-card" key={idx} onOpen={openDetail} moreLabel={detailUi.more}>
                <h4>{card.title}</h4>
                <p>{card.body}</p>
              </CinematicCard>
            ))}
          </div>
        </section>

        <section className="section gallery">
          <div className="section-head">
            <p className="section-label">{c.gallery.label}</p>
            <h3>{c.gallery.title}</h3>
          </div>

          <div className="gallery-grid">
            {c.gallery.photos.map((photo, idx) => (
              <figure className={idx === 0 ? "frame frame-wide" : "frame"} key={idx}>
                <img src={photo.src} alt={photo.alt} loading="lazy" style={photo.position ? { objectPosition: photo.position } : undefined} />
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="section final-quote">
          <blockquote>{c.quote}</blockquote>
        </section>
      </main>

      <footer className="footer">{c.footer}</footer>

      {activeDetail ? (
        <div
          className="detail-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={detailUi.modalLabel}
          onClick={() => setActiveDetail(null)}
        >
          <article className="detail-modal" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="detail-close-btn" onClick={() => setActiveDetail(null)}>
              {detailUi.close}
            </button>
            <img src={activeDetail.image} alt={activeDetail.title} loading="lazy" />
            <h4>{activeDetail.title}</h4>
            <p className="detail-modal-summary">{activeDetail.summary}</p>
            <p>{activeDetail.detail}</p>
          </article>
        </div>
      ) : null}
    </div>
  );
}
