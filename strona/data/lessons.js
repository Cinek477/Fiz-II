/* Kurs: cele, [prawo, wzór, zastosowanie], zadania, pułapki i pytania do powtórki. */
const LESSONS = [
  {
    "id": "strumien",
    "title": "Strumień pola",
    "lead": "Zacznij tutaj. Strumień mówi, jaka część pola przechodzi przez wybraną powierzchnię, a nie jak silne jest pole w jednym punkcie.",
    "goals": [
      "Odróżnisz pole od strumienia i poprawnie wybierzesz kąt.",
      "Przewidzisz znak strumienia i rozpoznasz, kiedy może się zmieniać."
    ],
    "laws": [
      [
        "Strumień przez płaską powierzchnię",
        "Φ = F·S·cos θ",
        "Jednorodne pole F na płaskiej powierzchni S. θ to kąt między polem a normalną do powierzchni (wektorem prostopadłym), nie między polem a płaszczyzną. Dla B: Φ_B w Wb = T·m²; dla E: Φ_E w N·m²/C."
      ],
      [
        "Pole niejednorodne albo zakrzywiona powierzchnia",
        "Φ = ∫ F⃗ · dS⃗",
        "Rozbij powierzchnię na małe fragmenty. Dla każdego bierzesz składową pola wzdłuż jego normalnej i mnożysz przez pole fragmentu."
      ],
      [
        "Powierzchnia zamknięta",
        "Φ = ∯ F⃗ · dS⃗",
        "Normalna jest skierowana na zewnątrz. Pole wychodzące wnosi wkład dodatni, wchodzące — ujemny. Strumień netto jest sumą, nie sumą modułów."
      ],
      [
        "Co naprawdę może zmienić strumień?",
        "Φ_B(t) = B(t)·S(t)·cos θ(t)",
        "Pole może się wzmacniać, pętla zmieniać powierzchnię lub obracać. Przesunięcie sztywnej pętli bez obrotu w jednorodnym stałym polu nie zmienia strumienia."
      ]
    ],
    "examples": [
      [
        "Kąt z płaszczyzną, nie z normalną",
        "Pole 0,40 T tworzy kąt 30° z płaszczyzną pętli o powierzchni 0,050 m². Ile wynosi strumień, jeśli pole ma rzut zgodny z normalną?",
        [
          "Z normalną pole tworzy 90° − 30° = 60°, więc cos θ = 0,5.",
          "Φ_B = 0,40 · 0,050 · 0,5 Wb = 0,010 Wb. Odwrócenie normalnej dałoby −0,010 Wb."
        ]
      ],
      [
        "Strumień przez kostkę",
        "Jednorodne pole 3 N/C jest prostopadłe do dwóch przeciwległych ścian kostki o boku 2 m. Jaki jest strumień netto?",
        [
          "Na ścianie wyjściowej Φ_E = +3·4 = +12 N·m²/C; na wejściowej −12 N·m²/C.",
          "Przez cztery boczne ściany wkłady są zerowe; netto 0 mimo niezerowego pola."
        ]
      ]
    ],
    "traps": [
      "Gdy pole leży w płaszczyźnie, strumień jest zerowy. Gdy pole jest prostopadłe do płaszczyzny, moduł strumienia jest największy.",
      "Zmiana znaku po umownym odwróceniu normalnej to zmiana opisu, nie fizyczna zmiana pola."
    ],
    "recall": [
      [
        "Czy Φ_B = 0 oznacza B = 0?",
        "Nie. Pole może być styczne, a na powierzchni z różnych miejsc mogą też znosić się wkłady."
      ],
      [
        "Pole jest zgodne z normalną. Co zmienia obrócenie pętli o 90°?",
        "Normalna staje się prostopadła do pola. Strumień spada z BS do zera."
      ],
      [
        "Co jest potrzebne, aby liczyć strumień z prostego iloczynu B·S·cos θ?",
        "Płaska powierzchnia i jednorodne pole na całej powierzchni."
      ]
    ]
  },
  {
    "id": "indukcja",
    "title": "Indukcja i magnetyzm",
    "lead": "Jedno pytanie na start: czy prąd wytwarza pole, czy zmienne pole wytwarza SEM? Pierwsze prowadzi do Ampère’a, drugie do Faradaya.",
    "goals": [
      "Rozdzielisz pole B, strumień Φ_B, SEM i indukcyjność L.",
      "Ustalisz znak i zwrot indukcji, policzysz pole przewodu i siłę Lorentza."
    ],
    "laws": [
      [
        "Prawo Faradaya i reguła Lenza",
        "ε = −dΨ/dt,   Ψ = NΦ_B",
        "Gdy wszystkie N zwojów obejmują ten sam strumień, Ψ to strumień skojarzony. Minus: indukowany prąd w zamkniętej pętli przeciwdziała zmianie strumienia. SEM w woltach może wystąpić także w obwodzie otwartym, bez stałej drogi dla prądu."
      ],
      [
        "Samoindukcja i energia cewki",
        "Ψ = LI,   ε_s = −L·dI/dt,   W_L = LI²/2",
        "Dla liniowej cewki o stałym L. Jednostka L to henr: 1 H = 1 V·s/A. Znak SEM samoindukcji i pasywny spadek u_L = L·dI/dt opisują inne zwroty, nie sprzeczne wyniki."
      ],
      [
        "Prawo Ampère’a (magnetostatyka)",
        "∮ B⃗ · dℓ⃗ = μ₀I_obj",
        "Liczy się podpisana suma prądów przebijających powierzchnię rozpiętą na konturze. Długi prosty przewód: dzięki symetrii dostajesz B·2πr = μ₀I, czyli B = μ₀I/(2πr). Kciuk prawej dłoni wzdłuż prądu, palce pokazują obieg B."
      ],
      [
        "Długi solenoid i wzór Biota–Savarta",
        "B ≈ μ₀nI,   L ≈ μ₀N²S/ℓ (długa cewka bez rdzenia)",
        "n = N/ℓ. Pole wewnątrz daleko od końców jest prawie jednorodne. Bez odpowiedniej symetrii prawo Ampère’a nadal jest prawdziwe, ale B zwykle nie da się wyciągnąć przed całkę; do wkładów elementów przewodu używa się prawa Biota–Savarta: dB⃗ = (μ₀I/(4π))·(dℓ⃗ × r̂)/r²."
      ],
      [
        "Siła Lorentza i siła na przewód",
        "F⃗ = q(E⃗ + v⃗ × B⃗),   F_B = |q|vB·sin α",
        "α to kąt między v i B. Pole magnetyczne nie wykonuje pracy nad ładunkiem; zmienia kierunek v, nie szybkość. Dla elektronu odwróć zwrot z prawej dłoni. Prosty odcinek przewodu: F⃗ = I·ℓ⃗ × B⃗. Dla N nośników |I|ℓ = N|q|v_d, więc podzielenie siły odcinka przez N daje moduł magnetycznej siły na nośnik."
      ],
      [
        "Dwa równoległe przewody",
        "F/ℓ = μ₀I₁I₂/(2πd)",
        "Wstaw B pierwszego przewodu w siłę działającą na drugi. Dla długich równoległych przewodów w próżni i dodatnich wartości prądów: prądy zgodne przyciągają się, przeciwne odpychają."
      ],
      [
        "Ampère–Maxwell, gdy pole E się zmienia",
        "∮ B⃗ · dℓ⃗ = μ₀I_obj + μ₀ε₀·dΦ_E/dt",
        "Prąd przewodzenia to nie jedyne źródło cyrkulacji B. Między okładkami ładującego się kondensatora nie ma prądu przewodzenia, ale zmienia się strumień E. Drugi składnik pozwala uzyskać ten sam wynik dla różnych powierzchni rozpiętych na tym samym konturze."
      ]
    ],
    "examples": [
      [
        "Policz SEM i ustal zwrot",
        "Pole w głąb kartki rośnie od 0,10 do 0,30 T w 0,20 s. Pętla ma 50 zwojów po 20 cm². Jaki jest moduł SEM i zwrot prądu?",
        [
          "20 cm² = 20·10⁻⁴ m². Pole jest prostopadłe do pętli, więc |ε| = 50·0,002·0,20/0,20 = 0,10 V.",
          "Pole indukowane ma być na zewnątrz kartki, aby przeciwdziałać wzrostowi pola do wewnątrz. Stąd prąd przeciwny do wskazówek zegara."
        ]
      ],
      [
        "Przewód i drugi przewód",
        "Pierwszy przewód przewodzi 10 A. Drugi, oddalony o 5 cm, 5 A w przeciwnym kierunku. Oblicz B pierwszego w miejscu drugiego i F/ℓ.",
        [
          "Z B = μ₀I/(2πr) i μ₀ ≈ 4π·10⁻⁷ T·m/A: B ≈ 4,0·10⁻⁵ T.",
          "F/ℓ = I₂B = 2,0·10⁻⁴ N/m. Przewody się odpychają."
        ]
      ]
    ],
    "traps": [
      "W Faradayu liczy się zmiana strumienia, nie sam strumień. W Lenzu przeciwdziałasz zmianie: gdy pole zewnętrzne maleje, pole indukowane może mieć ten sam zwrot.",
      "B to indukcja magnetyczna [T], a L to indukcyjność [H]. Nazwy podobne, wielkości różne."
    ],
    "examAnswers": [
      [
        "1. Podaj prawo Ampère’a.",
        "∮ B⃗ · dℓ⃗ = μ₀I_obj",
        [
          "W magnetostatyce w próżni cyrkulacja pola B po zamkniętym konturze jest równa μ₀ razy algebraiczna suma prądów przebijających rozpiętą na nim powierzchnię.",
          "Dodatni zwrot prądu względem obiegu konturu ustalasz prawą dłonią. Dla zmiennego E pełne prawo Ampère’a–Maxwella ma dodatkowy składnik μ₀ε₀·dΦ_E/dt."
        ]
      ],
      [
        "2. Jak zależy pole prostego przewodu od odległości?",
        "B(r) = μ₀|I|/(2πr)",
        [
          "Dla długiego prostego przewodu w próżni wybierz okrąg o promieniu r wokół osi. Pole jest styczne i ma na nim stały moduł, więc całka Ampère’a daje B·2πr = μ₀|I|.",
          "Pole na zewnątrz przewodu maleje jak 1/r, nie 1/r². Kierunek: kciuk prawej dłoni wzdłuż umownego prądu, palce pokazują obieg B."
        ]
      ],
      [
        "3. Czym jest prąd i jak zależy od szybkości elektronów?",
        "I = dQ/dt,   I (średnie) = ΔQ/Δt,   |I| = neSv_d",
        [
          "Prąd mówi, ile ładunku przechodzi przez przekrój w jednostce czasu. Jednostka: 1 A = 1 C/s.",
          "W czasie Δt przez przekrój S przechodzi N = nSv_dΔt elektronów. Wartość przeniesionego ładunku to |ΔQ| = Ne. Po podzieleniu przez Δt otrzymujesz |I| = neSv_d.",
          "n to liczba elektronów na jednostkę objętości, e to wartość ładunku elektronu, a v_d to szybkość dryfu. Elektrony dryfują przeciwnie do umownego kierunku prądu."
        ]
      ],
      [
        "4. Wyprowadź wzór na siłę Lorentza.",
        "F⃗ = q(E⃗ + v⃗ × B⃗),   |F_B| = |q|vB·sin α",
        [
          "Zacznij od siły na prosty odcinek przewodu w jednorodnym B: F⃗_przew = Iℓ⃗ × B⃗, gdzie ℓ⃗ wskazuje umowny kierunek prądu, a I jest jego dodatnią wartością.",
          "Dla N jednakowych nośników o ładunku q i prędkości dryfu v⃗_d mamy Iℓ⃗ = Nqv⃗_d. Po podstawieniu F⃗_przew = Nq(v⃗_d × B⃗). Podziel przez N: na jeden nośnik przypada magnetyczna siła q(v⃗ × B⃗).",
          "Dodaj siłę elektryczną qE⃗. Dla elektronu zwrot siły magnetycznej jest przeciwny do v⃗ × B⃗. Kąt α jest między v⃗ i B⃗; sama siła magnetyczna nie zmienia szybkości."
        ]
      ],
      [
        "5. Jaka siła działa na przewody z przeciwnymi prądami?",
        "Odpychają się: F/ℓ = μ₀|I₁I₂|/(2πd)",
        [
          "Dla dwóch długich równoległych przewodów w próżni, oddalonych o d, pole pierwszego przy drugim wynosi B₁ = μ₀|I₁|/(2πd).",
          "Pole jest prostopadłe do przewodu, więc na odcinek ℓ działa siła o wartości |I₂|ℓB₁. Oba przewody odpychają się wzdłuż prostej je łączącej, z jednakową wartością i przeciwnymi zwrotami sił. Zgodne prądy się przyciągają."
        ]
      ]
    ],
    "recall": [
      [
        "Kiedy siła magnetyczna na ładunek znika?",
        "Przy v = 0 albo gdy v jest równoległa/antyrównoległa do B; wtedy v × B = 0."
      ],
      [
        "Dlaczego pole we wzorze dla przewodu maleje jak 1/r?",
        "Z całki po okręgu: B jest stałe na okręgu, a długość obwodu rośnie jak 2πr."
      ],
      [
        "Co robi reguła Lenza, gdy strumień wychodzący z kartki maleje?",
        "Indukowany prąd próbuje go podtrzymać: jego pole wychodzi z kartki, a prąd biegnie przeciwnie do wskazówek zegara."
      ]
    ]
  },
  {
    "id": "obwody",
    "title": "Obwody elektryczne",
    "lead": "W obwodzie najpierw ustal, które elementy mają wspólny prąd albo wspólne napięcie. Potem zdecyduj, czy rozpatrujesz chwilę przełączenia, stan ustalony DC czy AC.",
    "goals": [
      "Rozpiszesz węzeł i oczko z dobrymi znakami.",
      "Odróżnisz zachowanie R, L i C oraz rozpoznasz stałą czasową."
    ],
    "laws": [
      [
        "Prąd i gęstość prądu",
        "I = dQ/dt,   |I| = n|q|Av_d,   j = |I|/A",
        "Prąd to ładunek na czas [A = C/s]. n to liczba nośników na m³, A to pole przekroju, v_d to moduł prędkości dryfu. Elektrony dryfują przeciwnie do umownego kierunku prądu."
      ],
      [
        "Prawo Ohma, materiał i moc",
        "U_R = RI,   R = ρ_elℓ/A,   P = UI = I²R = U²/R",
        "Drugi wzór dotyczy jednorodnego przewodnika o stałym przekroju. Jednostki: Ω, Ω·m, W. Źródło oddające prąd z oporem wewnętrznym r ma na zaciskach U = ε − Ir."
      ],
      [
        "Kirchhoff: węzeł i oczko",
        "Σ I_wpł = Σ I_wyp,   Σ ΔU = 0",
        "W ustalonym modelu obwodu skupionego w węźle nie gromadzi się ładunek, a w oczku uwzględniasz wszystkie spadki i źródła, w tym modelowaną SEM indukcji. Przejście przez rezystor zgodnie z kierunkiem prądu daje −IR. Ujemny wynik prądu oznacza zwrot odwrotny do założonego."
      ],
      [
        "Szeregowo i równolegle",
        "R_s = ΣRᵢ,   1/R_r = Σ(1/Rᵢ)",
        "Szeregowo ten sam prąd; równolegle to samo napięcie. Dla kondensatorów odwrotnie: C_r = ΣCᵢ, a 1/C_s = Σ(1/Cᵢ)."
      ],
      [
        "Kondensator i cewka",
        "q = CU_C,   I_C = C·dU_C/dt,   U_L = L·dI_L/dt",
        "W ustalonym DC idealny kondensator jest rozwarty, a idealna cewka ma zerowy spadek napięcia. Przy zwykłym przełączeniu napięcie kondensatora i prąd cewki są ciągłe. Energia kondensatora: W_C = CU_C²/2 = q²/(2C)."
      ],
      [
        "Przebiegi przejściowe",
        "τ_RC = RC,   τ_RL = L/R,   x(t) = x∞ + (x₀ − x∞)e^(−t/τ)",
        "Dla prostych obwodów pierwszego rzędu: x jest napięciem na C lub prądem cewki. Po jednej stałej czasowej pozostaje około 37% odchylenia od wartości końcowej."
      ],
      [
        "Szeregowy RLC przy sinusoidzie",
        "X_L = ωL,   X_C = 1/(ωC),   Z = √[R² + (X_L − X_C)²]",
        "Reaktancje i impedancja są w Ω. I₀ = U₀/Z; porównuj amplitudy z amplitudami albo wartości skuteczne ze skutecznymi. Gdy X_L = X_C, Z = R i amplituda I jest maksymalna przy stałej amplitudzie napięcia."
      ]
    ],
    "examples": [
      [
        "Szereg czy równolegle?",
        "R₁ = 6 Ω i R₂ = 3 Ω podłączono równolegle do 12 V. Policz opór zastępczy, całkowity prąd i moc.",
        [
          "1/R_z = 1/6 + 1/3 = 1/2, zatem R_z = 2 Ω. Prądy gałęzi wynoszą 2 A i 4 A, razem 6 A.",
          "Moc P = UI = 12·6 = 72 W. Sprawdzenie: 24 W i 48 W w gałęziach."
        ]
      ],
      [
        "Prąd cewki po włączeniu",
        "Cewkę L = 0,20 H i rezystor 10 Ω podłączono szeregowo do 12 V. Przed włączeniem prąd był zerowy. Znajdź I∞ oraz I po jednej τ.",
        [
          "I∞ = 12/10 = 1,2 A, τ = L/R = 0,020 s.",
          "I(τ) = I∞(1 − e⁻¹) ≈ 0,76 A. Na starcie prąd jest nadal zerowy, a cały spadek jest na cewce."
        ]
      ]
    ],
    "traps": [
      "Nie mieszaj prądu w jednej gałęzi z całkowitym prądem źródła.",
      "«Cewka jest zwarciem, kondensator przerwą» dotyczy stanu ustalonego DC, nie chwili przełączenia ani AC."
    ],
    "recall": [
      [
        "Z czego wynika prawo węzłowe?",
        "Z zachowania ładunku: bez gromadzenia ładunku tyle samo wpływa, ile wypływa."
      ],
      [
        "Cewka ma stały niezerowy prąd. Czy ma niezerowy spadek napięcia?",
        "Nie dla idealnej cewki: U_L = L·dI/dt = 0."
      ],
      [
        "Jakiej wielkości w szeregowym RLC użyjesz do obliczenia I przy zadanej częstotliwości?",
        "Impedancji Z, a nie samego R, chyba że jesteś w rezonansie."
      ]
    ]
  },
  {
    "id": "drgania",
    "title": "Drgania i obwód LC",
    "lead": "Drganie to wymiana energii. W LC ładunek pełni rolę wychylenia, a prąd — rolę prędkości.",
    "goals": [
      "Przejdziesz między częstotliwością, okresem i pulsacją.",
      "Rozróżnisz idealne drgania LC, tłumienie RLC i rezonans przy wymuszeniu."
    ],
    "laws": [
      [
        "Drgania harmoniczne",
        "x(t) = A cos(ωt + φ₀),   x″ = −ω²x",
        "A to amplituda, φ₀ to faza początkowa. Przy skrajnym wychyleniu prędkość jest zerowa, a w położeniu równowagi moduł prędkości jest największy."
      ],
      [
        "Okres, częstotliwość i pulsacja",
        "f = 1/T,   ω = 2πf = 2π/T",
        "T [s] to czas jednego cyklu, f [Hz] to cykle na sekundę, ω [rad/s] to szybkość narastania fazy."
      ],
      [
        "Idealne LC",
        "Lq″ + q/C = 0,   ω₀ = 1/√(LC),   f₀ = 1/(2π√(LC))",
        "Z oczka: u_L + u_C = 0, następnie wstaw u_L = Lq″ oraz u_C = q/C, dobierając spójny zwrot znaków. Większe L lub C to dłuższy okres."
      ],
      [
        "Energia i przesunięcie fazowe w LC",
        "W = q²/(2C) + LI²/2 = const,   I = dq/dt",
        "Dla q = Q₀ cos(ω₀t + φ₀) prąd jest proporcjonalny do −sin(ω₀t + φ₀). Gdy |q| jest największe, I = 0; po T/4 przy pierwszym q = 0 największe jest |I|."
      ],
      [
        "Swobodne drgania w szeregowym RLC",
        "Lq″ + Rq′ + q/C = 0,   β = R/(2L)",
        "Dla β < ω₀ amplituda maleje jak e^(−βt), a pulsacja drgań to ω_d = √(ω₀² − β²). Przy β = ω₀ tłumienie krytyczne; przy β > ω₀ przetłumienie, bez oscylacji. Rezystor zamienia energię w ciepło."
      ],
      [
        "Wymuszenie sinusoidalne",
        "Lq″ + Rq′ + q/C = U₀ cos(ωt)",
        "Po wygaśnięciu stanu przejściowego obwód drga z częstotliwością wymuszenia. W szeregowym RLC maksimum amplitudy prądu przy stałym U₀ wypada dla ω = ω₀ (nie dla ω_d)."
      ]
    ],
    "examples": [
      [
        "Dobierz kondensator",
        "LC ma drgać z f₀ = 225 kHz, L = 1,0 mH. Jakie C jest potrzebne?",
        [
          "Podstaw w SI: f₀ = 225 000 Hz, L = 0,001 H. Ze wzoru na f₀ odwróć zależność: C = 1/[(2πf₀)²L].",
          "C ≈ 5,00·10⁻¹⁰ F = 0,500 nF. Pominięcie 2π daje zły wynik prawie 40 razy większy."
        ]
      ],
      [
        "Kiedy energia przejdzie do cewki?",
        "L = 10 mH, C = 10 µF. W t = 0 kondensator jest maksymalnie naładowany. Kiedy energia po raz pierwszy jest w całości w cewce?",
        [
          "T = 2π√(10⁻²·10⁻⁵) s ≈ 1,99 ms.",
          "Po T/4 ≈ 0,497 ms: q = 0, a moduł prądu jest maksymalny."
        ]
      ]
    ],
    "traps": [
      "Nie podstawiaj częstotliwości f w miejsce ω. Przepisz jednostki przed rachunkiem: k = 10³, m = 10⁻³, µ = 10⁻⁶, n = 10⁻⁹.",
      "Częstotliwość własna LC, częstotliwość swobodnych drgań tłumionych oraz częstotliwość wymuszenia nie są tym samym."
    ],
    "recall": [
      [
        "Co stanie się z f₀, jeśli L wzrośnie cztery razy?",
        "Spadnie dwa razy, bo f₀ ∝ 1/√L."
      ],
      [
        "Gdzie jest energia, gdy napięcie kondensatora przechodzi przez zero w idealnym LC?",
        "W całości w polu magnetycznym cewki."
      ],
      [
        "Czy po zwiększeniu R w swobodnym RLC zawsze jeszcze wystąpią oscylacje?",
        "Nie. Dla R ≥ 2√(L/C) nie wystąpią; poniżej drgania gasną."
      ]
    ]
  },
  {
    "id": "fale",
    "title": "Fale elektromagnetyczne",
    "lead": "W zadaniu z falą zapisz fazę i znajdź współczynniki przy x i t. Większość rachunku sprowadza się do powiązania ich przez prędkość.",
    "goals": [
      "Wyznaczysz prędkość, kierunek, długość i częstotliwość fali.",
      "Policzysz zmianę fazy z poprawnymi znakami i powiążesz pola E oraz B."
    ],
    "laws": [
      [
        "Postać fali biegnącej",
        "E(x,t) = E₀ sin(kx − ωt + φ₀)",
        "Przy k, ω > 0 stała faza oznacza ruch ku +x. Zmiana minusa na plus (kx + ωt) oznacza ruch ku −x. Postać ωt − kx nadal biegnie ku +x; sprawdzaj stałą fazę zamiast zapamiętywać sam znak."
      ],
      [
        "Trzy pary wielkości",
        "k = 2π/λ,   ω = 2πf,   v = λf = ω/k",
        "k to liczba falowa [rad/m], λ to długość fali [m]. W próżni v = c ≈ 3,00·10⁸ m/s = 1/√(μ₀ε₀). Na nieruchomej granicy f się zachowuje, ale v i λ mogą się zmienić."
      ],
      [
        "Zmiana fazy między zdarzeniami",
        "Dla φ = ωt − kx: Δφ = ωΔt − kΔx",
        "Dla postaci kx − ωt zmieniają się oba znaki. Jeśli mowa o tej samej fazie modulo 2π, można uwzględnić pełne cykle. Zwrot przesunięcia i znak Δφ potrafią zmienić odpowiedź."
      ],
      [
        "Geometria płaskiej fali EM w próżni",
        "E⃗ ⟂ B⃗,   E₀ = cB₀,   S⃗ = (E⃗ × B⃗)/μ₀",
        "Oba pola są poprzeczne do propagacji i w fazie. Wektor Poyntinga S⃗ wskazuje kierunek transportu energii. B z E wyznaczaj osobno co do wartości i zwrotu."
      ],
      [
        "Równanie falowe w próżni",
        "∂²E/∂x² = (1/c²)·∂²E/∂t²",
        "Dla składowej płaskiej fali bez źródeł. Po podstawieniu sinusoidy pochodne drugiego rzędu dają −k²E i −ω²E, więc warunek to ω = ck dla dodatnich ω i k. Analogicznie dla B."
      ]
    ],
    "examples": [
      [
        "Częstotliwość z liczby falowej",
        "W próżni k = 10¹⁰ m⁻¹. Ile wynosi f?",
        [
          "ω = ck ≈ 3,00·10¹⁸ rad/s.",
          "f = ω/(2π) ≈ 4,77·10¹⁷ Hz. Bez prędkości fali samo k nie wystarcza do wyznaczenia f."
        ]
      ],
      [
        "Pół okresu i przesunięcie",
        "Dla φ = ωt − kx faza ma wzrosnąć o π/4 po T/2 bez dodawania pełnych cykli. O ile przesunąć się w +x?",
        [
          "ω·T/2 = π, więc π − kΔx = π/4. Stąd kΔx = 3π/4.",
          "Dzieląc przez k = 2π/λ, dostajesz Δx = 3λ/8. Spadek fazy o π/4 byłby innym zadaniem."
        ]
      ]
    ],
    "traps": [
      "Sygnał 225 kHz w próżni ma λ ≈ 1,33 km, nie 1,33 m.",
      "Dla fali biegnącej ku +x i E ku +y wektor B ma zwrot +z, bo +y × +z = +x."
    ],
    "recall": [
      [
        "Jaki jest kierunek sin(ωt + kx) dla dodatnich ω i k?",
        "Ku −x. Przy tym samym argumencie x musi maleć, gdy t rośnie."
      ],
      [
        "Co stanie się z λ, jeśli częstotliwość się nie zmieni, a prędkość spadnie o połowę?",
        "Długość też spadnie o połowę, bo λ = v/f."
      ],
      [
        "Jak dobrać Δx po T/4, aby zachować fazę ωt − kx bez pełnych cykli?",
        "Przesuń się o +λ/4, bo czas dodaje π/2, a przesunięcie odejmuje π/2."
      ]
    ]
  },
  {
    "id": "gauss",
    "title": "Prawo Gaussa i równania Maxwella",
    "lead": "Gauss liczy strumień netto przez powierzchnię zamkniętą. Tylko przy odpowiedniej symetrii łatwo wyciągnąć z tego wartość pola.",
    "goals": [
      "Dobierzesz powierzchnię Gaussa i ustalisz, który ładunek jest wewnątrz.",
      "Rozpoznasz cztery równania Maxwella i odróżnisz dywergencję od rotacji."
    ],
    "laws": [
      [
        "Gauss dla pola elektrycznego",
        "∯ E⃗ · dS⃗ = Q_wew/ε₀,   ∇·E⃗ = ρ/ε₀",
        "Natężenie E [N/C = V/m], gęstość ładunku ρ [C/m³]. Ładunki na zewnątrz wpływają na pole, lecz ich wkład do strumienia netto wynosi zero. W rachunkach używaj ε₀ ≈ 8,85·10⁻¹² F/m."
      ],
      [
        "Jak skorzystać z symetrii",
        "Sfera: 4πr²;   walec: 2πrℓ;   pudełko dla płaszczyzny: 2S",
        "Najpierw ustal kierunek E. Wybierz powierzchnię tak, by na powierzchniach wnoszących strumień moduł E był stały, a gdzie indziej pole było styczne. Walec pasuje do nieskończenie długiego ładunku liniowego, pudełko do nieskończonej jednorodnej płaszczyzny w próżni."
      ],
      [
        "Kula i powłoka",
        "Poza sferycznym ładunkiem: E = |Q|/(4πε₀r²)",
        "W pełnej kuli o jednorodnym ρ i promieniu R: Q_wew = ρ·4πr³/3, więc moduł E = |ρ|r/(3ε₀). Wewnątrz jednorodnej cienkiej powłoki sferycznej pole jest zerowe. Dodatnie Q daje pole radialne na zewnątrz."
      ],
      [
        "Pole liniowe i płaszczyzna",
        "E_linia = |λ_q|/(2πε₀r),   E_płaszczyzna = |σ|/(2ε₀)",
        "λ_q to ładunek na metr, σ — na m². Dla linii strumień przechodzi przez bok walca; dla pojedynczej, nieskończonej, jednorodnie naładowanej płaszczyzny wkład dają dwie podstawy pudełka."
      ],
      [
        "Gauss dla pola magnetycznego",
        "∯ B⃗ · dS⃗ = 0,   ∇·B⃗ = 0",
        "B jest bezźródłowe. To nie oznacza zerowego B ani zerowego strumienia przez powierzchnię otwartą. «Bezźródłowe» mówi o dywergencji, «bezwirowe» o rotacji."
      ],
      [
        "Pozostałe dwa równania Maxwella",
        "∮ E⃗·dℓ⃗ = −dΦ_B/dt;   ∮ B⃗·dℓ⃗ = μ₀I_obj + μ₀ε₀·dΦ_E/dt",
        "Faraday: zmienne B daje cyrkulację E. Ampère–Maxwell: prąd i zmienne E dają cyrkulację B. W postaci lokalnej: ∇×E⃗ = −∂B⃗/∂t oraz ∇×B⃗ = μ₀J⃗ + μ₀ε₀∂E⃗/∂t. Nie zamieniaj całki po obwodzie na całkę po zamkniętej powierzchni."
      ]
    ],
    "examples": [
      [
        "Punkt wewnątrz naładowanej kuli",
        "Pełna kula o promieniu R ma jednorodny ładunek +Q. Porównaj E(R/2) i E(R).",
        [
          "Sfera r = R/2 obejmuje Q/8, a jej pole powierzchni jest cztery razy mniejsze.",
          "Stosunek pól to (1/8)/(1/4) = 1/2. Wynik odpowiada zależności E ∝ r wewnątrz kuli."
        ]
      ],
      [
        "Zewnętrzny ładunek",
        "Zamknięta powierzchnia obejmuje +2 nC i −1 nC. Na zewnątrz leży +5 nC. Policz całkowity strumień E.",
        [
          "Q_wew = (+2 − 1) nC = +1·10⁻⁹ C. Zewnętrzny ładunek pomiń w bilansie strumienia, nie w lokalnym polu.",
          "Φ_E = 10⁻⁹/ε₀ ≈ +113 N·m²/C."
        ]
      ]
    ],
    "traps": [
      "Q_wew = 0 oznacza strumień netto = 0, nie pole = 0. Żeby wnioskować o E, sprawdź symetrię.",
      "Porównanie geometrii: dla sfery dostajesz 1/r² na zewnątrz, dla nieskończonej linii 1/r, dla nieskończonej płaszczyzny pole stałe."
    ],
    "recall": [
      [
        "Dlaczego z Gaussa można łatwo obliczyć pole punktowego ładunku?",
        "Na współśrodkowej sferze E ma stały moduł i jest radialne, więc całka redukuje się do ±E·4πr²."
      ],
      [
        "Które równanie dotyczy zmiennego strumienia elektrycznego?",
        "Prawo Ampère’a–Maxwella, w składniku μ₀ε₀·dΦ_E/dt."
      ],
      [
        "Czy pole magnetyczne jest zawsze bezwirowe?",
        "Nie. Zawsze jest bezźródłowe; rotacja może być niezerowa z powodu prądu albo zmiennego E."
      ]
    ]
  }
];
