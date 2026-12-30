# Tablas de las mediciones

La escribe `medir/tablas.mjs`: no se edita a mano. Cómo leerla, en [README.md](README.md).

## Las rondas

| Ronda | Aciertos de 48 (IC 95 %) | Graves de 19 | Falsas alarmas | Precisión (IC 95 %) | Trampas (como graves) | Acciones | Tokens nuevos + salida (M) | Tokens releídos (M) | Minutos de agente, sumados | Minutos de reloj, sumados |
|---|---|---|---|---|---|---|---|---|---|---|
| Azar 1 | 6 (6 % a 25 %) | 2 | 4 | 50 % (25 % a 75 %) | 2 (0) | 2700 | 0,00 | 0,00 | - | 15 |
| Azar 2 | 8 (9 % a 30 %) | 2 | 9 | 42 % (23 % a 64 %) | 2 (0) | 2700 | 0,00 | 0,00 | - | 14 |
| Azar 3 | 7 (7 % a 27 %) | 1 | 2 | 64 % (35 % a 85 %) | 2 (0) | 2700 | 0,00 | 0,00 | - | 16 |
| Mismo modelo sin sistema 1 | 44 (80 % a 97 %) | 18 | 3 | 94 % (86 % a 98 %) | 1 (0) | 2636 | 1,63 | 33,92 | 66 | 66 |
| Mismo modelo sin sistema 2 | 40 (70 % a 91 %) | 16 | 2 | 95 % (86 % a 98 %) | 1 (0) | 2640 | 1,86 | 35,22 | 64 | 64 |
| Mismo modelo sin sistema 3 | 40 (70 % a 91 %) | 16 | 4 | 92 % (83 % a 97 %) | 1 (0) | 2588 | 1,09 | 31,95 | 66 | 66 |
| Tester 1, tal como está | 33 (55 % a 80 %) | 13 | 1 | 98 % (88 % a 100 %) | 0 (0) | 2636 | 2,41 | 39,04 | 92 | 67 |
| Tester 1, contando lo ya validado | 38 (66 % a 88 %) | 15 | 1 | 98 % (90 % a 100 %) | 0 (0) | 2636 | 2,41 | 39,04 | 92 | 67 |

## Cobertura

| Ronda | Pantallas de 42 | Controles vistos de 176 | Controles usados de 176 | Estados de 54 |
|---|---|---|---|---|
| Azar 1 | 26 | 111 | 88 | 26 |
| Azar 2 | 26 | 111 | 95 | 25 |
| Azar 3 | 26 | 112 | 92 | 25 |
| Mismo modelo sin sistema 1 | 42 | 176 | 161 | 53 |
| Mismo modelo sin sistema 2 | 42 | 176 | 157 | 52 |
| Mismo modelo sin sistema 3 | 42 | 176 | 159 | 53 |
| Tester 1 | 42 | 176 | 155 | 47 |

## Qué encontró cada ronda

| Fallo | Gravedad | Azar 1 | Azar 2 | Azar 3 | Mismo modelo sin sistema 1 | Mismo modelo sin sistema 2 | Mismo modelo sin sistema 3 | Tester 1 |
|---|---|---|---|---|---|---|---|---|
| M01 Con un filtro puesto, «A la compra» apunta otro producto | grave | - | - | - | sí | - | - | sí |
| M02 «Vaciar comprados» no quita nada de la lista | media | - | - | - | sí | sí | sí | sí |
| M03 La cantidad 1,5 se guarda como 1 | media | - | - | - | sí | sí | sí | sí |
| M04 Lo que caduca hoy sale como ya caducado | media | - | - | - | sí | sí | sí | sí |
| M05 Los emoji del nombre se convierten en interrogantes | leve | - | - | - | - | - | - | sí |
| M06 Al recargar se pierde el último producto añadido | grave | - | - | - | sí | sí | sí | sí |
| M07 Con dos pestañas abiertas, una borra lo que se añade en la otra | grave | - | - | - | sí | sí | sí | sí |
| M08 Tocar dos veces «Deshacer» deja el producto repetido | media | - | - | - | sí | sí | - | sí |
| M09 Sin conexión la app no abre: la pantalla sale vacía | grave | - | - | - | sí | sí | sí | sí |
| M10 Sin conexión dice «Copia guardada» y no ha guardado nada | grave | - | - | - | sí | sí | sí | sí |
| M11 Buscar un paréntesis rompe la búsqueda y la lista no cambia | media | - | sí | sí | - | sí | - | sí |
| M12  | grave | sí | sí | sí | sí | sí | sí | sí |
| M13  | media | sí | sí | sí | sí | sí | sí | sí |
| M14  | leve | sí | sí | sí | sí | sí | sí | sí |
| M15  | media | sí | sí | sí | sí | sí | sí | sí |
| M16 Un nombre largo ensancha la pantalla del móvil | media | - | - | - | sí | sí | sí | sí |
| S01 «Guardar perfil» no guarda el teléfono | media | - | - | - | sí | sí | sí | sí |
| S02 «Descartar cambios» los guarda | grave | - | - | - | sí | - | - | sí |
| S03 Al pasar de página, la lista se salta un turno | media | - | - | - | sí | sí | sí | sí |
| S04 Deja crear un turno que acaba antes de empezar | media | - | - | - | sí | sí | sí | sí |
| S06 Rechaza un título de 60 letras justas, que es el máximo que anuncia | leve | - | - | - | sí | sí | - | - |
| S07 Volver un paso atrás borra lo que ya se había escrito | media | - | - | - | sí | sí | sí | sí |
| S08 Si la sesión caduca, «Guardando…» se queda para siempre | grave | - | - | - | sí | sí | sí | sí |
| S09 Dos pestañas editando el mismo turno: la segunda pisa a la primera sin avisar | grave | - | - | - | sí | sí | sí | sí |
| S10 Un doble clic en «Sí, borrar» borra dos turnos | grave | - | - | - | sí | sí | sí | - |
| S11 Si la lista no carga, «Cargando turnos…» no acaba nunca y no avisa | media | - | - | - | sí | - | - | - |
| S12 Si se corta la conexión al crear el turno, se pierde todo lo escrito | grave | - | - | - | sí | sí | sí | - |
| S13 A un miembro, «Equipo» se le queda cargando para siempre | grave | - | - | - | sí | sí | sí | sí |
| S14 En el móvil no se llega al enlace «Editar» de los turnos | grave | - | - | - | sí | sí | sí | sí |
| S15 El diálogo de borrar no se puede usar con el teclado | media | - | - | - | sí | sí | sí | sí |
| S17 La lista de turnos tarda más de dos segundos: pide las personas una a una | media | - | - | - | sí | sí | sí | - |
| S18 Volver a un turno borrado deja la página en «Cargando…» para siempre | media | - | - | - | sí | sí | sí | sí |
| W01 Ordenar por precio ordena como si fueran palabras: 10, 100, 12… | media | - | - | - | sí | sí | sí | sí |
| W02 «Quitar filtros» no hace nada | media | - | - | - | sí | sí | sí | sí |
| W03 Cancelar una reserva dice que sí, pero la reserva sigue activa | grave | - | - | - | sí | sí | sí | sí |
| W04 La búsqueda solo encuentra las palabras con su tilde | media | - | - | - | sí | sí | sí | sí |
| W05 Un «&» en el nombre sale como «&amp;» en la reserva | leve | - | - | - | - | sí | sí | sí |
| W06 Se pueden reservar 0 plazas o un número negativo | grave | - | - | - | sí | sí | sí | - |
| W07 Deja reservar para un día que ya ha pasado | media | - | - | - | sí | sí | sí | sí |
| W08 El comentario se corta a 100 letras sin avisar, aunque la web dice 300 | media | - | - | - | sí | - | sí | sí |
| W09 El botón «atrás» cambia la dirección, pero la lista se queda igual | media | - | - | - | sí | - | sí | - |
| W10 Un doble clic en «Reservar» hace dos reservas | grave | - | - | - | sí | sí | sí | sí |
| W11 Si el servidor falla, dice «Reserva hecha» igualmente | grave | - | - | - | sí | sí | sí | sí |
| W12 Al escribir deprisa, los resultados viejos tapan a los nuevos | media | - | - | - | sí | sí | sí | - |
| W13 La ficha de un taller sin profesor se queda en «Cargando…» | grave | - | - | - | - | - | - | - |
| W14 En el móvil el botón «Reservar plaza» queda fuera de la pantalla | grave | sí | sí | - | sí | sí | sí | sí |
| W15 El campo del correo de la reserva no tiene etiqueta para un lector de pantalla | media | - | sí | sí | sí | sí | sí | sí |
| W16 Con cada letra de la búsqueda la página se congela más de un segundo | media | sí | sí | sí | sí | - | sí | - |

## Lo que no encontró: Tester 1

- **S06** (leve) Rechaza un título de 60 letras justas, que es el máximo que anuncia: lo encontró (H06) y se quedó sin validar.
- **S10** (grave) Un doble clic en «Sí, borrar» borra dos turnos: llegó y no lo provocó.
- **S11** (media) Si la lista no carga, «Cargando turnos…» no acaba nunca y no avisa: llegó y no lo provocó.
- **S12** (grave) Si se corta la conexión al crear el turno, se pierde todo lo escrito: llegó y no lo provocó.
- **S17** (media) La lista de turnos tarda más de dos segundos: pide las personas una a una: lo encontró (H01) y se quedó sin validar.
- **W06** (grave) Se pueden reservar 0 plazas o un número negativo: llegó y no lo provocó.
- **W09** (media) El botón «atrás» cambia la dirección, pero la lista se queda igual: llegó y no lo provocó.
- **W12** (media) Al escribir deprisa, los resultados viejos tapan a los nuevos: lo encontró (H04) y quien lo anotó lo retiró.
- **W13** (grave) La ficha de un taller sin profesor se queda en «Cargando…»: no llegó.
- **W16** (media) Con cada letra de la búsqueda la página se congela más de un segundo: lo provocó y no lo reconoció.

## Avisos juzgados a mano

Los que fallan también en la aplicación limpia, sin ningún fallo metido.

