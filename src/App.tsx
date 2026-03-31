/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Mail, Send, CheckSquare, Square, User, MapPin, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const RECIPIENTS = [
  { email: 'p.verwer@zaanstad.nl', name: 'P. Verwer' },
  { email: 'j.janssen@zaanstad.nl', name: 'J. Janssen' },
  { email: 'p.wiersma@zaanstad.nl', name: 'P. Wiersma' },
  { email: 'speelplaatsrenovatie@zaanstad.nl', name: 'Speelplaats Renovatie' },
];

export default function App() {
  const [selectedEmails, setSelectedEmails] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const toggleEmail = (email: string) => {
    setSelectedEmails((prev) =>
      prev.includes(email) ? prev.filter((e) => e !== email) : [...prev, email]
    );
  };

  const selectAll = () => {
    if (selectedEmails.length === RECIPIENTS.length) {
      setSelectedEmails([]);
    } else {
      setSelectedEmails(RECIPIENTS.map((r) => r.email));
    }
  };

  const handleSendEmail = () => {
    if (selectedEmails.length === 0 || !name || !address) {
      alert('Vul a.u.b. alle velden in en selecteer ten minste één ontvanger.');
      return;
    }

    const subject = 'Betreft: Herinrichting speelplaats aan het Vergezicht';
    const bodyText = `Geachte heer/mevrouw,

Als buurtbewoners hebben wij vandaag vernomen dat de geplande speeltuin in onze wijk geen doorgang zal vinden vanwege bezwaren van enkele omwonenden. In plaats daarvan wordt er gekozen voor een invulling gericht op sport- en bewegingsmogelijkheden.

Hoewel wij het positief vinden dat er aandacht is voor beweging, maken wij ons zorgen over de huidige plannen. Het voornemen om één enkel voetbalveld aan te leggen voor een gehele wijk is naar onze mening onvoldoende om te voorzien in de bewegingsbehoefte van zowel kinderen als volwassenen. Zeker in een groeiende wijk is er behoefte aan een divers en toegankelijk aanbod.

Wij zouden daarom graag pleiten voor een bredere invulling van deze ruimte, waarbij gedacht kan worden aan:
- meerdere (multi) sportvelden zodat verschillende activiteiten gelijktijdig kunnen plaatsvinden (bijvoorbeeld voetbal, basketbal en hockey);
- voorzieningen voor skeeleren, steppen, fietsen of skaten, zoals een pumptrack of skatebaan;
- een groene, uitnodigende omgeving met wandelpaden, picknicktafels en ontmoetingsplekken voor alle leeftijden.

Een dergelijke inrichting stimuleert niet alleen beweging, maar draagt ook bij aan sociale verbinding en leefbaarheid in de wijk.
Daarnaast begrijpen wij dat er mogelijk op langere termijn (rond 2030) elders in de wijk een speelvoorziening wordt gerealiseerd. Voor veel huidige kinderen (6+) komt dit echter te laat, waardoor er juist nu behoefte is aan passende voorzieningen.

Wij willen er vooral voor waken dat we de ruimte die er is voor groen optimaal benutten en een plek creëren voor jong en oud. 

Wij zouden dit onderwerp graag verder bespreken en meedenken over een passende oplossing. Kunt u ons aangeven met wie wij binnen de gemeente in contact kunnen komen om hierover in gesprek te gaan?

Wij zien uw reactie met belangstelling tegemoet.

Met vriendelijke groet,

${name}
${address}`;

    const mailtoLink = `mailto:${selectedEmails.join(',')}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
    
    // Use a temporary anchor to trigger mailto outside the iframe context
    const link = document.createElement('a');
    link.href = mailtoLink;
    link.target = '_blank'; // Important for iframes to avoid "refused to connect"
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 5000);
  };

  const copyToClipboard = () => {
    const bodyText = `Geachte heer/mevrouw,

Als buurtbewoners hebben wij vandaag vernomen dat de geplande speeltuin in onze wijk geen doorgang zal vinden vanwege bezwaren van enkele omwonenden. In plaats daarvan wordt er gekozen voor een invulling gericht op sport- en bewegingsmogelijkheden.

Hoewel wij het positief vinden dat er aandacht is voor beweging, maken wij ons zorgen over de huidige plannen. Het voornemen om één enkel voetbalveld aan te leggen voor een gehele wijk is naar onze mening onvoldoende om te voorzien in de bewegingsbehoefte van zowel kinderen als volwassenen. Zeker in een groeiende wijk is er behoefte aan een divers en toegankelijk aanbod.

Wij zouden daarom graag pleiten voor een bredere invulling van deze ruimte, waarbij gedacht kan worden aan:
- meerdere (multi) sportvelden zodat verschillende activiteiten gelijktijdig kunnen plaatsvinden (bijvoorbeeld voetbal, basketbal en hockey);
- voorzieningen voor skeeleren, steppen, fietsen of skaten, zoals een pumptrack of skatebaan;
- een groene, uitnodigende omgeving met wandelpaden, picknicktafels en ontmoetingsplekken voor alle leeftijden.

Een dergelijke inrichting stimuleert niet alleen beweging, maar draagt ook bij aan sociale verbinding en leefbaarheid in de wijk.
Daarnaast begrijpen wij dat er mogelijk op langere termijn (rond 2030) elders in de wijk een speelvoorziening wordt gerealiseerd. Voor veel huidige kinderen (6+) komt dit echter te laat, waardoor er juist nu behoefte is aan passende voorzieningen.

Wij willen er vooral voor waken dat we de ruimte die er is voor groen optimaal benutten en een plek creëren voor jong en oud. 

Wij zouden dit onderwerp graag verder bespreken en meedenken over een passende oplossing. Kunt u ons aangeven met wie wij binnen de gemeente in contact kunnen komen om hierover in gesprek te gaan?

Wij zien uw reactie met belangstelling tegemoet.

Met vriendelijke groet,

${name}
${address}`;

    navigator.clipboard.writeText(bodyText);
    alert('De tekst is gekopieerd naar uw klembord!');
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-[#1a1a1a] font-sans py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <header className="mb-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              Email Project speelplaats aan het Vergezicht
            </h1>
            <p className="text-gray-500 max-w-lg mx-auto">
              Help mee om onze stem te laten horen bij de gemeente Zaanstad over de toekomst van onze speelplaats.
            </p>
          </motion.div>
        </header>

        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden"
        >
          <div className="p-8 sm:p-10 space-y-8">
            
            {/* Recipients Section */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 flex items-center gap-2">
                  <Mail size={14} />
                  Email (Ontvangers)
                </label>
              </div>
              
              <div className="flex flex-wrap gap-3 mb-6">
                <button
                  onClick={selectAll}
                  className={`px-6 py-3 rounded-2xl text-sm font-bold transition-all flex items-center gap-2 shadow-sm ${
                    selectedEmails.length === RECIPIENTS.length
                      ? 'bg-blue-600 text-white shadow-blue-200'
                      : 'bg-white text-blue-600 border border-blue-200 hover:border-blue-400 hover:bg-blue-50'
                  }`}
                >
                  <CheckSquare size={18} />
                  Email de hele meuk
                </button>
                {selectedEmails.length > 0 && (
                  <button
                    onClick={() => setSelectedEmails([])}
                    className="px-4 py-3 rounded-2xl text-sm font-semibold text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-all"
                  >
                    Wis selectie
                  </button>
                )}
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {RECIPIENTS.map((recipient) => (
                  <button
                    key={recipient.email}
                    onClick={() => toggleEmail(recipient.email)}
                    className={`flex items-center gap-3 p-4 rounded-xl border transition-all text-left ${
                      selectedEmails.includes(recipient.email)
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    {selectedEmails.includes(recipient.email) ? (
                      <CheckSquare size={18} className="shrink-0" />
                    ) : (
                      <Square size={18} className="shrink-0 text-gray-300" />
                    )}
                    <div className="overflow-hidden">
                      <p className="text-sm font-medium truncate">{recipient.name}</p>
                      <p className="text-xs opacity-60 truncate">{recipient.email}</p>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Sender Info Section */}
            <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-gray-400 flex items-center gap-2">
                  <User size={14} />
                  Naam/familie
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Uw volledige naam"
                  className="w-full p-4 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all bg-gray-50/50"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="address" className="text-xs font-semibold uppercase tracking-wider text-gray-400 flex items-center gap-2">
                  <MapPin size={14} />
                  Adres
                </label>
                <input
                  id="address"
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Straat en huisnummer"
                  className="w-full p-4 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all bg-gray-50/50"
                />
              </div>
            </section>

            {/* Preview Info */}
            <div className="bg-blue-50/50 rounded-2xl p-4 flex gap-3 items-start">
              <Info size={18} className="text-blue-500 shrink-0 mt-0.5" />
              <p className="text-xs text-blue-700 leading-relaxed">
                Door op de knop hieronder te klikken, wordt uw e-mailprogramma geopend met de voorgestelde tekst. U kunt de tekst daar nog controleren voordat u deze definitief verstuurt.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 space-y-3">
              <button
                onClick={handleSendEmail}
                disabled={selectedEmails.length === 0 || !name || !address}
                className={`w-full py-5 rounded-2xl font-semibold text-lg flex items-center justify-center gap-3 transition-all shadow-lg shadow-blue-500/20 ${
                  selectedEmails.length === 0 || !name || !address
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                    : 'bg-blue-600 text-white hover:bg-blue-700 active:scale-[0.98]'
                }`}
              >
                <Send size={20} />
                Verstuur E-mail
              </button>
              
              <button
                onClick={copyToClipboard}
                disabled={!name || !address}
                className={`w-full py-3 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-all border ${
                  !name || !address
                    ? 'border-gray-100 text-gray-300 cursor-not-allowed'
                    : 'border-gray-200 text-gray-600 hover:bg-gray-50 active:bg-gray-100'
                }`}
              >
                <CheckSquare size={16} />
                Kopieer tekst naar klembord (als backup)
              </button>
            </div>
          </div>
        </motion.div>

        {/* Success Message */}
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="mt-8 p-4 bg-green-50 border border-green-100 rounded-2xl text-center"
            >
              <p className="text-green-700 text-sm font-medium">
                Uw e-mailprogramma is geopend. Vergeet niet op 'Verzenden' te klikken in uw mail-app!
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-400 text-xs">
          <p>© 2026 Buurtinitiatief Vergezicht</p>
        </footer>
      </div>
    </div>
  );
}
