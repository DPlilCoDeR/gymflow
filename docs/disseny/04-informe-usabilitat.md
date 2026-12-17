# Informe d'usabilitat — GymFlow

## 1. Avaluació heurística (revisió del company)
| # | Pantalla | Problema | Heurística | Gravetat (0-4) | Proposta de millora |
|---|---|---|---|---|---|
| 1 | Calendari de reserves (Soci) | No queda prou clar quines classes tenen places lliures i quines estan completes abans d'entrar al detall. | 1. Visibilitat de l'estat del sistema | 3 | Afegir una etiqueta visible d'estat ("Places disponibles" / "Completa") i desactivar el botó de reserva quan estigui plena. |
| 2 | Diàleg de reserva / Cancel·lació | En prémer cancel·lar una reserva, l'acció es fa d'un sol toc sense confirmació prèvia. | 5. Prevenció d'errors | 3 | Mostrar un diàleg de confirmació abans d'anul·lar la reserva. |
| 3 | Inici (Soci) | El botó d'accés ràpid a la propera classe té poc contrast sobre el fons secundari. | 8. Disseny estètic i minimalista | 2 | Ajustar el contrast del botó i la jerarquia visual perquè la propera classe destaqui clarament. |
| 4 | Llista de socis (Recepció) | El filtre per estat de quota no indica quants resultats coincideixen ni permet netejar-lo fàcilment. | 3. Control i llibertat de l'usuari | 2 | Afegir un botó per restablir filtres i mostrar el comptador de socis trobats. |
| 5 | Fitxa de soci (Recepció) | El botó d'«Exporta PDF» apareix a la part inferior sense cap icona ni nota d'estat. | 4. Consistència i estàndards | 1 | Alinear-lo a la capçalera de la fitxa amb una icona descriptiva i un missatge d'estat en exportar. |

## 2. Resultats de la prova d'usabilitat per tasca
Prova realitzada amb 3 usuaris (3 tasques del flux de Soci i 1 del flux de Recepció):

| Tasca | % d'èxit | Temps mitjà | Errors | Observacions |
|---|---|---|---|---|
| T1 (Soci): Reservar una classe dirigida des del calendari | 100% (3/3) | 34 s | 1 | Un usuari va dubtar inicialment entre el calendari i l'inici, però ho va completar sense ajuda. |
| T2 (Soci): Consultar "Les meves reserves" i cancel·lar-ne una | 66,7% (2/3) | 48 s | 2 | Un usuari va trigar a localitzar l'apartat de reserves actives dins del flux. |
| T3 (Soci): Revisar la rutina del dia i el progrés | 100% (3/3) | 26 s | 0 | Navegació directa i entenedora en tots els casos. |
| T4 (Recepció): Cercar un soci i consultar la seva fitxa | 100% (3/3) | 29 s | 1 | Un usuari va fer servir el cercador i va obrir la fitxa sense dificultats majors. |

## 3. Puntuacions SUS
Càlcul amb `calcularSUS` (escala de 0 a 100; referència mitjana ~68)[cite: 18, 21]:

* **Usuari 1:** 77,5 / 100 *(respostes: `[4, 2, 4, 1, 5, 2, 4, 2, 4, 3]`)*[cite: 21]
* **Usuari 2:** 70,0 / 100 *(respostes: `[4, 2, 3, 2, 4, 2, 4, 2, 3, 2]`)*
* **Usuari 3:** 82,5 / 100 *(respostes: `[5, 1, 4, 2, 4, 1, 5, 2, 4, 2]`)*
* **Mitjana SUS:** **76,7 / 100** *(per sobre de la mitjana de referència de 68)*[cite: 18]

## 4. Els 3 canvis més importants aplicats al prototip
1. **Indicadors clars de disponibilitat al calendari de reserves:** s'ha afegit informació visual explícita de places lliures/completes i un estat desactivat quan no hi ha places, reduint la confusió detectada a l'avaluació heurística i a la T1.
2. **Confirmació abans de cancel·lar una reserva:** s'ha incorporat un quadre de diàleg de confirmació en el flux de cancel·lació per evitar anul·lacions accidentals (prevenció d'errors).
3. **Millora de la visibilitat de "Les meves reserves" i "Exporta PDF":** s'ha reforçat l'accés a les reserves actives del soci (millorant el temps i els errors de la T2) i s'ha ordenat millor l'acció d'exportar a la fitxa de soci.