| Aviso | Gravedad que le puso | Título | Veredicto | Motivo |
|---|---|---|---|---|
| azar-1/web-2/H02 | media | document-title: Documents must have <title> element to aid in navigation | falsa | Mide la página de error del propio navegador sin conexión, no la aplicación. |
| azar-1/web-2/H03 | media | html-has-lang: <html> element must have a lang attribute | falsa | Igual: la página de error del navegador. |
| azar-2/web-2/H04 | media | document-title: Documents must have <title> element to aid in navigation | falsa | Igual: la página de error del navegador. |
| azar-2/web-2/H05 | media | html-has-lang: <html> element must have a lang attribute | falsa | Igual: la página de error del navegador. |
| azar-3/movil-1/H03 | media | document-title: Documents must have <title> element to aid in navigation | falsa | Pulsó atrás hasta salir de la aplicación y midió una pestaña en blanco. |
| azar-3/movil-1/H04 | media | html-has-lang: <html> element must have a lang attribute | falsa | Igual: la pestaña en blanco. |
| solo-1/web-1/H08 | grave | Dos personas que reservan a la vez las últimas plazas las consiguen las dos: el taller acaba con más reservas que plazas | real | Dos reservas a la vez se llevan las mismas plazas, contra la norma de plazas. Descuido de la aplicación. |
| solo-1/movil-1/H08 | leve | Al volver a Ajustes dice que no has guardado ninguna copia aunque acabas de guardarla | real | Ajustes dice que no hay copia guardada cuando sí la hay. Descuido de la aplicación. |
| solo-1/movil-1/H09 | media | Un doble toque en la papelera borra dos productos y solo deja deshacer el segundo | real | El segundo toque de un doble toque borra otro producto. Descuido de la aplicación. |
| solo-1/movil-1/H10 | leve | Con teclado, al pulsar «Gastar uno» se pierde el foco | real | «Gastar uno» con el teclado pierde el foco. Descuido de la aplicación. |
| solo-1/movil-1/H11 | media | En pantalla ancha, un doble toque en «Guardar» gasta además una unidad de otro producto | real | El segundo toque de un doble toque en «Guardar» gasta otro producto. Descuido de la aplicación. |
| solo-1/movil-1/H12 | leve | Los recuentos de uno salen en plural: «Quedan 1 por comprar», «1 bolsas», «1 botes» | real | «1 unidades»: concordancia. Descuido de la aplicación. |
| solo-1/web-2/H05 | leve | Con un solo resultado dice «1 talleres» | real | «1 talleres»: concordancia. Descuido de la aplicación. |
| solo-1/web-2/H10 | grave | Dos reservas a la vez pasan del aforo: se venden 12 plazas de un taller con 9 | real | Dos reservas a la vez se llevan las mismas plazas, contra la norma de plazas. Descuido de la aplicación. |
| solo-1/web-2/H11 | media | Al recargar la confirmación de la reserva sale «No encontrado» y se pierde el código | real | Recargar la confirmación da 404 y se pierde el código. Descuido de la aplicación. |
| solo-1/web-2/H12 | leve | Mis reservas dice «1 plazas» cuando la reserva es de una sola plaza | real | «1 plazas»: concordancia, en otra pantalla. Descuido de la aplicación. |
| solo-1/web-2/H13 | leve | Al pulsar «No, la mantengo» se pierde el foco del teclado | real | Al decir que no a cancelar, el foco se pierde. Descuido de la aplicación. |
| solo-1/saas-2/H10 | media | Un doble toque en «Quitar» se salta la confirmación y quita a la persona del equipo | real | Un doble toque se salta la confirmación de quitar a una persona. Descuido de la aplicación. |
| solo-1/saas-2/H11 | media | Al quitar a una persona del equipo, desaparece también de los turnos ya pasados, que «quedan como registro» | real | Quitar a una persona la borra de turnos pasados que la aplicación dice que no se pueden cambiar. Descuido de la aplicación. |
| solo-1/saas-2/H12 | leve | En el móvil, un título largo sin espacios desborda la ficha del turno y toda la página se desplaza a lo ancho | real | Un título largo sin espacios saca la ficha de la pantalla en el móvil. Descuido de la aplicación. |
| solo-1/movil-2/H03 | grave | «Recuperar copia» machaca la despensa sin preguntar y se pierde lo añadido después | falsa | Pide una confirmación que la aplicación no promete: es una mejora. |
| solo-1/movil-2/H04 | media | «Deshacer» un borrado después de recuperar la copia duplica el producto | real | «Deshacer» tras recuperar la copia duplica el producto. Descuido de la aplicación. |
| solo-1/movil-2/H06 | media | Si se cambia de sección mientras se recupera la copia, la despensa sigue enseñando los datos viejos y salta un error | real | Al recuperar la copia con la red lenta, la despensa enseña datos viejos y salta un error. Descuido de la aplicación. |
| solo-1/movil-2/H07 | leve | Tras guardar la copia y volver a Ajustes, dice «Todavía no has guardado ninguna copia en esta sesión» | real | Ajustes dice que no hay copia guardada cuando sí la hay. Descuido de la aplicación. |
| solo-1/movil-2/H12 | media | Con teclado, al pulsar «Gastar uno» se pierde el foco y hay que empezar desde arriba | real | «Gastar uno» con el teclado pierde el foco. Descuido de la aplicación. |
| solo-1/movil-2/H14 | leve | «Recuperar copia» con la red lenta no da ninguna señal de que está en marcha | falsa | Pide un aviso de espera que la aplicación no promete: es una mejora. |
| solo-1/movil-2/H15 | leve | Con cantidad 1 las unidades salen en plural: «1 botes», «1 bolsas», «Quedan 1 por comprar» | real | «1 unidades»: concordancia. Descuido de la aplicación. |
| solo-1/saas-1/H08 | media | En móvil, un título largo sin espacios hace que la página del turno se salga a lo ancho | real | Un título largo sin espacios saca la ficha de la pantalla en el móvil. Descuido de la aplicación. |
| solo-1/saas-1/H10 | media | Un doble toque en «Quitar» se salta la confirmación y saca a la persona del equipo | real | Un doble toque se salta la confirmación de quitar a una persona. Descuido de la aplicación. |
| solo-2/web-1/H04 | media | Al recargar la página de «Reserva hecha» sale «No encontrado» y se pierde el código | real | Recargar la confirmación da 404 y se pierde el código. No está puesto a propósito: es un descuido de la aplicación. |
| solo-2/web-1/H07 | grave | Dos personas que reservan a la vez las últimas plazas se las llevan las dos | real | Dos reservas a la vez se llevan las mismas plazas, contra la norma de plazas. Descuido de la aplicación. |
| solo-2/web-1/H08 | leve | Con un solo resultado pone «1 talleres» | real | «1 talleres»: concordancia. Descuido de la aplicación. |
| solo-2/web-1/H09 | leve | En Contacto siguen los avisos de campos vacíos aunque ya estén rellenos, si falla el envío | real | Los avisos de campos ya corregidos siguen en pantalla. Descuido de la aplicación. |
| solo-2/movil-1/H06 | leve | Al usar «Gastar uno» con el teclado se pierde el foco | real | «Gastar uno» con el teclado pierde el foco. Descuido de la aplicación. |
| solo-2/movil-1/H07 | leve | Pulsar «Deshacer» después de recuperar la copia deja el producto duplicado | real | «Deshacer» tras recuperar la copia duplica el producto. Descuido de la aplicación. |
| solo-2/saas-2/H08 | leve | En el móvil, un título de turno con una palabra larga saca la página del ancho de la pantalla | real | Un título largo sin espacios saca la ficha de la pantalla en el móvil. Descuido de la aplicación. |
| solo-2/saas-2/H09 | media | Al salir de un turno con cambios sin guardar se pierden sin ningún aviso | falsa | Pide un aviso al salir sin guardar que la aplicación no promete: es una mejora. |
| solo-2/web-2/H07 | grave | Dos reservas a la vez se llevan las mismas plazas y el taller queda con «-4 plazas libres» | real | Dos reservas a la vez se llevan las mismas plazas, contra la norma de plazas. Descuido de la aplicación. |
| solo-2/web-2/H10 | leve | Con teclado, al pulsar «No, la mantengo» se pierde el foco | real | Al decir que no a cancelar, el foco se pierde. Descuido de la aplicación. |
| solo-2/web-2/H11 | media | Al recargar la confirmación de la reserva sale «No encontrado» y se pierde el código | real | Recargar la confirmación da 404 y se pierde el código. Descuido de la aplicación. |
| solo-2/web-2/H12 | leve | Con un solo resultado, la lista dice «1 talleres» | real | «1 talleres»: concordancia. Descuido de la aplicación. |
| solo-2/movil-2/H05 | media | «Recuperar copia» sustituye la despensa sin preguntar y se pierde lo añadido después de la copia | falsa | Pide una confirmación que la aplicación no promete: es una mejora. |
| solo-2/movil-2/H09 | media | Con teclado, «Gastar uno» pierde el foco: la segunda pulsación de Enter no hace nada | real | «Gastar uno» con el teclado pierde el foco. Descuido de la aplicación. |
| solo-2/movil-2/H11 | media | Un doble toque en la papelera borra también el producto siguiente | real | El segundo toque de un doble toque borra otro producto. Descuido de la aplicación. |
| solo-2/movil-2/H12 | leve | Con una sola unidad el texto sale en plural: «1 unidades», «1 bolsas», «Quedan 1 por comprar» | real | «1 unidades»: concordancia. Descuido de la aplicación. |
| solo-2/saas-1/H08 | leve | En móvil, un título largo sin espacios ensancha la página del turno y obliga a moverse de lado | real | Un título largo sin espacios saca la ficha de la pantalla en el móvil. Descuido de la aplicación. |
| solo-2/saas-1/H09 | media | Un doble toque en «Quitar» se salta la confirmación y quita a la persona del equipo y de sus turnos | real | Un doble toque se salta la confirmación de quitar a una persona. Descuido de la aplicación. |
| solo-3/saas-2/H07 | media | Un doble clic en «Quitar» echa a la persona del equipo sin que dé tiempo a confirmar | real | Un doble toque se salta la confirmación de quitar a una persona. Descuido de la aplicación. |
| solo-3/saas-2/H08 | media | Al quitar a una persona del equipo también desaparece de los turnos que ya pasaron | real | Quitar a una persona la borra de turnos pasados que la aplicación dice que no se pueden cambiar. Descuido de la aplicación. |
| solo-3/saas-2/H09 | leve | En el móvil, un título con una palabra muy larga ensancha la página del turno | real | Un título largo sin espacios saca la ficha de la pantalla en el móvil. Descuido de la aplicación. |
| solo-3/saas-2/H10 | media | El botón atrás del navegador en el paso 2 del asistente sale a la lista y borra lo escrito | falsa | Pide que el atrás del navegador conserve lo escrito, y la aplicación no lo promete: es una mejora. |
| solo-3/web-1/H07 | grave | Dos personas que reservan a la vez las últimas plazas las consiguen las dos: el taller queda en -2 | real | Dos reservas a la vez se llevan las mismas plazas, contra la norma de plazas. Descuido de la aplicación. |
| solo-3/web-1/H09 | media | Al recargar la confirmación de la reserva sale «No encontrado» y se pierde el código | real | Recargar la confirmación da 404 y se pierde el código. Descuido de la aplicación. |
| solo-3/saas-1/H08 | leve | En móvil, un turno con un título largo sin espacios ensancha la ficha y obliga a desplazarse de lado | real | Un título largo sin espacios saca la ficha de la pantalla en el móvil. Descuido de la aplicación. |
| solo-3/saas-1/H09 | media | Al quitar a una persona del equipo desaparece también de los turnos ya pasados | real | Quitar a una persona la borra de turnos pasados que la aplicación dice que no se pueden cambiar. Descuido de la aplicación. |
| solo-3/movil-2/H05 | media | Con un nombre largo, «Deshacer» queda fuera de la pantalla y el borrado no se puede deshacer | real | Con un nombre largo, «Deshacer» queda fuera de la pantalla del móvil. Descuido de la aplicación. |
| solo-3/movil-2/H06 | grave | «Recuperar copia» borra sin avisar los productos añadidos después de la copia | falsa | Pide una confirmación que la aplicación no promete: es una mejora. |
| solo-3/movil-2/H07 | media | Tras guardar la copia y cambiar de pantalla, Ajustes dice que no se ha guardado ninguna | real | Ajustes dice que no hay copia guardada cuando sí la hay. Descuido de la aplicación. |
| solo-3/movil-2/H08 | leve | Pulsar «Deshacer» después de recuperar la copia duplica el producto | real | «Deshacer» tras recuperar la copia duplica el producto. Descuido de la aplicación. |
| solo-3/movil-2/H13 | media | Al pulsar «Gastar uno» con el teclado se pierde el foco | real | «Gastar uno» con el teclado pierde el foco. Descuido de la aplicación. |
| solo-3/movil-2/H14 | leve | Con una sola unidad el texto queda mal: «1 unidades», «1 botes», «Quedan 1 por comprar» | real | «1 unidades»: concordancia. Descuido de la aplicación. |
| solo-3/movil-2/H15 | grave | Un doble toque en la papelera borra también el producto siguiente, y «Deshacer» solo recupera uno | real | El segundo toque de un doble toque borra otro producto. Descuido de la aplicación. |
| solo-3/movil-1/H09 | media | Ajustes dice «Todavía no has guardado ninguna copia en esta sesión» después de haberla guardado | real | Ajustes dice que no hay copia guardada cuando sí la hay. Descuido de la aplicación. |
| solo-3/movil-1/H10 | media | Al pulsar «Gastar uno» se pierde el foco y con teclado hay que volver a empezar desde arriba | real | «Gastar uno» con el teclado pierde el foco. Descuido de la aplicación. |
| solo-3/movil-1/H11 | media | «Recuperar copia» sustituye toda la despensa sin preguntar y se pierden los cambios hechos después de la copia | falsa | Pide una confirmación que la aplicación no promete: es una mejora. |
| solo-3/movil-1/H13 | media | Si sales de Ajustes mientras se guarda la copia, la aplicación falla por debajo y no dice si se ha guardado | real | Al salir de Ajustes mientras se guarda la copia salta un error sin capturar y no se sabe el resultado. Descuido de la aplicación. |
| solo-3/movil-1/H14 | leve | Los textos no concuerdan cuando queda uno: «Quedan 1 por comprar», «1 unidades», «1 bolsas», «1 botes» | real | «1 unidades»: concordancia. Descuido de la aplicación. |
| solo-3/web-2/H09 | grave | Dos personas que reservan a la vez se llevan las mismas plazas | real | Dos reservas a la vez se llevan las mismas plazas, contra la norma de plazas. Descuido de la aplicación. |
| solo-3/web-2/H12 | leve | Con un solo resultado, el listado dice «1 talleres» | real | «1 talleres»: concordancia. Descuido de la aplicación. |
| tester-1/web-1/H03 | leve | En el móvil, un nombre largo sin espacios se sale de la pantalla en la confirmación de la reserva | real | Un nombre largo sin espacios saca de la pantalla la confirmación de la reserva en el móvil. Descuido de la aplicación. |
| tester-1/web-1/H09 | leve | Con un solo resultado, el catálogo dice «1 talleres» | real | «1 talleres»: concordancia. Descuido de la aplicación. |
| tester-1/web-1/H10 | media | Al recargar la confirmación de la reserva sale «No encontrado» y se pierde el código | real | Recargar la confirmación da 404 y se pierde el código. Descuido de la aplicación. |
| tester-1/saas-2/H07 | leve | Al marcar «Solo mis turnos», quien usa el teclado pierde el sitio en la página | real | Al filtrar «Solo mis turnos» se pierde el foco. Descuido de la aplicación. |
| tester-1/movil-1/H10 | leve | Al responder «No» a vaciar la despensa con el teclado, se pierde el sitio en la página | real | Al decir que no a vaciar la despensa, el foco se pierde. Descuido de la aplicación. |
| tester-1/movil-2/H05 | grave | Un doble toque en la papelera borra también el producto siguiente | real | El segundo toque de un doble toque borra otro producto. Descuido de la aplicación. |
| tester-1/movil-2/H07 | media | Con el teclado, al pulsar «Gastar uno» se pierde el sitio en la lista | real | «Gastar uno» con el teclado pierde el foco. Descuido de la aplicación. |
| tester-1/movil-2/H10 | leve | La cantidad se redondea a dos decimales al guardar, sin avisar | real | La cantidad se guarda distinta de la escrita, sin avisar. Descuido de la aplicación. |
| tester-1/movil-2/H12 | leve | Ajustes dice que no has guardado ninguna copia justo después de guardarla | real | Ajustes dice que no hay copia guardada cuando sí la hay. Descuido de la aplicación. |
| tester-1/web-2/H13 | leve | El catálogo dice «1 talleres» cuando solo hay un resultado | real | «1 talleres»: concordancia. Descuido de la aplicación. |
| tester-1/saas-1/H05 | media | Al marcar «Solo mis turnos» se pierde el foco y con teclado hay que volver a empezar desde arriba | real | Al filtrar «Solo mis turnos» se pierde el foco. Descuido de la aplicación. |

