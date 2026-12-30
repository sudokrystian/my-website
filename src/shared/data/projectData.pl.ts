import projects, { type ProjectData } from "./projectData";
const copy: Record<
  number,
  Pick<ProjectData, "projectTitle" | "summary" | "projectDescription">
> = {
  "0": {
    projectTitle: "Gra Star Wars",
    summary:
      "Sieciowa strzelanka kosmiczna napisana od zera w JavaFX z użyciem gniazd i RMI.",
    projectDescription:
      "Napisałem tę strzelankę sieciową w Javie 8. Chciałem sprawdzić, jak JavaFX poradzi sobie z dynamiczną grafiką, do której przecież nikt go nie projektował. Ku mojemu zaskoczeniu wyszło całkiem nieźle! Własny silnik gry wykorzystuje gniazda i RMI do komunikacji między graczami. To prosta strzelanka 2D z podstawową fizyką zderzeń i sporą dawką nostalgii.",
  },
  "1": {
    projectTitle: "MovieToo",
    summary:
      "Katalog filmów z ocenami, komentarzami i statystykami, zbudowany w Angularze i wdrożony na Azure.",
    projectDescription:
      "Ten projekt na studia był świetnym pretekstem, żeby odświeżyć sobie Angulara. Filmy można przeglądać bez logowania, a po założeniu konta również oceniać i komentować. Dane o filmach pochodzą z zewnętrznej bazy, za to prywatne informacje użytkowników trzymamy osobno. Można zobaczyć, jak z czasem zmieniały się oceny filmu, i sprawdzić, którzy aktorzy i jakie filmy cieszą się największą popularnością. Do animacji i wyglądu strony wykorzystałem kilka popularnych bibliotek Angulara. Wdrożenie na Azure i testy aplikacji w Angularze zautomatyzowałem w ramach CI/CD.",
  },
  "2": {
    projectTitle: "Serwer API i baza danych filmów",
    summary:
      "API w Django pobiera dane o filmach i przechowuje konta, oceny oraz komentarze użytkowników.",
    projectDescription:
      "Usługa REST w Pythonie i Django pobiera informacje o filmach z zewnętrznego serwera. Konta, oceny i komentarze trafiają do prywatnej bazy danych. Do uwierzytelniania i autoryzacji wykorzystałem tokeny JWT. W Django dodawanie nowych endpointów i ustalanie uprawnień jest wyjątkowo proste. W tym projekcie brakowało mi trochę wydajności Springa czy .NET z Entity Framework, ale użytkownicy nie odczuwali różnicy, a kod łatwo było napisać i utrzymać. Całość wdrożyłem na Azure z pełnym CI/CD i testami w Pythonie.",
  },
  "3": {
    projectTitle: "Ta strona",
    summary:
      "Mój poligon doświadczalny do interaktywnych animacji, gier przeglądarkowych i eksperymentów z Reactem.",
    projectDescription:
      "Właśnie oglądasz jeden z moich prywatnych projektów! To aplikacja napisana w React i TypeScript, którą wdrażam na Firebase. Wcześniej korzystałem z Google Cloud i GitLab CI/CD. Przy tak małym projekcie Firebase jest znacznie tańszy. Każda chmura ma swoje sztuczki, więc co jakiś czas zmieniam platformę, żeby nie wypaść z obiegu. Konfiguracja CI/CD w Google Cloud wymagała ode mnie więcej pracy niż w AWS czy Azure. Jeśli ciekawi Cię, jak to wyglądało, zajrzyj do starych plików YAML w repozytorium. A skoro już tu jesteś, mam nadzieję, że udało Ci się pobawić asteroidami na stronie głównej!",
  },
  "4": {
    projectTitle: "System wbudowany do obsługi czujników",
    summary:
      "Arduino z FreeRTOS mierzy temperaturę, stężenie CO₂ i wilgotność, a wyniki przesyła przez LoRa.",
    projectDescription:
      "Napisałem w C oprogramowanie wykorzystujące jądro FreeRTOS. Po podłączeniu odpowiednich czujników do Arduino można na bieżąco mierzyć temperaturę, stężenie CO₂ i wilgotność. Wyniki trafiają przez sieć LoRa do odbiornika, skąd mogą je pobierać zewnętrzne usługi, na przykład aplikacja w Springu.",
  },
  "5": {
    projectTitle: "Warstwa danych aplikacji do pracy w Scrumie",
    summary: "Warstwa dostępu do danych oparta na Javie, Springu i JPA.",
    projectDescription:
      "To już dość stary projekt (trzy lata w programowaniu to przecież wieczność). Warstwę danych napisałem w Javie z użyciem Springa i JPA. Spring to mój ulubiony framework do tworzenia usług REST. Łatwo go dostosować do swoich potrzeb, a jeśli trzymamy się dobrej architektury, utrzymanie kodu jest czystą przyjemnością. Choć kilka rzeczy zdążyło się zestarzeć, dzięki przejrzystej strukturze mógłbym w każdej chwili wrócić i coś poprawić. JPA bardzo ułatwiło mi tu pracę.",
  },
  "6": {
    projectTitle: "Klient aplikacji do pracy w Scrumie",
    summary:
      "Aplikacja internetowa, w której zespoły tworzą zadania i przypisują role.",
    projectDescription:
      "Dawno, dawno temu, w odległej galaktyce, do budowania interaktywnych stron w technologiach Microsoftu używaliśmy .NET 3 i Razora. To był jeden z moich pierwszych większych projektów. Razorowi daleko do Blazora, ale z pomocą JavaScriptu udało się stworzyć całkiem przyjemną aplikację do organizacji pracy w Scrumie. Można w niej tworzyć zadania, przypisywać role i wiele więcej. Dzisiaj wybrałbym inne narzędzia, ale z sentymentem wspominam czasy, kiedy moja przygoda z programowaniem nabierała tempa.",
  },
  "7": {
    projectTitle: "Logika biznesowa aplikacji do pracy w Scrumie",
    summary:
      "Usługa REST w Springu obsługuje reguły biznesowe, obliczenia i weryfikację danych.",
    projectDescription:
      "„Czy mógłbyś stworzyć usługę REST, która…” TAK, ODPOWIEDZIĄ JEST SPRING. Szczerze mówiąc, wydzielanie tej części systemu było trochę na wyrost, ale klientowi zależało na jak największej elastyczności. No i mamy warstwę biznesową! Schemat architektury znajdziesz w README na GitHubie. Aplikacja obsługuje reguły biznesowe, wykonuje obliczenia i porządkuje dane przed przekazaniem ich do warstwy danych.",
  },
  "8": {
    projectTitle: "Gra 2D w Unity",
    summary:
      "Platformówka, w której mała żaba mierzy się z przeciwnikami sterowanymi przez AI mojego autorstwa.",
    projectDescription:
      "Programowanie to moja praca, ale i hobby. A co daje więcej frajdy niż tworzenie gier? W wolnym czasie zbudowałem platformówkę 2D z własną sztuczną inteligencją przeciwników i kilkoma innymi niespodziankami. Jeśli jeszcze nie było okazji w nią zagrać, zajrzyj do zakładki Gry!",
  },
};
export const polishProjects = projects.map((project) => ({
  ...project,
  ...copy[project.id],
}));
