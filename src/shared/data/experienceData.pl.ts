import {
  experienceSummaries,
  experienceDetails,
  educationData,
  type ExperienceSummary,
  type ExperienceDetail,
  type Education,
} from "./experienceData";
const summaryCopy: Record<
  string,
  Pick<ExperienceSummary, "role" | "groups"> & { date?: string }
> = {
  "Stibo Systems": {
    date: "08/2022 – obecnie",
    role: "Senior Full-Stack Software Engineer · Projektowanie systemów",
    groups: [
      {
        heading: "Inżynieria wspomagana przez AI",
        bullets: [
          "Z pomocą ARTEX szukam dziur w naszych systemach testowych, a potem je łatam, zanim znajdzie je ktoś inny.",
          "Zajmuję się bezpieczeństwem na różnych poziomach, od routingu we frontendzie i ryzykownego wykonywania JavaScriptu na backendzie w Javie po certyfikaty w Azure i Keycloak.",
          "Koordynuję pracę agentów programistycznych. Tworzę dla nich umiejętności wielokrotnego użytku, reguły i instrukcje projektowe w plikach takich jak CLAUDE.md. Chcę, żeby kolejny człowiek (albo robot) wiedział, jak działają moje komponenty i dlaczego właśnie tak.",
        ],
      },
      {
        heading: "Fundamenty inżynierii oprogramowania",
        bullets: [
          "Tworzę i optymalizuję systemy wyszukiwania, korzystając z Javy, Elasticsearch i Reacta.",
          "Pomagam młodszym programistom i projektuję architekturę rozwiązań.",
          "Dbam o współpracę zespołów backendowych, DevOps i wdrożeniowych.",
        ],
      },
    ],
  },
  CERN: {
    role: "DevOps i projektowanie systemów",
    groups: [
      {
        bullets: [
          "Stworzyłem nową wersję CBNG, narzędzia do budowania projektów opartego na Gradle.",
          "Współtworzyłem Controls Artifact Service, usługę REST w Springu.",
          "Utrzymywałem starsze aplikacje i skrypty w Javie, Groovym, Kotlinie i Bashu.",
        ],
      },
    ],
  },
  "Holme Gruppen ASP": {
    role: "Full Stack Web Developer · Projektowanie systemów",
    groups: [
      {
        bullets: [
          "Utrzymywałem i rozwijałem starsze systemy w PHP 5.3.",
          "Automatyzowałem obsługę pożyczek i weryfikację w rejestrze RKI.",
          "Pisałem w PHP 7 własne wtyczki do WordPressa i PrestaShop.",
          "Projektowałem i tworzyłem strony internetowe.",
        ],
      },
    ],
  },
};
const detailCopy: Record<
  string,
  Pick<ExperienceDetail, "role" | "sections"> & { date?: string }