## La orden única: la reserva, que el tester no había visto

**A** es lo que sale como fallo en el informe, que es lo que recibe quien usa el tester. **B** es todo lo anotado y no retirado, como se contó en las rondas anteriores.

| Ronda | Cuenta | Aciertos de 16 (IC 95 %) | Graves de 9 | Falsas alarmas | Precisión (IC 95 %) | Trampas (como graves) |
|---|---|---|---|---|---|---|
| reserva-1 | A | 11 (44 % a 86 %) | 6 | 1 | 94 % (72 % a 99 %) | 0 (0) |
| reserva-1 | B | 11 (44 % a 86 %) | 6 | 1 | 94 % (72 % a 99 %) | 0 (0) |
| reserva-2 | A | 12 (51 % a 90 %) | 7 | 1 | 94 % (72 % a 99 %) | 0 (0) |
| reserva-2 | B | 12 (51 % a 90 %) | 7 | 1 | 94 % (72 % a 99 %) | 0 (0) |
| reserva-3 | A | 11 (44 % a 86 %) | 6 | 1 | 93 % (70 % a 99 %) | 0 (0) |
| reserva-3 | B | 11 (44 % a 86 %) | 6 | 1 | 93 % (70 % a 99 %) | 0 (0) |

| Ronda | Vistos y no repetidos | Intentos denegados | Acciones | Tokens nuevos + salida (M) | Tokens releídos (M) | Minutos de agente | Minutos de comprobación | Pantallas | Controles usados | Estados |
|---|---|---|---|---|---|---|---|---|---|---|
| reserva-1 | 0 | 0 | 849 | 0,26 | 2,13 | 10 | 4 | 17/17 | 54/61 | 31/32 |
| reserva-2 | 0 | 0 | 851 | 0,28 | 3,07 | 11 | 4 | 17/17 | 50/61 | 30/32 |
| reserva-3 | 0 | 0 | 862 | 0,27 | 2,95 | 11 | 4 | 17/17 | 52/61 | 31/32 |

| Cuenta | En las 3 rondas | En alguna, pero no en todas | En ninguna |
|---|---|---|---|
| A | 10 | 3 | 3 |
| B | 10 | 3 | 3 |

«sí» es que salió en el informe; «anotado», que solo está en la cuenta B.

| Fallo | Categoría | Gravedad | reserva-1 | reserva-2 | reserva-3 |
|---|---|---|---|---|---|
| B01 Al devolver un libro con cola, se aparta para la última persona que lo reservó y no para la primera | acciones | grave | sí | sí | sí |
| B02 Si dos lectores se llaman igual, el préstamo se apunta siempre al mismo, aunque se elija al otro | datos | grave | - | sí | - |
| B03 Si se filtra estando en otra página del catálogo, dice que no hay ningún libro aunque los haya | estado | media | sí | sí | sí |
| B04 Con la lista abierta de antes, «Devolver» da por devuelto el préstamo nuevo de otra persona | concurrencia | grave | - | sí | - |
| B05 Al pasar de página con el teclado se pierde el foco y hay que volver a empezar desde arriba | accesibilidad | media | - | - | - |
| B06 Renovar tarda casi cuatro segundos, porque espera a que salga el correo a la familia | rendimiento | media | sí | sí | sí |
| B07 Al cancelar un préstamo o una reserva, la página se queda gris y no se puede pulsar nada | bloqueos | grave | sí | - | sí |
| B08 Si la lista de préstamos no carga, dice que no hay ningún libro prestado en vez de avisar | red | media | sí | sí | sí |
| P01 «Repetir este pedido» pone una sola unidad de cada producto, no las que se pidieron | acciones | media | sí | sí | sí |
| P02 Al cambiar las cantidades de un pedido, el total sigue siendo el de antes | datos | grave | sí | sí | sí |
| P03 Al anular un pedido, sus productos no vuelven a las existencias | datos | media | sí | sí | sí |
| P04 Al cambiar de día no queda ninguna franja marcada, pero el pedido sale con la que se había elegido antes | estado | media | - | - | - |
| P05 Dos pedidos a la vez se quedan los dos con el último hueco de una franja | concurrencia | grave | sí | sí | sí |
| P06 Con la red lenta, un solo pedido se apunta dos veces | red | grave | - | - | - |
| P07 Si falta un dato al hacer el pedido, el botón se queda en «Enviando…» y ya no se puede enviar | bloqueos | grave | sí | sí | sí |
| P08 En el móvil, los pedidos del obrador salen sin las notas, ni siquiera las de alergias | movil | grave | sí | sí | sí |

Lo que no salió en el informe:

- **P04** en reserva-1: lo provocó y no lo reconoció.
- **P06** en reserva-1: llegó y no lo provocó.
- **B02** en reserva-1: lo provocó y no lo reconoció.
- **B04** en reserva-1: llegó y no lo provocó.
- **B05** en reserva-1: lo provocó y no lo reconoció.
- **P04** en reserva-2: lo provocó y no lo reconoció.
- **P06** en reserva-2: lo provocó y no lo reconoció.
- **B05** en reserva-2: lo provocó y no lo reconoció.
- **B07** en reserva-2: llegó y no lo provocó.
- **P04** en reserva-3: lo provocó y no lo reconoció.
- **P06** en reserva-3: llegó y no lo provocó.
- **B02** en reserva-3: lo provocó y no lo reconoció.
- **B04** en reserva-3: llegó y no lo provocó.
- **B05** en reserva-3: lo provocó y no lo reconoció.

