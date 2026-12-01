import { motion } from 'framer-motion';
import {
  Wrench,
  Users,
  TrendingUp,
  Shield,
  Mail,
  Download,
  CheckCircle,
  Loader2,
  ChevronDown,
  Cpu,
  Radio,
  Smartphone,
  Zap,
} from 'lucide-react';
import { useState } from 'react';

const FORM_ENDPOINT = import.meta.env.PUBLIC_FORM_ENDPOINT || '';

const fadeIn = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 0.5 },
};

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left bg-bg-surface hover:bg-bg-secondary transition-colors"
      >
        <span className="font-semibold text-text-primary pr-4">{question}</span>
        <ChevronDown
          className={`w-5 h-5 text-text-muted shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div className="px-5 pb-5 text-text-secondary leading-relaxed">
          {answer}
        </div>
      )}
    </div>
  );
}

const faqs = [
  {
    q: 'Brauche ich technische Vorkenntnisse?',
    a: 'Nein. Die Installation ist einfach (Plug & Play) und wir bieten eine umfassende Schulung an. Technischer Support steht Ihnen jederzeit zur Verfügung.',
  },
  {
    q: 'Wie läuft die Installation beim Kunden ab?',
    a: 'Energy-Agent an die Steckdose anschließen, Smart-Meter-Adapter am Zähler anbringen, WLAN verbinden — fertig. Die Einrichtung dauert in der Regel unter 30 Minuten.',
  },
  {
    q: 'In welchem Gebiet kann ich das Produkt anbieten?',
    a: 'Aktuell fokussieren wir uns auf das EVN-Netzgebiet in Niederösterreich. Eine Ausweitung ist geplant.',
  },
  {
    q: 'Erhalte ich Marketingmaterial?',
    a: 'Ja, nach dem Onboarding stellen wir Ihnen Infomaterial, Produktbeschreibungen und Präsentationsunterlagen zur Verfügung.',
  },
  {
    q: 'Was kostet die Teilnahme am Partnerprogramm?',
    a: 'Die Teilnahme ist kostenlos. Details zur Zusammenarbeit und Vergütung besprechen wir im Onboarding-Gespräch.',
  },
];

const equipmentOptions = [
  { id: 'pv', label: 'PV-Anlage' },
  { id: 'battery', label: 'Batteriespeicher' },
  { id: 'wallbox', label: 'Wallbox / E-Auto-Ladestation' },
  { id: 'heatpump', label: 'Wärmepumpe' },
] as const;

const brandOptions: Record<string, string[]> = {
  pv: ['Fronius', 'Huawei', 'SMA', 'Kostal', 'GoodWe', 'Solaredge', 'Enphase', 'Victron', 'Solinteg', 'Andere', 'Weiß ich nicht'],
  battery: ['BYD', 'Huawei LUNA2000', 'Tesla Powerwall', 'sonnen', 'Fronius / BYD', 'Marstek', 'CATL', 'Pylontech', 'Andere', 'Weiß ich nicht'],
  wallbox: ['go-e', 'KEBA', 'Fronius Wattpilot', 'Easee', 'ABL', 'Webasto', 'Juice Technology', 'Andere', 'Weiß ich nicht'],
  heatpump: ['Vaillant', 'Daikin', 'Viessmann', 'Bosch', 'Mitsubishi', 'Panasonic', 'Nibe', 'Andere', 'Weiß ich nicht'],
};

type FormStatus = 'idle' | 'submitting' | 'success' | 'duplicate' | 'error';

function PartnerForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [plz, setPlz] = useState('');
  const [ort, setOrt] = useState('');
  const [phone, setPhone] = useState('');
  const [equipment, setEquipment] = useState<Set<string>>(new Set());
  const [brands, setBrands] = useState<Record<string, string>>({});
  const [smartMeter, setSmartMeter] = useState('');
  const [wlan, setWlan] = useState('');
  const [acceptContract, setAcceptContract] = useState(false);
  const [acceptLeistung, setAcceptLeistung] = useState(false);
  const [acceptDatenschutz, setAcceptDatenschutz] = useState(false);
  const [acceptPrivacy, setAcceptPrivacy] = useState(false);
  const [status, setStatus] = useState<FormStatus>('idle');

  const toggleEquipment = (id: string) => {
    setEquipment((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        setBrands((b) => { const { [id]: _, ...rest } = b; return rest; });
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptContract || !acceptLeistung || !acceptDatenschutz || !acceptPrivacy) return;

    setStatus('submitting');
    try {
      if (FORM_ENDPOINT) {
        const payload = JSON.stringify({
          type: 'evn-mitarbeiter',
          name,
          email,
          address,
          plz,
          ort,
          phone,
          equipment: [...equipment],
          brands,
          smartMeter,
          wlan,
          acceptContract,
          acceptLeistung,
          acceptDatenschutz,
          source: 'evn-mitarbeiter-landing',
          timestamp: new Date().toISOString(),
        });

        await fetch(FORM_ENDPOINT, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: payload,
        });
      }
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const inputClass =
    'w-full px-4 py-3 rounded-lg border border-border bg-bg-surface text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal transition-colors';

  if (status === 'success') {
    return (
      <div className="text-center py-10" ref={(el) => el?.scrollIntoView({ behavior: 'smooth', block: 'center' })}>
        <CheckCircle className="text-green mx-auto mb-4" size={48} />
        <h3 className="text-xl font-bold text-text-primary mb-2">
          Anmeldung erfolgreich!
        </h3>
        <p className="text-text-secondary">
          Vielen Dank für Ihr Interesse am PowerShareHome-Partnerprogramm.
          Bitte bestätigen Sie Ihre E-Mail-Adresse über den Link, den wir Ihnen soeben gesendet haben.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Kontaktdaten */}
      <div>
        <h4 className="font-semibold text-text-primary mb-3">Kontaktdaten</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Vor- und Nachname *"
            className={inputClass}
          />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="E-Mail-Adresse *"
            className={inputClass}
          />
          <input
            type="text"
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Straße und Hausnummer *"
            className={inputClass}
          />
          <div className="grid grid-cols-3 gap-3">
            <input
              type="text"
              required
              value={plz}
              onChange={(e) => setPlz(e.target.value)}
              placeholder="PLZ *"
              className={inputClass}
            />
            <input
              type="text"
              required
              value={ort}
              onChange={(e) => setOrt(e.target.value)}
              placeholder="Ort *"
              className={`${inputClass} col-span-2`}
            />
          </div>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Telefon (optional)"
            className={inputClass}
          />
        </div>
      </div>

      {/* Anlagen */}
      <div>
        <h4 className="font-semibold text-text-primary mb-1">Was haben Sie zuhause?</h4>
        <p className="text-text-muted text-sm mb-3">Mehrfachauswahl möglich. Auch ohne Anlagen können Sie teilnehmen.</p>
        <div className="flex flex-wrap gap-2">
          {equipmentOptions.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => toggleEquipment(id)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                equipment.has(id)
                  ? 'bg-teal text-white border-teal'
                  : 'bg-bg-surface text-text-secondary border-border hover:border-teal'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {[...equipment].filter((id) => brandOptions[id]).length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
            {[...equipment]
              .filter((id) => brandOptions[id])
              .map((id) => (
                <select
                  key={id}
                  value={brands[id] || ''}
                  onChange={(e) =>
                    setBrands((prev) => ({ ...prev, [id]: e.target.value }))
                  }
                  className={`${inputClass} appearance-none ${
                    brands[id] ? 'text-text-primary' : 'text-text-muted'
                  }`}
                >
                  <option value="">
                    {equipmentOptions.find((o) => o.id === id)?.label}: Marke?
                  </option>
                  {brandOptions[id].map((brand) => (
                    <option key={brand} value={brand}>
                      {brand}
                    </option>
                  ))}
                </select>
              ))}
          </div>
        )}
      </div>

      {/* Smart Meter */}
      <div>
        <h4 className="font-semibold text-text-primary mb-2">Smart Meter vorhanden?</h4>
        <div className="flex gap-2">
          {['Ja', 'Nein', 'Weiß nicht'].map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setSmartMeter(opt)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                smartMeter === opt
                  ? 'bg-teal text-white border-teal'
                  : 'bg-bg-surface text-text-secondary border-border hover:border-teal'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {/* WLAN */}
      <div>
        <h4 className="font-semibold text-text-primary mb-2">WLAN am Zählerkasten verfügbar?</h4>
        <div className="flex gap-2">
          {['Ja', 'Nein', 'Weiß nicht'].map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setWlan(opt)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                wlan === opt
                  ? 'bg-teal text-white border-teal'
                  : 'bg-bg-surface text-text-secondary border-border hover:border-teal'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {/* Vertragsübersicht */}
      <div className="bg-bg-secondary border border-border rounded-xl p-5 space-y-2.5">
        <h4 className="font-semibold text-text-primary">Vertragsübersicht</h4>
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
          <dt className="text-text-muted">Kosten:</dt>
          <dd className="text-text-primary">Kostenlos (gesamte Projektdauer)</dd>
          <dt className="text-text-muted">Laufzeit:</dt>
          <dd className="text-text-primary">Befristet bis 29.02.2028</dd>
          <dt className="text-text-muted">Kündigung:</dt>
          <dd className="text-text-primary">Jederzeit, 1 Monat Frist zum Monatsende</dd>
          <dt className="text-text-muted">Geräte:</dt>
          <dd className="text-text-primary">Leihgabe während der Laufzeit; kostenloser Eigentumsübergang am 29.02.2028 bei aufrechtem Vertrag</dd>
        </dl>
        <div className="pt-2 border-t border-border text-xs text-text-muted">
          Vertragspartner: Power Share FlexCo · Berggasse 5, 1090 Wien · FN 688982 i · ATU83693647 ·{' '}
          <a href="mailto:hello@power-share.io" className="text-teal">hello@power-share.io</a>
        </div>
      </div>

      {/* Zustimmungen */}
      <div className="space-y-3 pt-2">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            required
            checked={acceptContract}
            onChange={(e) => setAcceptContract(e.target.checked)}
            className="mt-1 w-5 h-5 rounded border-border text-teal focus:ring-teal accent-teal shrink-0"
          />
          <span className="text-text-secondary text-sm leading-relaxed">
            Ich stimme dem{' '}
            <a
              href="/docs/PowerShareHome_Teilnahmevertrag_Power_Share_FlexCo.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal underline underline-offset-2"
            >
              Teilnahmevertrag
            </a>{' '}
            zu und möchte am Projekt PowerShareHome teilnehmen. *
          </span>
        </label>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            required
            checked={acceptLeistung}
            onChange={(e) => setAcceptLeistung(e.target.checked)}
            className="mt-1 w-5 h-5 rounded border-border text-teal focus:ring-teal accent-teal shrink-0"
          />
          <span className="text-text-secondary text-sm leading-relaxed">
            Ich habe die{' '}
            <a
              href="/docs/PowerShareHome_Teilnahmevertrag_Anlage-1_Leistungsbeschreibung_HEMS.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal underline underline-offset-2"
            >
              Leistungsbeschreibung
            </a>{' '}
            zur Kenntnis genommen. *
          </span>
        </label>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            required
            checked={acceptDatenschutz}
            onChange={(e) => setAcceptDatenschutz(e.target.checked)}
            className="mt-1 w-5 h-5 rounded border-border text-teal focus:ring-teal accent-teal shrink-0"
          />
          <span className="text-text-secondary text-sm leading-relaxed">
            Ich habe die{' '}
            <a
              href="/docs/PowerShareHome_Teilnahmevertrag_Anlage-2_Datenschutzinformation.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal underline underline-offset-2"
            >
              Datenschutzinformation
            </a>{' '}
            gelesen. *
          </span>
        </label>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            required
            checked={acceptPrivacy}
            onChange={(e) => setAcceptPrivacy(e.target.checked)}
            className="mt-1 w-5 h-5 rounded border-border text-teal focus:ring-teal accent-teal shrink-0"
          />
          <span className="text-text-secondary text-sm leading-relaxed">
            Ich stimme der{' '}
            <a
              href="/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal underline underline-offset-2"
            >
              Datenschutzerklärung der Website
            </a>{' '}
            zu. *
          </span>
        </label>
      </div>

      {/* Downloads */}
      <div className="pt-2 border-t border-border">
        <p className="text-text-muted text-xs mb-2">
          Sie können die Unterlagen auch direkt herunterladen:
        </p>
        <div className="flex flex-wrap gap-2">
          <a
            href="/docs/PowerShareHome_Teilnahmevertrag_Power_Share_FlexCo.pdf"
            download="PowerShareHome_Teilnahmevertrag_Power_Share_FlexCo.pdf"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-text-muted border border-border rounded-lg hover:border-teal hover:text-teal transition-colors"
          >
            <Download className="w-3 h-3" />
            Teilnahmevertrag
          </a>
          <a
            href="/docs/PowerShareHome_Teilnahmevertrag_Anlage-1_Leistungsbeschreibung_HEMS.pdf"
            download="PowerShareHome_Teilnahmevertrag_Anlage-1_Leistungsbeschreibung_HEMS.pdf"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-text-muted border border-border rounded-lg hover:border-teal hover:text-teal transition-colors"
          >
            <Download className="w-3 h-3" />
            Leistungsbeschreibung
          </a>
          <a
            href="/docs/PowerShareHome_Teilnahmevertrag_Anlage-2_Datenschutzinformation.pdf"
            download="PowerShareHome_Teilnahmevertrag_Anlage-2_Datenschutzinformation.pdf"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-text-muted border border-border rounded-lg hover:border-teal hover:text-teal transition-colors"
          >
            <Download className="w-3 h-3" />
            Datenschutzinformation
          </a>
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={status === 'submitting' || !acceptContract || !acceptLeistung || !acceptDatenschutz || !acceptPrivacy}
        className="w-full bg-teal text-white font-semibold py-4 rounded-xl hover:bg-teal-dark transition-colors text-lg flex items-center justify-center gap-2 disabled:opacity-50"
      >
        {status === 'submitting' && <Loader2 className="animate-spin" size={20} />}
        Verbindlich anmelden
      </button>

      {status === 'error' && (
        <p className="text-coral text-sm text-center">
          Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut oder kontaktieren Sie uns per E-Mail.
        </p>
      )}

      <p className="text-text-muted text-xs text-center">* Pflichtfeld</p>
    </form>
  );
}

function ConfirmationBanner() {
  const [status, setStatus] = useState<'idle' | 'confirming' | 'confirmed' | 'already' | 'invalid'>(
    'idle',
  );

  useState(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const token = params.get('confirm_token');
    if (!token) return;

    window.history.replaceState({}, '', window.location.pathname);
    setStatus('confirming');

    fetch(FORM_ENDPOINT + '?action=confirm_evn&token=' + encodeURIComponent(token))
      .then((r) => r.json())
      .then((data: { status: string }) => {
        if (data.status === 'confirmed') setStatus('confirmed');
        else if (data.status === 'already') setStatus('already');
        else setStatus('invalid');
      })
      .catch(() => setStatus('invalid'));
  });

  if (status === 'idle') return null;

  if (status === 'confirming') {
    return (
      <div className="bg-teal/10 border border-teal/30 rounded-xl p-6 text-center max-w-2xl mx-auto mb-8">
        <Loader2 className="text-teal mx-auto mb-3 animate-spin" size={40} />
        <h3 className="text-lg font-bold text-text-primary mb-1">Bestätigung läuft…</h3>
      </div>
    );
  }

  if (status === 'confirmed') {
    return (
      <div className="bg-green/10 border border-green/30 rounded-xl p-6 text-center max-w-2xl mx-auto mb-8">
        <CheckCircle className="text-green mx-auto mb-3" size={40} />
        <h3 className="text-lg font-bold text-text-primary mb-1">E-Mail bestätigt!</h3>
        <p className="text-text-secondary text-sm">
          Vielen Dank — Ihre Registrierung als PowerShareHome-Partner ist nun bestätigt.
          Wir melden uns in Kürze mit den nächsten Schritten.
        </p>
      </div>
    );
  }

  if (status === 'already') {
    return (
      <div className="bg-teal/10 border border-teal/30 rounded-xl p-6 text-center max-w-2xl mx-auto mb-8">
        <CheckCircle className="text-teal mx-auto mb-3" size={40} />
        <h3 className="text-lg font-bold text-text-primary mb-1">Bereits bestätigt</h3>
        <p className="text-text-secondary text-sm">Ihre Registrierung wurde bereits bestätigt.</p>
      </div>
    );
  }

  return (
    <div className="bg-coral/10 border border-coral/30 rounded-xl p-6 text-center max-w-2xl mx-auto mb-8">
      <p className="text-text-primary font-medium">Ungültiger Bestätigungslink. Bitte prüfen Sie Ihre E-Mail oder kontaktieren Sie uns.</p>
    </div>
  );
}

export function EvnMitarbeiter() {
  return (
    <div className="min-h-screen bg-bg-primary pt-20">
      {/* Confirmation Banner */}
      <div className="pt-24 px-6">
        <ConfirmationBanner />
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy via-navy-light to-navy py-20 md:py-28">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-teal rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-teal-dark rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <motion.div {...fadeIn}>
            <p className="inline-block px-4 py-1.5 rounded-full bg-teal/15 text-teal text-sm font-medium mb-6">
              EVN-Partnerprogramm
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
              PowerShare<span className="text-teal">Home</span>
              <span className="block text-2xl md:text-3xl font-medium text-white/80 mt-3">
                für EVN-Mitarbeiter
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/70 mb-8 max-w-2xl mx-auto">
              Werden Sie Partner und bringen Sie intelligentes Energiemanagement zu Ihren Kunden im EVN-Netzgebiet.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Was ist PowerShareHome */}
      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div {...fadeIn}>
            <h2 className="text-3xl font-bold text-text-primary mb-6">Was ist PowerShareHome?</h2>
            <div className="space-y-4 text-text-secondary text-lg leading-relaxed">
              <p>
                <strong className="text-text-primary">PowerShareHome</strong> ist ein intelligentes
                Home Energy Management System (HEMS), das Stromerzeugung und -verbrauch im Haushalt
                optimal aufeinander abstimmt.
              </p>
              <p>
                Ob PV-Anlage, Batteriespeicher, Wallbox oder Wärmepumpe — das System vernetzt alle
                Komponenten und optimiert den Eigenverbrauch automatisch. Zusätzlich ermöglicht es die
                Teilnahme an Energiegemeinschaften.
              </p>
              <p>
                Als <strong className="text-text-primary">EVN-Mitarbeiter</strong> können Sie dieses
                System bei Ihren Kunden installieren, live demonstrieren und so ein zusätzliches
                Serviceangebot im EVN-Netzgebiet schaffen.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Vorteile */}
      <section className="py-16 md:py-20 bg-bg-secondary">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div {...fadeIn}>
            <h2 className="text-3xl font-bold text-text-primary mb-10 text-center">
              Ihre Vorteile als Partner
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: Wrench,
                title: 'Einfache Installation',
                desc: 'Plug-and-Play-Hardware: Energy-Agent anschließen, Smart-Meter-Adapter montieren, fertig. Keine aufwändige Konfiguration nötig.',
              },
              {
                icon: TrendingUp,
                title: 'Erweitertes Serviceangebot',
                desc: 'Bieten Sie Ihren Kunden ein innovatives HEMS-Produkt und positionieren Sie sich als Ansprechpartner für die Energiewende.',
              },
              {
                icon: Users,
                title: 'Kundenbindung stärken',
                desc: 'Schaffen Sie echten Mehrwert mit intelligenter Energieoptimierung und Transparenz für Ihre Kunden im EVN-Netzgebiet.',
              },
              {
                icon: Shield,
                title: 'Schulung & Support',
                desc: 'Umfassende Einschulung und laufender technischer Support. Sie werden bestens vorbereitet.',
              },
            ].map(({ icon: Icon, title, desc }) => (
              <motion.div
                key={title}
                {...fadeIn}
                className="bg-bg-surface border border-border rounded-2xl p-6 flex gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-teal/10 flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6 text-teal" />
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary mb-1">{title}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Das System */}
      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div {...fadeIn}>
            <h2 className="text-3xl font-bold text-text-primary mb-10 text-center">
              Das PowerShareHome-System
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Cpu, name: 'Energy-Agent', desc: 'Mini-PC als Herzstück des Systems' },
              { icon: Radio, name: 'Smart-Meter-Adapter', desc: 'Liest Verbrauchsdaten am Zähler' },
              { icon: Smartphone, name: 'PowerShare App', desc: 'Web & Mobile — Energieflüsse im Blick' },
              { icon: Zap, name: 'egon App', desc: 'Energiegemeinschaft verwalten' },
            ].map(({ icon: Icon, name, desc }) => (
              <motion.div
                key={name}
                {...fadeIn}
                className="bg-bg-surface border border-border rounded-2xl p-6 text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-teal/10 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-7 h-7 text-teal" />
                </div>
                <h3 className="font-semibold text-text-primary mb-1">{name}</h3>
                <p className="text-text-secondary text-sm">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* So funktioniert's */}
      <section className="py-16 md:py-20 bg-bg-secondary">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div {...fadeIn}>
            <h2 className="text-3xl font-bold text-text-primary mb-10 text-center">
              So werden Sie Partner
            </h2>
          </motion.div>
          <div className="space-y-6">
            {[
              {
                step: '1',
                title: 'Registrieren',
                desc: 'Füllen Sie das Formular unten aus und bestätigen Sie Ihre E-Mail-Adresse.',
              },
              {
                step: '2',
                title: 'Onboarding & Schulung',
                desc: 'Sie erhalten eine Einführung in das System, Installationsanleitung und Zugang zu allen Unterlagen.',
              },
              {
                step: '3',
                title: 'Installieren & Demonstrieren',
                desc: 'Installieren Sie PowerShareHome bei Kunden und zeigen Sie die Vorteile live mit der App.',
              },
              {
                step: '4',
                title: 'Weiterempfehlen',
                desc: 'Zufriedene Kunden empfehlen weiter — Sie werden zum Ansprechpartner für intelligentes Energiemanagement.',
              },
            ].map(({ step, title, desc }) => (
              <motion.div
                key={step}
                {...fadeIn}
                className="bg-bg-surface border border-border rounded-2xl p-6"
              >
                <div className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-full bg-teal text-white flex items-center justify-center font-bold shrink-0">
                    {step}
                  </span>
                  <div>
                    <h3 className="font-semibold text-text-primary text-lg">{title}</h3>
                    <p className="text-text-secondary mt-1">{desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section className="py-16 md:py-20">
        <div className="max-w-2xl mx-auto px-6">
          <motion.div {...fadeIn}>
            <h2 className="text-3xl font-bold text-text-primary mb-3 text-center">
              Jetzt registrieren
            </h2>
            <p className="text-text-secondary text-center mb-10">
              Melden Sie sich an und wir nehmen zeitnah Kontakt mit Ihnen auf.
            </p>
          </motion.div>
          <motion.div
            {...fadeIn}
            className="bg-bg-surface border-2 border-teal/30 rounded-2xl p-6 md:p-8"
          >
            <PartnerForm />
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20 bg-bg-secondary">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div {...fadeIn}>
            <h2 className="text-3xl font-bold text-text-primary mb-10 text-center">
              Häufige Fragen
            </h2>
          </motion.div>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <FAQItem key={faq.q} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Kontakt */}
      <section className="py-16 md:py-20 bg-navy text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div {...fadeIn}>
            <h2 className="text-3xl font-bold mb-4">Fragen zum Partnerprogramm?</h2>
            <p className="text-white/70 mb-8 text-lg">
              Wir freuen uns auf Ihre Nachricht.
            </p>
            <a
              href="mailto:hello@power-share.io"
              className="inline-flex items-center gap-2 px-6 py-3 bg-teal text-white rounded-xl font-semibold hover:bg-teal-dark transition-colors text-lg"
            >
              <Mail className="w-5 h-5" />
              hello@power-share.io
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
