import React, { useState, useRef, useEffect } from 'react';

const T = {
  nl: { title: "AI GGZ Hulp", subtitle: "Mentale Gezondheid Assistent", welcome: "Welkom bij AI GGZ Hulp", welcomeText: "Laagdrempelige ondersteuning voor uw mentale welzijn.", crisis: "In crisis? Bel 113 (zelfmoordpreventie) of 0800-0113", back: "← Terug", module: "Module", examples: "Voorbeelden", history: "Geschiedenis", download: "📄 Rapport", placeholder: "Typ of spreek uw vraag...", send: "Verstuur", footer: "AI GGZ Hulp Demo | Nxt Era Solutions | © 2025", listening: "Luisteren...", micTitle: "Klik om te spreken", aiGen: "AI analyseert...", speechNotSupported: "Spraak niet ondersteund" },
  en: { title: "AI Mental Health", subtitle: "Mental Wellness Assistant", welcome: "Welcome to AI Mental Health", welcomeText: "Accessible support for your mental wellbeing.", crisis: "In crisis? Call 113 (suicide prevention) or 0800-0113", back: "← Back", module: "Module", examples: "Examples", history: "History", download: "📄 Report", placeholder: "Type or speak...", send: "Send", footer: "AI Mental Health Demo | Nxt Era Solutions | © 2025", listening: "Listening...", micTitle: "Click to speak", aiGen: "AI analyzing...", speechNotSupported: "Speech not supported" }
};

const modules = {
  stress: { icon: '😰', name: { nl: 'Stress & Burn-out', en: 'Stress & Burnout' }, desc: { nl: 'Herkennen en aanpakken', en: 'Recognize and address' },
    ex: { nl: ['Signalen van burn-out', 'Hoe verminder ik stress?', 'Wanneer professionele hulp?', 'Balans werk-privé'], en: ['Signs of burnout', 'How to reduce stress?', 'When professional help?', 'Work-life balance'] }},
  anxiety: { icon: '💭', name: { nl: 'Angst & Paniek', en: 'Anxiety & Panic' }, desc: { nl: 'Angststoornissen begrijpen', en: 'Understanding anxiety' },
    ex: { nl: ['Wat is een paniekaanval?', 'Ademhalingstechnieken', 'Verschil angst en fobie', 'Sociale angst overwinnen'], en: ['What is a panic attack?', 'Breathing techniques', 'Difference anxiety and phobia', 'Overcome social anxiety'] }},
  depression: { icon: '🌧️', name: { nl: 'Somberheid', en: 'Depression' }, desc: { nl: 'Depressieve klachten', en: 'Depressive symptoms' },
    ex: { nl: ['Verschil somber en depressie', 'Hoe help ik mezelf?', 'Signalen bij anderen', 'Wanneer naar huisarts?'], en: ['Difference sadness and depression', 'How to help myself?', 'Signs in others', 'When to see GP?'] }},
  sleep: { icon: '😴', name: { nl: 'Slaapproblemen', en: 'Sleep Problems' }, desc: { nl: 'Beter slapen', en: 'Better sleep' },
    ex: { nl: ['Ik kan niet slapen', 'Tips voor betere slaap', 'Slaapmedicatie', 'Piekeren in bed'], en: ['I cannot sleep', 'Tips for better sleep', 'Sleep medication', 'Worrying in bed'] }},
  selfhelp: { icon: '🌱', name: { nl: 'Zelfhulp', en: 'Self-Help' }, desc: { nl: 'Tools en oefeningen', en: 'Tools and exercises' },
    ex: { nl: ['Mindfulness oefening', 'Ontspanningstechnieken', 'Positief denken', 'Dagboek bijhouden'], en: ['Mindfulness exercise', 'Relaxation techniques', 'Positive thinking', 'Keeping a journal'] }},
  help: { icon: '🤝', name: { nl: 'Hulp Zoeken', en: 'Finding Help' }, desc: { nl: 'Waar kan ik terecht?', en: 'Where can I go?' },
    ex: { nl: ['Huisarts of psycholoog?', 'Wachttijden GGZ', 'Kosten therapie', 'Anoniem hulp zoeken'], en: ['GP or psychologist?', 'GGZ waiting times', 'Therapy costs', 'Anonymous help'] }}
};