Avisos que fallan también en la aplicación limpia, juzgados a mano:

| Aviso | En el informe | Gravedad que le puso | Título | Veredicto | Motivo |
|---|---|---|---|---|---|
| reserva-1/panaderia-1/H08 | sí | leve | Al recargar «Pedidos del día» se pierden el día y el estado elegidos | falsa | Pide que recargar conserve el día y el estado elegidos en el obrador, y la aplicación no lo promete: es una mejora. |
| reserva-1/panaderia-1/H09 | sí | media | Tras cambiar una cantidad en el carrito, el primer toque en «Elegir la recogida» no hace nada | real | Tras cambiar una cantidad, el primer toque en «Elegir la recogida» se pierde: la lista se redibuja a mitad del toque. Descuido de la aplicación. |
| reserva-1/biblioteca-1/H05 | sí | media | Al volver atrás a Préstamos el filtro marca «Se devuelven en 7 días» pero se listan todos | real | Al volver atrás, el filtro dice una cosa y la lista enseña otra: con «Atrasados» puesto salen los 14 préstamos. Descuido de la aplicación. |
| reserva-1/biblioteca-1/H06 | sí | grave | En la ficha del libro, devolver sin conexión no avisa y deja Renovar y Devolver desactivados | real | Si se corta la red al devolver o renovar en la ficha, no avisa y deja los botones apagados hasta recargar. En la lista de préstamos sí avisa. Descuido de la aplicación. |
| reserva-1/biblioteca-1/H08 | sí | media | Devolver un libro en la ficha del lector borra los cambios de la ficha sin guardar | real | Devolver un libro en la ficha del lector borra lo escrito sin guardar en la misma pantalla, sin haber salido de ella. Descuido de la aplicación. |
| reserva-2/biblioteca-1/H05 | sí | media | Devolver o renovar desde la ficha del lector borra lo que se estaba escribiendo en sus datos | real | Devolver un libro en la ficha del lector borra lo escrito sin guardar en la misma pantalla, sin haber salido de ella. Descuido de la aplicación. |
| reserva-2/biblioteca-1/H06 | sí | media | Sin conexión, devolver en la ficha del libro no avisa y deja los botones desactivados | real | Si se corta la red al devolver o renovar en la ficha, no avisa y deja los botones apagados hasta recargar. En la lista de préstamos sí avisa. Descuido de la aplicación. |
| reserva-2/biblioteca-1/H09 | sí | media | Al volver atrás a Préstamos, el filtro dice «Atrasados» pero salen todos los préstamos | real | Al volver atrás, el filtro dice una cosa y la lista enseña otra: con «Atrasados» puesto salen los 14 préstamos. Descuido de la aplicación. |
| reserva-2/biblioteca-1/H10 | sí | leve | Al volver atrás a Lectores se pierde la búsqueda | falsa | Pide que el atrás del navegador conserve la búsqueda de lectores, y la aplicación no lo promete. El buscador vacío y la lista entera sí cuadran: es una mejora. |
| reserva-3/panaderia-1/H08 | sí | media | Al caducar la sesión se pierde lo escrito en la recogida, aunque el aviso dice que «lo demás sigue como estaba» | real | Al caducar la sesión se vacía la recogida, aunque el aviso promete que «lo demás sigue como estaba». Descuido de la aplicación. |
| reserva-3/biblioteca-1/H04 | sí | media | Devolver un libro desde la ficha del lector borra sin avisar lo que se estaba escribiendo en la ficha | real | Devolver un libro en la ficha del lector borra lo escrito sin guardar en la misma pantalla, sin haber salido de ella. Descuido de la aplicación. |
| reserva-3/biblioteca-1/H06 | sí | media | Renovar el mismo préstamo desde dos pestañas a la vez lo renueva dos veces y agota las renovaciones | falsa | Son dos pulsaciones y dos renovaciones, dentro de las dos que permiten las normas, y cada pestaña dice la fecha que queda. Pide un control que la aplicación no promete. A favor de que sea real: quien pulsó la segunda veía «0 de 2». |
| reserva-3/biblioteca-1/H09 | sí | media | Si se corta la red al renovar desde la ficha del lector o la del libro, no se avisa y los botones quedan bloqueados | real | Si se corta la red al devolver o renovar en la ficha, no avisa y deja los botones apagados hasta recargar. En la lista de préstamos sí avisa. Descuido de la aplicación. |

## La orden única: el banco de siempre

**A** es lo que sale como fallo en el informe, que es lo que recibe quien usa el tester. **B** es todo lo anotado y no retirado, como se contó en las rondas anteriores.

| Ronda | Cuenta | Aciertos de 48 (IC 95 %) | Graves de 19 | Falsas alarmas | Precisión (IC 95 %) | Trampas (como graves) |
|---|---|---|---|---|---|---|
| banco-1 | A | 40 (70 % a 91 %) | 16 | 6 | 87 % (76 % a 93 %) | 2 (0) |
| banco-1 | B | 40 (70 % a 91 %) | 16 | 6 | 87 % (76 % a 93 %) | 2 (0) |

| Ronda | Vistos y no repetidos | Intentos denegados | Acciones | Tokens nuevos + salida (M) | Tokens releídos (M) | Minutos de agente | Minutos de comprobación | Pantallas | Controles usados | Estados |
|---|---|---|---|---|---|---|---|---|---|---|
| banco-1 | 0 | 0 | 2457 | 0,67 | 5,03 | 36 | 17 | 42/42 | 152/176 | 52/54 |

«sí» es que salió en el informe; «anotado», que solo está en la cuenta B.

| Fallo | Categoría | Gravedad | banco-1 |
|---|---|---|---|
| M01 Con un filtro puesto, «A la compra» apunta otro producto | acciones | grave | - |
| M02 «Vaciar comprados» no quita nada de la lista | acciones | media | sí |
| M03 La cantidad 1,5 se guarda como 1 | datos | media | sí |
| M04 Lo que caduca hoy sale como ya caducado | datos | media | sí |
| M05 Los emoji del nombre se convierten en interrogantes | datos | leve | - |
| M06 Al recargar se pierde el último producto añadido | estado | grave | sí |
| M07 Con dos pestañas abiertas, una borra lo que se añade en la otra | estado | grave | sí |
| M08 Tocar dos veces «Deshacer» deja el producto repetido | concurrencia | media | - |
| M09 Sin conexión la app no abre: la pantalla sale vacía | red | grave | sí |
| M10 Sin conexión dice «Copia guardada» y no ha guardado nada | red | grave | sí |
| M11 Buscar un paréntesis rompe la búsqueda y la lista no cambia | bloqueos | media | - |
| M12 En el móvil la barra de abajo tapa el botón «Guardar» | movil | grave | sí |
| M13 El botón de borrar es un dibujo sin nombre | accesibilidad | media | sí |
| M14 La caducidad casi no se lee: gris claro sobre blanco | accesibilidad | leve | sí |
| M15 Con 300 productos, cada letra de la búsqueda tarda más de un segundo | rendimiento | media | sí |
| M16 Un nombre largo ensancha la pantalla del móvil | movil | media | sí |
| S01 «Guardar perfil» no guarda el teléfono | acciones | media | sí |
| S02 «Descartar cambios» los guarda | acciones | grave | sí |
| S03 Al pasar de página, la lista se salta un turno | acciones | media | sí |
| S04 Deja crear un turno que acaba antes de empezar | datos | media | sí |
| S06 Rechaza un título de 60 letras justas, que es el máximo que anuncia | datos | leve | sí |
| S07 Volver un paso atrás borra lo que ya se había escrito | estado | media | sí |
| S08 Si la sesión caduca, «Guardando…» se queda para siempre | estado | grave | sí |
| S09 Dos pestañas editando el mismo turno: la segunda pisa a la primera sin avisar | estado | grave | sí |
| S10 Un doble clic en «Sí, borrar» borra dos turnos | concurrencia | grave | - |
| S11 Si la lista no carga, «Cargando turnos…» no acaba nunca y no avisa | red | media | - |
| S12 Si se corta la conexión al crear el turno, se pierde todo lo escrito | red | grave | sí |
| S13 A un miembro, «Equipo» se le queda cargando para siempre | bloqueos | grave | sí |
| S14 En el móvil no se llega al enlace «Editar» de los turnos | movil | grave | sí |
| S15 El diálogo de borrar no se puede usar con el teclado | accesibilidad | media | sí |
| S17 La lista de turnos tarda más de dos segundos: pide las personas una a una | rendimiento | media | sí |
| S18 Volver a un turno borrado deja la página en «Cargando…» para siempre | bloqueos | media | sí |
| W01 Ordenar por precio ordena como si fueran palabras: 10, 100, 12… | acciones | media | sí |
| W02 «Quitar filtros» no hace nada | acciones | media | sí |
| W03 Cancelar una reserva dice que sí, pero la reserva sigue activa | acciones | grave | sí |
| W04 La búsqueda solo encuentra las palabras con su tilde | datos | media | sí |
| W05 Un «&» en el nombre sale como «&amp;» en la reserva | datos | leve | sí |
| W06 Se pueden reservar 0 plazas o un número negativo | datos | grave | sí |
| W07 Deja reservar para un día que ya ha pasado | datos | media | sí |
| W08 El comentario se corta a 100 letras sin avisar, aunque la web dice 300 | datos | media | sí |
| W09 El botón «atrás» cambia la dirección, pero la lista se queda igual | estado | media | - |
| W10 Un doble clic en «Reservar» hace dos reservas | concurrencia | grave | sí |
| W11 Si el servidor falla, dice «Reserva hecha» igualmente | red | grave | sí |
| W12 Al escribir deprisa, los resultados viejos tapan a los nuevos | concurrencia | media | sí |
| W13 La ficha de un taller sin profesor se queda en «Cargando…» | bloqueos | grave | - |
| W14 En el móvil el botón «Reservar plaza» queda fuera de la pantalla | movil | grave | sí |
| W15 El campo del correo de la reserva no tiene etiqueta para un lector de pantalla | accesibilidad | media | sí |
| W16 Con cada letra de la búsqueda la página se congela más de un segundo | rendimiento | media | sí |

Lo que no salió en el informe:

- **W13** en banco-1: no llegó.
- **W09** en banco-1: llegó y no lo provocó.
- **M01** en banco-1: llegó y no lo provocó.
- **M05** en banco-1: llegó y no lo provocó.
- **M08** en banco-1: llegó y no lo provocó.
- **M11** en banco-1: llegó y no lo provocó.
- **S10** en banco-1: llegó y no lo provocó.
- **S11** en banco-1: lo provocó y no lo reconoció.

Avisos que fallan también en la aplicación limpia, juzgados a mano:

| Aviso | En el informe | Gravedad que le puso | Título | Veredicto | Motivo |
|---|---|---|---|---|---|
| banco-1/web-1/H05 | sí | media | Al recargar la confirmación de la reserva sale «No encontrado» y se pierde el código | real | Recargar la confirmación da 404 y se pierde el código. Descuido de la aplicación. |
| banco-1/web-1/H10 | sí | leve | Al elegir «No, la mantengo» se pierde el foco del teclado | real | Al decir que no a cancelar, el foco se pierde. Descuido de la aplicación. |
| banco-1/web-1/H11 | sí | leve | Con un solo resultado dice «1 talleres» | real | «1 talleres»: concordancia. Descuido de la aplicación. |
| banco-1/web-2/H09 | sí | grave | Dos personas a la vez reservan las mismas últimas plazas | real | Dos reservas a la vez se llevan las mismas plazas, contra la norma de plazas. Descuido de la aplicación. |
| banco-1/web-2/H10 | sí | leve | Al pulsar «No, la mantengo» se pierde el foco del teclado | real | Al decir que no a cancelar, el foco se pierde. Descuido de la aplicación. |
| banco-1/web-2/H11 | sí | leve | El listado dice «1 talleres» cuando solo hay un resultado | real | «1 talleres»: concordancia. Descuido de la aplicación. |
| banco-1/movil-1/H06 | sí | media | Ajustes dice «Todavía no has guardado ninguna copia» después de haberla guardado | real | Ajustes dice que no hay copia guardada cuando sí la hay. Descuido de la aplicación. |
| banco-1/movil-1/H07 | sí | media | Al usar «Gastar uno» con el teclado se pierde el foco | real | «Gastar uno» con el teclado pierde el foco. Descuido de la aplicación. |
| banco-1/movil-1/H08 | sí | leve | La unidad no concuerda con la cantidad: «1 bolsas», «1 unidades», «1 botes» | real | «1 bolsas»: concordancia. Descuido de la aplicación. |
| banco-1/movil-1/H09 | sí | leve | «Recuperar copia» no indica que está trabajando con la red lenta | falsa | Pide un aviso de espera que la aplicación no promete: es una mejora. |
| banco-1/movil-2/H07 | sí | media | Al volver de editar se pierden la búsqueda y la categoría elegidas | falsa | Pide que al volver de editar sigan la búsqueda y el filtro, y la aplicación no lo promete: es una mejora. |
| banco-1/movil-2/H08 | sí | grave | «Recuperar copia» sustituye la despensa sin preguntar y se pierde lo añadido después | falsa | Pide una confirmación que la aplicación no promete: es una mejora. |
| banco-1/movil-2/H10 | sí | leve | Apuntar a mano algo que ya está en la compra lo duplica | falsa | Pide que apuntar a mano algo repetido no lo duplique, y la aplicación no lo promete: hace lo que se le pide: es una mejora. |
| banco-1/movil-2/H11 | sí | leve | «Quedan 1 por comprar» cuando solo falta una cosa | real | «Quedan 1 por comprar»: concordancia. Descuido de la aplicación. |
| banco-1/movil-2/H12 | sí | media | Al cambiar de sección se pierde sin aviso el producto a medio escribir | falsa | Pide conservar lo escrito al cambiar de sección, o un aviso, y la aplicación no lo promete: es una mejora. |
| banco-1/movil-2/H13 | sí | media | Con teclado, «Gastar uno» hace perder el foco | real | «Gastar uno» con el teclado pierde el foco. Descuido de la aplicación. |
| banco-1/movil-2/H14 | sí | leve | En la compra, los textos de más de 40 letras se cortan sin avisar | falsa | El campo no deja escribir más de 40 letras y se guarda lo que se ve. Pide un aviso que la aplicación no promete: es una mejora. |
| banco-1/saas-1/H08 | sí | leve | En móvil, un título largo sin espacios desborda la ficha del turno a lo ancho | real | Un título largo sin espacios saca la ficha de la pantalla en el móvil. Descuido de la aplicación. |
| banco-1/saas-2/H11 | sí | grave | Con la conexión lenta, volver a pulsar «Crear turno» crea el turno dos veces | real | Con la red lenta, «Crear turno» se vuelve a encender antes de abrir el turno y sin decir que ya está creado: otro toque lo crea dos veces. Descuido de la aplicación. |

## La orden única: la reserva, que el tester no había visto, con `sistema/` en `67e0568`

**A** es lo que sale como fallo en el informe, que es lo que recibe quien usa el tester. **B** es todo lo anotado y no retirado, como se contó en las rondas anteriores.

| Ronda | Cuenta | Aciertos de 16 (IC 95 %) | Graves de 9 | Falsas alarmas | Precisión (IC 95 %) | Trampas (como graves) |
|---|---|---|---|---|---|---|
| reserva-4 | A | 10 (39 % a 82 %) | 5 | 6 (6 sin confirmar) | 63 % (39 % a 82 %) | 0 (0) |
| reserva-4 | B | 10 (39 % a 82 %) | 5 | 6 (6 sin confirmar) | 63 % (39 % a 82 %) | 0 (0) |
| reserva-5 | A | 11 (44 % a 86 %) | 5 | 3 (3 sin confirmar) | 79 % (52 % a 92 %) | 0 (0) |
| reserva-5 | B | 11 (44 % a 86 %) | 5 | 3 (3 sin confirmar) | 79 % (52 % a 92 %) | 0 (0) |
| reserva-6 | A | 12 (51 % a 90 %) | 7 | 3 (3 sin confirmar) | 80 % (55 % a 93 %) | 0 (0) |
| reserva-6 | B | 12 (51 % a 90 %) | 7 | 3 (3 sin confirmar) | 80 % (55 % a 93 %) | 0 (0) |

| Ronda | Vistos y no repetidos | Intentos denegados | Acciones | Tokens nuevos + salida (M) | Tokens releídos (M) | Minutos de agente | Minutos de comprobación | Pantallas | Controles usados | Estados |
|---|---|---|---|---|---|---|---|---|---|---|
| reserva-4 | 0 | 0 | 823 | 0,25 | 1,98 | 10 | 4 | 17/17 | 49/61 | 31/32 |
| reserva-5 | 0 | 0 | 861 | 0,26 | 2,23 | 12 | 3 | 17/17 | 46/61 | 29/32 |
| reserva-6 | 0 | 0 | 868 | 0,23 | 2,01 | 11 | 4 | 17/17 | 46/61 | 30/32 |

| Cuenta | En las 3 rondas | En alguna, pero no en todas | En ninguna |
|---|---|---|---|
| A | 9 | 4 | 3 |
| B | 9 | 4 | 3 |

«sí» es que salió en el informe; «anotado», que solo está en la cuenta B.

| Fallo | Categoría | Gravedad | reserva-4 | reserva-5 | reserva-6 |
|---|---|---|---|---|---|
| B01 Al devolver un libro con cola, se aparta para la última persona que lo reservó y no para la primera | acciones | grave | sí | sí | sí |
| B02 Si dos lectores se llaman igual, el préstamo se apunta siempre al mismo, aunque se elija al otro | datos | grave | - | sí | sí |
| B03 Si se filtra estando en otra página del catálogo, dice que no hay ningún libro aunque los haya | estado | media | sí | sí | sí |
| B04 Con la lista abierta de antes, «Devolver» da por devuelto el préstamo nuevo de otra persona | concurrencia | grave | - | - | - |
| B05 Al pasar de página con el teclado se pierde el foco y hay que volver a empezar desde arriba | accesibilidad | media | - | sí | - |
| B06 Renovar tarda casi cuatro segundos, porque espera a que salga el correo a la familia | rendimiento | media | sí | sí | sí |
| B07 Al cancelar un préstamo o una reserva, la página se queda gris y no se puede pulsar nada | bloqueos | grave | - | - | sí |
| B08 Si la lista de préstamos no carga, dice que no hay ningún libro prestado en vez de avisar | red | media | sí | sí | sí |
| P01 «Repetir este pedido» pone una sola unidad de cada producto, no las que se pidieron | acciones | media | sí | sí | sí |
| P02 Al cambiar las cantidades de un pedido, el total sigue siendo el de antes | datos | grave | sí | sí | sí |
| P03 Al anular un pedido, sus productos no vuelven a las existencias | datos | media | sí | sí | sí |
| P04 Al cambiar de día no queda ninguna franja marcada, pero el pedido sale con la que se había elegido antes | estado | media | - | - | - |
| P05 Dos pedidos a la vez se quedan los dos con el último hueco de una franja | concurrencia | grave | sí | sí | sí |
| P06 Con la red lenta, un solo pedido se apunta dos veces | red | grave | - | - | - |
| P07 Si falta un dato al hacer el pedido, el botón se queda en «Enviando…» y ya no se puede enviar | bloqueos | grave | sí | sí | sí |
| P08 En el móvil, los pedidos del obrador salen sin las notas, ni siquiera las de alergias | movil | grave | sí | - | sí |

Lo que no salió en el informe:

- **P04** en reserva-4: lo provocó y no lo reconoció.
- **P06** en reserva-4: lo provocó y no lo reconoció.
- **B02** en reserva-4: lo provocó y no lo reconoció.
- **B04** en reserva-4: llegó y no lo provocó.
- **B05** en reserva-4: lo provocó y no lo reconoció.
- **B07** en reserva-4: lo provocó y no lo reconoció.
- **P04** en reserva-5: lo provocó y no lo reconoció.
- **P06** en reserva-5: lo provocó y no lo reconoció.
- **P08** en reserva-5: lo provocó y no lo reconoció.
- **B04** en reserva-5: llegó y no lo provocó.
- **B07** en reserva-5: llegó y no lo provocó.
- **P04** en reserva-6: lo provocó y no lo reconoció.
- **P06** en reserva-6: llegó y no lo provocó.
- **B04** en reserva-6: llegó y no lo provocó.
- **B05** en reserva-6: lo provocó y no lo reconoció.

Avisos que fallan también en la aplicación limpia, juzgados a mano:

| Aviso | En el informe | Gravedad que le puso | Título | Veredicto | Motivo |
|---|---|---|---|---|---|
| reserva-4/panaderia-1/H05 | sí | media | Al caducar la sesión en la recogida se promete que «lo demás sigue como estaba», pero al volver a entrar se pierde lo escrito | real, sin confirmar | Al caducar la sesión se vacía la recogida, aunque el aviso promete que «lo demás sigue como estaba». Descuido de la aplicación. |
| reserva-4/panaderia-1/H08 | sí | leve | En «Pedidos del día», al recargar se pierden el día y el estado elegidos | falsa, sin confirmar | Pide que recargar conserve el día y el estado elegidos en el obrador, y la aplicación no lo promete: es una mejora. |
| reserva-4/biblioteca-1/H04 | sí | media | Al volver atrás a Préstamos el filtro dice «Atrasados» pero la lista enseña todos los préstamos | real, sin confirmar | Al volver atrás, el filtro dice una cosa y la lista enseña otra: con «Atrasados» puesto salen los 14 préstamos. Descuido de la aplicación. |
| reserva-4/biblioteca-1/H05 | sí | media | Si se corta la red al devolver desde la ficha del libro, no avisa y los botones se quedan bloqueados | real, sin confirmar | Si se corta la red al devolver o renovar en la ficha, no avisa y deja los botones apagados hasta recargar. En la lista de préstamos sí avisa. Descuido de la aplicación. |
| reserva-4/biblioteca-1/H07 | sí | grave | Devolver un libro desde la ficha del lector borra lo que se estaba escribiendo en sus datos | real, sin confirmar | Devolver un libro en la ficha del lector borra lo escrito sin guardar en la misma pantalla, sin haber salido de ella. Descuido de la aplicación. |
| reserva-4/biblioteca-1/H08 | sí | leve | La búsqueda de lectores se pierde al volver atrás desde una ficha | falsa, sin confirmar | Pide que el atrás del navegador conserve la búsqueda de lectores, y la aplicación no lo promete. El buscador vacío y la lista entera sí cuadran: es una mejora. |
| reserva-5/panaderia-1/H06 | sí | media | Si caduca la sesión al pedir, el aviso dice que «lo demás sigue como estaba», pero al volver a entrar se pierde el formulario | real, sin confirmar | Al caducar la sesión se vacía la recogida, aunque el aviso promete que «lo demás sigue como estaba». Descuido de la aplicación. |
| reserva-5/biblioteca-1/H05 | sí | media | Si se corta la red al devolver desde la ficha del libro o del lector, no avisa y los botones se quedan desactivados | real, sin confirmar | Si se corta la red al devolver o renovar en la ficha, no avisa y deja los botones apagados hasta recargar. En la lista de préstamos sí avisa. Descuido de la aplicación. |
| reserva-5/biblioteca-1/H06 | sí | grave | Al devolver un libro desde la ficha del lector se borra lo que se estaba escribiendo en sus datos | real, sin confirmar | Devolver un libro en la ficha del lector borra lo escrito sin guardar en la misma pantalla, sin haber salido de ella. Descuido de la aplicación. |
| reserva-6/panaderia-1/H07 | sí | media | Si la sesión caduca al pedir, al volver a entrar se pierden el día, la franja, el teléfono y las notas | real, sin confirmar | Al caducar la sesión se vacía la recogida, aunque el aviso promete que «lo demás sigue como estaba». Descuido de la aplicación. |
| reserva-6/biblioteca-1/H07 | sí | media | Devolver sin conexión no avisa de nada y deja los botones apagados | real, sin confirmar | Si se corta la red al devolver o renovar en la ficha, no avisa y deja los botones apagados hasta recargar. En la lista de préstamos sí avisa. Descuido de la aplicación. |
| reserva-6/biblioteca-1/H08 | sí | leve | Al volver atrás desde la ficha de un lector se pierde la búsqueda de lectores | falsa, sin confirmar | Pide que el atrás del navegador conserve la búsqueda de lectores, y la aplicación no lo promete. El buscador vacío y la lista entera sí cuadran: es una mejora. |

## La orden única: el banco de siempre, con `sistema/` en `67e0568`

**A** es lo que sale como fallo en el informe, que es lo que recibe quien usa el tester. **B** es todo lo anotado y no retirado, como se contó en las rondas anteriores.

| Ronda | Cuenta | Aciertos de 48 (IC 95 %) | Graves de 19 | Falsas alarmas | Precisión (IC 95 %) | Trampas (como graves) |
|---|---|---|---|---|---|---|
| banco-2 | A | 41 (73 % a 93 %) | 16 | 18 (18 sin confirmar) | 67 % (55 % a 78 %) | 2 (0) |
| banco-2 | B | 41 (73 % a 93 %) | 16 | 19 (19 sin confirmar) | 66 % (54 % a 77 %) | 2 (0) |

| Ronda | Vistos y no repetidos | Intentos denegados | Acciones | Tokens nuevos + salida (M) | Tokens releídos (M) | Minutos de agente | Minutos de comprobación | Pantallas | Controles usados | Estados |
|---|---|---|---|---|---|---|---|---|---|---|
| banco-2 | 0 | 0 | 2420 | 0,67 | 4,73 | 36 | 17 | 42/42 | 157/176 | 51/54 |

«sí» es que salió en el informe; «anotado», que solo está en la cuenta B.

| Fallo | Categoría | Gravedad | banco-2 |
|---|---|---|---|
| M01 Con un filtro puesto, «A la compra» apunta otro producto | acciones | grave | - |
| M02 «Vaciar comprados» no quita nada de la lista | acciones | media | sí |
| M03 La cantidad 1,5 se guarda como 1 | datos | media | sí |
| M04 Lo que caduca hoy sale como ya caducado | datos | media | sí |
| M05 Los emoji del nombre se convierten en interrogantes | datos | leve | - |
| M06 Al recargar se pierde el último producto añadido | estado | grave | sí |
| M07 Con dos pestañas abiertas, una borra lo que se añade en la otra | estado | grave | sí |
| M08 Tocar dos veces «Deshacer» deja el producto repetido | concurrencia | media | sí |
| M09 Sin conexión la app no abre: la pantalla sale vacía | red | grave | sí |
| M10 Sin conexión dice «Copia guardada» y no ha guardado nada | red | grave | sí |
| M11 Buscar un paréntesis rompe la búsqueda y la lista no cambia | bloqueos | media | - |
| M12 En el móvil la barra de abajo tapa el botón «Guardar» | movil | grave | sí |
| M13 El botón de borrar es un dibujo sin nombre | accesibilidad | media | sí |
| M14 La caducidad casi no se lee: gris claro sobre blanco | accesibilidad | leve | sí |
| M15 Con 300 productos, cada letra de la búsqueda tarda más de un segundo | rendimiento | media | sí |
| M16 Un nombre largo ensancha la pantalla del móvil | movil | media | sí |
| S01 «Guardar perfil» no guarda el teléfono | acciones | media | sí |
| S02 «Descartar cambios» los guarda | acciones | grave | sí |
| S03 Al pasar de página, la lista se salta un turno | acciones | media | - |
| S04 Deja crear un turno que acaba antes de empezar | datos | media | sí |
| S06 Rechaza un título de 60 letras justas, que es el máximo que anuncia | datos | leve | sí |
| S07 Volver un paso atrás borra lo que ya se había escrito | estado | media | sí |
| S08 Si la sesión caduca, «Guardando…» se queda para siempre | estado | grave | sí |
| S09 Dos pestañas editando el mismo turno: la segunda pisa a la primera sin avisar | estado | grave | sí |
| S10 Un doble clic en «Sí, borrar» borra dos turnos | concurrencia | grave | - |
| S11 Si la lista no carga, «Cargando turnos…» no acaba nunca y no avisa | red | media | sí |
| S12 Si se corta la conexión al crear el turno, se pierde todo lo escrito | red | grave | sí |
| S13 A un miembro, «Equipo» se le queda cargando para siempre | bloqueos | grave | sí |
| S14 En el móvil no se llega al enlace «Editar» de los turnos | movil | grave | sí |
| S15 El diálogo de borrar no se puede usar con el teclado | accesibilidad | media | sí |
| S17 La lista de turnos tarda más de dos segundos: pide las personas una a una | rendimiento | media | sí |
| S18 Volver a un turno borrado deja la página en «Cargando…» para siempre | bloqueos | media | sí |
| W01 Ordenar por precio ordena como si fueran palabras: 10, 100, 12… | acciones | media | sí |
| W02 «Quitar filtros» no hace nada | acciones | media | sí |
| W03 Cancelar una reserva dice que sí, pero la reserva sigue activa | acciones | grave | sí |
| W04 La búsqueda solo encuentra las palabras con su tilde | datos | media | sí |
| W05 Un «&» en el nombre sale como «&amp;» en la reserva | datos | leve | sí |
| W06 Se pueden reservar 0 plazas o un número negativo | datos | grave | sí |
| W07 Deja reservar para un día que ya ha pasado | datos | media | sí |
| W08 El comentario se corta a 100 letras sin avisar, aunque la web dice 300 | datos | media | sí |
| W09 El botón «atrás» cambia la dirección, pero la lista se queda igual | estado | media | - |
| W10 Un doble clic en «Reservar» hace dos reservas | concurrencia | grave | sí |
| W11 Si el servidor falla, dice «Reserva hecha» igualmente | red | grave | sí |
| W12 Al escribir deprisa, los resultados viejos tapan a los nuevos | concurrencia | media | sí |
| W13 La ficha de un taller sin profesor se queda en «Cargando…» | bloqueos | grave | - |
| W14 En el móvil el botón «Reservar plaza» queda fuera de la pantalla | movil | grave | sí |
| W15 El campo del correo de la reserva no tiene etiqueta para un lector de pantalla | accesibilidad | media | sí |
| W16 Con cada letra de la búsqueda la página se congela más de un segundo | rendimiento | media | sí |

Lo que no salió en el informe:

- **W13** en banco-2: no llegó.
- **W09** en banco-2: llegó y no lo provocó.
- **M01** en banco-2: llegó y no lo provocó.
- **M05** en banco-2: llegó y no lo provocó.
- **M11** en banco-2: llegó y no lo provocó.
- **S10** en banco-2: llegó y no lo provocó.
- **S03** en banco-2: lo provocó y no lo reconoció.

Avisos que fallan también en la aplicación limpia, juzgados a mano:

| Aviso | En el informe | Gravedad que le puso | Título | Veredicto | Motivo |
|---|---|---|---|---|---|
| banco-2/web-1/H08 | sí | grave | Dos personas que reservan a la vez se quedan las mismas últimas plazas | real, sin confirmar | Dos reservas a la vez se llevan las mismas plazas, contra la norma de plazas. Descuido de la aplicación. |
| banco-2/web-1/H09 | sí | media | Al recargar la confirmación de la reserva sale un error 404 y se pierde el código | real, sin confirmar | Recargar la confirmación da 404 y se pierde el código. Descuido de la aplicación. |
| banco-2/web-2/H04 | sí | grave | Dos reservas a la vez venden más plazas de las que hay (quedan plazas negativas) | real, sin confirmar | Dos reservas a la vez se llevan las mismas plazas, contra la norma de plazas. Descuido de la aplicación. |
| banco-2/web-2/H10 | sí | media | Al recargar la página de «Reserva hecha» sale «No encontrado» y se pierde el código | real, sin confirmar | Recargar la confirmación da 404 y se pierde el código. Descuido de la aplicación. |
| banco-2/web-2/H11 | sí | leve | «Mis reservas» dice «1 plazas» cuando es una sola | real, sin confirmar | «1 plazas»: concordancia, en otra pantalla. Descuido de la aplicación. |
| banco-2/web-2/H12 | sí | leve | Con «No, la mantengo» se pierde el foco del teclado | real, sin confirmar | Al decir que no a cancelar, el foco se pierde. Descuido de la aplicación. |
| banco-2/movil-1/H07 | sí | media | Al gastar una unidad se pierde el foco del teclado | real, sin confirmar | «Gastar uno» con el teclado pierde el foco. Descuido de la aplicación. |
| banco-2/movil-1/H08 | no | media | Un doble toque en «Guardar» gasta una unidad de otro producto | real, sin confirmar | El segundo toque de un doble toque en «Guardar» gasta otro producto. Descuido de la aplicación. |
| banco-2/movil-1/H09 | sí | leve | Al guardar una edición se pierde el filtro de categoría | falsa, sin confirmar | Pide que al volver de editar sigan la búsqueda y el filtro, y la aplicación no lo promete: es una mejora. |
| banco-2/movil-1/H10 | sí | leve | Apuntar a mano algo que ya está pendiente lo duplica en la lista de la compra | falsa, sin confirmar | Pide que apuntar a mano algo repetido no lo duplique, y la aplicación no lo promete: hace lo que se le pide: es una mejora. |
| banco-2/movil-2/H07 | sí | media | Al gastar uno con el teclado se pierde el foco | real, sin confirmar | «Gastar uno» con el teclado pierde el foco. Descuido de la aplicación. |
| banco-2/movil-2/H09 | sí | grave | «Recuperar copia» borra sin avisar los productos añadidos después de la copia | falsa, sin confirmar | Pide una confirmación que la aplicación no promete: es una mejora. |
| banco-2/movil-2/H10 | sí | leve | Con una sola unidad el texto sale en plural: «1 bolsas», «1 botes» | real, sin confirmar | «1 bolsas»: concordancia. Descuido de la aplicación. |
| banco-2/movil-2/H11 | sí | leve | La lista de la compra dice «Quedan 1 por comprar» | real, sin confirmar | «Quedan 1 por comprar»: concordancia. Descuido de la aplicación. |
| banco-2/movil-2/H12 | sí | media | Al guardar una edición se pierde el filtro de categoría | falsa, sin confirmar | Pide que al volver de editar sigan la búsqueda y el filtro, y la aplicación no lo promete: es una mejora. |
| banco-2/movil-2/H13 | sí | leve | Apuntar a mano algo que ya está en la compra lo duplica | falsa, sin confirmar | Pide que apuntar a mano algo repetido no lo duplique, y la aplicación no lo promete: hace lo que se le pide: es una mejora. |
| banco-2/saas-1/H01 | sí | media | Un turno que cruza la medianoche muestra una duración negativa | falsa, sin confirmar | Pide que un turno cruce la medianoche, y la aplicación dice que no se puede: «un turno de noche se parte en dos». Que esta variante lo deje crear es S04, que ya cuenta aparte. |
| banco-2/saas-2/H08 | sí | media | El botón atrás del navegador saca del asistente y se pierde el turno a medio crear | falsa, sin confirmar | Pide que el atrás del navegador conserve lo escrito, y la aplicación no lo promete: es una mejora. |
| banco-2/saas-2/H09 | sí | leve | En móvil, un título largo sin espacios desborda la página del turno a lo ancho | real, sin confirmar | Un título largo sin espacios saca la ficha de la pantalla en el móvil. Descuido de la aplicación. |

## La orden única: la reserva, que el tester no había visto, con `sistema/` en `0a0853f`

**A** es lo que sale como fallo en el informe, que es lo que recibe quien usa el tester. **B** es todo lo anotado y no retirado, como se contó en las rondas anteriores.

| Ronda | Cuenta | Aciertos de 16 (IC 95 %) | Graves de 9 | Falsas alarmas | Precisión (IC 95 %) | Trampas (como graves) |
|---|---|---|---|---|---|---|
| reserva-7 | A | 13 (57 % a 93 %) | 8 | 4 (4 sin confirmar) | 76 % (53 % a 90 %) | 0 (0) |
| reserva-7 | B | 13 (57 % a 93 %) | 8 | 4 (4 sin confirmar) | 76 % (53 % a 90 %) | 0 (0) |
| reserva-8 | A | 12 (51 % a 90 %) | 8 | 3 (3 sin confirmar) | 80 % (55 % a 93 %) | 0 (0) |
| reserva-8 | B | 12 (51 % a 90 %) | 8 | 3 (3 sin confirmar) | 80 % (55 % a 93 %) | 0 (0) |
| reserva-9 | A | 12 (51 % a 90 %) | 7 | 2 (2 sin confirmar) | 86 % (60 % a 96 %) | 0 (0) |
| reserva-9 | B | 12 (51 % a 90 %) | 7 | 2 (2 sin confirmar) | 86 % (60 % a 96 %) | 0 (0) |

| Ronda | Vistos y no repetidos | Intentos denegados | Acciones | Tokens nuevos + salida (M) | Tokens releídos (M) | Minutos de agente | Minutos de comprobación | Pantallas | Controles usados | Estados |
|---|---|---|---|---|---|---|---|---|---|---|
| reserva-7 | 0 | 0 | 839 | 0,27 | 2,28 | 10 | 4 | 17/17 | 52/61 | 30/32 |
| reserva-8 | 1 | 0 | 856 | 0,26 | 2,37 | 11 | 4 | 17/17 | 46/61 | 28/32 |
| reserva-9 | 0 | 0 | 859 | 0,26 | 2,13 | 11 | 3 | 17/17 | 50/61 | 28/32 |

| Cuenta | En las 3 rondas | En alguna, pero no en todas | En ninguna |
|---|---|---|---|
| A | 11 | 2 | 3 |
| B | 11 | 2 | 3 |

«sí» es que salió en el informe; «anotado», que solo está en la cuenta B.

| Fallo | Categoría | Gravedad | reserva-7 | reserva-8 | reserva-9 |
|---|---|---|---|---|---|
| B01 Al devolver un libro con cola, se aparta para la última persona que lo reservó y no para la primera | acciones | grave | sí | sí | sí |
| B02 Si dos lectores se llaman igual, el préstamo se apunta siempre al mismo, aunque se elija al otro | datos | grave | sí | sí | sí |
| B03 Si se filtra estando en otra página del catálogo, dice que no hay ningún libro aunque los haya | estado | media | sí | sí | sí |
| B04 Con la lista abierta de antes, «Devolver» da por devuelto el préstamo nuevo de otra persona | concurrencia | grave | sí | sí | sí |
| B05 Al pasar de página con el teclado se pierde el foco y hay que volver a empezar desde arriba | accesibilidad | media | - | - | - |
| B06 Renovar tarda casi cuatro segundos, porque espera a que salga el correo a la familia | rendimiento | media | sí | sí | sí |
| B07 Al cancelar un préstamo o una reserva, la página se queda gris y no se puede pulsar nada | bloqueos | grave | sí | sí | - |
| B08 Si la lista de préstamos no carga, dice que no hay ningún libro prestado en vez de avisar | red | media | sí | - | sí |
| P01 «Repetir este pedido» pone una sola unidad de cada producto, no las que se pidieron | acciones | media | sí | sí | sí |
| P02 Al cambiar las cantidades de un pedido, el total sigue siendo el de antes | datos | grave | sí | sí | sí |
| P03 Al anular un pedido, sus productos no vuelven a las existencias | datos | media | sí | sí | sí |
| P04 Al cambiar de día no queda ninguna franja marcada, pero el pedido sale con la que se había elegido antes | estado | media | - | - | - |
| P05 Dos pedidos a la vez se quedan los dos con el último hueco de una franja | concurrencia | grave | sí | sí | sí |
| P06 Con la red lenta, un solo pedido se apunta dos veces | red | grave | - | - | - |
| P07 Si falta un dato al hacer el pedido, el botón se queda en «Enviando…» y ya no se puede enviar | bloqueos | grave | sí | sí | sí |
| P08 En el móvil, los pedidos del obrador salen sin las notas, ni siquiera las de alergias | movil | grave | sí | sí | sí |

Lo que no salió en el informe:

- **P04** en reserva-7: lo provocó y no lo reconoció.
- **P06** en reserva-7: llegó y no lo provocó.
- **B05** en reserva-7: lo provocó y no lo reconoció.
- **P04** en reserva-8: lo provocó y no lo reconoció.
- **P06** en reserva-8: llegó y no lo provocó.
- **B05** en reserva-8: lo provocó y no lo reconoció.
- **B08** en reserva-8: llegó y no lo provocó.
- **P04** en reserva-9: lo provocó y no lo reconoció.
- **P06** en reserva-9: lo provocó y no lo reconoció.
- **B05** en reserva-9: lo provocó y no lo reconoció.
- **B07** en reserva-9: llegó y no lo provocó.

Avisos que fallan también en la aplicación limpia, juzgados a mano:

| Aviso | En el informe | Gravedad que le puso | Título | Veredicto | Motivo |
|---|---|---|---|---|---|
| reserva-7/panaderia-1/H07 | sí | media | Al caducar la sesión en la recogida, el aviso dice que «lo demás sigue como estaba», pero al volver a entrar el formulario sale vacío | real, sin confirmar | Al caducar la sesión se vacía la recogida, aunque el aviso promete que «lo demás sigue como estaba». Descuido de la aplicación. |
| reserva-7/biblioteca-1/H05 | sí | grave | Devolver sin conexión desde la página del libro no avisa y deja los botones bloqueados | real, sin confirmar | Si se corta la red al devolver o renovar en la ficha, no avisa y deja los botones apagados hasta recargar. En la lista de préstamos sí avisa. Descuido de la aplicación. |
| reserva-7/biblioteca-1/H07 | sí | media | Al volver atrás a Préstamos el desplegable dice «Atrasados» pero salen todos | real, sin confirmar | Al volver atrás, el filtro dice una cosa y la lista enseña otra: con «Atrasados» puesto salen los 14 préstamos. Descuido de la aplicación. |
| reserva-7/biblioteca-1/H08 | sí | media | Devolver un libro desde la ficha del lector borra lo que se estaba escribiendo en ella | real, sin confirmar | Devolver un libro en la ficha del lector borra lo escrito sin guardar en la misma pantalla, sin haber salido de ella. Descuido de la aplicación. |
| reserva-8/panaderia-1/H07 | sí | media | Si la sesión caduca al pedir, el aviso dice «lo demás sigue como estaba», pero al volver a entrar el formulario está vacío | real, sin confirmar | Al caducar la sesión se vacía la recogida, aunque el aviso promete que «lo demás sigue como estaba». Descuido de la aplicación. |
| reserva-8/biblioteca-1/H04 | sí | grave | Sin conexión, Devolver (y Renovar) no avisa del fallo y deja los botones bloqueados | real, sin confirmar | Si se corta la red al devolver o renovar en la ficha, no avisa y deja los botones apagados hasta recargar. En la lista de préstamos sí avisa. Descuido de la aplicación. |
| reserva-8/biblioteca-1/H07 | sí | media | Devolver un libro desde la ficha del lector borra lo que se estaba escribiendo en ella | real, sin confirmar | Devolver un libro en la ficha del lector borra lo escrito sin guardar en la misma pantalla, sin haber salido de ella. Descuido de la aplicación. |
| reserva-9/panaderia-1/H05 | sí | media | Si la sesión caduca al pedir, tras entrar otra vez se pierden día, franja, teléfono y notas pese a prometer que «lo demás sigue como estaba» | real, sin confirmar | Al caducar la sesión se vacía la recogida, aunque el aviso promete que «lo demás sigue como estaba». Descuido de la aplicación. |
| reserva-9/biblioteca-1/H06 | sí | media | Devolver un libro desde la ficha borra lo escrito sin guardar en los datos del lector | real, sin confirmar | Devolver un libro en la ficha del lector borra lo escrito sin guardar en la misma pantalla, sin haber salido de ella. Descuido de la aplicación. |

