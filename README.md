# Federalinis Rezervas - Google Apps Script su Claude Code

Eksperimentinis projektas, skirtas Google Apps Script kūrimui naudojant Claude Code ir Clasp integraciją.

## Apie projektą

Šis projektas demonstruoja, kaip naudoti Claude Code AI asistentą kuriant Google Apps Script aplikacijas ir jas valdant per Clasp (Command Line Apps Script Projects) įrankį.

## Technologijos

- **Claude Code** - AI asistentavimo įrankis kodo kūrimui
- **Clasp** - Google Apps Script CLI valdymo įrankis
- **Google Apps Script** - serverio pusės JavaScript platforma Google Workspace

## Projekto struktūra

```
Federalinis-Rezervas/
├── src/
│   ├── Code.gs           # Pagrindiniai Google Apps Script failai
│   └── appsscript.json   # Apps Script projekto konfiguracija
├── .clasp.json           # Clasp konfiguracija
├── package.json          # Node.js priklausomybės
└── README.md             # Šis failas
```

## Pradžia

### 1. Priklausomybių diegimas

```bash
npm install
```

### 2. Prisijungimas prie Google paskyros

```bash
npm run login
```

Arba tiesiogiai:
```bash
clasp login
```

Tai atvers naršyklę, kur galėsite prisijungti prie savo Google paskyros.

### 3. Naujo Apps Script projekto sukūrimas

**Pirmą kartą:**
```bash
npm run create
```

Tai sukurs naują Google Sheets susietą Apps Script projektą ir atnaujins `.clasp.json` su projekto ID.

**Jei projektas jau egzistuoja:**
- Atsidarykite esamą Apps Script projektą
- URL bus panašus į: `https://script.google.com/d/{SCRIPT_ID}/edit`
- Nukopijuokite `{SCRIPT_ID}` ir įrašykite į `.clasp.json`:
```json
{
  "scriptId": "ĮRAŠYKITE_ČIA_SCRIPT_ID",
  "rootDir": "./src"
}
```

### 4. Kodo įkėlimas į Google

```bash
npm run push
```

Tai įkels visus failus iš `src/` katalogo į jūsų Google Apps Script projektą.

### 5. Projekto atidarymas naršyklėje

```bash
npm run open
```

## Naudingos komandos

### Kodo atsisiuntimas iš Google

```bash
npm run pull
```

### Projekto būsenos tikrinimas

```bash
npm run status
```

### Logų peržiūra

```bash
npm run logs
```

### Funkcijos paleidimas

```bash
clasp run testFunction
```

### Diegimas (deployment)

```bash
npm run deploy
```

## Pavyzdinės funkcijos

Projekte yra kelios pavyzdinės funkcijos (žr. `src/Code.gs`):

- `onOpen()` - Sukuria custom meniu Google Sheets
- `showGreeting()` - Rodo sveikinimo pranešimą
- `showCurrentTime()` - Parodo dabartinį laiką
- `testFunction()` - Testuojama funkcija
- `fetchExternalData()` - API užklausos pavyzdys
- `writeToSheet()` - Duomenų įrašymas į Sheet

## Darbas su Claude Code

### Kaip naudoti Claude Code šiam projektui:

1. **Naujo funkcionalumo kūrimas:**
   ```
   Prašau sukurti funkciją, kuri automatiškai importuotų valiutų kursus
   ```

2. **Kodo peržiūra ir optimizavimas:**
   ```
   Peržiūrėk Code.gs failą ir pasiūlyk patobulinimus
   ```

3. **Debugging:**
   ```
   Klaida vykdant fetchExternalData funkciją, padėk ją ištaisyti
   ```

4. **Dokumentacijos rašymas:**
   ```
   Papildyk JSDoc komentarus visoms funkcijoms
   ```

## Google Apps Script galimybės

Šis projektas gali būti išplėstas su:

- **Gmail integracija** - Automatinis el. laiškų siuntimas ir skaitymas
- **Google Calendar** - Įvykių valdymas
- **Google Drive** - Failų valdymas
- **Google Sheets** - Duomenų analizė ir automatizavimas
- **Web Apps** - Serverio pusės aplikacijų kūrimas
- **Triggers** - Automatinis funkcijų paleidimas pagal laiką ar įvykius
- **Custom UI** - Pasirinktinių vartotojo sąsajų kūrimas

## Patarimai

1. **Versijų kontrolė**: Visada darykite `clasp pull` prieš redaguojant lokaliai
2. **Testavimas**: Naudokite `clasp logs` peržiūrėti vykdymo logus
3. **Bendradarbiavimas**: Galite dalintis Apps Script projektu su kitais vartotojais per Google Drive
4. **API limitas**: Atminkite Google Apps Script API limitacijas (6 min vykdymo laikas, quota limits)

## Pagalba ir dokumentacija

- [Clasp dokumentacija](https://github.com/google/clasp)
- [Google Apps Script dokumentacija](https://developers.google.com/apps-script)
- [Google Apps Script Reference](https://developers.google.com/apps-script/reference)

## Licencija

MIT

## Autoriai

Projektas sukurtas su Claude Code pagalba.