const R = {
  nl: {
    stress: { burn: `**Signalen van Burn-out** 😰\n\n*AI herkent burn-out symptomen...*\n\n**Lichamelijk:**\n• Extreme vermoeidheid\n• Slaapproblemen\n• Hoofdpijn\n• Hartkloppingen\n\n**Emotioneel:**\n• Prikkelbaarheid\n• Cynisme\n• Emotionele uitputting\n• Controleverlies\n\n**Gedrag:**\n• Verminderde prestaties\n• Terugtrekken\n• Concentratieproblemen\n\n**Belangrijk:**\nBurn-out is een serieuze aandoening!\n\n📞 *Praat met huisarts of bedrijfsarts*`, stre: `**Stress Verminderen** 🧘\n\n*AI geeft tips...*\n\n**Direct helpt:**\n• 4-7-8 ademhaling\n• Wandelen in de natuur\n• Muziek luisteren\n• Praten met iemand\n\n**Structureel:**\n• Grenzen stellen\n• Nee leren zeggen\n• Plannen en prioriteren\n• Voldoende slaap\n\n**Oefening 4-7-8:**\n1. Adem in (4 sec)\n2. Houd vast (7 sec)\n3. Adem uit (8 sec)\n4. Herhaal 4x\n\n🧘 *Probeer het nu!*`, prof: `**Wanneer Professionele Hulp?** 🤝\n\n**Direct hulp bij:**\n• Gedachten aan zelfdoding\n• Niet meer kunnen functioneren\n• Ernstige angst/paniek\n\n**Binnenkort bij:**\n• Klachten >2 weken\n• Steeds slechter worden\n• Relaties lijden eronder\n\n**Crisislijnen:**\n• 113: 0800-0113\n• De Luisterlijn: 088-0767000\n\n💚 *Hulp zoeken is dapper*`, bala: `**Werk-Privé Balans** ⚖️\n\n**Tips:**\n\n1. **Vaste werktijden**\n   • Computer uit na werktijd\n\n2. **Grenzen communiceren**\n   • Leer nee zeggen\n\n3. **Echte vrije tijd**\n   • Hobby's onderhouden\n   • Bewegen\n\n⚖️ *Balans is geen luxe*`, default: `**Stress & Burn-out** 😰\n\n📞 *113: 0800-0113*` },
    anxiety: { pani: `**Paniekaanval** 💭\n\n*AI legt uit en helpt...*\n\n**Symptomen:**\n• Hartkloppingen\n• Zweten, trillen\n• Ademnood\n• Duizeligheid\n\n**Tijdens aanval:**\n1. Het gaat voorbij (max 20 min)\n2. Adem rustig: 4 in, 6 uit\n3. Blijf waar je bent\n4. Focus op iets concreets\n\n💪 *Paniekaanvallen zijn onschuldig*`, adem: `**Ademhalingstechnieken** 🌬️\n\n**4-7-8 Techniek:**\n1. Adem in door neus (4 sec)\n2. Houd vast (7 sec)\n3. Adem uit door mond (8 sec)\n4. Herhaal 4x\n\n**Buikademhaling:**\n1. Hand op buik\n2. Adem in: buik omhoog\n3. Adem uit: buik plat\n\n🌬️ *Probeer nu: 4 in, 6 uit*`, fobi: `**Angst vs Fobie** 🎯\n\n**Angst:**\n• Normaal en nuttig\n• Past bij situatie\n\n**Fobie:**\n• Buitenproportioneel\n• Vermijdingsgedrag\n• Beperkt dagelijks leven\n\n**Behandeling:**\n• Cognitieve gedragstherapie\n• Exposure therapie\n\n👨‍⚕️ *Fobieën zijn goed behandelbaar!*`, soci: `**Sociale Angst** 👥\n\n**Kenmerken:**\n• Angst voor oordeel\n• Vermijden sociale situaties\n• Fysieke symptomen\n\n**Helpt:**\n• Geleidelijke blootstelling\n• Gedachten uitdagen\n• Focus verleggen naar de ander\n\n**Professionele hulp:**\n• CGT (cognitieve gedragstherapie)\n\n💬 *Sociale angst is behandelbaar*`, default: `**Angst & Paniek** 💭\n\n📞 *113 bij crisis*` },
    depression: { somb: `**Somberheid vs Depressie** 🌧️\n\n**Somberheid (normaal):**\n• Reactie op gebeurtenis\n• Gaat vanzelf over\n• Functioneren blijft\n\n**Depressie (stoornis):**\n• Minstens 2 weken\n• Niet vanzelf over\n• Geen plezier meer\n• Slaap/eetproblemen\n• Gedachten aan dood\n\n**Bij depressie:**\nGa naar de huisarts!\n\n💚 *Depressie is een ziekte, geen zwakte*`, mezelf: `**Jezelf Helpen** 💪\n\n**Structuur:**\n• Vaste opstaan/slaaptijd\n• Kleine doelen stellen\n\n**Bewegen:**\n• 30 min wandelen/dag\n• Begin klein\n\n**Contact:**\n• Praat met vertrouwde\n• Niet isoleren\n\n⚠️ *Als dit niet helpt: huisarts*`, ande: `**Signalen bij Anderen** 👀\n\n**Let op:**\n• Teruggetrokken gedrag\n• Geen interesse meer\n• Praat over zinloosheid\n\n**Hoe helpen:**\n✅ Vraag hoe het gaat\n✅ Luister zonder oordeel\n✅ Blijf contact houden\n\n💬 *Soms is er zijn genoeg*`, huis: `**Wanneer naar Huisarts?** 👨‍⚕️\n\n**Direct bij:**\n• Gedachten aan zelfdoding\n• Niet meer kunnen werken\n\n**Binnenkort bij:**\n• Somber >2 weken\n• Zelfhulp helpt niet\n\n📞 *Bel vandaag voor afspraak*`, default: `**Somberheid** 🌧️\n\n📞 *113: 0800-0113*` },
    sleep: { slap: `**Niet Kunnen Slapen** 😴\n\n**Oorzaken:**\n• Stress/zorgen\n• Slechte slaaphygiëne\n• Schermgebruik\n\n**Direct helpt:**\n1. Bed alleen voor slapen\n2. Sta op na 20 min wakker\n3. Geen schermen voor bed\n4. Vaste slaaptijden\n\n**Huisarts bij:**\n• >3 weken problemen`, tips: `**Tips voor Betere Slaap** 🌙\n\n**Slaaphygiëne:**\n\n• **Vaste tijden** (ook weekend!)\n• **Slaapkamer:** Koel, donker, stil\n• **Bedtijdritueel:** 30 min ontspanning\n• **Vermijd:** Cafeïne na 14:00, alcohol\n\n🌙 *Begin met één verandering*`, medi: `**Slaapmedicatie** 💊\n\n**Zonder recept:**\n• Melatonine (max 0,3mg)\n• Valeriaan\n\n**Op recept:**\n• Alleen kortdurend\n• Verslavingsrisico\n\n**Beter:**\n• Slaaphygiëne\n• Ontspanningstechnieken\n\n👨‍⚕️ *Bespreek met huisarts*`, piek: `**Piekeren in Bed** 🛏️\n\n**Technieken:**\n\n• **Piekermoment:** 15 min overdag\n• **Gedachtenstop:** Visualiseer STOP\n• **5-4-3-2-1:** Focus zintuigen\n• **Body scan:** Van tenen naar hoofd\n\n🛏️ *Gedachten parkeren voor morgen*`, default: `**Slaapproblemen** 😴\n\n💤 *Slaap is essentieel*` },
    selfhelp: { mind: `**Mindfulness Oefening** 🧘\n\n**3-Minuten Ademruimte:**\n\n**Minuut 1:** Wat voel je nu?\n**Minuut 2:** Focus op adem\n**Minuut 3:** Voel hele lichaam\n\n**Tips:**\n• Dagelijks oefenen\n• App: Headspace, Calm\n\n🧘 *Probeer nu: 3 minuten, adem*`, onts: `**Ontspanningstechnieken** 🌿\n\n**Progressieve spierontspanning:**\n1. Span spiergroep 5 sec\n2. Laat los 15 sec\n3. Van voeten naar hoofd\n\n**Snelle ontspanning:**\n• Diepe zuchten\n• Schouders laten zakken\n• Kaak ontspannen\n\n🌿 *Kies wat bij jou past*`, posi: `**Positief Denken** 🌞\n\n**Negatieve gedachten uitdagen:**\n1. Welke gedachte?\n2. Is dit waar?\n3. Bewijs voor/tegen?\n4. Wat zou vriend zeggen?\n\n**Positieve gewoontes:**\n• 3 dingen dankbaarheid/dag\n• Successen noteren\n\n🌞 *Kleine shifts maken verschil*`, dagb: `**Dagboek Bijhouden** 📔\n\n**Waarom helpt het?**\n• Gedachten ordenen\n• Emoties verwerken\n• Patronen ontdekken\n\n**Manieren:**\n• Vrij schrijven (10 min)\n• Dankbaarheidsdagboek\n• Mood tracker\n\n📔 *Begin vandaag: 5 minuten*`, default: `**Zelfhulp** 🌱\n\n🌱 *Kleine stappen tellen*` },
    help: { huis: `**Huisarts of Psycholoog?** 🤔\n\n**Start bij huisarts:**\n• Eerste aanspreekpunt\n• Kan doorverwijzen\n• POH-GGZ beschikbaar\n\n**POH-GGZ:**\n• Praktijkondersteuner\n• Kortdurende hulp\n• Geen wachtlijst\n• Gratis\n\n📞 *Stap 1: Bel huisarts*`, wach: `**GGZ Wachttijden** ⏱️\n\n**Gemiddeld:**\n• Intake: 4-8 weken\n• Behandeling: 8-14 weken\n\n**Te lang?**\n1. Bel zorgverzekeraar\n2. Andere aanbieder\n\n**Tussentijds:**\n• POH-GGZ huisarts\n• Online zelfhulp\n\n⚠️ *Bij crisis: niet wachten!*`, kost: `**Kosten Therapie** 💰\n\n**Vergoed (basispakket):**\n• GGZ met verwijzing\n• Let op: eigen risico €385\n\n**Niet vergoed:**\n• Relatietherapie\n• Coaching\n\n**Zelf betalen:**\n• €80-150/sessie\n• Geen wachtlijst\n\n💡 *Check aanvullende verzekering*`, anon: `**Anonieme Hulp** 🔒\n\n**Hulplijnen:**\n• 113: 0800-0113 (24/7)\n• De Luisterlijn: 088-0767000\n• Kindertelefoon: 0800-0432\n• MIND Korrelatie: 0900-1450\n\n**Online:**\n• gripopjedip.nl\n• 113.nl (chat)\n\n🔒 *Anoniem praten kan altijd*`, default: `**Hulp Zoeken** 🤝\n\n📞 *113: 0800-0113*` }
  },
  en: {
    stress: { burn: `**Burnout Signs** 😰\n\n**Physical:** Fatigue, sleep problems, headaches\n**Emotional:** Irritability, cynicism\n**Behavior:** Poor performance, withdrawal\n\n📞 *Talk to your GP*`, stre: `**Reduce Stress** 🧘\n\n• 4-7-8 breathing\n• Walk in nature\n• Talk to someone\n• Set boundaries\n\n🧘 *Try now: 4 in, 6 out*`, prof: `**When Professional Help?** 🤝\n\n**Immediately:** Suicidal thoughts, cannot function\n**Soon:** Symptoms >2 weeks\n\n📞 *113: 0800-0113*`, bala: `**Work-Life Balance** ⚖️\n\n• Fixed work hours\n• Learn to say no\n• Real free time\n\n⚖️ *Balance is essential*`, default: `**Stress & Burnout** 😰\n\n📞 *113: 0800-0113*` },
    anxiety: { pani: `**Panic Attack** 💭\n\n**During attack:**\n• It passes (max 20 min)\n• Breathe: 4 in, 6 out\n• Stay where you are\n\n💪 *Panic attacks are harmless*`, adem: `**Breathing** 🌬️\n\n**4-7-8:**\n• In (4 sec)\n• Hold (7 sec)\n• Out (8 sec)\n\n🌬️ *Try now*`, fobi: `**Anxiety vs Phobia** 🎯\n\n**Anxiety:** Normal\n**Phobia:** Disproportionate, avoidance\n\n👨‍⚕️ *Phobias are treatable!*`, soci: `**Social Anxiety** 👥\n\n• Gradual exposure\n• Challenge thoughts\n• CBT helps\n\n💬 *Very common and treatable*`, default: `**Anxiety & Panic** 💭\n\n📞 *113 for crisis*` },
    depression: { somb: `**Sadness vs Depression** 🌧️\n\n**Sadness:** Passes, functioning OK\n**Depression:** 2+ weeks, persistent, no pleasure\n\n💚 *Depression is treatable*`, mezelf: `**Self-Help** 💪\n\n• Structure your day\n• Exercise 30 min\n• Stay connected\n\n⚠️ *See GP if no improvement*`, ande: `**Signs in Others** 👀\n\n• Withdrawn\n• No interest\n• Talks about meaninglessness\n\n💬 *Just being there helps*`, huis: `**When to See GP?** 👨‍⚕️\n\n**Immediately:** Suicidal thoughts\n**Soon:** Sad >2 weeks\n\n📞 *Call today*`, default: `**Depression** 🌧️\n\n📞 *113: 0800-0113*` },
    sleep: { slap: `**Cannot Sleep** 😴\n\n• Bed only for sleep\n• Get up after 20 min awake\n• Fixed times\n• No screens`, tips: `**Better Sleep** 🌙\n\n• Fixed times\n• Cool, dark room\n• No caffeine after 2 PM\n\n🌙 *Start with one change*`, medi: `**Sleep Medication** 💊\n\n⚠️ Short-term only\n⚠️ Addiction risk\n\n👨‍⚕️ *Discuss with GP*`, piek: `**Worrying in Bed** 🛏️\n\n• Scheduled worry time\n• STOP visualization\n• 5-4-3-2-1 technique\n\n🛏️ *Park thoughts for tomorrow*`, default: `**Sleep Problems** 😴\n\n💤 *Sleep is essential*` },
    selfhelp: { mind: `**Mindfulness** 🧘\n\n**3 Minutes:**\n1. What do you feel?\n2. Focus on breath\n3. Expand awareness\n\n🧘 *Try now*`, onts: `**Relaxation** 🌿\n\n• Progressive muscle relaxation\n• Visualization\n• Deep sighs\n\n🌿 *Choose what fits you*`, posi: `**Positive Thinking** 🌞\n\n• Challenge negative thoughts\n• 3 gratitude things/day\n\n🌞 *Small shifts matter*`, dagb: `**Journaling** 📔\n\n• Order thoughts\n• Process emotions\n• Discover patterns\n\n📔 *Start today: 5 minutes*`, default: `**Self-Help** 🌱\n\n🌱 *Small steps count*` },
    help: { huis: `**GP or Psychologist?** 🤔\n\n**Start with GP:**\n• First contact\n• Can refer\n• Free\n\n📞 *Step 1: Call GP*`, wach: `**Waiting Times** ⏱️\n\n• Intake: 4-8 weeks\n• Treatment: 8-14 weeks\n\n**Too long?** Call insurer\n\n⚠️ *In crisis: don't wait*`, kost: `**Therapy Costs** 💰\n\n**Covered:** GGZ with referral\n**Deductible:** €385\n\n💡 *Check supplementary insurance*`, anon: `**Anonymous Help** 🔒\n\n• 113: 0800-0113 (24/7)\n• Listening Line: 088-0767000\n\n🔒 *Always available*`, default: `**Finding Help** 🤝\n\n📞 *113: 0800-0113*` }
  }
};

