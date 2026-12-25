# Tajný Ježíšek 2026 – poznámky k projektu

## Použitý AI nástroj
- Model: OpenAI GPT-6
- Počet promptů: 3
- Technologie: HTML5, CSS3, JavaScript
- Externí knihovny: žádné

## Prompty
### 1.
Níže máš zadání, které potřebuješ splnit. Soubory zatím stačí vygenerovat, případně trochu popsat motivace za svými rozhodnutími. Z ostatních částí zadání vytvoř přesný a důkladný seznam kroků k jejich splnění. zde je tedy zadání: 

Tajný Ježíšek – vánoční aplikace s AI
Výstup: Funkční a vizuálně dotažená jednostránková aplikace pro losování vánočních dárků (index.html, případně style.css a script.js) a krátký soubor POZNAMKY.md.

Cílem je vytvořit pomocí libovolného AI nástroje co nejhezčí a plně funkční web podle jednotného funkčního zadání. Vzhled stránky je zcela na vás – důležité je, aby výsledná aplikace běžela lokálně přímo z disku, byla celá v češtině a splňovala všechny body níže.

Hotovo 0 z 10
 
Co má aplikace umět
Hlavička s názvem akce a živým odpočtem do 24. 12. 2026 v 18:00 (dny, hodiny, minuty, sekundy).
Správa účastníků s možností přidat i odebrat jméno a průběžným ukládáním seznamu do prohlížeče (localStorage).
Nastavení výjimek, tedy zakázaných dvojic, kdo nesmí vylosovat koho (včetně možnosti výjimku smazat a uložení do localStorage).
Losování dvojic tak, aby nikdo nevylosoval sám sebe ani zakázanou osobu, a každý dostal dárek právě od jednoho člověka.
Bezpečné odhalení po jednom účastníkovi – výběr vlastního jména, zobrazení výsledku na samostatné dárkové kartičce (s možností zkopírovat krátký vzkaz) a skrytí výsledku pro dalšího člověka.
Krátká sekce s pravidly výměny dárků (alespoň dva až tři přehledné odstavce textu).
Patička se jménem autora, rokem 2026, názvem použitého AI nástroje či modelu a přibližným počtem promptů.
Práce s AI a verzování v Gitu
Do souboru POZNAMKY.md zkopírujte svůj první prompt, uveďte použitý AI model a zapisujte si počet promptů.
Založte ve složce projektu Git repozitář (git init), vytvořte commit první funkční verze včetně POZNAMKY.md a označte jej tagem v1.
Např. git add ., git commit -m "První funkční verze" a git tag v1. Další úpravy už ukládejte do nových commitů, aby první verze zůstala zachovaná v historii.
Kontrola: stránka se otevře přímo z disku bez chyb v konzoli (F12), celá aplikace je v češtině (včetně lang="cs", odpočtu a hlášek) a v Gitu máte čistý pracovní strom s commitnutou verzí označenou tagem v1 (ověřte přes git status a git tag).
Zakázané věci
Externí frameworky a knihovny z CDN (Tailwind, Bootstrap, React, jQuery, GSAP, Three.js apod.) – povoleno je pouze čisté HTML, CSS a vanilla JavaScript.
Externí obrázky a odkazy na fotobanky (veškerou grafiku a ikony řešte přes CSS, inline SVG nebo emoji).
Build nástroje (npm, SASS, Vite) a type="module" – projekt musí fungovat přímo přes file:// bez lokálního serveru.
Zvuk a automatické přehrávání hudby či koled.
Nefunkční tlačítka a dekorativní atrapy (každý ovládací prvek na stránce musí reálně pracovat).
Stahování hotových projektů z GitHubu, CodePenu a podobných zdrojů.

### 2.
Spíš to rozděl do samostatných souborů - index.html, css/style.css a js soubory do složky js/

### 3.
Tak jo, první commit v1 je hotov. Teď bych měl pár návrhů pro úpravu stránky: 
1. Poté co jsou dvojice vylosované bych nějak výrazněji upozornil uživatele na to, že to proběhlo, ta aktuální pouhá změna textu pod tlačítkem mi přijde pro některé lidi poněkud přehlédnutelná.
2. Tohle není nutné a tak mě zajímá i tvůj názor na to, ale při přidávání zakázaných párů by mi přišlo fajn kdyby se ten dropdown kde se účastníci vybírají po přidání té dvojice nastavil sám zase na tu defaultní hodnotu.
3. Chtěl bych abys do css přidal také prvky responzivního designu, jako je dark color scheme, light color scheme, more contrast mode, a také pokud je to potřeba aby stránka dohromady měla 3 různá zobrazení podle velikosti displeje (mobil, tablet, počítač) - všiml jsem si taky že po odhalení toho koho má člověk obdarovat jsou tlačítka "zkopírovat odkaz" a "skrýt a předat dál" hned pod sebou bez jakékoliv mezery a taky vzájemně nevycentrovaná takže to působí trochu neohrabaně

## Testy
Kontrolu jsem prováděl ručně a nenašel jsem nic co by podle zadání bylo potřeba změnit.

## Struktura projektu

- index.html – struktura stránky
- css/style.css – vzhled a responzivní design
- js/app.js – hlavní logika aplikace
- js/storage.js – ukládání a načítání dat
- js/draw.js – algoritmus losování
- js/countdown.js – odpočet do Vánoc

Projekt využívá pouze čisté HTML, CSS a JavaScript.
Nepoužívá žádné externí knihovny ani build nástroje.

## Omezení a bezpečnost
Aplikace je určena pro postupné používání na jednom zařízení.
Nejde o kryptograficky zabezpečené tajemství. Výsledky jsou uloženy
v localStorage a technicky je lze zobrazit pomocí vývojářských nástrojů.
Pro skutečně oddělené soukromí by bylo potřeba použít samostatná
zařízení nebo serverovou aplikaci.

## Git
První funkční verze bude uložena v commitu a označena tagem v1.
Další změny budou zaznamenány v samostatných commitech.

## Autor
Adam Dluhoš
Rok: 2026
