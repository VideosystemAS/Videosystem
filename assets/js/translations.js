(function(){
    const languageMeta = {
        en: {label: 'EN', flag: '🇬🇧'},
        no: {label: 'NO', flag: '🇳🇴'},
        nl: {label: 'NL', flag: '🇳🇱'},
        kor: {label: 'KOR', flag: '🇰🇷'}
    };

    const common = {
        en: {
            nav: ['Home', 'About', 'Suppliers', 'References', 'Sustainability', 'Contact us'],
            footerLinks: ['Home', 'About us', 'Suppliers', 'References', 'Sustainability', 'Privacy Policy'],
            footerTitle: 'VideoSystem',
            footerContactHeading: 'Contact us',
            footerAddressLabel: 'Address',
            footerPhone: 'Phone (+47) 32 22 67 20',
            footerAccreditations: 'Our Accreditations'
        },
        no: {
            nav: ['Hjem', 'Om oss', 'Leverandorer', 'Referanser', 'Barekraf', 'Kontakt oss'],
            footerLinks: ['Hjem', 'Om oss', 'Leverandorer', 'Referanser', 'Barekraf', 'Personvern'],
            footerTitle: 'VideoSystem',
            footerContactHeading: 'Kontakt oss',
            footerAddressLabel: 'Adresse',
            footerPhone: 'Tlf. (+47) 32 22 67 20',
            footerAccreditations: 'Vare akkrediteringer'
        },
        nl: {
            nav: ['Home', 'Over ons', 'Leveranciers', 'Referenties', 'Duurzaamheid', 'Contact'],
            footerLinks: ['Home', 'Over ons', 'Leveranciers', 'Referenties', 'Duurzaamheid', 'Privacybeleid'],
            footerTitle: 'VideoSystem',
            footerContactHeading: 'Contact',
            footerAddressLabel: 'Adres',
            footerPhone: 'Tel. (+47) 32 22 67 20',
            footerAccreditations: 'Onze accreditaties'
        },
        kor: {
            nav: ['Home', 'About', 'Suppliers', 'References', 'Sustainability', 'Contact'],
            footerLinks: ['Home', 'About us', 'Suppliers', 'References', 'Sustainability', 'Privacy Policy'],
            footerTitle: 'VideoSystem',
            footerContactHeading: 'Contact us',
            footerAddressLabel: 'Address',
            footerPhone: 'Tel. (+47) 32 22 67 20',
            footerAccreditations: 'Our Accreditations'
        }
    };

    const pageTranslations = {
        'home.html': {
            en: {
                title: 'VideoSystem AS',
                hero: 'Leading provider of professional videosolutions for maritime, offshore and defense sectors',
                cta: 'Explore our solutions',
                teamTitle: 'Our Team',
                names: ['Alice Example', 'Bob Example', 'Clara Example'],
                roles: ['Chief Executive Officer', 'Head of Engineering', 'Head of Design'],
                bios: [
                    'Alice drives product vision and strategy. Add a short bio here.',
                    'Bob leads the engineering team building scalable streaming infrastructure.',
                    'Clara shapes product UX and brand identity. Replace with real staff info.'
                ]
            },
            no: {
                title: 'VideoSystem AS',
                hero: 'Ledende leverandor av profesjonelle videolosninger for maritim, offshore og forsvarssektoren',
                cta: 'Utforsk vare losninger',
                teamTitle: 'Vart team',
                names: ['Alice Example', 'Bob Example', 'Clara Example'],
                roles: ['Daglig leder', 'Leder for engineering', 'Designleder'],
                bios: [
                    'Alice driver produktvisjon og strategi. Legg inn en kort bio her.',
                    'Bob leder engineeringteamet som bygger skalerbar streaminginfrastruktur.',
                    'Clara former brukeropplevelse og visuell identitet. Erstatt med reell informasjon.'
                ]
            },
            nl: {
                title: 'VideoSystem AS',
                hero: 'Toonaangevende leverancier van professionele video-oplossingen voor maritieme, offshore- en defensiesectoren',
                cta: 'Ontdek onze oplossingen',
                teamTitle: 'Ons team',
                names: ['Alice Example', 'Bob Example', 'Clara Example'],
                roles: ['Chief Executive Officer', 'Hoofd Engineering', 'Hoofd Design'],
                bios: [
                    'Alice bepaalt de productvisie en strategie. Voeg hier een korte bio toe.',
                    'Bob leidt het engineeringteam dat schaalbare streaminginfrastructuur bouwt.',
                    'Clara vormt de UX en merkidentiteit. Vervang dit door echte teaminformatie.'
                ]
            },
            kor: {
                title: 'VideoSystem AS',
                hero: '해양, 오프쇼어 및 방위 산업을 위한 전문 비디오 솔루션의 선도 공급업체',
                cta: '솔루션 보기',
                teamTitle: 'Our Team',
                names: ['Alice Example', 'Bob Example', 'Clara Example'],
                roles: ['Chief Executive Officer', 'Head of Engineering', 'Head of Design'],
                bios: [
                    'Alice drives product vision and strategy. Add a short bio here.',
                    'Bob leads the engineering team building scalable streaming infrastructure.',
                    'Clara shapes product UX and brand identity. Replace with real staff info.'
                ]
            }
        },
        'about.html': {
            en: {
                title: 'About - Videosystem AS',
                heading: 'Leading provider of professional visualization solutions since 1976',
                paragraphs: [
                    "VideoSystem A/S is a fully owned Norwegian company headquartered in Norway. Committed to being Norway's leading provider of electronic visualization solutions, VideoSystem A/S specializes in large display systems and information technology.",
                    'We consistently stay at the forefront of technological advancements in our field, ensuring we are well-equipped to provide optimal support and services to our customers. Additionally, we place significant value on remaining well-informed about complementary products, enabling us to offer expert guidance on practical solutions that may extend beyond our own portfolio.',
                    'Our dedicated technical team manages all service operations related to the products supplied by VideoSystem A/S. This is made possible through comprehensive training with our suppliers, ensuring our team is highly qualified and possesses extensive experience in product installation, troubleshooting, warranty services, repairs, and ongoing maintenance.',
                    'We proudly represent a select group of international companies, each recognized for their expertise in information technology and display technologies. Our partnerships enable us to deliver comprehensive solutions that meet the diverse needs of our clients.',
                    'With over 50 years of experience, VideoSystem A/S has successfully delivered major projects to a diverse range of clients, including government agencies and large-scale corporations. Our portfolio includes high-profile installations such as graphic control walls for Equinor, the National Hospital (Rikshospitalet), Statens Vegvesen, the Armed Forces, the Parliament (Stortinget), Operasjonssentralen - Oslo Police, and many other critical control room setups for process monitoring, both offshore and onshore.'
                ]
            },
            no: {
                title: 'Om oss - Videosystem AS',
                heading: 'Ledende leverandor av profesjonelle visualiseringslosninger siden 1976',
                paragraphs: [
                    'VideoSystem A/S er et heleid norsk selskap med hovedkontor i Norge. Med et klart mal om a vaere Norges ledende leverandor av elektroniske visualiseringslosninger spesialiserer VideoSystem A/S seg pa store displaysystemer og informasjonsteknologi.',
                    'Vi ligger kontinuerlig i forkant av den teknologiske utviklingen i vart fagfelt, slik at vi er godt rustet til a gi optimal support og tjenester til vare kunder. I tillegg legger vi stor vekt pa a vaere oppdatert pa komplementaere produkter, slik at vi kan gi kvalifiserte rad om praktiske losninger utover egen portefolje.',
                    'Vart dedikerte tekniske team handterer alle serviceoperasjoner knyttet til produktene levert av VideoSystem A/S. Dette muliggjores gjennom omfattende opplaering hos vare leverandorer, slik at teamet har hoy kompetanse og bred erfaring innen installasjon, feilsoking, garantiarbeid, reparasjoner og vedlikehold.',
                    'Vi representerer stolt et utvalgt sett internasjonale selskaper, alle anerkjent for sin ekspertise innen informasjonsteknologi og displayteknologi. Disse partnerskapene gjor oss i stand til a levere helhetlige losninger som dekker ulike kundebehov.',
                    'Med over 50 ars erfaring har VideoSystem A/S levert store prosjekter til et bredt spekter av kunder, inkludert offentlige etater og store selskaper. Portefoljen var inkluderer profilerte installasjoner som grafiske kontrollvegger for Equinor, Rikshospitalet, Statens Vegvesen, Forsvaret, Stortinget, Operasjonssentralen i Oslo politiet og mange andre kritiske kontrollrom for prosessovervakning baade offshore og onshore.'
                ]
            },
            nl: {
                title: 'Over ons - Videosystem AS',
                heading: 'Toonaangevende leverancier van professionele visualisatieoplossingen sinds 1976',
                paragraphs: [
                    'VideoSystem A/S is een volledig Noors bedrijf met hoofdkantoor in Noorwegen. Als toonaangevende leverancier van elektronische visualisatieoplossingen in Noorwegen is VideoSystem A/S gespecialiseerd in grote displaysystemen en informatietechnologie.',
                    'Wij blijven voortdurend vooroplopen in de technologische ontwikkelingen binnen ons vakgebied, zodat wij onze klanten optimale ondersteuning en dienstverlening kunnen bieden. Daarnaast hechten wij veel waarde aan kennis van aanvullende producten, zodat wij ook buiten onze eigen portefeuille praktisch advies kunnen geven.',
                    'Ons toegewijde technische team beheert alle serviceactiviteiten voor de producten die door VideoSystem A/S worden geleverd. Dit is mogelijk dankzij uitgebreide training bij onze leveranciers, waardoor ons team beschikt over ruime ervaring op het gebied van installatie, troubleshooting, garantie, reparatie en onderhoud.',
                    'Wij vertegenwoordigen met trots een selecte groep internationale bedrijven die bekendstaan om hun expertise in informatietechnologie en displaytechnologie. Dankzij deze samenwerkingen kunnen wij complete oplossingen leveren voor uiteenlopende klantbehoeften.',
                    'Met meer dan 50 jaar ervaring heeft VideoSystem A/S grote projecten geleverd aan een breed scala aan klanten, waaronder overheidsinstanties en grote ondernemingen. Onze referenties omvatten onder meer grafische controlewanden voor Equinor, het Nationaal Ziekenhuis, Statens Vegvesen, de krijgsmacht, het parlement en diverse andere kritieke controlekamers.'
                ]
            },
            kor: {
                title: 'About - Videosystem AS',
                heading: '1976년부터 전문 시각화 솔루션을 제공해 온 선도 기업',
                paragraphs: [
                    'VideoSystem A/S is a fully owned Norwegian company headquartered in Norway. Committed to being Norway\'s leading provider of electronic visualization solutions, VideoSystem A/S specializes in large display systems and information technology.',
                    'We consistently stay at the forefront of technological advancements in our field, ensuring we are well-equipped to provide optimal support and services to our customers. Additionally, we place significant value on remaining well-informed about complementary products, enabling us to offer expert guidance on practical solutions that may extend beyond our own portfolio.',
                    'Our dedicated technical team manages all service operations related to the products supplied by VideoSystem A/S. This is made possible through comprehensive training with our suppliers, ensuring our team is highly qualified and possesses extensive experience in product installation, troubleshooting, warranty services, repairs, and ongoing maintenance.',
                    'We proudly represent a select group of international companies, each recognized for their expertise in information technology and display technologies. Our partnerships enable us to deliver comprehensive solutions that meet the diverse needs of our clients.',
                    'With over 50 years of experience, VideoSystem A/S has successfully delivered major projects to a diverse range of clients, including government agencies and large-scale corporations.'
                ]
            }
        },
        'contact.html': {
            en: {
                title: 'Contact us - Videosystem AS',
                heading: 'Contact us',
                roles: ['Chief Executive Officer', 'Office Administrator', 'Key Account Manager', 'Project Manager'],
                extras: ['', '', 'Barco systems', '']
            },
            no: {
                title: 'Kontakt oss - Videosystem AS',
                heading: 'Kontakt oss',
                roles: ['Daglig leder', 'Kontoradministrator', 'Key Account Manager', 'Prosjektleder'],
                extras: ['', '', 'Barco-systemer', '']
            },
            nl: {
                title: 'Contact - Videosystem AS',
                heading: 'Contact',
                roles: ['Chief Executive Officer', 'Office Administrator', 'Key Account Manager', 'Project Manager'],
                extras: ['', '', 'Barco-systemen', '']
            },
            kor: {
                title: 'Contact us - Videosystem AS',
                heading: 'Contact us',
                roles: ['Chief Executive Officer', 'Office Administrator', 'Key Account Manager', 'Project Manager'],
                extras: ['', '', 'Barco systems', '']
            }
        },
        'suppliers.html': {
            en: { title: 'Suppliers - Videosystem AS' },
            no: {
                title: 'Leverandorer - Videosystem AS',
                descriptions: [
                    'Barco er en global leder innen profesjonelle visualiseringslosninger og leverer innovative displayteknologier og samarbeidslosninger for ulike bransjer. Produktportefoljen omfatter toppmoderne visualiseringssystemer for kontrollrom, moterom og profesjonelle miljoer med hoy visuell ytelse og driftssikkerhet.',
                    'Aesys spesialiserer seg pa innovative displaysystemer og dynamiske meldingslosninger. Selskapet leverer palitelige og godt synlige informasjonssystemer til transport, industri og urban infrastruktur som styrker kommunikasjon og sikkerhet.',
                    'Data Modul er en av Europas ledende spesialister pa industrielle displaylosninger. Med flere tiars erfaring innen maritime og forsvarsrelaterte losninger leverer de robust og palitelig teknologi for krevende operative behov.',
                    'LG er en global leder innen digital displayteknologi og tilbyr et bredt utvalg profesjonelle losninger. Produktene kombinerer innovasjon, driftssikkerhet og energieffektivitet.',
                    'Concept Kiosk leverer innovative selvbetjeningslosninger designet for holdbarhet og driftssikkerhet bade innendors og utendors. Produktene har avansert beskyttelse mot vaer og hverk.'
                ]
            },
            nl: { title: 'Leveranciers - Videosystem AS' },
            kor: { title: 'Suppliers - Videosystem AS' }
        },
        'sustainability.html': {
            en: { title: 'Sustainability - Videosystem AS' },
            no: {
                title: 'Barekraf - Videosystem AS',
                heading: 'Vart barekraftsarbeid',
                intro: 'Vart engasjement for barekraftige praksiser og miljomessig ansvar.',
                secondHeading: 'Var tilnaerming til barekraft',
                buttons: ['Les mer', 'Les mer', 'Les mer']
            },
            nl: {
                title: 'Duurzaamheid - Videosystem AS',
                heading: 'Onze duurzaamheidsaanpak',
                intro: 'Onze toewijding aan duurzame praktijken en milieubewust handelen.',
                secondHeading: 'Onze benadering van duurzaamheid',
                buttons: ['Meer info', 'Meer info', 'Meer info']
            },
            kor: {
                title: 'Sustainability - Videosystem AS',
                heading: 'Sustainability Commitment',
                intro: 'Our dedication to sustainable practices and environmental responsibility.',
                secondHeading: 'Our Sustainability Approach',
                buttons: ['Learn more', 'Learn more', 'Learn more']
            }
        },
        'references.html': {
            en: { title: 'References - Videosystem AS' },
            no: {
                title: 'Referanser - Videosystem AS',
                heading: 'Over 50 ars erfaring med levering av kontrollrom og visualiseringslosninger',
                sections: ['Oil & Gas', 'Transportation', 'Emergency & Security', 'Infrastructure & Energy'],
                note: 'For en komplett liste over vare referanser, vennligst bruk vart ',
                noteLink: 'kontakt skjema'
            },
            nl: {
                title: 'Referenties - Videosystem AS',
                heading: 'Meer dan 50 jaar ervaring met controlekamers en visualisatieoplossingen',
                sections: ['Oil & Gas', 'Transportation', 'Emergency & Security', 'Infrastructure & Energy'],
                note: 'Voor een volledige lijst van onze referenties, gebruik alstublieft ons ',
                noteLink: 'contactformulier'
            },
            kor: {
                title: 'References - Videosystem AS',
                heading: '50년 이상 축적된 제어실 및 시각화 솔루션 제공 경험',
                sections: ['Oil & Gas', 'Transportation', 'Emergency & Security', 'Infrastructure & Energy'],
                note: 'For a complete list of our References, please use our ',
                noteLink: 'Contact form'
            }
        }
    };

    function getPageName() {
        const path = window.location.pathname.split('/').pop();
        return path || 'home.html';
    }

    function setText(el, text) {
        if (el && typeof text === 'string') el.textContent = text;
    }

    function applyCommon(lang) {
        const data = common[lang] || common.en;
        document.querySelectorAll('.nav-links a').forEach((a, i) => {
            if (data.nav[i]) a.textContent = data.nav[i];
        });
        document.querySelectorAll('.footer-links a').forEach((a, i) => {
            if (data.footerLinks[i]) a.textContent = data.footerLinks[i];
        });
        setText(document.querySelector('.footer-title'), data.footerTitle);
        const footerContact = document.querySelector('.footer-contact');
        if (footerContact) {
            const heading = footerContact.querySelector('a');
            const paragraphs = footerContact.querySelectorAll('p');
            setText(heading, data.footerContactHeading);
            if (paragraphs[0]) paragraphs[0].textContent = data.footerAddressLabel;
            if (paragraphs[3]) paragraphs[3].textContent = data.footerPhone;
        }
        setText(document.querySelector('.footer-accreditations'), data.footerAccreditations);
    }

    function applyHome(lang) {
        const data = pageTranslations['home.html'][lang] || pageTranslations['home.html'].en;
        document.title = data.title;
        setText(document.querySelector('#hero .about-text'), data.hero);
        setText(document.querySelector('.hero-cta'), data.cta);
        setText(document.querySelector('#team h2'), data.teamTitle);
        document.querySelectorAll('.staff-name').forEach((el, i) => setText(el, data.names[i] || ''));
        document.querySelectorAll('.staff-role').forEach((el, i) => setText(el, data.roles[i] || ''));
        document.querySelectorAll('.staff-bio').forEach((el, i) => setText(el, data.bios[i] || ''));
    }

    function applyAbout(lang) {
        const data = pageTranslations['about.html'][lang] || pageTranslations['about.html'].en;
        document.title = data.title;
        setText(document.querySelector('.lead-heading'), data.heading);
        document.querySelectorAll('.highlight-box .about-text').forEach((el, i) => setText(el, data.paragraphs[i] || ''));
    }

    function applyContact(lang) {
        const data = pageTranslations['contact.html'][lang] || pageTranslations['contact.html'].en;
        document.title = data.title;
        setText(document.querySelector('.lead-heading'), data.heading);
        document.querySelectorAll('.contact-card .role-accent').forEach((el, i) => setText(el, data.roles[i] || ''));
        const cards = document.querySelectorAll('.contact-card');
        cards.forEach((card, i) => {
            const ps = card.querySelectorAll('p');
            if (data.extras[i]) {
                const extraIndex = i === 2 ? 1 : -1;
                if (extraIndex >= 0 && ps[extraIndex]) ps[extraIndex].textContent = data.extras[i];
            }
        });
    }

    function applySuppliers(lang) {
        const base = pageTranslations['suppliers.html'];
        const data = base[lang] || base.en;
        document.title = data.title;
        if (data.descriptions) {
            document.querySelectorAll('.supplier-description').forEach((el, i) => setText(el, data.descriptions[i] || ''));
        }
    }

    function applySustainability(lang) {
        const base = pageTranslations['sustainability.html'];
        const data = base[lang] || base.en;
        document.title = data.title;
        if (data.heading) setText(document.querySelector('.about-hero .lead-heading'), data.heading);
        if (data.intro) setText(document.querySelector('.about-hero .about-text'), data.intro);
        const noBorderHeading = document.querySelector('.no-border .lead-heading');
        if (data.secondHeading && noBorderHeading) noBorderHeading.textContent = data.secondHeading;
        if (data.buttons) {
            document.querySelectorAll('.learn-more-btn').forEach((el, i) => setText(el, data.buttons[i] || data.buttons[0]));
        }
    }

    function applyReferences(lang) {
        const base = pageTranslations['references.html'];
        const data = base[lang] || base.en;
        document.title = data.title;
        if (data.heading) setText(document.querySelector('.hero h1'), data.heading);
        if (data.sections) {
            const subtitles = document.querySelectorAll('.hero-subtitle, .references-section-title');
            subtitles.forEach((el, i) => setText(el, data.sections[i] || ''));
        }
        const note = document.querySelector('.references-note');
        if (note && data.note) {
            const link = note.querySelector('a');
            note.innerHTML = '';
            note.append(document.createTextNode(data.note));
            if (link) {
                link.textContent = data.noteLink;
                note.append(link);
            }
        }
    }

    function updateLanguageButton(lang) {
        const meta = languageMeta[lang] || languageMeta.en;
        document.querySelectorAll('.lang-switcher').forEach((switcher) => {
            const flag = switcher.querySelector('.lang-flag');
            const label = switcher.querySelector('.lang-button span:last-child');
            if (flag) flag.textContent = meta.flag;
            if (label) label.textContent = meta.label;
        });
    }

    function applyLanguage(lang) {
        applyCommon(lang);
        const page = getPageName();
        if (page === 'home.html') applyHome(lang);
        if (page === 'about.html') applyAbout(lang);
        if (page === 'contact.html') applyContact(lang);
        if (page === 'suppliers.html') applySuppliers(lang);
        if (page === 'sustainability.html') applySustainability(lang);
        if (page === 'references.html') applyReferences(lang);
        updateLanguageButton(lang);
        document.documentElement.lang = lang === 'kor' ? 'ko' : lang;
        localStorage.setItem('videosystem_language', lang);
    }

    function initLanguageMenu() {
        document.querySelectorAll('.lang-menu a').forEach((link) => {
            const code = (link.textContent || '').trim().toLowerCase();
            link.dataset.lang = code === 'kor' ? 'kor' : code;
            link.addEventListener('click', function(e){
                e.preventDefault();
                applyLanguage(link.dataset.lang);
            });
        });
    }

    document.addEventListener('DOMContentLoaded', function(){
        initLanguageMenu();
        const saved = localStorage.getItem('videosystem_language') || 'en';
        applyLanguage(saved);
    });
})();