const getResp = (lang, mod, q) => {
  const mr = R[lang][mod]; if (!mr) return mr?.default;
  const ql = q.toLowerCase();
  for (const [k, v] of Object.entries(mr)) if (k !== 'default' && ql.includes(k)) return v;
  return mr.default;
};

export default function App() {
  const [lang, setLang] = useState('nl');
  const [mod, setMod] = useState(null);
  const [msgs, setMsgs] = useState([]);
  const [inp, setInp] = useState('');
  const [typing, setTyping] = useState(false);
  const [hist, setHist] = useState([]);
  const [listening, setListening] = useState(false);
  const endRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs]);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SR();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.onresult = (e) => { setInp(e.results[0][0].transcript); setListening(false); };
      recognitionRef.current.onerror = () => setListening(false);
      recognitionRef.current.onend = () => setListening(false);
    }
  }, []);

  const toggleListen = () => {
    if (!recognitionRef.current) { alert(T[lang].speechNotSupported); return; }
    if (listening) { recognitionRef.current.stop(); setListening(false); }
    else { recognitionRef.current.lang = lang === 'nl' ? 'nl-NL' : 'en-US'; recognitionRef.current.start(); setListening(true); }
  };

  const selMod = (id) => { 
    setMod(id); const m = modules[id]; 
    setMsgs([{ t: 'ai', txt: lang === 'nl' ? `Welkom bij **${m.name[lang]}**! 💜\n\n🎤 *Spraakherkenning actief*\n✨ *AI ondersteunt uw welzijn*\n\n💚 *${T[lang].crisis}*` : `Welcome to **${m.name[lang]}**! 💜\n\n🎤 *Speech active*\n✨ *AI supports your wellbeing*\n\n💚 *${T[lang].crisis}*` }]); 
    if (!hist.includes(m.name[lang])) setHist([...hist, m.name[lang]]); 
  };

  const send = (txt) => { if (!txt.trim()) return; setMsgs(m => [...m, { t: 'u', txt }]); setInp(''); setTyping(true); setTimeout(() => { setMsgs(m => [...m, { t: 'ai', txt: getResp(lang, mod, txt) }]); setTyping(false); }, 800 + Math.random() * 600); };
  const report = () => { const r = `AI GGZ HULP RAPPORT\n${'='.repeat(40)}\n${new Date().toLocaleString()}\n\n💚 In crisis? Bel 113 (0800-0113)\nDe Luisterlijn: 088-0767000\n\nModules: ${hist.join(', ')}\n\n${msgs.map(m => `[${m.t === 'u' ? 'VRAAG' : 'AI'}]\n${m.txt.replace(/\*\*/g, '')}`).join('\n\n')}\n\nPowered by Nxt Era Solutions`; const b = new Blob([r], { type: 'text/plain' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `AIGGZ-${new Date().toISOString().split('T')[0]}.txt`; a.click(); };
  const render = (txt) => txt.split('\n').map((l, i) => { let h = l.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>'); const s = l.startsWith('•') || l.startsWith('✅') || l.startsWith('❌') || /^\d+\./.test(l) ? { marginLeft: 16, marginBottom: 4 } : { marginBottom: l ? 6 : 2 }; return <div key={i} style={s} dangerouslySetInnerHTML={{ __html: h || '&nbsp;' }} />; });
  const switchL = (nl) => { setLang(nl); if (mod) { setMsgs([{ t: 'ai', txt: `**${modules[mod].name[nl]}** 💜\n\n🎤 + ✨ ${nl === 'nl' ? 'actief' : 'active'}\n\n💚 *${T[nl].crisis}*` }]); setHist([modules[mod].name[nl]]); }};

  const PURPLE = '#7B1FA2', LIGHT_PURPLE = '#AB47BC';

  return (
    <div style={{ minHeight: '100vh', background: `linear-gradient(135deg, #4A148C, ${PURPLE}, #9C27B0)`, fontFamily: 'Inter, sans-serif' }}>
      <header style={{ background: 'rgba(255,255,255,0.1)', padding: '12px 24px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><span style={{ fontSize: '1.8rem' }}>💜</span><div><h1 style={{ margin: 0, color: 'white', fontSize: '1.3rem' }}>{T[lang].title}</h1><span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.7rem' }}>{T[lang].subtitle}</span></div></div>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <button onClick={() => switchL('nl')} style={{ padding: '5px 10px', background: lang === 'nl' ? 'white' : 'rgba(255,255,255,0.2)', color: lang === 'nl' ? PURPLE : 'white', border: 'none', borderRadius: 5, cursor: 'pointer', fontWeight: 600, fontSize: '0.8rem' }}>🇳🇱</button>
            <button onClick={() => switchL('en')} style={{ padding: '5px 10px', background: lang === 'en' ? 'white' : 'rgba(255,255,255,0.2)', color: lang === 'en' ? PURPLE : 'white', border: 'none', borderRadius: 5, cursor: 'pointer', fontWeight: 600, fontSize: '0.8rem' }}>🇬🇧</button>
            {mod && <button onClick={() => { setMod(null); setMsgs([]); setHist([]); }} style={{ marginLeft: 10, padding: '6px 14px', background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: 6, color: 'white', cursor: 'pointer' }}>{T[lang].back}</button>}
          </div>
        </div>
      </header>
      <main style={{ padding: 20, maxWidth: 1400, margin: '0 auto' }}>
        {!mod ? (
          <div style={{ maxWidth: 1000, margin: '0 auto' }}>
            <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 14, padding: 28, textAlign: 'center', marginBottom: 28, color: 'white' }}>
              <h2 style={{ margin: '0 0 10px', fontSize: '1.6rem' }}>{T[lang].welcome}</h2>
              <p style={{ margin: '0 0 15px', opacity: 0.9 }}>{T[lang].welcomeText}</p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 20, fontSize: '0.85rem', opacity: 0.8 }}><span>🎤 {lang === 'nl' ? 'Spraak' : 'Speech'}</span><span>✨ AI</span><span>🌍 NL/EN</span></div>
              <p style={{ marginTop: 15, padding: '10px 20px', background: 'rgba(76,175,80,0.3)', borderRadius: 8, fontSize: '0.85rem' }}>💚 {T[lang].crisis}</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
              {Object.entries(modules).map(([id, m]) => (
                <button key={id} onClick={() => selMod(id)} style={{ background: 'white', border: 'none', borderRadius: 14, padding: 20, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, boxShadow: '0 4px 12px rgba(0,0,0,0.1)', transition: 'transform 0.2s' }} onMouseOver={e => e.currentTarget.style.transform = 'translateY(-3px)'} onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}><span style={{ fontSize: '2.2rem' }}>{m.icon}</span><span style={{ fontWeight: 700, color: PURPLE }}>{m.name[lang]}</span><span style={{ fontSize: '0.8rem', color: '#666' }}>{m.desc[lang]}</span></button>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 20, height: 'calc(100vh - 140px)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 10, padding: 14 }}><div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem', marginBottom: 8 }}>{T[lang].module}</div><div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'white' }}><span style={{ fontSize: '1.4rem' }}>{modules[mod].icon}</span><span style={{ fontWeight: 600 }}>{modules[mod].name[lang]}</span></div></div>
              <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 10, padding: 14, flex: 1, overflow: 'auto' }}><div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem', marginBottom: 8 }}>{T[lang].examples}</div>{modules[mod].ex[lang].map((q, i) => <button key={i} onClick={() => send(q)} style={{ display: 'block', width: '100%', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 6, padding: 10, color: 'white', cursor: 'pointer', textAlign: 'left', fontSize: '0.85rem', marginBottom: 6 }}>{q}</button>)}</div>
              <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 10, padding: 14 }}><div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem', marginBottom: 8 }}>{T[lang].history}</div><div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>{hist.map((h, i) => <span key={i} style={{ background: 'rgba(171,71,188,0.5)', color: 'white', padding: '3px 8px', borderRadius: 12, fontSize: '0.75rem' }}>{h}</span>)}</div></div>
              <button onClick={report} style={{ background: `linear-gradient(135deg, #4A148C, ${PURPLE})`, border: 'none', borderRadius: 8, padding: 12, color: 'white', cursor: 'pointer', fontWeight: 600 }}>{T[lang].download}</button>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.95)', borderRadius: 14, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              <div style={{ flex: 1, overflowY: 'auto', padding: 18 }}>
                {msgs.map((m, i) => (<div key={i} style={{ display: 'flex', gap: 10, marginBottom: 12, flexDirection: m.t === 'u' ? 'row-reverse' : 'row' }}><div style={{ width: 32, height: 32, borderRadius: '50%', background: m.t === 'u' ? LIGHT_PURPLE : '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', flexShrink: 0 }}>{m.t === 'u' ? '👤' : '💜'}</div><div style={{ maxWidth: '72%', padding: 12, borderRadius: 12, fontSize: '0.88rem', lineHeight: 1.5, ...(m.t === 'u' ? { background: `linear-gradient(135deg, #4A148C, ${PURPLE})`, color: 'white' } : { background: '#f5f5f5', color: '#333' }) }}>{render(m.txt)}</div></div>))}
                {typing && <div style={{ display: 'flex', gap: 10 }}><div style={{ width: 32, height: 32, borderRadius: '50%', background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>💜</div><div style={{ background: '#f5f5f5', padding: 12, borderRadius: 12 }}><div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><span style={{ fontSize: '0.85rem', color: '#666' }}>{T[lang].aiGen}</span><div style={{ display: 'flex', gap: 4 }}>{[0,1,2].map(i => <span key={i} style={{ width: 6, height: 6, background: LIGHT_PURPLE, borderRadius: '50%', animation: 'b 1.4s infinite', animationDelay: `${i*0.2}s` }} />)}</div></div></div></div>}
                <div ref={endRef} />
              </div>
              <form onSubmit={e => { e.preventDefault(); send(inp); }} style={{ display: 'flex', gap: 10, padding: 14, borderTop: '1px solid #e0e0e0', alignItems: 'center' }}>
                <button type="button" onClick={toggleListen} title={T[lang].micTitle} style={{ width: 44, height: 44, borderRadius: '50%', border: 'none', background: listening ? '#E74C3C' : `linear-gradient(135deg, #4A148C, ${PURPLE})`, color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', animation: listening ? 'pulse 1s infinite' : 'none' }}>🎤</button>
                <input value={inp} onChange={e => setInp(e.target.value)} placeholder={listening ? T[lang].listening : T[lang].placeholder} style={{ flex: 1, padding: '10px 14px', border: '2px solid #e0e0e0', borderRadius: 8, fontSize: '0.9rem', outline: 'none', background: listening ? '#fff3f3' : 'white' }} />
                <button type="submit" style={{ padding: '10px 20px', background: `linear-gradient(135deg, #4A148C, ${PURPLE})`, color: 'white', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 600 }}>{T[lang].send}</button>
              </form>
            </div>
          </div>
        )}
      </main>
      <footer style={{ background: 'rgba(0,0,0,0.2)', padding: 10, textAlign: 'center', color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem' }}>{T[lang].footer}</footer>
      <style>{`@keyframes b{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-3px)}}@keyframes pulse{0%,100%{transform:scale(1);box-shadow:0 0 0 0 rgba(231,76,60,0.7)}50%{transform:scale(1.05);box-shadow:0 0 0 10px rgba(231,76,60,0)}}*{box-sizing:border-box;margin:0}@media(max-width:900px){main>div{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}
