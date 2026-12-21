# Státnice z ekonomie

Aplikace na učení ke státní závěrečné zkoušce z mikroekonomie a makroekonomie. Běží v prohlížeči, dá se přidat na plochu telefonu a funguje i bez internetu.

**Otevřít:** https://zaviscuchna.github.io/statnice/

- **Dnes:** úkol na každý den (přečíst, nakreslit, test ABCD, kartičky), hotové kroky se odškrtnou samy
- **Kartičky:** opakování s mezerami, grafy k nakreslení
- **Test ABCD:** 10 otázek ke každé otázce, s vysvětlením a opakováním chyb
- **Otázky:** přepis zápisků, opravy, osnova, nakreslené grafy, vzorce
- **Zkoušení:** odpověď nahlas na stopky a odškrtání bodů osnovy

Postup se ukládá v telefonu nebo prohlížeči. Kdo si v Nastavení založí účet (jen přezdívka a heslo, žádný e-mail), má ho i na serveru a vidí ho na každém zařízení, kde se přihlásí. Server (`server.js`, účty v `ucty.js`, SQLite ve složce `data/`) běží na https://statnice.impastory.com, verze z GitHub Pages volá jeho účty.

Zdroj je ve složce `public/`. Statickou verzi pro GitHub Pages ve složce `docs/` postaví `node stavba.mjs`.