> = {
  "stibo-systems": {
    date: "08/2022 – obecnie",
    role: "Senior Full-Stack Software Engineer · Projektowanie systemów",
    sections: [
      {
        title: "Inżynieria wspomagana przez AI",
        content:
          "Z dużymi modelami językowymi pracuję od 2019 roku. Już pierwsze wersje ChatGPT zrobiły na mnie wrażenie. Ale kiedy zobaczyłem, co potrafię zrobić z Claude Mythos i nowszymi modelami Fable i Opus, szczęka mi opadła.\n\nW 2025 roku zauważyłem, że coraz rzadziej to pisanie kodu jest wąskim gardłem. Coraz więcej czasu poświęcałem architekturze, projektowaniu i testom. Agent napisze zapytanie do wyszukiwarki w kilka sekund. Tylko jak szybko to zapytanie zadziała u klienta, który ma miliony rekordów?\n\nPrzygotowuję projekty tak, żeby każdy w zespole mógł korzystać z Codex lub Claude Code. Przy tysiącach komponentów trudno zadbać o to, żeby instrukcje, umiejętności agentów i reguły wciąż się przydawały. Co powinno trafić do CLAUDE.md? Kto będzie to aktualizował? A co powinno być oczywiste po przeczytaniu kodu?\n\nRok 2026 był szalony. Dzięki mojemu świetnemu zespołowi udało nam się unowocześnić oprogramowanie i zautomatyzować sporo codziennej pracy.",
      },
      {
        title: "Cyberbezpieczeństwo — zakładam biały kapelusz",
        content:
          "Pod koniec 2026 roku większość czasu poświęcałem zabezpieczaniu komponentów, za które odpowiadam. Zanim jednak założyłem biały kapelusz, sam musiałem rozwiązać pewien problem z bezpieczeństwem. Oryginalne repozytorium ARTEX zniknęło i nie wiedziałem, którym nieoficjalnym kopiom mogę zaufać.\n\nUruchomiłem więc ARTEX w odizolowanym środowisku i sprawdziłem naszą aplikację na instancji testowej. Eksperymentowałem też z narzędziami takimi jak Hermes, żeby zobaczyć, co przeoczyłem. Chciałem znaleźć i załatać luki, zanim ktoś zdąży je wykorzystać.\n\nNiektórym problemom znacznie łatwiej zapobiec przy tablicy, niż rozwiązać je w działającym systemie. Dlatego już przy pierwszych szkicach lubię zapytać „Co tu może pójść nie tak?”.",
      },
      {
        title: "Fundamenty inżynierii oprogramowania",
        content:
          "Korzystam z Javy, Elasticsearch, Gradle i Reacta, żeby rozwijać naszą platformę do zarządzania danymi podstawowymi. Sporo czasu spędzam też w starszym kodzie, dbając o to, żeby kluczowe systemy działały bez przerwy.\n\nO wydajności wyszukiwania mógłbym opowiadać godzinami. Praca z ogromnymi zbiorami danych wciągnęła mnie w szczegóły działania JVM i zarządzania pamięcią. Zajmowałem się też wyzwaniami związanymi z wykorzystaniem AI do poprawy jakości danych.\n\nPomagam młodszym programistom, projektuję rozwiązania i dbam o to, żeby zespoły backendowe, DevOps i wdrożeniowe dobrze się rozumiały.",
      },
    ],
  },
  via: {
    role: "Instruktor programowania i dyżurny na uczelni",
    sections: [
      {
        title: "Instruktor programowania (09/2021 – 12/2021)",
        content:
          "Prowadząc zajęcia z Javy na część etatu, nauczyłem się od studentów tyle samo, ile oni ode mnie. Brak doświadczenia wcale nie oznacza, że ktoś nie ma racji. Świeże spojrzenie studentów nieraz mnie zaskakiwało i zmuszało do przemyślenia własnych pomysłów. Nawet jeśli lubię wychodzić poza schematy, wciąż mam się czego uczyć.\n\nDzięki tym zajęciom zobaczyłem, jak ważna w programowaniu jest komunikacja. Czasem dodatkowe pięć minut tłumaczenia albo spojrzenie z innej strony pozwala zaoszczędzić godziny błądzenia. Uwielbiałem podrzucać grupie zagadki logiczne i słuchać, jak różnie można do nich podejść. Zachęcałem do współpracy, otwartości i własnych projektów. Do dziś jestem dumny, że kilku studentów złapało bakcyla tworzenia gier.",
      },
      {
        title: "Dyżurny na uczelni (08/2021 – 09/2022)",
        content:
          "Podczas dyżurów w VIA University College pomagałem studentom i gościom uczelni. Nauczyło mnie to cierpliwości i wyczulenia na różnice kulturowe. Spotykając ludzi z różnych środowisk, przekonałem się, że te same różnice zdań mogą prowadzić do konfliktu albo do odkrywczych wniosków. Wiele zależy od tego, jak do nich podejdziemy. Szukanie wspólnego języka i docenianie różnic pomogło mi lepiej się komunikować i współpracować z innymi.",
      },
    ],
  },
  cern: {
    role: "Inżynier DevOps",
    sections: [
      {
        title: "Moja rola i najważniejsze projekty",
        content:
          "W zespole DevOps odpowiadałem za projektowanie, utrzymanie i wsparcie kilku systemów. Dwa z nich, CBNG i Controls Artifact Service, stały się codziennymi narzędziami całego departamentu wiązek w CERN.",
      },
      {
        title: "CBNGv4 (CommonBuild Next Generation)",
        content:
          "CBNG to dystrybucja Gradle z narzędziami dla programistów w CERN. Konfiguruje projekty zgodnie z konwencjami CERN i automatyzuje wdrożenia na wewnętrzne serwery za pomocą zadań Gradle. Dzięki wtyczkom programiści wybierają tylko to, czego potrzebują, więc projekty są lżejsze i łatwiejsze w utrzymaniu. W mojej wersji, opartej na Gradle 7, usprawniłem podział na moduły, wersjonowanie i pracę z dokumentacją. Dodałem też obsługę JFrog Artifactory i wewnętrznych systemów CERN.",
        bullets: [
          "Java",
          "Kotlin",
          "Groovy",
          "Własna dystrybucja Gradle i wtyczki",
          "Odczyt specyfikacji XML zgodnych z Mavenem",
          "Integracja z Jenkinsem i JFrog",
        ],
      },
      {
        title: "Controls Artifact Service",
        content:
          "CAS to narzędzie do wersjonowania w CERN. Zamiast podawać konkretną wersję zależności, można użyć aliasu takiego jak PRO, który wskazuje najstabilniejsze wydanie. CAS ustala właściwą wersję podczas budowania projektu w Gradle lub Mavenie, co ułatwia aktualizacje i ogranicza przestoje. Przy tysiącach zależności na aplikację liczyły się niezawodność i szybkość, więc do optymalizacji zapytań użyliśmy JPA Entity Graph. Przygotowaliśmy też w Angularze panel do zarządzania aliasami na żywo.",
        bullets: [
          "Java",
          "Usługa REST w Springu",
          "Uwierzytelnianie dwuskładnikowe z JWT",
          "Optymalizacja zapytań z JPA Entity Graph",
          "Angular",
        ],
      },
    ],
  },
  "holme-gruppen": {
    role: "Programista aplikacji internetowych",
    sections: [
      {
        title: "Moja rola",
        content:
          "Jak wielu programistów zaczynałem od stron internetowych. Pracowałem z najróżniejszymi systemami i CMS-ami. Chyba w żadnej innej pracy nie musiałem być aż tak wszechstronny.",
      },
      {
        title: "Technologie i platformy",
        content: "",
        bullets: [
          "PHP",
          "JavaScript & jQuery",
          "TypeScript",
          "HTML, SCSS, CSS",
          "Python, Java, .NET",
          "Wtyczki do WordPressa, OpenCart i PrestaShop",
        ],
      },
      {
        title: "Najważniejsze doświadczenia",
        content:
          "Holme Gruppen zajmuje się wszystkim, od sklepów internetowych po serwisy pośrednictwa finansowego i porównywarki produktów. Czasem miałem kilka godzin na nauczenie się nowego frameworka albo języka, żeby rozwiązać pilny problem.\n\nKażda z tych stron na siebie zarabiała. Każda przerwa w działaniu oznaczała straty. Pod taką presją nauczyłem się zachowywać zimną krew i rozwiązywać problemy krok po kroku.",
      },
    ],
  },
};
const educationCopy: Record<string, Pick<Education, "title" | "bullets">> = {
  "VIA Horsens": {
    title: "Inżynieria oprogramowania ICT",
    bullets: [
      "Architektura systemów",
      "Wytwarzanie oprogramowania w metodykach zwinnych",
      "Programowanie full stack",
    ],
  },
  "Erhvervsakademi Aarhus": {
    title: "Technika motoryzacyjna",
    bullets: [
      "Programowanie sterowników ECU",
      "Fizyka i matematyka",
      "Projektowanie silników",
    ],
  },
};
export const polishExperience = {
  experienceSummaries: experienceSummaries.map((entry) => ({
    ...entry,
    ...summaryCopy[entry.company],
  })),
  experienceDetails: experienceDetails.map((entry) => ({
    ...entry,
    ...detailCopy[entry.id],
  })),
  educationData: educationData.map((entry) => ({
    ...entry,
    ...educationCopy[entry.school],
  })),
};
