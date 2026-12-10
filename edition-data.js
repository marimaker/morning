// MORNING – tägliche Ausgabe. Diese Datei wird jeden Morgen neu erzeugt.
// Verweise: "e:ID" Erklärung, "n:ID" Zahl, "t:ID" Fachbegriff, "chain:ID" Kette, "s:N" Meldung Nr. N (ab 1).
// Tags an Aussagen: fakt | einordnung | position | unbestaetigt
window.EDITION = {
  date: "2026-12-10",
  dateLabel: "Donnerstag, 10. Dezember 2026",
  updatedLabel: "Recherchestand 10.12.2026",
  marketNote: "Diese Ausgabe entsteht am Donnerstagabend, 10.12.2026. Der DAX ist mit seinem Xetra-Schlussstand vom Donnerstag angegeben. Die US-Börsen waren bei Redaktionsschluss noch geöffnet: Dow, S&P 500 und Nasdaq zeigen daher Zwischenstände (Intraday, Stand 13:52 bis 13:57 Uhr New Yorker Zeit, also etwa 19:55 Uhr MEZ) und keine Schlusskurse; die Vergleichswerte vom Mittwochsschluss sind aus diesen Quellen rechnerisch abgeleitet. Für den Euro Stoxx 50 liegt für den 10.12. kein belegter Stand vor, angegeben ist der jüngste belegte Schlussstand vom Montag, 7.12. Für die Rendite zehnjähriger Bundesanleihen fand sich kein belastbarer Wert für den 10.12. Gold, EUR/USD und Brent stammen vom Donnerstagmittag bzw. -abend und weichen je nach Anbieter und Zeitpunkt leicht ab; Bitcoin handelt durchgehend.",

  top: [
    { text: "Die US-Notenbank Fed hob am Mittwoch, 9.12., den Leitzins einstimmig um 0,25 Prozentpunkte auf 4,00 bis 4,25 % an – die zweite Erhöhung in diesem Jahr. Laut den Projektionen der Mitglieder liegt der mittlere Zinspfad Ende 2027 bei 4,6 %; Notenbankchef Kevin Warsh gab keine eigene Zinsprognose ab.", ref: "s:4" },
    { text: "Nach der Zinserhöhung und den US-Verbraucherpreisen für November (+3,7 % zum Vorjahr, Kernrate 2,9 %) gaben die Börsen am Donnerstag deutlich nach: Der DAX schloss 1,43 % tiefer bei 25.605,05 Punkten, an der Wall Street lagen Dow, S&P 500 und Nasdaq am Nachmittag (New Yorker Zeit) rund 2,6 bis 2,8 % im Minus.", ref: "s:2" },
    { text: "In Sachsen-Anhalt wurde am Dienstag, 8.12., Ulrich Siegmund (AfD) im zweiten Wahlgang mit 44 von 83 Stimmen zum Ministerpräsidenten gewählt – die AfD hat 39 Sitze, die Stimmen aus anderen Fraktionen sind wegen der geheimen Wahl nicht zuordenbar.", ref: "s:7" },
    { text: "Im Ukraine-Krieg ist laut Kreml keine neue Verhandlungsrunde vor Neujahr vereinbart; die EU berät für ihren Gipfel am 17./18.12. einen Entwurf, der Russland einen Energie-Waffenstillstand als ersten Schritt vorschlägt.", ref: "s:9" }
  ],

  strip: ["dax", "eurostoxx50", "sp500", "nasdaq", "dow", "eurusd", "ust10", "bund10", "gold", "brent", "bitcoin"],

  /* ─────────────────────────── ZAHLEN ─────────────────────────── */
  numbers: {
    "dax": {
      label: "DAX", value: "25.605,05 Pkt.", change: "-370,21 Pkt. / -1,43 % ggü. Mittwochsschluss (25.975,26 Pkt.)", dir: "down", asof: "Schlussstand Do 10.12.26", story: 1,
      means: "Der DAX bildet die 40 größten börsennotierten Unternehmen Deutschlands ab. Der Punktestand ist ein Vergleichswert ohne Einheit. Entscheidend ist die Veränderung: ein Minus heißt, die 40 Firmen wurden zusammen niedriger bewertet als beim letzten Stand.",
      compare: [
        { label: "Woche", text: "Der DAX liegt damit wieder unter der 26.000-Punkte-Marke und unter dem Freitagsschluss der Vorwoche (25.917,05 Pkt.). Nur sechs der 40 Werte lagen im Plus." }
      ],
      moved: {
        intro: "Als Hintergrund nennen Berichte (dpa-AFX, Finanzportale):",
        items: [
          "Zinssorgen: Fed-Chef Kevin Warsh hatte am Vorabend zwei weitere Zinsschritte für 2027 signalisiert; die US-Inflationszahlen für November (3,7 %) unterstrichen laut Berichten die Erwartung weiterer Zinserhöhungen (mehr in Meldung 4 und 5).",
          "KI-Sorgen und schwache US-Börsen: Nvidia fürchtet laut dpa-AFX wegen Lieferungen nach Taiwan „erhebliche“ Strafen, zudem wurde der Bau eines US-Rechenzentrums des Anbieters Nscale gestoppt; Broadcom überzeugte dagegen mit starken Zahlen (mehr in Meldung 14).",
          "Marktbeobachter Timo Emden (CapTrader) sagte laut dpa-AFX, der erhoffte Startschuss für eine mögliche Jahresendrally entpuppe sich als Fehlsignal (sinngemäß)."
        ]
      },
      important: [
        { area: "Märkte", text: "Mehr zum Handelstag in Europa in Meldung 1.", ref: "s:1" },
        { area: "Defence", text: "Rheinmetall schloss laut einer Quelle gegen den Trend 3,09 % höher – mehr in Meldung 11.", ref: "s:11" }
      ],
      source: { title: "ARIVA/dpa-AFX: Aktien Frankfurt Schluss – Zins- und KI-Sorgen belasten den Dax schwer", url: "https://www.ariva.de/news/aktien-frankfurt-schluss-zins-und-ki-sorgen-belasten-den-12237734" }
    },
    "eurostoxx50": {
      label: "Euro Stoxx 50", value: "6.188,39 Pkt.", change: "-0,21 % ggü. Freitagsschluss (6.201,54 Pkt.)", dir: "down", asof: "Schlussstand Mo 7.12.26 (jüngster belegter Stand)", story: 1,
      means: "Der Euro Stoxx 50 bildet 50 große Unternehmen aus dem Euroraum ab. Die Richtung der Veränderung zeigt, ob diese Unternehmen zusammen höher oder niedriger bewertet wurden als beim letzten Stand.",
      compare: [
        { label: "Hinweis", text: "Für Mittwoch und Donnerstag (9./10.12.) fand sich in den Quellen kein belegter Schlussstand; die Angabe zeigt den Montag. Der DAX verlor am Donnerstag 1,43 %." }
      ],
      moved: {
        intro: "Berichte nennen für den Montag als Hintergrund:",
        items: [
          "Die anhaltende Schwäche der US-Technologiebörse Nasdaq und die am Mittwochabend anstehende Fed-Entscheidung belasteten laut dpa-AFX die Stimmung."
        ]
      },
      important: [
        { area: "Märkte", text: "Zum Europa-Handel am Donnerstag siehe Meldung 1.", ref: "s:1" }
      ],
      source: { title: "Deutsche Börse/dpa-AFX: Aktien Europa Schluss – EuroStoxx unterbricht Erholung nach sechs Tagen", url: "https://live.deutsche-boerse.com/nachrichten/ROUNDUP-Aktien-Europa-Schluss-EuroStoxx-unterbricht-Erholung-nach-sechs-Tagen-8d95e7fe-81f4-49dd-b7a0-d862c00549a8" }
    },
    "sp500": {
      label: "S&P 500", value: "7.066,92 Pkt.", change: "-191,15 Pkt. / -2,63 % ggü. Mittwochsschluss (rechnerisch ca. 7.258,07 Pkt.)", dir: "down", asof: "Intraday Do 10.12.26, 13:52 Uhr New York (kein Schlusskurs)", story: 2,
      means: "Der S&P 500 bildet 500 große US-Unternehmen ab und gilt als wichtigster Gradmesser des US-Aktienmarkts. Zwischenstände können sich bis zum Handelsschluss noch deutlich ändern.",
      compare: [
        { label: "Verlauf", text: "Am frühen Handelstag lag der Index laut AP noch bei rund -0,4 bis -0,5 %; später weitete sich das Minus aus. Laut Yahoo Finance steuerte er auf den schlechtesten Tag seit dem 20. November zu." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Die Fed hatte am Vortag die Zinsen erhöht und zwei weitere Erhöhungen für 2027 signalisiert; die Kerninflation lag im November laut Verbraucherpreisindex bei 2,9 % (mehr in Meldung 4 und 5).",
          "Der Chipsektor und KI-Werte belasteten, allen voran Nvidia; laut Yahoo Finance stiegen nur rund 20 S&P-500-Werte, rund 95 % gaben nach (mehr in Meldung 14)."
        ]
      },
      important: [
        { area: "Märkte", text: "Mehr zu den US-Indizes in Meldung 2.", ref: "s:2" },
        { area: "Technologie", text: "Nvidia, Broadcom und Ciena: Meldung 14.", ref: "s:14" }
      ],
      source: { title: "Yahoo Finance: Stock market sell-off wipes $1.5 trillion off Wall Street as Nvidia slides", url: "https://finance.yahoo.com/markets/article/stock-market-sell-off-wipes-1-trillion-off-wall-street-as-nvidia-slides-and-anthropic-jumps-175229173.html" }
    },
    "nasdaq": {
      label: "Nasdaq Composite", value: "23.394,34 Pkt.", change: "-669,04 Pkt. / -2,78 % ggü. Mittwochsschluss (rechnerisch ca. 24.063,38 Pkt.)", dir: "down", asof: "Intraday Do 10.12.26, 13:52 Uhr New York (kein Schlusskurs)", story: 2,
      means: "Die Nasdaq Composite enthält vor allem Technologie- und Wachstumsunternehmen. Sie reagiert daher oft stärker auf Zins- und KI-Nachrichten als breite Indizes.",
      compare: [
        { label: "Vortag", text: "Am Dienstag (8.12.) hatte die Nasdaq laut La Nacion mit +0,8 % auf 24.026,10 Punkte geschlossen." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Nvidia fiel laut Yahoo Finance zeitweise um rund 4,9 % auf rund 126 Dollar und lag damit auf einem Novembertief; Broadcom legte nach starken Zahlen zu (mehr in Meldung 14).",
          "Höhere Zinsen belasten laut Beobachtern oft Wachstumswerte, weil ihre Gewinne weiter in der Zukunft liegen."
        ]
      },
      important: [
        { area: "Technologie", text: "Details zu Nvidia, Broadcom und Nscale in Meldung 14.", ref: "s:14" }
      ],
      whyRef: "chain:nasdaq-why",
      source: { title: "KOAA/AP: The S&P 500 tumbles 2%, and the Dow drops 1,300 points", url: "https://www.koaa.com/us-news/the-s-p-500-tumbles-2-and-the-dow-drops-1-300-points-in-a-near-wipeout-on-wall-street" }
    },
    "dow": {
      label: "Dow Jones", value: "49.309,01 Pkt.", change: "-1.426,16 Pkt. / -2,81 % ggü. Mittwochsschluss (rechnerisch ca. 50.735,17 Pkt.)", dir: "down", asof: "Intraday Do 10.12.26, 13:52 Uhr New York (kein Schlusskurs)", story: 2,
      means: "Der Dow Jones bildet 30 große US-Unternehmen ab. Weil er kursgewichtet ist, bewegen einzelne hochpreisige Aktien ihn stark.",
      compare: [
        { label: "Marke", text: "Zeitweise fiel der Dow laut Yahoo Finance wieder unter 50.000 Punkte." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Zinserhöhung der Fed und die Erwartung weiterer Schritte; US-Inflation im November bei 3,7 %.",
          "Bauwerte gaben laut AP nach (Lennar -3,9 %, Builders FirstSource -6,5 %), weil höhere Zinsen die Hypothekenzinsen hoch halten dürften; Ciena brach nach schwächeren Gewinnen um 12,3 % ein."
        ]
      },
      important: [
        { area: "Wirtschaft", text: "Die Fed-Entscheidung im Detail: Meldung 4.", ref: "s:4" }
      ],
      source: { title: "Star-Advertiser: Wall Street falls as Nvidia filing, rate bets weigh", url: "https://www.staradvertiser.com/2026/12/10/breaking-news/dow-plunges-870-points-today-as-tech-industrials-slide/" }
    },
    "eurusd": {
      label: "EUR/USD", value: "ca. 1,0864 $", change: "Euro laut Quelle zuletzt leicht schwächer (kein Vergleichswert genannt)", dir: "down", asof: "Do 10.12.26, ca. 13:50 Uhr MEZ", story: 3,
      means: "Der Kurs sagt, wie viele US-Dollar ein Euro kostet. Fällt er, wird der Euro im Vergleich zum Dollar billiger, und Importe aus dem Dollarraum werden für Euro-Käufer teurer.",
      compare: [
        { label: "Dollar", text: "Der Dollar-Index lag laut Quelle bei rund 104,8 nach einem kurzzeitigen Hoch von 105,24; der Dollar kostete rund 161 Yen." }
      ],
      moved: {
        intro: "Marktbeobachter nennen:",
        items: [
          "Vor den US-Verbraucherpreisen (14:30 Uhr MEZ) und nach der Fed-Zinserhöhung stand der Dollar im Fokus; höhere US-Zinsen stützen den Dollar tendenziell."
        ]
      },
      important: [
        { area: "Wirtschaft", text: "Fed-Zinserhöhung: Meldung 4; EZB-Entscheidung am 17.12.: Meldung 6.", ref: "s:4" }
      ],
      whyRef: "e:eurusd-meaning",
      source: { title: "aktiencheck.de: Wallstreet-Briefing – US-Dollar, Öl, Gold (10.12.2026)", url: "https://aktiencheck.de/artikel/wallstreet-briefing-us-dollar-oel-gold-10-dezember-2026" }
    },
    "ust10": {
      label: "Rendite 10J USA", value: "ca. 4,92 %", change: "ca. unverändert ggü. Vorabend (4,92 %); zeitweise bis 4,99 %", dir: "flat", asof: "Do 10.12.26, ca. 19:55 Uhr MEZ", story: 4,
      means: "Die Rendite zehnjähriger US-Staatsanleihen ist der Zins, den der Staat am Markt für zehn Jahre Kredit zahlt. Sie beeinflusst Hypotheken- und Unternehmenskredite und dient als Vergleichsmaßstab für viele Anlagen.",
      compare: [
        { label: "Vorwoche", text: "Am Freitag, 4.12., lag die Rendite bei rund 5,01 %; sie ist seither gesunken." }
      ],
      moved: {
        intro: "Berichte nennen:",
        items: [
          "Nach der Fed-Zinserhöhung und den Inflationsdaten stieg die Rendite zeitweise auf 4,99 %, lag laut AP zuletzt aber wieder beim Stand des Vorabends; um 11:15 Uhr New Yorker Zeit nannte ein Bericht 4,93 %."
        ]
      },
      important: [
        { area: "Wirtschaft", text: "Fed-Entscheid und Zinsausblick 2027: Meldung 4.", ref: "s:4" }
      ],
      whyRef: "e:yield-meaning",
      source: { title: "KOAA/AP: Wall Street – Treasury-Rendite und Ölpreis", url: "https://www.koaa.com/us-news/the-s-p-500-tumbles-2-and-the-dow-drops-1-300-points-in-a-near-wipeout-on-wall-street" }
    },
    "bund10": {
      label: "Rendite 10J Bund", value: "kein Wert für 10.12.", change: "keine belastbare Angabe für Mittwoch/Donnerstag gefunden", dir: "flat", asof: "zuletzt belegt: ca. 3,22 % (Anfang Dez.)", story: 6,
      means: "Die Bund-Rendite ist der Zins, den der deutsche Staat für zehn Jahre Kredit zahlt. Sie gilt als Referenz für Zinsen im Euroraum.",
      compare: [
        { label: "Hinweis", text: "Eine Quelle nannte Anfang Dezember rund 3,22 %, eine andere zum Monatswechsel rund 3,3 %. Beide Angaben stammen aus der Zeit vor der Fed-Entscheidung." }
      ],
      moved: {
        intro: "Da kein aktueller Stand vorliegt, keine Ursachenangabe:",
        items: [
          "Für den 10.12. fand sich weder ein Bund-Renditewert noch eine Begründung. Die EZB entscheidet am 17.12. über die Zinsen (Meldung 6)."
        ]
      },
      important: [
        { area: "Wirtschaft", text: "EZB-Sitzung am 17.12.: Meldung 6.", ref: "s:6" }
      ],
      whyRef: "e:yield-meaning",
      source: { title: "aktiencheck.de: Fed und EZB vor wegweisenden Dezember-Sitzungen", url: "https://aktiencheck.de/artikel/fed-und-ezb-vor-wegweisenden-dezember-sitzungen" }
    },
    "gold": {
      label: "Gold", value: "ca. 3.780 $/Unze", change: "ca. -1,5 % ggü. Vortag", dir: "down", asof: "Do 10.12.26, ca. 13:50 Uhr MEZ", story: 3,
      means: "Gold wird in Dollar je Feinunze gehandelt. Es gilt vielen Anlegern als Wertspeicher; höhere Zinsen machen es tendenziell weniger attraktiv, weil es keine Zinsen zahlt.",
      compare: [
        { label: "Mittwoch", text: "Am Mittwoch erreichte Gold laut Quelle 3.853 Dollar, den höchsten Stand seit dem 18.11.; eine andere Quelle nennt ein Tief von 3.717 Dollar. Silber fiel am Donnerstag um rund 3,4 % auf etwa 45,40 Dollar." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Die Zinserhöhung und die Projektionen für 2027 (laut investor-verlag.de der Hauptgrund) sowie ein stärkerer Dollar; die Inflationsdaten um 14:30 Uhr MEZ galten als nächster Impuls."
        ]
      },
      important: [
        { area: "Wirtschaft", text: "Fed-Zinsausblick: Meldung 4; US-Inflation: Meldung 5.", ref: "s:4" }
      ],
      whyRef: "e:gold-why",
      source: { title: "finanzen.net: Goldpreis sinkt nach Fed-Entscheid – Zinserhöhungen für 2027 in Aussicht", url: "https://www.finanzen.net/nachricht/rohstoffe/geldpolitik-goldpreis-sinkt-nach-fed-entscheid-zinserhoehungen-fuer-2027-in-aussicht-00-16111615" }
    },
    "brent": {
      label: "Brent-Rohöl", value: "ca. 89,91 $/Barrel", change: "+0,2 % laut AP (mittags: 90,30 $, +0,7 %)", dir: "up", asof: "Do 10.12.26, ca. 19:55 Uhr MEZ", story: 10,
      means: "Brent ist die wichtigste europäische Rohöl-Sorte und Referenz für viele Ölpreise. Steigt sie, verteuern sich Benzin, Transport und Energie, was die Inflation antreiben kann.",
      compare: [
        { label: "Woche", text: "Auf Wochensicht ist Öl billiger: Am Montag kostete Brent laut aktiencheck.de noch über 93 Dollar. WTI lag mittags bei rund 82,60 Dollar." },
        { label: "Oktober", text: "Am 28.10. hatte Brent laut Reuters-Bericht bei 114,87 Dollar gelegen." }
      ],
      moved: {
        intro: "Berichte nennen:",
        items: [
          "Größer als erwartete US-Lagerbestände belasteten laut aktiencheck.de zeitweise die Preise; die Lage im Roten Meer und in der Straße von Hormus bleibt Hintergrund (Meldung 10)."
        ]
      },
      important: [
        { area: "Geopolitik", text: "Öl, Huthi und Hormus: Meldung 10.", ref: "s:10" }
      ],
      whyRef: "e:why-oil-up-geo",
      source: { title: "aktiencheck.de: Wallstreet-Briefing – US-Dollar, Öl, Gold (10.12.2026)", url: "https://aktiencheck.de/artikel/wallstreet-briefing-us-dollar-oel-gold-10-dezember-2026" }
    },
    "bitcoin": {
      label: "Bitcoin", value: "unter 48.000 $", change: "nach über 50.000 $ am Mittwoch; morgens ca. 48.900 $ (+3,0 % in 24 h, -17,5 % auf Wochensicht)", dir: "down", asof: "Do 10.12.26 (Morgen bis Abend, unterschiedliche Zeitpunkte)", story: 3,
      means: "Bitcoin ist die größte Kryptowährung und handelt rund um die Uhr. Der Kurs schwankt stark und reagiert oft auf Zinserwartungen und Risikostimmung.",
      compare: [
        { label: "Tief", text: "Das Wochenend-Tief (5.12.) lag bei knapp 41.000 Dollar; seitdem hat sich Bitcoin laut CryptoTicker um gut 20 % erholt. Das Rekordhoch stammt vom 6.10.2025 (126.080 Dollar)." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Nach der Fed-Entscheidung reagierte der Kurs laut CryptoTicker zunächst verhalten (zwischen rund 49.200 und 50.500 Dollar) und fiel erst über Nacht; der Fear-and-Greed-Index steht bei 5 (extreme Angst).",
          "Eine Sicherheitslücke bei Binance, durch die Dritte Benachrichtigungen anderer Nutzer mitlesen konnten, wurde laut Binance geschlossen; Kundengelder seien nicht betroffen (Angabe von Binance)."
        ]
      },
      important: [
        { area: "Märkte", text: "Gold, Brent, EUR/USD und Bitcoin im Überblick: Meldung 3.", ref: "s:3" }
      ],
      whyRef: "e:bitcoin-what",
      source: { title: "CryptoTicker: Kryptomarkt 10. Dezember 2026", url: "https://cryptoticker.io/de/kryptomarkt-10-dezember-2026/" }
    }
  },

  /* ─────────────────────────── MELDUNGEN ─────────────────────────── */
  stories: [
    /* 1 MÄRKTE: DAX DONNERSTAG */
    {
      id: "markets-dax-fed-ki-sorgen-12-10", cats: ["markets"], when: "Schlussstand Do 10.12.2026",
      headline: "DAX schließt nach Fed-Zinserhöhung 1,43 Prozent tiefer unter der 26.000-Punkte-Marke",
      sec30: "Der DAX schloss am Donnerstag bei 25.605,05 Punkten, ein Minus von 1,43 % gegenüber dem Mittwochsschluss (25.975,26 Punkte); nur sechs der 40 Werte lagen im Plus. Der MDax verlor 0,99 % auf 30.319,86 Punkte. Berichte nennen als Hintergründe die Zinserhöhung der Fed samt Ausblick auf zwei weitere Schritte, die US-Inflation sowie Sorgen um KI-Werte.",
      blocks: [
        { h: "Wie entwickelte sich der DAX am Donnerstag?", items: [
          { tag: "fakt", text: "Der DAX schloss laut dpa-AFX 1,43 % tiefer bei 25.605,05 Punkten und lag damit wieder deutlich unter der 26.000-Punkte-Marke sowie unter mehreren kurz- bis mittelfristigen Chartlinien. Der MDax verlor 0,99 % auf 30.319,86 Punkte. Ein weiterer Bericht nennt als Vortagesschluss 25.975,26 Punkte.",
            ask: [{ label: "Was bedeutet eine Indexbewegung?", ref: "n:dax" }] },
          { tag: "unbestaetigt", text: "Eine Werbeeinblendung unter dem dpa-AFX-Text zeigte abweichende Stände (DAX 25.489, -1,94 %); sie stammen vermutlich von einem späteren Zeitpunkt und sind nicht der Schlussstand." }
        ]},
        { h: "Was nennen Berichte als Gründe?", items: [
          { tag: "fakt", text: "Fed-Chef Kevin Warsh hatte die Anleger am Vorabend laut dpa-AFX auf zwei weitere Zinsschritte im neuen Jahr eingestimmt. Die US-Inflation lag im November bei 3,7 % und stützte laut Berichten die Erwartung weiterer Zinsschritte. Zusätzlich belasteten deutliche Kursverluste an den US-Börsen und Zweifel an der Rentabilität künstlicher Intelligenz.",
            ask: [{ label: "Wie wirken Zinsen auf Aktien?", ref: "e:rates-stocks" }, { label: "Fed-Entscheid im Detail", ref: "s:4" }] },
          { tag: "position", text: "Marktbeobachter Timo Emden (CapTrader) sagte laut dpa-AFX sinngemäß, der erhoffte Startschuss für eine mögliche Jahresendrally entpuppe sich als Fehlsignal; Anleger seien zwischen neuen Hoffnungen und alten Sorgen gefangen." }
        ]},
        { h: "Gab es Gegenbewegungen?", items: [
          { tag: "fakt", text: "Rheinmetall schloss laut aktiencheck.de am Donnerstag 3,09 % höher bei 814,00 Euro. Ein belegter Zusammenhang mit der Gesamtmarktentwicklung besteht laut dieser Quelle nicht.",
            ask: [{ label: "Mehr zu Rüstungswerten", ref: "s:11" }] },
          { tag: "unbestaetigt", text: "Zum Euro Stoxx 50 fand sich für den 10.12. kein belegter Schlussstand; der jüngste belegte Stand ist der Montag (6.188,39 Punkte, -0,21 %)." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass der DAX nur einen Tag nach der Fed-Entscheidung deutlich nachgab, deutet laut Beobachtern darauf hin, dass Anleger den Zinsausblick und die Inflationszahlen erst am Donnerstag in die Kurse einrechneten. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "US-Indizes in Meldung 2, Gold/Brent/EUR-USD/Bitcoin in Meldung 3, Fed-Entscheidung in Meldung 4, US-Inflation in Meldung 5, Rheinmetall in Meldung 11, KI-Werte in Meldung 14.",
      terms: ["rendite", "leitzins"],
      followups: ["e:index-move", "e:why-markets-move", "e:rates-stocks"],
      sources: [
        { title: "ARIVA/dpa-AFX: Aktien Frankfurt Schluss – Zins- und KI-Sorgen belasten den Dax schwer", url: "https://www.ariva.de/news/aktien-frankfurt-schluss-zins-und-ki-sorgen-belasten-den-12237734" },
        { title: "finanzen.net: Aktien Frankfurt Schluss – Zins- und KI-Sorgen belasten den Dax schwer", url: "https://www.finanzen.net/nachricht/aktien/aktien-frankfurt-schluss-zins-und-ki-sorgen-belasten-den-dax-schwer-16112525" },
        { title: "aktiencheck.de: Fed-Zinsausblick 2027 – zwei weitere Zinserhöhungen im Blick", url: "https://aktiencheck.de/artikel/fed-zinsausblick-2027-zwei-weitere-zinserhoehungen-im-blick-37-prozent-inflation" },
        { title: "aktiencheck.de: Energie-Waffenstillstand – EU-Gipfel, Rheinmetall-Aktie", url: "https://aktiencheck.de/artikel/energie-waffenstillstand-eu-gipfel-russland-ukraine-rheinmetall-aktie" }
      ]
    },
    /* 2 MÄRKTE: US-INDIZES */
    {
      id: "markets-us-indizes-inflation-nvidia-12-10", cats: ["markets"], when: "Intraday Do 10.12.2026, ca. 19:55 Uhr MEZ (kein Schlusskurs)",
      headline: "Wall Street gibt am Donnerstagnachmittag deutlich nach – Dow zeitweise rund 1.400 Punkte im Minus",
      sec30: "Bei Redaktionsschluss lagen die US-Indizes im Minus: Dow Jones 49.309,01 Punkte (-2,81 %), S&P 500 7.066,92 Punkte (-2,63 %) und Nasdaq Composite 23.394,34 Punkte (-2,78 %) – Zwischenstände von 13:52 Uhr New Yorker Zeit, keine Schlusskurse. Berichte nennen die Fed-Zinserhöhung mit Ausblick auf weitere Schritte, die US-Inflation und Kursverluste bei Nvidia als Hintergründe.",
      blocks: [
        { h: "Wie standen die US-Indizes am Donnerstagnachmittag?", items: [
          { tag: "fakt", text: "Laut Yahoo Finance (13:52 Uhr New Yorker Zeit, „U.S. markets close in 59m“): S&P 500 7.066,92 Punkte (-191,15 bzw. -2,63 %), Dow Jones 49.309,01 Punkte (-1.426,16 bzw. -2,81 %), Nasdaq Composite 23.394,34 Punkte (-669,04 bzw. -2,78 %). Der S&P 500 steuerte laut Yahoo auf den schlechtesten Tag seit dem 20. November zu.",
            ask: [{ label: "Warum bewegen sich Börsen überhaupt?", ref: "e:why-markets-move" }] },
          { tag: "unbestaetigt", text: "Die Angaben unterscheiden sich je nach Zeitpunkt der Berichte: Am frühen Handelstag meldete AP den S&P 500 noch bei rund -0,4 bis -0,5 %, später lagen Berichte bei rund -2,6 %. Endgültige Schlussstände lagen nicht vor." }
        ]},
        { h: "Was nennen Berichte als Gründe?", items: [
          { tag: "fakt", text: "Die Fed hatte am Mittwoch die Zinsen erhöht und laut AP zwei weitere Erhöhungen im nächsten Jahr signalisiert; die US-Verbraucherpreise lagen im November 3,7 % über dem Vorjahr (Kernrate 2,9 %). Rund 95 % der S&P-500-Werte gaben nach, der Volatilitätsindex VIX stieg um mehr als 3 Punkte.",
            ask: [{ label: "US-Inflation im Detail", ref: "s:5" }, { label: "Fed-Entscheid im Detail", ref: "s:4" }] },
          { tag: "fakt", text: "Nvidia fiel laut Yahoo Finance um rund 4,9 % auf etwa 126 Dollar (Novembertief) und verlor allein mehr als 150 Mrd. Dollar Börsenwert; Bauwerte (Lennar -3,9 %, Builders FirstSource -6,5 %) und Ciena (-12,3 %) gaben ebenfalls nach, Broadcom stieg nach starken Zahlen.",
            ask: [{ label: "Mehr zu Nvidia und Broadcom", ref: "s:14" }] }
        ]},
        { h: "Wie war der Verlauf in den Tagen davor?", items: [
          { tag: "fakt", text: "Laut Berichten schloss die Nasdaq am Montag (7.12.) bei 23.826,04 Punkten (-1,49 %), am Dienstag (8.12.) bei 24.026,10 Punkten (+0,8 %). Für den Montag weichen Quellen ab: Anadolu nennt -1,69 % (23.777,27), NBC Palm Springs -1,49 %. Der Mittwochsschluss ist in den Quellen nicht ausgewiesen; aus den Donnerstagswerten ergibt sich rechnerisch ein S&P-500-Stand von rund 7.258 Punkten.",
            ask: [{ label: "Warum fällt die Nasdaq oft stärker?", ref: "chain:nasdaq-why" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass Zinsausblick, Inflationszahl und KI-Sorgen gleichzeitig auf die Kurse wirkten, erklärt laut Beobachtern, warum der Rückgang breit war. Zwischenstände sind vorläufig. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "DAX in Meldung 1, Gold/Brent/Bitcoin in Meldung 3, Fed in Meldung 4, US-Inflation in Meldung 5, Nvidia und Broadcom in Meldung 14.",
      terms: ["rendite", "leitzins"],
      followups: ["e:why-markets-move", "e:rates-stocks", "chain:nasdaq-why"],
      sources: [
        { title: "Yahoo Finance: Stock market sell-off wipes $1.5 trillion off Wall Street as Nvidia slides", url: "https://finance.yahoo.com/markets/article/stock-market-sell-off-wipes-1-trillion-off-wall-street-as-nvidia-slides-and-anthropic-jumps-175229173.html" },
        { title: "KOAA/AP: The S&P 500 tumbles 2%, and the Dow drops 1,300 points", url: "https://www.koaa.com/us-news/the-s-p-500-tumbles-2-and-the-dow-drops-1-300-points-in-a-near-wipeout-on-wall-street" },
        { title: "Star-Advertiser: Wall Street falls as Nvidia filing, rate bets weigh", url: "https://www.staradvertiser.com/2026/12/10/breaking-news/dow-plunges-870-points-today-as-tech-industrials-slide/" },
        { title: "La Nacion/AP: How major US stock indexes fared Tuesday, 12/8/2026", url: "https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-tuesday-1282026-nid08122026/" },
        { title: "Anadolu Agency: US stocks close lower on Tesla-SpaceX fallout, Nvidia delay", url: "https://aa.com.tr/en/economy/us-stocks-close-lower-on-tesla-spacex-fallout-nvidia-delay/4151203" }
      ]
    },
    /* 3 MÄRKTE: GOLD/BRENT/EURUSD/BITCOIN */
    {
      id: "markets-gold-brent-eurusd-bitcoin-12-10", cats: ["markets"], when: "Do 10.12.2026, unterschiedliche Zeitpunkte",
      headline: "Gold fällt unter 3.800 Dollar, Brent bleibt bei rund 90 Dollar, Bitcoin gibt nach Erholung wieder nach",
      sec30: "Gold kostete am Donnerstagmittag rund 3.780 Dollar je Unze (etwa -1,5 %), nachdem es am Mittwoch zeitweise 3.853 Dollar erreicht hatte. Brent lag bei rund 90 Dollar je Barrel, der Euro bei rund 1,0864 Dollar. Bitcoin fiel am Abend unter 48.000 Dollar, nachdem er am Mittwoch über 50.000 Dollar notiert hatte.",
      blocks: [
        { h: "Wie entwickelten sich Gold und der Dollar?", items: [
          { tag: "fakt", text: "Gold lag am Donnerstagmittag bei rund 3.780 Dollar je Unze, etwa 1,5 % unter dem Vortag; Silber fiel um rund 3,4 % auf etwa 45,40 Dollar. Der Dollar-Index stand bei rund 104,8, der Euro bei rund 1,0864 Dollar.",
            ask: [{ label: "Warum bewegt sich Gold?", ref: "n:gold" }, { label: "Was sagt EUR/USD aus?", ref: "n:eurusd" }] },
          { tag: "position", text: "Investor-Verlag führt den Rückgang vor allem auf die Zinsprojektionen der Fed für 2027 zurück; Goldreporter schreibt, Warsh habe sich vergleichsweise zuversichtlich über die Inflationsentwicklung gezeigt." },
          { tag: "unbestaetigt", text: "Zum Mittwoch weichen die Angaben ab: Eine Quelle nennt ein Hoch von 3.853 Dollar (höchster Stand seit 18.11.), eine andere ein Tief von 3.717 Dollar." }
        ]},
        { h: "Wie stand es um Öl und Anleiherenditen?", items: [
          { tag: "fakt", text: "Brent lag laut AP am Abend bei 89,91 Dollar je Barrel (+0,2 %), mittags bei 90,30 Dollar (+0,7 %), WTI bei rund 82,60 Dollar. Auf Wochensicht ist Öl billiger: Am Montag kostete Brent über 93 Dollar. Die Rendite zehnjähriger US-Staatsanleihen stieg zeitweise auf 4,99 % und lag zuletzt bei 4,92 %.",
            ask: [{ label: "Warum steigt Öl bei Krisen?", ref: "e:why-oil-up-geo" }, { label: "Was ist die Rendite?", ref: "n:ust10" }] },
          { tag: "unbestaetigt", text: "Für die Rendite zehnjähriger Bundesanleihen fand sich kein belastbarer Wert für den 10.12.; zuletzt belegt waren rund 3,22 % (Anfang Dezember)." }
        ]},
        { h: "Was machte Bitcoin?", items: [
          { tag: "fakt", text: "Bitcoin notierte am Donnerstagmorgen laut CryptoTicker bei rund 48.900 Dollar (+3,0 % in 24 Stunden, -17,5 % auf Wochensicht); am Abend fiel er laut AP unter 48.000 Dollar, nachdem er am Vortag über 50.000 Dollar gelegen hatte. Das Tief vom 5.12. lag bei knapp 41.000 Dollar. Der Fear-and-Greed-Index steht bei 5 (extreme Angst).",
            ask: [{ label: "Was ist Bitcoin?", ref: "n:bitcoin" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass Gold, Dollar und Renditen auf denselben Zinsausblick reagieren, zeigt laut Beobachtern, wie stark die Fed-Erwartungen derzeit viele Märkte gleichzeitig prägen. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "Fed-Entscheidung in Meldung 4, US-Inflation in Meldung 5, Öl-Hintergrund in Meldung 10.",
      terms: ["brent", "wti", "rendite"],
      followups: ["e:gold-why", "e:eurusd-meaning", "e:bitcoin-what"],
      sources: [
        { title: "aktiencheck.de: Wallstreet-Briefing – US-Dollar, Öl, Gold (10.12.2026)", url: "https://aktiencheck.de/artikel/wallstreet-briefing-us-dollar-oel-gold-10-dezember-2026" },
        { title: "finanzen.net: Goldpreis sinkt nach Fed-Entscheid – Zinserhöhungen für 2027 in Aussicht", url: "https://www.finanzen.net/nachricht/rohstoffe/geldpolitik-goldpreis-sinkt-nach-fed-entscheid-zinserhoehungen-fuer-2027-in-aussicht-00-16111615" },
        { title: "CryptoTicker: Kryptomarkt 10. Dezember 2026", url: "https://cryptoticker.io/de/kryptomarkt-10-dezember-2026/" },
        { title: "KOAA/AP: The S&P 500 tumbles 2%, and the Dow drops 1,300 points", url: "https://www.koaa.com/us-news/the-s-p-500-tumbles-2-and-the-dow-drops-1-300-points-in-a-near-wipeout-on-wall-street" }
      ]
    },
    /* 4 WIRTSCHAFT: FED */
    {
      id: "wirtschaft-fed-zinserhoehung-warsh-12-10", cats: ["economy"], when: "Fed-Entscheidung Mi 9.12.2026 · nächste Sitzung laut Termin 27.1.2027",
      headline: "Fed erhöht den Leitzins einstimmig auf 4,00 bis 4,25 Prozent und signalisiert weitere Schritte für 2027",
      sec30: "Die US-Notenbank hob den Leitzins am Mittwoch, 9.12., um 0,25 Prozentpunkte auf 4,00 bis 4,25 % an; die Entscheidung fiel einstimmig (12 zu 0). Der mittlere Zinspfad der Mitglieder liegt Ende 2027 bei 4,6 %. Fed-Chef Kevin Warsh gab keine eigene Zinsprognose ab und kündigte „eine andere Praxis“ für 2027 an.",
      blocks: [
        { h: "Was hat die Fed beschlossen?", items: [
          { tag: "fakt", text: "Der Offenmarktausschuss erhöhte den Leitzins einstimmig um 0,25 Prozentpunkte auf 4,00 bis 4,25 % (zuvor 3,75 bis 4,00 %). Es ist die zweite Erhöhung in diesem Jahr nach der ersten seit Juli 2023 im September. Das Statement nennt die Inflation weiterhin erhöht und die Wirtschaftsaktivität kräftig wachsend; die Erhöhung solle eine zeitnahe Rückkehr der Inflation zum 2-%-Ziel unterstützen.",
            ask: [{ label: "Was ist der Leitzins?", ref: "t:leitzins" }, { label: "Warum erhöht eine Zentralbank Zinsen?", ref: "e:fed-hike" }] }
        ]},
        { h: "Was zeigen die neuen Projektionen?", items: [
          { tag: "fakt", text: "Laut CNBC liegt der mittlere Zinspfad Ende 2027 bei 4,6 %: Neun Mitglieder sehen zwei Erhöhungen, acht drei, eines zwei Senkungen; Warsh gab keinen Punkt ab. Für 2028 erwartet der Ausschuss zwei Senkungen, der langfristige Zins liegt bei 3,4 % (+0,2 Punkte ggü. September). Prognostiziert werden Kerninflation 2,7 % und Gesamtinflation 2,4 % für 2027, BIP-Wachstum 2,9 % (2026) und 2,5 % (2027), Arbeitslosigkeit 4,2 % (2027).",
            ask: [{ label: "Was ist der Dot Plot?", ref: "t:dot-plot" }] },
          { tag: "unbestaetigt", text: "Berichte weichen ab: Mehrere nennen „zwei weitere Erhöhungen“ im Jahr 2027, finanzen.ch spricht von acht der 18 Mitglieder mit insgesamt 75 Basispunkten. Die genaue Zahl ist nicht einheitlich belegt." }
        ]},
        { h: "Was sagte Warsh auf der Pressekonferenz?", items: [
          { tag: "position", text: "Warsh sagte laut CNBC, die Inflation sei erhöht, verschlechtere sich aber nicht; der Arbeitsmarkt sei „ziemlich ausgewogen“, die finanziellen Bedingungen müssten sich insbesondere für den Wohnungsmarkt verschärfen, und er achte „nicht sonderlich“ auf Aktienkurse (sinngemäß). Für den Dot Plot erwarte er 2027 eine „andere Praxis“; die Fed sei unabhängig, aber offen für die Sicht des Präsidenten. Zu einer E-Mail der Trump-Mitarbeiterin Natalie Harp an Fed-Gouverneure sagte er, er habe sie nicht persönlich erhalten." }
        ]},
        { h: "Wie reagierten die Märkte?", items: [
          { tag: "fakt", text: "Der S&P 500 schwankte nach der Entscheidung binnen Minuten um rund 160 Punkte und schloss laut Bericht kaum verändert; am Donnerstag gaben Aktien deutlich nach. Laut CME stieg die Wahrscheinlichkeit für drei oder mehr Erhöhungen bis November 2027 auf 39,6 % (Vortag 32,6 %); eine weitere Erhöhung im Januar wurde laut aktiencheck.de zu rund 75 % eingepreist.",
            ask: [{ label: "Wie reagieren Aktien auf Zinsen?", ref: "e:rates-stocks" }, { label: "US-Indizes", ref: "s:2" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass die Fed trotz des schwachen Arbeitsmarktberichts (November: -6.000 Stellen, Arbeitslosenquote 4,0 %) erhöhte und weitere Schritte signalisiert, zeigt laut Beobachtern, dass sie die Inflation derzeit höher gewichtet als die Beschäftigung. Dies ist keine Anlageberatung.",
            ask: [{ label: "Warum bewegen Zentralbanken Märkte?", ref: "e:central-banks-why" }] }
        ]}
      ],
      reaction: "US-Inflation in Meldung 5, EZB in Meldung 6, Marktreaktion in Meldung 1 bis 3.",
      terms: ["leitzins", "basispunkt", "dot-plot"],
      followups: ["e:fed-hike", "e:central-banks-why", "e:rates-stocks"],
      sources: [
        { title: "CNBC: Fed interest rate decision December 2026 – live updates", url: "https://www.cnbc.com/2026/12/09/fed-rate-decision-december-2026-live-updates.html" },
        { title: "Federal Reserve: Transcript of Chairman Warsh’s Press Conference Opening Statement, 9.12.2026", url: "https://www.federalreserve.gov/mediacenter/files/FOMCpresconf20261209.pdf" },
        { title: "Yahoo Finance: Fed raises interest rates by quarter percentage point, projects at least two more hikes next year", url: "https://finance.yahoo.com/economy/policy/article/the-fed-is-all-but-certain-to-raise-rates-today-the-bigger-questions-how-many-more-hikes-are-coming-and-what-will-warsh-say-131237317.html" },
        { title: "aktiencheck.de: Fed-Zinsausblick 2027 – zwei weitere Zinserhöhungen im Blick", url: "https://aktiencheck.de/artikel/fed-zinsausblick-2027-zwei-weitere-zinserhoehungen-im-blick-37-prozent-inflation" }
      ]
    },
    /* 5 WIRTSCHAFT: US-INFLATION */
    {
      id: "wirtschaft-us-inflation-november-12-10", cats: ["economy"], when: "Veröffentlicht Do 10.12.2026, 8:30 Uhr New York",
      headline: "US-Verbraucherpreise stiegen im November um 3,7 Prozent zum Vorjahr, Kernrate bei 2,9 Prozent",
      sec30: "Die US-Verbraucherpreise lagen im November 3,7 % über dem Vorjahresmonat; ohne Nahrungsmittel und Energie (Kernrate) betrug der Anstieg 2,9 %. Gegenüber dem Vormonat sanken die Preise saisonbereinigt um 0,1 %, vor allem wegen gesunkener Benzinpreise.",
      blocks: [
        { h: "Was meldete das Arbeitsministerium?", items: [
          { tag: "fakt", text: "Laut BLS-Veröffentlichung vom 10.12.: Gesamtindex -0,1 % zum Vormonat (saisonbereinigt), +3,7 % zum Vorjahr. Kernrate +0,2 % zum Vormonat, +2,9 % zum Vorjahr. Energie -4,6 % zum Vormonat (+13,9 % zum Vorjahr), Nahrungsmittel +0,5 % (+3,4 %), Wohnkosten (Shelter) +0,4 % (+3,7 %). Der Rückgang im Monatsvergleich wurde hauptsächlich durch gesunkene Benzinpreise getrieben.",
            ask: [{ label: "Was ist Inflation?", ref: "e:inflation-what" }, { label: "Was ist Kerninflation?", ref: "t:kerninflation" }] }
        ]},
        { h: "Wie wurden die Zahlen erwartet und eingeordnet?", items: [
          { tag: "fakt", text: "Vorab wurden laut aktiencheck.de 3,7 % (Gesamtrate) und 2,9 % (Kernrate) erwartet; die Zahlen entsprachen damit den Erwartungen. Die Oktober-Zahl für die Gesamtinflation der PCE-Preise lag laut CNBC bei 3,8 % zum Vorjahr; das Fed-Ziel beträgt 2 %." },
          { tag: "position", text: "AP schrieb, die Zahlen seien „ein weiterer Hinweis“ darauf, dass die Inflation für die meisten Menschen zu hoch bleibe (sinngemäß, Titel eines AP-Berichts)." }
        ]},
        { h: "Wie reagierten die Märkte?", items: [
          { tag: "fakt", text: "US-Aktien gaben am Donnerstag deutlich nach; die Rendite zehnjähriger US-Anleihen stieg zeitweise auf 4,99 %. Gold fiel unter 3.800 Dollar.",
            ask: [{ label: "Wirkung auf Aktien", ref: "s:2" }, { label: "Wirkung auf Gold, Dollar", ref: "s:3" }] },
          { tag: "einordnung", text: "Die Zahlen bestätigen laut Beobachtern die Erwartung weiterer Zinserhöhungen; eine zusätzliche Überraschung gab es bei den Zahlen selbst nicht. Dies ist keine Anlageberatung.",
            ask: [{ label: "Wie hängen Inflation und Zinsen zusammen?", ref: "e:central-banks-why" }] }
        ]}
      ],
      reaction: "Fed-Entscheidung in Meldung 4, US-Aktien in Meldung 2, Gold und Dollar in Meldung 3.",
      terms: ["inflation", "kerninflation"],
      followups: ["e:inflation-what", "e:oil-inflation", "e:central-banks-why"],
      sources: [
        { title: "BLS: Consumer Price Index – November 2026", url: "https://www.bls.gov/news.release/cpi.nr0.htm" },
        { title: "aktiencheck.de: Wallstreet-Briefing – US-Dollar, Öl, Gold (10.12.2026)", url: "https://aktiencheck.de/artikel/wallstreet-briefing-us-dollar-oel-gold-10-dezember-2026" },
        { title: "CNBC: Fed interest rate decision December 2026 – live updates", url: "https://www.cnbc.com/2026/12/09/fed-rate-decision-december-2026-live-updates.html" },
        { title: "Local10/AP: Most of Wall Street falls following the latest reminder that inflation remains too high", url: "https://www.local10.com/news/2026/12/10/us-stocks-fall-following-the-latest-reminder-that-inflation-remains-too-high-for-most-people/" }
      ]
    },
    /* 6 WIRTSCHAFT: EZB */
    {
      id: "wirtschaft-ezb-sitzung-17-dezember-12-10", cats: ["economy"], when: "EZB-Zinsentscheidung Do 17.12.2026 · Stand Erwartungen 8.–10.12.2026",
      headline: "EZB-Sitzung am 17. Dezember: Berichte erwarten Zinserhöhung um 0,25 Prozentpunkte auf 2,75 Prozent",
      sec30: "Die Europäische Zentralbank entscheidet am 17.12. über ihre Zinsen. Berichte erwarten nahezu einhellig eine Erhöhung des Einlagensatzes um 0,25 Prozentpunkte von 2,50 % auf 2,75 % – die dritte in diesem Jahr. Es wäre eine der letzten Sitzungen unter Präsidentin Christine Lagarde, die die EZB laut Börsen-Zeitung im Februar verlässt.",
      blocks: [
        { h: "Was wird erwartet?", items: [
          { tag: "fakt", text: "Laut CryptoTicker (8.12.) erwarten nahezu alle Beobachter eine Anhebung um 0,25 Prozentpunkte von 2,50 % auf 2,75 %, was die dritte Erhöhung in diesem Jahr wäre. Nach früheren Berichten hatte die EZB im Juni (auf 2,25 %) und im September um je 0,25 Punkte erhöht. Die Börsen-Zeitung schreibt, am Geldmarkt seien bis Mitte 2027 zwischen einer und zwei weiteren Erhöhungen eingepreist.",
            ask: [{ label: "Warum erhöht die EZB Zinsen?", ref: "e:ecb-hike" }, { label: "Was ist ein Basispunkt?", ref: "t:basispunkt" }] },
          { tag: "unbestaetigt", text: "Im Vorfeld nannten andere Berichte den Termin 17. oder 18.12.; die EZB-Sitzungsliste 2026 nennt laut Suchergebnissen den 17.12. Eine einzelne Gegenstimme (ING-Ökonom Carsten Brzeski) rechnete zu einem früheren, nicht datierten Zeitpunkt nicht mit einer Erhöhung." }
        ]},
        { h: "Was sagten EZB-Vertreter bisher?", items: [
          { tag: "position", text: "Nach der Septembersitzung sagte Lagarde laut Börsen-Zeitung sinngemäß, die Inflation werde länger erhöht bleiben als bislang erwartet; die Erhöhung sei ein „No-Brainer“ gewesen. Die EZB-Projektion sah damals eine Inflation von 2,5 % für das kommende Jahr (Kerninflation 2,6 %) und ein Wachstum von 0,9 %.",
            ask: [{ label: "Wie hängen Inflation und Ölpreis zusammen?", ref: "e:oil-inflation" }] },
          { tag: "fakt", text: "Die zehnjährige Bundesrendite stieg nach der Septembersitzung laut Börsen-Zeitung von 3,45 % auf 3,49 %, den höchsten Stand seit 15 Jahren." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass nach der Fed auch die EZB höhere Zinsen erwartet wird, bedeutet laut Beobachtern, dass Kredite im Euroraum tendenziell teurer bleiben. Eine Entscheidung steht erst am 17.12. an. Dies ist keine Anlageberatung.",
            ask: [{ label: "Fed-Entscheid", ref: "s:4" }, { label: "Was ist die Bund-Rendite?", ref: "n:bund10" }] }
        ]}
      ],
      reaction: "Fed in Meldung 4, US-Inflation in Meldung 5, Märkte in Meldung 1 bis 3.",
      terms: ["leitzins", "basispunkt", "inflation"],
      followups: ["e:ecb-hike", "e:central-banks-why", "e:oil-inflation"],
      sources: [
        { title: "CryptoTicker: Kryptomarkt 8. Dezember 2026 (EZB-Erwartung)", url: "https://cryptoticker.io/de/kryptomarkt-8-dezember-2026/" },
        { title: "Börsen-Zeitung: EZB zeigt sich offen für weitere Zinserhöhungen", url: "https://www.boersen-zeitung.de/konjunktur-politik/ezb-zeigt-sich-offen-fuer-weitere-zinserhoehungen" },
        { title: "Börsen-Zeitung: Lagardes Nachfolger erbt die Frage nach dem Zinsgipfel", url: "https://www.boersen-zeitung.de/news/bz-all-rss/konjunktur-politik/lagardes-nachfolger-erbt-die-frage-nach-dem-zinsgipfel" },
        { title: "aktiencheck.de: Fed-Zinsausblick 2027 (Termine: EZB 17.12.)", url: "https://aktiencheck.de/artikel/fed-zinsausblick-2027-zwei-weitere-zinserhoehungen-im-blick-37-prozent-inflation" }
      ]
    },
    /* 7 DEUTSCHLAND: SACHSEN-ANHALT */
    {
      id: "deutschland-sachsen-anhalt-ministerpraesidentenwahl-12-10", cats: ["germany"], when: "Ministerpräsidentenwahl Di 8.12.2026 · Reaktionen 8./9.12.2026",
      headline: "Ulrich Siegmund (AfD) im zweiten Wahlgang zum Ministerpräsidenten von Sachsen-Anhalt gewählt",
      sec30: "Der Landtag von Sachsen-Anhalt wählte am Dienstag, 8.12., Ulrich Siegmund (AfD) im zweiten Wahlgang mit 44 von 83 Stimmen zum Ministerpräsidenten; nötig waren 42. Die AfD stellt 39 Abgeordnete, die zusätzlichen Stimmen stammen wegen der geheimen Wahl aus nicht bekannten Fraktionen. Es ist das erste Mal, dass ein AfD-Politiker Regierungschef eines Bundeslandes wird.",
      blocks: [
        { h: "Was wurde beschlossen?", items: [
          { tag: "fakt", text: "Im ersten Wahlgang erhielt Siegmund laut Stuttgarter Zeitung 41 Stimmen (42 nötig), Tamara Zieschang (CDU, geschäftsführende Innenministerin) 26, Eva von Angern (Linke) 10, bei sechs Enthaltungen. Im zweiten Wahlgang erhielt Siegmund 44 Stimmen, Zieschang 25, von Angern 9, bei fünf Enthaltungen. Die Wahl war geheim. Zieschang wurde von SPD und Grünen unterstützt." }
        ]},
        { h: "Was ändert sich konkret?", items: [
          { tag: "fakt", text: "Siegmund (36) folgt auf Sven Schulze (CDU), der das Amt im Januar 2026 von Reiner Haseloff übernommen hatte. Siegmund kündigte laut ZDFheute eine politische Trendwende an und will Ministerpräsident für alle rechtschaffenen Bürger sein.",
            ask: [{ label: "Warum sind Landtagswahlen bundespolitisch wichtig?", ref: "e:landtagswahl-why" }] },
          { tag: "unbestaetigt", text: "Zu Kabinettsbildung, Koalition oder Minderheitsregierung und zum Termin der Kabinettsernennung machen die vorliegenden Quellen keine Angaben." }
        ]},
        { h: "Warum war der Ausgang möglich?", items: [
          { tag: "fakt", text: "Die Sitzverteilung (83 Sitze) nach der Landtagswahl vom 6. September: AfD 39, CDU 15, SPD 8, Grüne 8, Linke 8, BSW 5. Die AfD brauchte in den ersten beiden Wahlgängen mindestens drei Stimmen aus anderen Fraktionen. Die fünf Enthaltungen entsprechen der Sitzzahl des BSW, das eine Enthaltung angekündigt hatte.",
            ask: [{ label: "Was bedeutet „keine Mehrheit“?", ref: "e:coalition-majority" }] }
        ]},
        { h: "Wer stimmte für Siegmund?", items: [
          { tag: "unbestaetigt", text: "Wer außerhalb der AfD für Siegmund stimmte, ist wegen der geheimen Abstimmung nicht belegt. Siegmund erhielt zwei bzw. fünf Stimmen mehr als die AfD-Fraktion Sitze hat; Zieschang lag im zweiten Wahlgang sechs Stimmen unter den 31 Sitzen von CDU, SPD und Grünen. Die Stuttgarter Zeitung schreibt, Spekulationen richteten sich vor allem auf die CDU; SPD- und Grünen-Abgeordnete ließen sich nicht völlig ausschließen, für die Linke gebe es keine Hinweise." }
        ]},
        { h: "Wer kritisiert, wer begrüßt – und womit?", items: [
          { tag: "position", text: "Die AfD (Alice Weidel) nannte die Wahl einen historischen Tag. Bundeskanzler Friedrich Merz (CDU) sprach laut ZDFheute von einer „Zäsur“, betonte aber, Demokratie und Institutionen seien stark. Bundespräsident Frank-Walter Steinmeier mahnte Siegmund zur Treue gegenüber Landesverfassung und Grundgesetz." },
          { tag: "position", text: "CDU-Fraktionschef Sven Schulze zeigte sich laut ZDFheute erschüttert und kritisierte, Abgeordnete hätten sich hinter der geheimen Abstimmung versteckt. CDU-Generalsekretärin Hoppermann verlangte von möglichen Abweichlern ein Bekenntnis, CSU-Chef Markus Söder forderte sie zum Parteiaustritt auf. SPD (Katja Pähle) äußerte Sorge, die Grünen-Abgeordnete Susan Sziborra-Seidlitz sagte, sie schäme sich für die Stimmen für Siegmund (sinngemäß)." },
          { tag: "fakt", text: "Nach dem Amtseid wurde der Plenarsaal wegen eines Feueralarms geräumt; der Alarm war laut ZDFheute bereits vor der Vereidigung ausgelöst worden. Grüne und Linke verließen laut Stuttgarter Zeitung vor der Vereidigung den Saal. Laut Polizei demonstrierten bis Mittag rund 2.000 Menschen auf dem Domplatz." }
        ]},
        { h: "Welche Auswirkungen werden diskutiert?", items: [
          { tag: "position", text: "Laut ZDFheute gilt die AfD in Sachsen-Anhalt als gesichert rechtsextrem. In der CDU und SPD wird nach der Herkunft der Stimmen gefragt; ob Konsequenzen für einzelne Abgeordnete folgen, ist in den Quellen nicht belegt.",
            ask: [{ label: "Was ist eine Koalition?", ref: "t:koalition" }] },
          { tag: "einordnung", text: "Da die Wahl geheim war und die Stimmen nicht zuordenbar sind, bleiben die Debatten über die Herkunft der Stimmen laut Beobachtern vorerst offen." }
        ]}
      ],
      reaction: "Weitere Innenpolitik in Meldung 8.",
      terms: ["koalition"],
      followups: ["e:landtagswahl-why", "e:coalition-majority"],
      sources: [
        { title: "ZDFheute: Sachsen-Anhalt – Ulrich Siegmund zum Ministerpräsidenten gewählt", url: "https://zdfheute.de/politik/deutschland/sachsen-anhalt-wahl-ministerpraesident-siegmund-afd-100.html" },
        { title: "Stuttgarter Zeitung: Wer hat außerhalb der AfD für Ulrich Siegmund gestimmt?", url: "https://www.stuttgarter-zeitung.de/politik/wahl-zum-ministerpraesidenten-wer-hat-ausserhalb-der-afd-fuer-ulrich-siegmund-gestimmt-79833086.html" },
        { title: "Stuttgarter Zeitung: Ergebnis des 2. Wahlgangs in Sachsen-Anhalt", url: "https://www.stuttgarter-zeitung.de/politik/ergebnis-des-2-wahlganges-in-sachsen-anhalt-ulrich-siegmund-ist-ministerpraesident-79832012.html" },
        { title: "ORF: Siegmund zu erstem AfD-Ministerpräsidenten gewählt", url: "https://orf.at/stories/3450440/" }
      ]
    },
    /* 8 DEUTSCHLAND: RENTE */
    {
      id: "deutschland-rentenkompromiss-kapitalrente-zeitplan-12-10", cats: ["germany"], when: "Rentenkompromiss 30.11./1.12.2026 · Berichte zum Zeitplan 8.12.2026 · Kabinettstermin offen",
      headline: "Rentenkompromiss der Koalition: Zeitplan für Kabinettsbeschluss laut Berichten uneinheitlich",
      sec30: "Eine Koalitionsarbeitsgruppe hat sich laut cash-online in der Nacht zum 1.12. im Kanzleramt auf einen Kompromiss zur Rente nach 45 Beitragsjahren geeinigt. Zum Zeitplan weichen Berichte ab: Eine Quelle nennt den 16.12. für das Kabinett, eine dpa-Meldung vom 8.12. zufolge soll die Kapitalrente Teil eines Gesamtpakets werden, das erst im nächsten Jahr im Kabinett beschlossen wird.",
      blocks: [
        { h: "Was wurde vorgeschlagen bzw. beschlossen?", items: [
          { tag: "fakt", text: "Laut cash-online erzielte eine Koalitionsarbeitsgruppe einen grundsätzlichen Kompromiss zur Rente nach 45 Beitragsjahren; die Gespräche im Kanzleramt dauerten bis in die Nacht zum 1.12. Als vorgesehene Termine nennt die Quelle das Kabinett am 16.12. und den Bundestag im ersten Quartal 2027.",
            ask: [{ label: "Wie funktioniert das Rentensystem?", ref: "e:rente-basics" }] },
          { tag: "unbestaetigt", text: "Der Kabinettstermin ist nicht eindeutig: Laut dpa vom 8.12. soll die Kapitalrente Teil eines Gesamtpakets werden, das erst im nächsten Jahr vom Kabinett beschlossen wird; der Start der Kapitalrente zum 1.1.2028 solle dennoch gesichert werden. Merz hatte zuvor laut dieser Meldung einen Beschluss vor Weihnachten gewollt." }
        ]},
        { h: "Was ändert sich konkret?", items: [
          { tag: "fakt", text: "Die Quellen nennen eine lange Übergangsfrist, die laut cash-online bis 2047 reicht. Weitere Details zu Beträgen oder Altersgrenzen sind in den vorliegenden Quellen nicht belegt." }
        ]},
        { h: "Wer unterstützt den Kompromiss und womit?", items: [
          { tag: "unbestaetigt", text: "Welche Akteure den Kompromiss ausdrücklich unterstützen und mit welchen Argumenten, ist in den vorliegenden Quellen nicht belegt. Die Einigung entstand in einer Koalitionsarbeitsgruppe im Kanzleramt." }
        ]},
        { h: "Wer kritisiert ihn und womit?", items: [
          { tag: "position", text: "Arbeitgeberverbände und die Junge Union kritisieren laut cash-online die lange Übergangsfrist; ein Wirtschaftsweiser widerspricht ebenfalls (sinngemäß)." }
        ]},
        { h: "Welche Auswirkungen werden diskutiert?", items: [
          { tag: "einordnung", text: "Dass sich der Kabinettstermin laut Berichten verschieben könnte, bedeutet, dass die Entscheidung über die Rente nach 45 Beitragsjahren und die Kapitalrente erst später im Gesetzgebungsverfahren fällt. Dies ist eine Einordnung auf Basis uneinheitlicher Berichte." }
        ]}
      ],
      reaction: "Zur Wahl in Sachsen-Anhalt Meldung 7.",
      terms: ["koalition"],
      followups: ["e:rente-basics", "e:haushalt-basics"],
      sources: [
        { title: "cash-online: Warum Arbeitgeber und Junge Union den neuen Rentenkompromiss scharf kritisieren", url: "https://www.cash-online.de/a/warum-arbeitgeber-und-junge-union-den-neuen-rentenkompromiss-scharf-kritisieren-732405/" },
        { title: "infranken: Rentenpaket wird verschoben – erst nächstes Jahr im Kabinett", url: "https://www.infranken.de/deutschland/rentenpaket-wird-verschoben-erst-naechstes-jahr-im-kabinett-art-6416827,PRINT" }
      ]
    },
    /* 9 INTERNATIONAL: UKRAINE */
    {
      id: "international-ukraine-kreml-eu-gipfel-energie-waffenstillstand-12-10", cats: ["world", "geo"], when: "Kreml-Aussage 7.12.2026 · EU-Aufruf 4.12.2026 · EU-Gipfel 17./18.12.2026",
      headline: "Ukraine-Krieg: Kreml sieht keine neue Verhandlungsrunde vor Neujahr, EU berät Energie-Waffenstillstand",
      sec30: "Kremlsprecher Dmitri Peskow sagte am 7.12., Russland habe einer neuen trilateralen Gesprächsrunde vor Neujahr „offiziell nichts zugestimmt“, es sei aber zu früh, den Prozess für gescheitert zu erklären. Die EU berät für ihren Gipfel am 17./18.12. einen Entwurf, der Russland einen Energie-Waffenstillstand als ersten Schritt vorschlägt; eine Zusage Moskaus gibt es bisher nicht.",
      blocks: [
        { h: "30 Sekunden", items: [
          { tag: "fakt", text: "Die letzte Runde zwischen den USA, Russland und der Ukraine fand am 10./11.11. in Abu Dhabi statt; Ergebnis war laut Bericht ein größerer Gefangenenaustausch, ohne Fortschritte bei Waffenruhe, Gebietsfragen oder Sicherheitsgarantien. Am 4.12. baten EU, NATO, Ukraine sowie Frankreich, Deutschland, Italien, Polen und Großbritannien Russland um einen Termin für Gespräche auf Gesandtenebene." }
        ]},
        { h: "Warum ist das wichtig?", items: [
          { tag: "einordnung", text: "Ein Waffenstillstand bei Energieanlagen würde Angriffe auf Kraftwerke und Infrastruktur betreffen und könnte damit Energiepreise und Versorgungssicherheit berühren; belegt ist bislang nur der Entwurf, keine Vereinbarung.",
            ask: [{ label: "Wie wirkt Energie auf Märkte?", ref: "chain:oil-to-markets" }] }
        ]},
        { h: "Wer ist beteiligt?", items: [
          { tag: "fakt", text: "Beteiligt sind Russland (Putin, Kremlsprecher Peskow), die Ukraine (Präsident Selenskyj; laut Bericht schlug er am 29.11. in einem Al-Jazeera-Interview eine Waffenruhe entlang der aktuellen Frontlinie vor), die USA als Vermittler sowie EU, NATO und mehrere europäische Staaten." },
          { tag: "position", text: "Putin sagte laut Berichten, Moskau sei zu Verhandlungen bereit, sehe aber keinen guten Willen in Kiew. Der ukrainische Oberbefehlshaber erklärte am 6.12. laut Bericht, die Front habe sich „stabilisiert“ und Kiew solle am Verhandlungstisch keine Zugeständnisse machen (sinngemäß)." }
        ]},
        { h: "Historischer Hintergrund", items: [
          { tag: "fakt", text: "Russland führt seit Februar 2022 eine Vollinvasion; laut ukrainischem Generalstab war der 7.12.2026 der 1.749. Tag. Frühere Feuerpausen in diesem Jahr (eine Osterwaffenruhe im April und eine dreitägige im Mai) hielten laut Berichten nicht an." }
        ]},
        { h: "Wirtschaftliche Auswirkungen", items: [
          { tag: "unbestaetigt", text: "Wie stark Öl- und Gaspreise auf mögliche Waffenstillstände reagieren würden, ist laut aktiencheck.de nicht belegt. Zu Sanktionen berichtete Politico von einem Rahmen mit schrittweiser Lockerung und automatischer Wiedereinführung bei Verstößen; die EU-Kommission bestreitet laut Bericht, dass davon die Rede war. Putins Fragestunde war für den 10.12. angesetzt; zu den Aussagen fand sich keine Meldung.",
            ask: [{ label: "Rüstungsaktien und Waffenstillstand", ref: "e:defence-stocks" }] }
        ]}
      ],
      reaction: "Rüstung in Meldung 11, Energie in Meldung 15.",
      terms: ["brent"],
      followups: ["e:nato-target", "chain:oil-to-markets"],
      sources: [
        { title: "aktiencheck.de: Ukraine-Gespräche – Kreml sieht vor Neujahr keine neue Runde", url: "https://aktiencheck.de/artikel/ukraine-gespraeche-kreml-sieht-vor-neujahr-keine-neue-runde-putin-stellt-sich-am" },
        { title: "aktiencheck.de: Energie-Waffenstillstand – was die EU vor dem Gipfel Russland anbieten will", url: "https://aktiencheck.de/artikel/energie-waffenstillstand-eu-gipfel-russland-ukraine-rheinmetall-aktie" },
        { title: "Telepolis: Europas Friedensplan – zwischen Sanktionen und Sicherheitsgarantien", url: "https://www.telepolis.de/article/Europas-Friedensplan-Zwischen-Sanktionen-und-Sicherheitsgarantien-11555600.html" },
        { title: "ZDFheute: Selenskyj – Russland so schwach wie seit Jahren nicht", url: "https://www.zdfheute.de/politik/ausland/selenskyj-schwaeche-russland-ukraine-krieg-100.html" }
      ]
    },
    /* 10 GEOPOLITIK: HUTHI/HORMUS/ÖL */
    {
      id: "geopolitik-huthi-saudi-hormus-oelpreis-12-10", cats: ["geo", "world"], when: "Brent Do 10.12.2026 · Hintergrund Juli–November 2026 (zu den letzten Tagen keine neuen Meldungen gefunden)",
      headline: "Huthi, Saudi-Arabien und die Straße von Hormus: Brent liegt bei rund 90 Dollar, deutlich unter dem Oktoberwert",
      sec30: "Der Konflikt um die Seewege im Nahen Osten bleibt Hintergrund für den Ölpreis: Die Huthi haben laut Berichten seit Juli eine Seeblockade gegen Saudi-Arabien verhängt, Iran beschränkt die Schifffahrt in der Straße von Hormus. Brent lag am Donnerstag bei rund 90 Dollar je Barrel, nach 114,87 Dollar am 28.10. Für den 8. bis 10.12. fanden sich keine bestätigten neuen Vorfälle.",
      blocks: [
        { h: "30 Sekunden", items: [
          { tag: "fakt", text: "Brent kostete am Donnerstag rund 89,91 bis 90,30 Dollar je Barrel; am Montag lag er noch über 93 Dollar, am 28.10. bei 114,87 Dollar. Größer als erwartete US-Lagerbestände belasteten laut aktiencheck.de zeitweise den Ölpreis.",
            ask: [{ label: "Was ist Brent?", ref: "n:brent" }] },
          { tag: "unbestaetigt", text: "Zu konkreten Angriffen oder Tankervorfällen am 8.–10.12. fanden sich keine belegten Meldungen; die jüngsten datierten Berichte stammen aus Juli bis November." }
        ]},
        { h: "Warum ist das wichtig?", items: [
          { tag: "einordnung", text: "Saudi-Arabien leitet Öl laut Berichten wegen der Lage in der Straße von Hormus über eine Ost-West-Pipeline zum Rotmeer-Hafen Janbu um; eine Blockade im Roten Meer würde diese Ausweichroute treffen. Ölpreise wirken über Energiepreise auf die Inflation.",
            ask: [{ label: "Straße von Hormus", ref: "e:hormuz" }, { label: "Öl und Inflation", ref: "e:oil-inflation" }] }
        ]},
        { h: "Wer ist beteiligt?", items: [
          { tag: "fakt", text: "Beteiligt sind die vom Iran unterstützte Huthi-Miliz im Jemen, die von Saudi-Arabien geführte Militärkoalition, Iran, Oman (Gespräche über Schifffahrtsregeln in Hormus) und die USA (Geleitschutz). Laut ZDFheute war die Zahl der Schiffe in Hormus zuletzt gestiegen." }
        ]},
        { h: "Historischer Hintergrund", items: [
          { tag: "fakt", text: "Der Konflikt zwischen Saudi-Arabien und den Huthi besteht seit über zehn Jahren; Analysten sehen laut ZDFheute eine mögliche neue Front im größeren Iran-Konflikt. Im August berichteten Medien über Fortschritte bei Gesprächen zwischen Iran und Oman über eine Wiedereröffnung der Meerenge, zugleich wurden Schiffe beschossen; ein Tanker unter saudischer Flagge wurde laut einem Bericht am 28.11. in Hormus von einem Projektil getroffen." },
          { tag: "unbestaetigt", text: "Die Zuordnung der Vorfälle zu einzelnen Akteuren und das Datum des Tankerzwischenfalls am 28.11. sind in den vorliegenden Quellen nicht eindeutig bestätigt." }
        ]},
        { h: "Wirtschaftliche Auswirkungen", items: [
          { tag: "fakt", text: "Laut dpa-AFX war Brent im Oktober seit Jahresbeginn um mehr als 70 % teurer; die US-Energiepreise trugen im November mit +13,9 % zum Vorjahr zur Inflation bei.",
            ask: [{ label: "Wie wirkt Öl auf Märkte?", ref: "chain:oil-to-markets" }] }
        ]}
      ],
      reaction: "Inflation in Meldung 5, Energie in Meldung 15.",
      terms: ["brent", "wti"],
      followups: ["e:hormuz", "e:why-oil-up-geo", "chain:oil-to-markets"],
      sources: [
        { title: "aktiencheck.de: Wallstreet-Briefing – US-Dollar, Öl, Gold (10.12.2026)", url: "https://aktiencheck.de/artikel/wallstreet-briefing-us-dollar-oel-gold-10-dezember-2026" },
        { title: "ZDFheute: Nach Huthi-Angriffen in Saudi-Arabien – Sorge vor Eskalation", url: "https://www.zdfheute.de/politik/ausland/saudi-arabien-huthi-miliz-jemen-konflikt-iran-krieg-100.html" },
        { title: "Euronews: Houthis melden Angriff auf saudischen Tanker – neue Eskalation im Roten Meer", url: "https://de.euronews.com/2026/08/24/houthis-melden-angriff-auf-saudischen-tanker-neue-eskalation-im-roten-meer" },
        { title: "Al Jazeera: Iran, Oman, US ‘close’ to Hormuz deal – what do they all want?", url: "https://www.aljazeera.com/news/2026/8/5/iran-oman-us-close-to-hormuz-deal-what-do-they-all-want" }
      ]
    },
    /* 11 DEFENCE */
    {
      id: "defence-haushaltsausschuss-vorlagen-rheinmetall-renk-12-10", cats: ["defence"], when: "Vorlagenstand 7.12.2026 · Ausschusssitzungen 10./16./17.12.2026 · Kurse 9./10.12.2026",
      headline: "Bundeswehr: 14 Beschaffungsvorlagen vor den Ausschüssen, Rheinmetall und RENK mit Kursgewinnen",
      sec30: "Dem Haushalts- und dem Verteidigungsausschuss des Bundestags liegen laut ESUT 14 Beschaffungsvorlagen über 25 Mio. Euro vor, darunter Munition, Lenkflugkörper und Präzisionsbomben-Umrüstsätze. Nächster regulärer Termin ist der 16.12., Reservetermine sind der 10. und 17.12. Rheinmetall schloss am Donnerstag 3,09 % höher bei 814,00 Euro, RENK stieg am Mittwoch um 4,8 %.",
      blocks: [
        { h: "Was steht zur Entscheidung an?", items: [
          { tag: "fakt", text: "Laut ESUT (Stand 7.12.) stehen 14 Vorlagen über 25 Mio. Euro an: 6 im Haushaltsausschuss, 13 im Verteidigungsausschuss, 5 in beiden. Genannt werden u. a. Umrüstkits für die Präzisionsbombe GBU-31, GBU-53A/B für die F-35A, Gefechtsraketen EXTRA-S, Lenkflugkörper PATRIOT GEM-T NB, TAURUS NEO, Suchzündermunition SMart 155, Panzerabwehrverlegeminen 3, Sonarbojen sowie Ersatz von Trägerfahrzeugen für PATRIOT. Weitere Vorlagen können nachträglich auf die Tagesordnung kommen; 2026 würden dann mehr als 80 Vorlagen gebilligt.",
            ask: [{ label: "Wie läuft ein Rüstungsauftrag ab?", ref: "e:defence-order" }] },
          { tag: "fakt", text: "Der Großteil wird aus dem Kernhaushalt (Einzelplan 14) finanziert; die Tiger-Einbindung in das Architekturmanagement nutzt das Sondervermögen Bundeswehr, das 2027 ausläuft. Anteile der Raketen für EUROPULS und PATRIOT sollen aus Einzelplan 60 kommen, um Abgaben an die Ukraine auszugleichen." },
          { tag: "unbestaetigt", text: "Auftragnehmer nennt der Artikel nur für den Betrieb des HERON TP (Airbus DS Airborne Solutions); zu Rheinmetall, Hensoldt oder RENK enthalten die Vorlagen-Angaben keine Namen." }
        ]},
        { h: "Wie reagierten die Aktien?", items: [
          { tag: "fakt", text: "Rheinmetall schloss am Donnerstag laut aktiencheck.de bei 814,00 Euro (+3,09 %), während der DAX 1,43 % verlor; am Montag hatte die Aktie bei 778,00 Euro (-2,58 %) geschlossen. RENK stieg am Mittwoch um 4,8 %, weil das Unternehmen laut Bericht Wachstum über 2030 hinaus erwartet.",
            ask: [{ label: "Warum bewegen Aufträge Rüstungsaktien?", ref: "e:defence-stocks" }] },
          { tag: "position", text: "Laut aktiencheck.de lässt sich ein belastbarer Zusammenhang zwischen Diplomatie und Rüstungskursen nicht herstellen; Waffenstillstandserwartungen könnten belasten, hohe Auftragsbestände und die europäische Aufrüstung dagegenwirken." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass Beschaffungsvorlagen und Munitionsbestellungen weiter laufen, zeigt laut Beobachtern, dass der Beschaffungsprozess unabhängig von der Diplomatie vorangeht. Dies ist keine Anlageberatung.",
            ask: [{ label: "NATO-Ausgabenziel", ref: "e:nato-target" }, { label: "Ukraine-Diplomatie", ref: "s:9" }] }
        ]}
      ],
      reaction: "Ukraine-Diplomatie in Meldung 9, DAX in Meldung 1.",
      terms: [],
      followups: ["e:defence-order", "e:defence-stocks", "e:nato-target"],
      sources: [
        { title: "ESUT: Endspurt für Beschaffungen 2026", url: "https://esut.de/2026/12/meldungen/77295/endspurt-fuer-beschaffungen-2026/" },
        { title: "aktiencheck.de: Energie-Waffenstillstand – EU-Gipfel, Rheinmetall-Aktie", url: "https://aktiencheck.de/artikel/energie-waffenstillstand-eu-gipfel-russland-ukraine-rheinmetall-aktie" },
        { title: "aktiencheck.de: Ukraine-Gespräche – Kreml sieht vor Neujahr keine neue Runde", url: "https://aktiencheck.de/artikel/ukraine-gespraeche-kreml-sieht-vor-neujahr-keine-neue-runde-putin-stellt-sich-am" }
      ]
    },
    /* 12 DEALS */
    {
      id: "deals-samsung-modexus-abb-rotork-12-10", cats: ["deals"], when: "Samsung/Modexus 8./9.12.2026 · ABB/Rotork Stand 8.12.2026",
      headline: "Samsung übernimmt Modexus für rund 14,5 Milliarden Dollar, ABB/Rotork: Genehmigungsbedingungen erfüllt",
      sec30: "Samsung Electronics will den US-Spezialisten für Rechenzentrums-Kühlung Modexus Solutions (früher Modine Manufacturing) kaufen: 267,35 Dollar je Aktie in bar, Eigenkapitalwert rund 14,5 Mrd. Dollar – laut Berichten Samsungs größte Übernahme. Das Closing wird für Mitte 2027 erwartet. Außerdem meldete Rotork am 8.12., dass die Bedingungen für die behördlichen Genehmigungen der Übernahme durch ABB erfüllt sind.",
      blocks: [
        { h: "Was wurde bei Samsung/Modexus angekündigt?", items: [
          { tag: "fakt", text: "Samsung Electronics zahlt laut Econotimes 267,35 Dollar je Aktie in bar für Modexus Solutions (NYSE: MOD, vormals Modine Manufacturing, im November umbenannt), Eigenkapitalwert rund 14,5 Mrd. Dollar; Tradersunion nannte vorab einen Unternehmenswert von rund 15 Mrd. Dollar. Der Rechenzentrumsbereich setzte im Quartal bis 30.9. 439,7 Mio. Dollar um (+95 %), die Bruttomarge sank dort auf 19,7 %. Samsung will Modexus mit der 2025 gekauften FläktGroup bündeln; Kunden sind vor allem nordamerikanische Hyperscaler.",
            ask: [{ label: "Was ist Enterprise Value?", ref: "t:enterprise-value" }, { label: "Wie läuft eine Übernahme ab?", ref: "e:ma-steps" }] },
          { tag: "fakt", text: "Das Closing wird laut Securities.io für Mitte 2027 erwartet; Aktionärs- und Behördenzustimmungen stehen aus." },
          { tag: "unbestaetigt", text: "Eine Schlagzeile von Tech Times nennt ein Bewertungsvielfach von rund 31 × EBITDA; die Berechnung konnte nicht geprüft werden. Zur Finanzierung, zu beratenden Banken und zu einer Kündigungsgebühr sind in den vorliegenden Quellen keine Angaben genannt (nicht in den Quellen genannt)." }
        ]},
        { h: "Was gibt es bei ABB/Rotork?", items: [
          { tag: "fakt", text: "ABB bietet im Juli angekündigt 503 Pence je Rotork-Aktie in bar (zuzüglich Dividende bis 3 Pence, insgesamt 506 Pence); der Unternehmenswert beträgt laut ABB rund 5,5 Mrd. Dollar, der Rotork-Vorstand empfiehlt die Offerte einstimmig. Laut Rotork-Mitteilung vom 8.12. sind die Bedingungen für die behördlichen Genehmigungen und die Kartellfreigabe erfüllt; die Umsetzung erfolgt über gerichtlich bestätigte Schemes of Arrangement.",
            ask: [{ label: "Was ist ein Closing?", ref: "t:closing" }] },
          { tag: "unbestaetigt", text: "Ein genaues Datum für den Vollzug des ABB-Kaufs ist in den vorliegenden Quellen nicht genannt." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass große Käufer Spezialisten für Rechenzentrums-Kühlung und Automatisierungstechnik übernehmen, zeigt laut Beobachtern, dass die Nachfrage nach KI-Infrastruktur auch Zulieferer in den Fokus rückt. Dies ist keine Anlageberatung.",
            ask: [{ label: "Mehr zu KI-Investitionen", ref: "e:ai-capex" }, { label: "Private Equity", ref: "s:13" }] }
        ]}
      ],
      reaction: "KI-Investitionen und Hyperscaler in Meldung 14, Private Equity in Meldung 13.",
      terms: ["enterprise-value", "ebitda", "closing", "hyperscaler"],
      followups: ["e:ma-steps", "e:ev-ebitda", "e:deal-risks"],
      deal: { value: "ca. 14,5 Mrd. $ Eigenkapitalwert (267,35 $ je Aktie, bar); Berichte nennen bis ca. 15 Mrd. $ Unternehmenswert", buyer: "Samsung Electronics", target: "Modexus Solutions (vormals Modine Manufacturing, NYSE: MOD)", sector: "Rechenzentrums-Kühlung / HVAC", type: "Übernahme (Barangebot, angekündigt; Closing laut Quellen Mitte 2027)" },
      sources: [
        { title: "Econotimes: Samsung Agrees to Acquire Modexus at $14.5 Billion Equity Value", url: "https://econotimes.com/Samsung-Agrees-to-Acquire-Modexus-at-14-5-Billion-Equity-Value-1784702" },
        { title: "Securities.io: Samsung’s pending Modexus takeover targets AI data center growth", url: "https://www.securities.io/samsungs-pending-modexus-takeover-targets-ai-data-center-growth/" },
        { title: "Tech Times: Samsung said near $15 billion Modine deal, 31 times EBITDA", url: "https://www.techtimes.com/articles/332284/20261207/samsung-said-near-15-billion-modine-deal-31-times-ebitda-nvidia-says-ai-racks-skip-chillers.htm" },
        { title: "ABB: ABB expands automation offering with acquisition of Rotork", url: "https://new.abb.com/news/detail/137499/abb-expands-automation-offering-with-acquisition-of-rotork" }
      ]
    },
    /* 13 PRIVATE EQUITY / PRIVATE CREDIT */
    {
      id: "privatequity-credit-aes-take-private-bdc-rueckgaben-12-10", cats: ["pe", "credit"], when: "AES-Closing 2.12.2026 · Dealliste 7.12.2026 · Rückgabedaten Q3 2026 · Studien 18./23.11.2026",
      headline: "Private Equity: AES-Übernahme abgeschlossen, Privatkredit-Fonds mit weiter hohen Rückgabeanträgen",
      sec30: "Ein Konsortium um Global Infrastructure Partners und EQT hat die Übernahme des Energieversorgers AES am 2.12. abgeschlossen. Im Privatkreditmarkt zeigen Berichte für das dritte Quartal weiter hohe Rückgabeanträge bei nicht börsennotierten Fonds: bei den Blue-Owl-Fonds rund 4,2 Mrd. Dollar, bei KBRA stieg der Median der nicht mehr bedienten Kredite auf 2,75 %.",
      blocks: [
        { h: "Was geschah bei Private Equity?", items: [
          { tag: "fakt", text: "Laut Securities.io schloss das von Global Infrastructure Partners und EQT geführte Konsortium die Übernahme von AES am 2.12. ab; der Eigenkapitalwert beträgt rund 10,7 Mrd. Dollar. Die Überschrift eines AltAssets-Berichts nennt 35,1 Mrd. Dollar.",
            ask: [{ label: "Was ist Private Equity?", ref: "t:private-equity" }, { label: "Was ist eine Take-private-Übernahme?", ref: "t:take-private" }] },
          { tag: "unbestaetigt", text: "Die Differenz zwischen 10,7 und 35,1 Mrd. Dollar wird in den Quellen nicht erklärt; vermutlich handelt es sich um unterschiedliche Bezugsgrößen (Eigenkapital gegenüber Unternehmenswert inkl. Schulden)." },
          { tag: "fakt", text: "Eine Dealliste (acquisitionsnews.com) nennt für den 7.12. u. a. TPG und CPP Investments/ParetoHealth (Wert nicht angegeben), Avenrock Energy (Carlyle)/Artis Exploration (Wert nicht angegeben) sowie AIMCo und Ardian mit rund 6 % indirekt an EWE (Wert nicht angegeben)." }
        ]},
        { h: "Was zeigen die Daten zu Private Credit?", items: [
          { tag: "fakt", text: "Laut Berichten (Q3 2026) zogen Anleger bei Blue Owls zwei nicht börsennotierten Fonds Rückgabeanträge von rund 4,2 Mrd. Dollar ein (Q2: 4,7 Mrd., Q1: 5,4 Mrd.); beim Fonds OCIC lagen sie bei 16,8 % der Anteile, beim softwarelastigen OTIC bei rund 39 %. Üblich ist eine Auszahlungsgrenze von 5 %. Blackstones BCRED hatte im ersten Quartal Rückgabeanträge von rund 7,9 % (rund 3,8 Mrd. Dollar) vollständig bedient.",
            ask: [{ label: "Was ist Private Credit?", ref: "e:private-credit-what" }, { label: "Warum begrenzen Fonds Rückgaben?", ref: "e:redemption-limits" }] },
          { tag: "fakt", text: "KBRA meldete, dass der Median der Kredite ohne Zinszahlung (Non-Accruals) bei nicht dauerhaft laufenden BDCs auf 2,75 % der Anlagen zum Einstandswert stieg (zuvor 1,81 %). Eine Studie der Boston Fed (18.11.) verweist auf Belastungen im Privatkreditsektor mit möglichen Folgen für die Finanzstabilität.",
            ask: [{ label: "Was ist Non-Accrual?", ref: "t:non-accrual" }, { label: "Was ist ein BDC?", ref: "t:bdc" }] },
          { tag: "position", text: "Blue Owl sagte laut Bericht, keiner seiner Softwarekredite sei in Zahlungsverzug geraten (Angabe des Unternehmens); Dechert argumentiert, BDCs und Private Credit blieben eine solide Anlageoption." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass Rückgabeanträge laut Berichten von Quartal zu Quartal sanken, aber hoch blieben, und Ausfälle leicht stiegen, zeigt laut Beobachtern, dass der Markt unter Beobachtung steht. Aktuelle Q4-Zahlen liegen noch nicht vor. Dies ist keine Anlageberatung.",
            ask: [{ label: "Zinsen und Kredite", ref: "chain:rates-to-credit" }] }
        ]}
      ],
      reaction: "Weitere Übernahmen in Meldung 12, Zinsen in Meldung 4.",
      terms: ["private-equity", "take-private", "non-accrual", "bdc", "default-rate"],
      followups: ["e:private-credit-what", "e:nonaccrual-default", "e:redemption-limits", "chain:rates-to-credit"],
      sources: [
        { title: "Securities.io: AES closes $10.7 billion all-equity take-private acquisition", url: "https://www.securities.io/aes-closes-10-7-billion-all-equity-take-private-acquisition/" },
        { title: "AltAssets: Deal Roundup – GIP, EQT seal $35.1bn AES take-private", url: "https://www.altassets.net/private-equity-news/by-region/global-by-region/deal-roundup-gip-eqt-seal-35-1bn-aes-take-private-lone-star-completes-chf2-3bn-capsugel-carve-out.html" },
        { title: "acquisitionsnews.com: Top mergers and acquisitions in December 2026", url: "https://www.acquisitionsnews.com/top-mergers-and-acquisitions/december-2026" },
        { title: "Boston Fed: Working Paper SRA 26-03 (Private Credit / BDCs)", url: "https://www.bostonfed.org/-/media/Documents/Workingpapers/PDF/2026/SRA2603.pdf" },
        { title: "Alternative Credit Investor: Non-accruals rise as credit stress emerges across BDCs", url: "https://alternativecreditinvestor.com/2026/09/07/non-accruals-rise-as-credit-stress-emerges-across-bdcs/" }
      ]
    },
    /* 14 TECHNOLOGIE */
    {
      id: "tech-nvidia-broadcom-nscale-anthropic-12-10", cats: ["tech"], when: "Do 10.12.2026 (Intraday) · Nvidia-Meldungen 4.–10.12.2026",
      headline: "Nvidia fällt auf Novembertief, Broadcom legt nach starken Zahlen zu, Nscale-Rechenzentrum gestoppt",
      sec30: "Nvidia fiel am Donnerstag zeitweise um rund 4,5 bis 4,9 % auf etwa 126 Dollar, nachdem der Konzern laut Berichten wegen Lieferungen nach Taiwan „erhebliche“ Strafen fürchtet und seinen Quartalsbericht verspätet vorgelegt hat. Broadcom stieg nach besser als erwarteten Zahlen um rund 3 bis 5,5 %. Zudem wurde der Bau eines US-Rechenzentrums des Anbieters Nscale gestoppt.",
      blocks: [
        { h: "Was ist bei Nvidia passiert?", items: [
          { tag: "fakt", text: "Nvidia fiel laut Yahoo Finance um rund 4,9 % auf etwa 126,26 Dollar (Novembertief) und verlor allein mehr als 150 Mrd. Dollar Börsenwert; laut KOAA/AP belasteten Fragen zur nationalen Sicherheit, die Aktie fiel um 4,5 %. Nach einem Bericht von SiliconANGLE (4.12.) hatte Nvidia eine Frist für den Quartalsbericht zu verfehlen drohen. CEO Jensen Huang sagte laut Yahoo hinter verschlossenen Türen vor dem Kongress aus.",
            ask: [{ label: "Warum ist Nvidia so wichtig für die Märkte?", ref: "chain:nasdaq-why" }] },
          { tag: "position", text: "Laut dpa-AFX fürchtet Nvidia wegen Lieferungen nach Taiwan „erhebliche“ Strafen (Angabe laut Bericht). Ob und in welcher Höhe Strafen verhängt werden, ist in den vorliegenden Quellen nicht belegt." }
        ]},
        { h: "Was meldete Broadcom?", items: [
          { tag: "fakt", text: "Broadcom übertraf laut AP die Erwartungen bei Gewinn und Umsatz; die Aktie stieg je nach Berichtszeitpunkt um rund 3 bis 5,5 %. Frühere Berichte nannten Anthropic als wichtigen neuen Kunden für KI-Chips.",
            ask: [{ label: "Was sind eigene KI-Chips?", ref: "e:custom-chips" }] }
        ]},
        { h: "Weitere Meldungen aus der Branche", items: [
          { tag: "fakt", text: "Laut dpa-AFX wurde der Bau eines US-Rechenzentrums des Anbieters Nscale gestoppt. Ciena fiel nach schwächeren Gewinnen um 12,3 %. Nach dem Scheitern der Fusionsgespräche zwischen Tesla und SpaceX am Montag fiel die Tesla-Aktie im Dezember laut Yahoo um rund 15 %. Anthropic, dessen Aktien laut SiliconANGLE im November an die Börse kamen, hat laut Yahoo am Dienstag rund 303 Mio. Aktien handelbar (etwa 21 % des Streubesitzes); Investoren fürchten zusätzlichen Verkaufsdruck.",
            ask: [{ label: "Was ist ein IPO?", ref: "t:ipo" }, { label: "Was sind Hyperscaler?", ref: "t:hyperscaler" }] },
          { tag: "unbestaetigt", text: "Zu Ursachen und Umfang des Nscale-Baustopps und zum Anthropic-Börsengang nennen die Quellen keine Details; Angaben zum Anthropic-Handel stammen aus Yahoo und SiliconANGLE." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass ein Chiphersteller und ein Rechenzentrumsbau belastet wurden, während Broadcom zulegte, zeigt laut Beobachtern, dass Anleger KI-Werte derzeit einzeln bewerten. Dies ist keine Anlageberatung.",
            ask: [{ label: "KI-Investitionen", ref: "e:ai-capex" }, { label: "Wechselseitige Finanzierung", ref: "e:circular-financing" }] }
        ]}
      ],
      reaction: "US-Indizes in Meldung 2, DAX in Meldung 1, Übernahmen in Meldung 12.",
      terms: ["hyperscaler", "ipo"],
      followups: ["e:ai-capex", "e:custom-chips", "chain:nasdaq-why"],
      sources: [
        { title: "Yahoo Finance: Stock market sell-off wipes $1.5 trillion off Wall Street as Nvidia slides", url: "https://finance.yahoo.com/markets/article/stock-market-sell-off-wipes-1-trillion-off-wall-street-as-nvidia-slides-and-anthropic-jumps-175229173.html" },
        { title: "KOAA/AP: The S&P 500 tumbles 2%, and the Dow drops 1,300 points", url: "https://www.koaa.com/us-news/the-s-p-500-tumbles-2-and-the-dow-drops-1-300-points-in-a-near-wipeout-on-wall-street" },
        { title: "Washington Times/AP: Most U.S. stocks drop following the latest inflation update, Broadcom helps keep losses in check", url: "https://www.washingtontimes.com/news/2026/dec/10/us-stocks-drop-following-latest-inflation-update-broadcom-helps-keep/" },
        { title: "ARIVA/dpa-AFX: Aktien Frankfurt Schluss – Zins- und KI-Sorgen belasten den Dax schwer", url: "https://www.ariva.de/news/aktien-frankfurt-schluss-zins-und-ki-sorgen-belasten-den-12237734" },
        { title: "Anadolu Agency: US stocks close lower on Tesla-SpaceX fallout, Nvidia delay", url: "https://aa.com.tr/en/economy/us-stocks-close-lower-on-tesla-spacex-fallout-nvidia-delay/4151203" }
      ]
    },
    /* 15 ENERGIE */
    {
      id: "energie-strompreis-gasspeicher-12-10", cats: ["energy"], when: "Day-ahead 3.–10.12.2026 · Gasspeicherstand 2.12.2026",
      headline: "Börsenstrompreis sinkt von 55,8 auf 18,1 Cent je Kilowattstunde, Gasspeicher bei gut 51 Prozent",
      sec30: "Der Day-ahead-Strompreis für Deutschland/Luxemburg lag am 3.12. im Tagesmittel bei 55,8 ct/kWh, am 8.12. bei 26,3 ct, am 9.12. bei 19,6 ct und für den 10.12. bei 18,1 ct/kWh. Die deutschen Gasspeicher waren laut Bundesnetzagentur am 2.12. zu 51,4 % gefüllt, nach rund 61 % Anfang November.",
      blocks: [
        { h: "Wie entwickelte sich der Strompreis?", items: [
          { tag: "fakt", text: "Laut Baulinks (Energy-Charts/Fraunhofer ISE, SMARD): Tagesmittel am 3.12. 55,8 ct/kWh, 7.12. 35,3 ct, 8.12. 26,3 ct, 9.12. 19,6 ct (Spanne 15,9 bis 23,3 ct). Für den 10.12. liegt das Tagesmittel bei 18,1 ct/kWh (-1,5 ct ggü. Vortag), Spanne 14,0 ct (4:15 Uhr) bis 22,7 ct (9:15 Uhr). Das günstigste Dreistundenfenster liegt zwischen 2:45 und 5:45 Uhr (im Mittel 14,9 ct). Es handelt sich um Großhandelspreise; Netzentgelte, Steuern, Umlagen und Anbieterkosten kommen bei Endkundentarifen hinzu.",
            ask: [{ label: "Wie hängen Strom und Gas zusammen?", ref: "e:energy-germany" }, { label: "Was ist die Umlage?", ref: "t:umlage" }] },
          { tag: "unbestaetigt", text: "Ein topagrar-Artikel nennt für den 3.12. eine Spitze von 308,35 Euro je Megawattstunde (Day-ahead, 16 bis 17 Uhr) und eine kurze Dunkelflaute; unklar ist, ob er sich auf 2025 oder 2026 bezieht." }
        ]},
        { h: "Wie stehen die Gasspeicher?", items: [
          { tag: "fakt", text: "Laut ms-aktuell unter Berufung auf die Bundesnetzagentur lag der Füllstand am 2.12.2026 bei 51,4 %, nach rund 61 % Anfang November.",
            ask: [{ label: "Was ist TTF?", ref: "t:ttf" }, { label: "Gaspreis TTF", ref: "e:gas-ttf" }] },
          { tag: "unbestaetigt", text: "Eine Börsen-Zeitung-Meldung nennt für denselben Stichtag 50,92 %. Ein aktueller TTF-Gaspreis für Dezember 2026 fand sich in den Quellen nicht." },
          { tag: "position", text: "Ein DIW-Aktuell-Papier sieht die niedrigen Füllstände nicht als akute Versorgungskrise, verlangt aber weiterhin Vorsorge (sinngemäß, Datum nicht eindeutig)." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass die Großhandelspreise binnen einer Woche um mehr als zwei Drittel sanken, während die Gasspeicher niedrig bleiben, zeigt laut Beobachtern, wie stark das Wetter und die Erzeugung aus Wind und Sonne die kurzfristigen Preise prägen. Dies ist keine Anlageberatung.",
            ask: [{ label: "Öl und Inflation", ref: "s:10" }] }
        ]}
      ],
      reaction: "Ölpreis in Meldung 10, Inflation in Meldung 5.",
      terms: ["ttf", "lng", "umlage"],
      followups: ["e:energy-germany", "e:gas-ttf", "e:companies-costs"],
      sources: [
        { title: "Baulinks: Strompreise am 10.12.2026 (Day-ahead)", url: "https://www.baulinks.de/energiesparen/strommarkt/2026-12-10" },
        { title: "Baulinks: Strompreise am 9.12.2026 (Day-ahead)", url: "https://www.baulinks.de/energiesparen/strommarkt/2026-12-09" },
        { title: "ms-aktuell: Deutschlands Gasspeicher leeren sich und der Gaseinkauf wird teurer", url: "https://ms-aktuell.de/welt/gasspeicher-deutschland-02-12-2026/" },
        { title: "Börsen-Zeitung: EU-Gasspeicher leeren sich extrem schnell", url: "https://www.boersen-zeitung.de/kapitalmaerkte/eu-gasspeicher-leeren-sich-extrem-schnell" }
      ]
    }
  ],

  /* ─────────────────────────── AKTUELLER ZUSAMMENHANG ─────────────────────────── */
  context: {
    "index-move": { tag: "fakt", story: 1, text: "Der DAX verlor am Donnerstag 1,43 % auf 25.605,05 Punkte; die US-Indizes lagen am Nachmittag (New Yorker Zeit) rund 2,6 bis 2,8 % im Minus." },
    "why-markets-move": { tag: "einordnung", story: 2, text: "Zinserhöhung der Fed samt Ausblick auf weitere Schritte, US-Inflationszahlen und Kursverluste bei Nvidia belasteten laut Berichten gleichzeitig die Börsen." },
    "rates-stocks": { tag: "einordnung", story: 4, text: "Nach der Fed-Zinserhöhung und dem Signal weiterer Erhöhungen für 2027 gaben Aktien am Donnerstag deutlich nach; Marktbeobachter nennen höhere Zinsen als Belastung vor allem für Wachstumswerte." },
    "yield-meaning": { tag: "fakt", story: 3, text: "Die Rendite zehnjähriger US-Staatsanleihen stieg am Donnerstag zeitweise auf 4,99 % und lag zuletzt bei rund 4,92 %." },
    "gold-why": { tag: "fakt", story: 3, text: "Gold fiel am Donnerstagmittag auf rund 3.780 Dollar je Unze (-1,5 %); als Hintergrund nennen Berichte die Zinsprojektionen der Fed für 2027 und einen stärkeren Dollar." },
    "eurusd-meaning": { tag: "fakt", story: 3, text: "Der Euro kostete am Donnerstagmittag rund 1,0864 Dollar; der Dollar-Index lag bei rund 104,8." },
    "bitcoin-what": { tag: "fakt", story: 3, text: "Bitcoin fiel am Donnerstagabend unter 48.000 Dollar, nachdem er am Mittwoch über 50.000 Dollar gelegen hatte; das Tief vom 5.12. lag bei knapp 41.000 Dollar." },
    "inflation-what": { tag: "fakt", story: 5, text: "Die US-Verbraucherpreise lagen im November 3,7 % über dem Vorjahr, die Kernrate bei 2,9 %; im Monatsvergleich sanken die Preise um 0,1 %." },
    "central-banks-why": { tag: "einordnung", story: 4, text: "Die Fed erhöhte trotz eines schwachen Arbeitsmarktberichts (November: -6.000 Stellen) den Leitzins, weil sie die Inflation laut Statement als weiterhin erhöht einstuft." },
    "fed-hike": { tag: "fakt", story: 4, text: "Die Fed hob den Leitzins am 9.12. einstimmig um 0,25 Prozentpunkte auf 4,00 bis 4,25 % an; der mittlere Zinspfad liegt Ende 2027 bei 4,6 %." },
    "ecb-hike": { tag: "fakt", story: 6, text: "Berichte erwarten für die EZB-Sitzung am 17.12. eine Erhöhung des Einlagensatzes um 0,25 Punkte von 2,50 % auf 2,75 %." },
    "oil-inflation": { tag: "fakt", story: 5, text: "In den US-Verbraucherpreisen lag die Energiekomponente im November bei +13,9 % zum Vorjahr, sank aber im Monatsvergleich um 4,6 %." },
    "why-oil-up-geo": { tag: "fakt", story: 10, text: "Brent lag am Donnerstag bei rund 90 Dollar, deutlich unter dem Oktoberwert von 114,87 Dollar; der Konflikt um Rotes Meer und Hormus bleibt laut Berichten Hintergrund." },
    "landtagswahl-why": { tag: "fakt", story: 7, text: "In Sachsen-Anhalt wurde am 8.12. Ulrich Siegmund (AfD) im zweiten Wahlgang mit 44 von 83 Stimmen zum Ministerpräsidenten gewählt." },
    "coalition-majority": { tag: "fakt", story: 7, text: "Die AfD hat im Landtag von Sachsen-Anhalt 39 von 83 Sitzen; für die absolute Mehrheit von 42 Stimmen waren Stimmen aus anderen Fraktionen nötig." },
    "rente-basics": { tag: "unbestaetigt", story: 8, text: "Der Kabinettstermin zum Rentenkompromiss ist uneinheitlich berichtet: 16.12. laut cash-online, laut dpa soll die Kapitalrente erst im nächsten Jahr im Gesamtpaket ins Kabinett." },
    "defence-order": { tag: "fakt", story: 11, text: "Dem Haushalts- und dem Verteidigungsausschuss liegen 14 Beschaffungsvorlagen über 25 Mio. Euro vor; nächster regulärer Termin ist der 16.12." },
    "defence-stocks": { tag: "fakt", story: 11, text: "Rheinmetall schloss am Donnerstag 3,09 % höher bei 814,00 Euro, während der DAX 1,43 % verlor; RENK stieg am Mittwoch um 4,8 %." },
    "ma-steps": { tag: "fakt", story: 12, text: "Samsung kündigte die Übernahme von Modexus Solutions für 267,35 Dollar je Aktie in bar an (Eigenkapitalwert rund 14,5 Mrd. Dollar); das Closing wird für Mitte 2027 erwartet." },
    "private-credit-what": { tag: "fakt", story: 13, text: "Bei Blue Owls zwei nicht börsennotierten Kreditfonds lagen die Rückgabeanträge im dritten Quartal bei rund 4,2 Mrd. Dollar." },
    "nonaccrual-default": { tag: "fakt", story: 13, text: "KBRA meldete, dass der Median der Non-Accruals bei nicht dauerhaft laufenden BDCs auf 2,75 % der Anlagen stieg (zuvor 1,81 %)." },
    "ai-capex": { tag: "fakt", story: 14, text: "Nvidia fiel am Donnerstag zeitweise um rund 4,5 bis 4,9 %, Broadcom legte nach starken Zahlen zu und der Bau eines Nscale-Rechenzentrums in den USA wurde gestoppt." },
    "energy-germany": { tag: "fakt", story: 15, text: "Der Day-ahead-Strompreis sank vom Tagesmittel 55,8 ct/kWh am 3.12. auf 18,1 ct/kWh am 10.12.; die Gasspeicher waren am 2.12. zu 51,4 % gefüllt." }
  },

  /* ─────────────── QUIZ (5 Fragen) ─────────────── */
  quiz: [
    {
      topic: "Wirtschaft", type: "Fakt", story: 4,
      q: "Auf welche Spanne hob die US-Notenbank Fed den Leitzins am 9.12.2026 an?",
      options: ["3,75 bis 4,00 %", "4,25 bis 4,50 %", "4,00 bis 4,25 %", "4,50 bis 4,75 %"],
      answer: 2,
      explain: "Die Fed erhöhte den Leitzins einstimmig um 0,25 Prozentpunkte von 3,75 bis 4,00 % auf 4,00 bis 4,25 %."
    },
    {
      topic: "Märkte", type: "Zusammenhang", story: 3,
      q: "Angenommen, die US-Inflation käme in den kommenden Monaten deutlich niedriger als erwartet heraus. Was wird laut der Logik der Berichte unter sonst gleichen Bedingungen wahrscheinlicher?",
      options: ["Höhere Renditen, ein stärkerer Dollar und Druck auf Gold", "Gold profitiert und der Dollar gibt tendenziell nach", "Die Fed erhöht die Zinsen schneller als bisher signalisiert", "Die Fed-Erwartung weiterer Erhöhungen steigt weiter"],
      answer: 1,
      explain: "Ein Bericht nennt als Logik: Heißere Inflationszahlen heben Renditen und Dollar und belasten Gold, weichere Zahlen helfen Gold und belasten den Dollar."
    },
    {
      topic: "Deutschland", type: "Fakt", story: 7,
      q: "Wie viele von 83 Stimmen erhielt Ulrich Siegmund im zweiten Wahlgang der Ministerpräsidentenwahl in Sachsen-Anhalt am 8.12.2026?",
      options: ["44", "41", "42", "39"],
      answer: 0,
      explain: "Siegmund erhielt im zweiten Wahlgang 44 Stimmen; nötig waren 42. Die AfD selbst hat 39 Sitze."
    },
    {
      topic: "Märkte", type: "Fakt", story: 1,
      q: "Wie veränderte sich der DAX laut dpa-AFX am Donnerstag, 10.12.2026, zum Handelsschluss?",
      options: ["Minus 0,4 %", "Plus 1,4 %", "Minus 2,8 %", "Minus 1,43 %"],
      answer: 3,
      explain: "Der DAX schloss 1,43 % tiefer bei 25.605,05 Punkten und damit wieder unter der 26.000-Punkte-Marke."
    },
    {
      topic: "Wirtschaft", type: "Zusammenhang", story: 6,
      q: "Angenommen, die EZB erhöht am 17.12. wie erwartet den Einlagensatz um 25 Basispunkte. Auf welchen Wert steigt er, wenn er zuvor bei 2,50 % lag?",
      options: ["2,25 %", "2,75 %", "3,00 %", "2,50 % bleibt unverändert"],
      answer: 1,
      explain: "25 Basispunkte entsprechen 0,25 Prozentpunkten; aus 2,50 % würden damit 2,75 %."
    }
  ]
};