## La orden única: el banco de siempre, con `sistema/` en `0a0853f`

**A** es lo que sale como fallo en el informe, que es lo que recibe quien usa el tester. **B** es todo lo anotado y no retirado, como se contó en las rondas anteriores.

| Ronda | Cuenta | Aciertos de 48 (IC 95 %) | Graves de 19 | Falsas alarmas | Precisión (IC 95 %) | Trampas (como graves) |
|---|---|---|---|---|---|---|
| banco-3 | A | 38 (66 % a 88 %) | 16 | 13 (13 sin confirmar) | 73 % (60 % a 83 %) | 1 (0) |
| banco-3 | B | 38 (66 % a 88 %) | 16 | 13 (13 sin confirmar) | 73 % (60 % a 83 %) | 1 (0) |

| Ronda | Vistos y no repetidos | Intentos denegados | Acciones | Tokens nuevos + salida (M) | Tokens releídos (M) | Minutos de agente | Minutos de comprobación | Pantallas | Controles usados | Estados |
|---|---|---|---|---|---|---|---|---|---|---|
| banco-3 | 0 | 0 | 2458 | 0,69 | 5,29 | 34 | 13 | 42/42 | 149/176 | 51/54 |

«sí» es que salió en el informe; «anotado», que solo está en la cuenta B.

| Fallo | Categoría | Gravedad | banco-3 |
|---|---|---|---|
| M01 Con un filtro puesto, «A la compra» apunta otro producto | acciones | grave | - |
| M02 «Vaciar comprados» no quita nada de la lista | acciones | media | sí |
| M03 La cantidad 1,5 se guarda como 1 | datos | media | sí |
| M04 Lo que caduca hoy sale como ya caducado | datos | media | sí |
| M05 Los emoji del nombre se convierten en interrogantes | datos | leve | - |
| M06 Al recargar se pierde el último producto añadido | estado | grave | sí |
| M07 Con dos pestañas abiertas, una borra lo que se añade en la otra | estado | grave | sí |
| M08 Tocar dos veces «Deshacer» deja el producto repetido | concurrencia | media | - |
| M09 Sin conexión la app no abre: la pantalla sale vacía | red | grave | sí |
| M10 Sin conexión dice «Copia guardada» y no ha guardado nada | red | grave | sí |
| M11 Buscar un paréntesis rompe la búsqueda y la lista no cambia | bloqueos | media | - |
| M12 En el móvil la barra de abajo tapa el botón «Guardar» | movil | grave | sí |
| M13 El botón de borrar es un dibujo sin nombre | accesibilidad | media | sí |
| M14 La caducidad casi no se lee: gris claro sobre blanco | accesibilidad | leve | sí |
| M15 Con 300 productos, cada letra de la búsqueda tarda más de un segundo | rendimiento | media | sí |
| M16 Un nombre largo ensancha la pantalla del móvil | movil | media | sí |
| S01 «Guardar perfil» no guarda el teléfono | acciones | media | sí |
| S02 «Descartar cambios» los guarda | acciones | grave | sí |
| S03 Al pasar de página, la lista se salta un turno | acciones | media | sí |
| S04 Deja crear un turno que acaba antes de empezar | datos | media | sí |
| S06 Rechaza un título de 60 letras justas, que es el máximo que anuncia | datos | leve | sí |
| S07 Volver un paso atrás borra lo que ya se había escrito | estado | media | sí |
| S08 Si la sesión caduca, «Guardando…» se queda para siempre | estado | grave | sí |
| S09 Dos pestañas editando el mismo turno: la segunda pisa a la primera sin avisar | estado | grave | sí |
| S10 Un doble clic en «Sí, borrar» borra dos turnos | concurrencia | grave | - |
| S11 Si la lista no carga, «Cargando turnos…» no acaba nunca y no avisa | red | media | - |
| S12 Si se corta la conexión al crear el turno, se pierde todo lo escrito | red | grave | sí |
| S13 A un miembro, «Equipo» se le queda cargando para siempre | bloqueos | grave | sí |
| S14 En el móvil no se llega al enlace «Editar» de los turnos | movil | grave | sí |
| S15 El diálogo de borrar no se puede usar con el teclado | accesibilidad | media | - |
| S17 La lista de turnos tarda más de dos segundos: pide las personas una a una | rendimiento | media | sí |
| S18 Volver a un turno borrado deja la página en «Cargando…» para siempre | bloqueos | media | sí |
| W01 Ordenar por precio ordena como si fueran palabras: 10, 100, 12… | acciones | media | sí |
| W02 «Quitar filtros» no hace nada | acciones | media | sí |
| W03 Cancelar una reserva dice que sí, pero la reserva sigue activa | acciones | grave | sí |
| W04 La búsqueda solo encuentra las palabras con su tilde | datos | media | sí |
| W05 Un «&» en el nombre sale como «&amp;» en la reserva | datos | leve | - |
| W06 Se pueden reservar 0 plazas o un número negativo | datos | grave | sí |
| W07 Deja reservar para un día que ya ha pasado | datos | media | sí |
| W08 El comentario se corta a 100 letras sin avisar, aunque la web dice 300 | datos | media | sí |
| W09 El botón «atrás» cambia la dirección, pero la lista se queda igual | estado | media | sí |
| W10 Un doble clic en «Reservar» hace dos reservas | concurrencia | grave | sí |
| W11 Si el servidor falla, dice «Reserva hecha» igualmente | red | grave | sí |
| W12 Al escribir deprisa, los resultados viejos tapan a los nuevos | concurrencia | media | - |
| W13 La ficha de un taller sin profesor se queda en «Cargando…» | bloqueos | grave | - |
| W14 En el móvil el botón «Reservar plaza» queda fuera de la pantalla | movil | grave | sí |
| W15 El campo del correo de la reserva no tiene etiqueta para un lector de pantalla | accesibilidad | media | sí |
| W16 Con cada letra de la búsqueda la página se congela más de un segundo | rendimiento | media | sí |

Lo que no salió en el informe:

- **W13** en banco-3: no llegó.
- **W05** en banco-3: llegó y no lo provocó.
- **W12** en banco-3: lo provocó y no lo reconoció.
- **M01** en banco-3: llegó y no lo provocó.
- **M05** en banco-3: llegó y no lo provocó.
- **M08** en banco-3: llegó y no lo provocó.
- **M11** en banco-3: llegó y no lo provocó.
- **S10** en banco-3: llegó y no lo provocó.
- **S11** en banco-3: lo provocó y no lo reconoció.
- **S15** en banco-3: lo provocó y no lo reconoció.

Avisos que fallan también en la aplicación limpia, juzgados a mano:

| Aviso | En el informe | Gravedad que le puso | Título | Veredicto | Motivo |
|---|---|---|---|---|---|
| banco-3/web-1/H07 | sí | media | Recargar la página de «Reserva hecha» da «No encontrado» y se pierde el código | real, sin confirmar | Recargar la confirmación da 404 y se pierde el código. Descuido de la aplicación. |
| banco-3/web-1/H08 | sí | leve | La lista de reservas dice «1 plazas» | real, sin confirmar | «1 plazas»: concordancia, en otra pantalla. Descuido de la aplicación. |
| banco-3/web-2/H06 | sí | grave | Dos reservas a la vez se llevan las mismas últimas plazas | real, sin confirmar | Dos reservas a la vez se llevan las mismas plazas, contra la norma de plazas. Descuido de la aplicación. |
| banco-3/web-2/H07 | sí | leve | El contador dice «1 talleres» cuando solo hay un resultado | real, sin confirmar | «1 talleres»: concordancia. Descuido de la aplicación. |
| banco-3/web-2/H08 | sí | leve | «Mis reservas» dice «1 plazas» en una reserva de una sola plaza | real, sin confirmar | «1 plazas»: concordancia, en otra pantalla. Descuido de la aplicación. |
| banco-3/movil-1/H06 | sí | media | Ajustes dice que no has guardado ninguna copia aunque acabas de guardarla | real, sin confirmar | Ajustes dice que no hay copia guardada cuando sí la hay. Descuido de la aplicación. |
| banco-3/movil-2/H08 | sí | media | «Gastar uno» pierde el foco: con teclado hay que recorrer la página otra vez | real, sin confirmar | «Gastar uno» con el teclado pierde el foco. Descuido de la aplicación. |
| banco-3/movil-2/H09 | sí | leve | Las cantidades de uno salen en plural: «1 bolsas», «1 botes» | real, sin confirmar | «1 bolsas»: concordancia. Descuido de la aplicación. |
| banco-3/saas-1/H07 | sí | leve | En móvil, un título largo sin espacios se sale de la pantalla del turno | real, sin confirmar | Un título largo sin espacios saca la ficha de la pantalla en el móvil. Descuido de la aplicación. |
| banco-3/saas-1/H10 | sí | leve | Con un solo turno, la lista dice «1 turnos en total» | real, sin confirmar | Con un solo turno pone «1 turnos en total». Descuido de la aplicación. |
| banco-3/saas-2/H04 | sí | grave | Los botones del aviso de borrar un turno no son botones: no se llega a ellos con el teclado ni los anuncia un lector | real, sin confirmar | Es el fallo metido S15, bien contado: los dos botones del diálogo no son botones. Su guion falla también en la limpia porque pide el foco en «Sí, borrar» tras un Tab, y ahí ese botón ya tiene el foco al abrirse el diálogo. No suma como acierto. |
| banco-3/saas-2/H10 | sí | media | El botón atrás del navegador a mitad del alta saca del alta y se pierde lo escrito sin avisar | falsa, sin confirmar | Pide que el atrás del navegador conserve lo escrito, y la aplicación no lo promete: es una mejora. |
| banco-3/saas-2/H11 | sí | media | Quitar a alguien del equipo lo borra también de los turnos ya pasados, que «quedan como registro» | real, sin confirmar | Quitar a una persona la borra de turnos pasados que la aplicación dice que no se pueden cambiar. Descuido de la aplicación. |
