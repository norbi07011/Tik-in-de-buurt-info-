# Audio Narration System - TikInDeBuurt

🎧 **System narracji audio dla podpunktów wyjaśniających każdą podstronę**

## 📂 Struktura folderów

```
/public/audio/
├── nl/          - Nagrania w języku niderlandzkim (🇳🇱)
├── pl/          - Nagrania w języku polskim (🇵🇱)  
├── en/          - Nagrania w języku angielskim (🇺🇸)
└── README.md    - Ten plik
```

## 🎙️ Tylko 3 podpunkty na każdej stronie

Audio narracja została zaimplementowana **tylko dla 3 kroków wyjaśniających** na każdej stronie tutorialnej. Każda strona ma sekcję "Jak to działa?" z trzema krokami, które mają przyciski audio.

### 1. Format plików

- **Format**: MP3 (zalecany)
- **Jakość**: 128kbps lub wyższa
- **Długość**: Krótkie nagrania (30-60 sekund na krok)

### 2. Nazewnictwo plików

Każdy krok ma unikalny `audioId` w formacie: `[strona]_step[numer]`

**DiscoverPage** (Strona Odkrywaj):
- `discover_step1.mp3` - Opis pierwszego kroku
- `discover_step2.mp3` - Opis drugiego kroku  
- `discover_step3.mp3` - Opis trzeciego kroku

**DealsPage** (Strona Okazje):
- `deals_step1.mp3` - Pierwszy krok znajdowania okazji
- `deals_step2.mp3` - Drugi krok 
- `deals_step3.mp3` - Trzeci krok

**LiveStreamPage** (Strona Na Żywo):
- `livestream_step1.mp3` - Pierwszy krok streamowania
- `livestream_step2.mp3` - Drugi krok
- `livestream_step3.mp3` - Trzeci krok

### 3. Umieszczanie plików

Dla każdego kroku utwórz 3 wersje językowe:

```
/public/audio/
├── nl/discover_step1.mp3     (wersja niderlandzka)
├── pl/discover_step1.mp3     (wersja polska)
└── en/discover_step1.mp3     (wersja angielska)
```

## 🌍 Obsługiwane języki

| Kod | Język | Flaga | Przykład nazwy pliku |
|-----|-------|-------|---------------------|
| nl  | Niderlandzki | 🇳🇱 | `nl/discover_step1.mp3` |
| pl  | Polski | 🇵🇱 | `pl/discover_step1.mp3` |
| en  | Angielski | 🇺🇸 | `en/discover_step1.mp3` |

## 🎵 Gdzie znajdziesz kontrole audio

Audio kontrole znajdują się **tylko w dolnej części każdego kroku** w sekcji "Jak to działa?" na wszystkich stronach tutorialnych. Każdy krok ma:

1. **Dropdown wyboru języka** - użytkownik wybiera język narracji  
2. **Przycisk Play/Pause** - kontrola odtwarzania
3. **Loading state** - podczas ładowania pliku audio
4. **Error handling** - gdy plik audio nie istnieje

## 📝 Lista wszystkich audioId do nagrania

### DiscoverPage (Odkrywaj)
- `discover_step1` - Opis jak zacząć odkrywanie
- `discover_step2` - Opis jak przeglądać treści
- `discover_step3` - Opis jak zapisywać ulubione

### DealsPage (Okazje)  
- `deals_step1` - Opis jak szukać okazji
- `deals_step2` - Opis jak porównywać ceny
- `deals_step3` - Opis jak finalizować zakup

### LiveStreamPage (Na Żywo)
- `livestream_step1` - Opis jak rozpocząć stream
- `livestream_step2` - Opis jak wchodzić w interakcje
- `livestream_step3` - Opis jak zakończyć stream

### WallPage (Tablica)
- `wall_step1` - Opis jak dodawać posty  
- `wall_step2` - Opis jak dodawać media
- `wall_step3` - Opis jak zarządzać treściami

### BusinessesPage (Firmy)
- `businesses_step1` - Opis jak szukać firm
- `businesses_step2` - Opis jak sprawdzać opinie
- `businesses_step3` - Opis jak kontaktować się z firmami

### JobsPage (Fachowcy)
- `jobs_step1` - Opis jak znajdować freelancerów
- `jobs_step2` - Opis jak sprawdzać portfolio  
- `jobs_step3` - Opis jak zlecać pracę

### RealEstatePage (Nieruchomości)
- `realestate_step1` - Opis jak szukać nieruchomości
- `realestate_step2` - Opis jak filtrować wyniki
- `realestate_step3` - Opis jak kontaktować z agentami

**Łącznie**: 21 nagrań audio (7 stron × 3 kroki) w 3 językach = **63 pliki MP3**

## ✅ Status implementacji

✅ **Kompletne**:
- Struktura folderów utworzona
- AudioControl komponenty w Step elementach
- DiscoverPage - AudioPlayer tylko przy 3 krokach
- Wszystkie strony - usunięte niepotrzebne AudioPlayer importy
- System działa tylko dla kroków wyjaśniających

🔄 **W trakcie**:
- Oczekiwanie na nagrania audio od użytkownika

## 🚀 Testowanie

Po dodaniu plików audio:
1. Uruchom stronę w przeglądarce  
2. Przejdź do dowolnej strony tutorialnej
3. Przewiń do sekcji "Jak to działa?"
4. W każdym z 3 kroków znajdziesz kontrole audio na dole
5. Wybierz język i kliknij Play

## 🎯 Uwagi końcowe

- Audio narracja jest **tylko dla kroków wyjaśniających**, nie dla tytułów czy innych elementów
- Każda strona ma dokładnie 3 kroki z audio
- Użytkownik wybiera język raz i może odsłuchać każdy krok osobno
- System jest zoptymalizowany pod kątem edukacji i łatwości użycia