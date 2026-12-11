---
id: sexenios
title: Sexenios
sidebar_label: Sexenios
---

# Sexenios

Esta funcionalidad te ayuda a **llevar el registro de tus sexenios** (de investigación y de transferencia), a ver **cuándo puedes solicitar el siguiente** y a **preparar la justificación** de las aportaciones que presentarás a la ANECA.

:::note[Science Manager no evalúa]

La aplicación **no puntúa ni evalúa** tus aportaciones, y no incluye la lista oficial de campos de la convocatoria. Reúne tus datos y tus textos en un documento que luego copias en la solicitud de la ANECA.

:::

## Dónde está

Cada persona tiene su apartado de sexenios dentro de su perfil (consulta [Perfil de una Persona](./10-member-profile.md)):

1. **Resumen en la portada del perfil.** La tarjeta **Sexenios** muestra cuántos sexenios de **Investigación** y de **Transferencia** tiene concedidos, el **próximo sexenio de investigación**, cuándo podrás solicitarlo y una barra de avance.
2. **Pestaña Sexenios.** Se abre desde el menú **⋮** del perfil, o pulsando la tarjeta. Tiene los periodos, el formulario para añadir uno y el acceso a la justificación.

![Tarjeta Sexenios en la portada del perfil, con los contadores y la barra de avance del próximo periodo](/img/docs/02-core-features/12-sexenios-card.png)

*Tarjeta **Sexenios** del perfil: 2 de investigación, 0 de transferencia y el próximo periodo con su avance.*

## Permisos requeridos

:::info[Permisos requeridos]

- **Ver el resumen** (contadores, periodos y estados): cualquier miembro del grupo.
- **Ver el detalle** (todos los periodos, documentos y justificación): la propia persona, los **Manager** del grupo y el administrador.
- **Añadir, editar o eliminar sexenios:** la propia persona (si cumple la condición de abajo), los **Manager** del grupo y el administrador.
- **Preparar la justificación:** los mismos que pueden editar.

:::

:::warning[Quién puede registrar sexenios]

Solo pueden registrar sexenios las personas que **tienen o han tenido un contrato posdoctoral o una plaza académica permanente**. Si la persona aún no tiene esa vinculación, el perfil muestra el aviso «Esta persona aún no tiene una vinculación de nivel posdoctoral o superior, por lo que no se pueden registrar sexenios». Un Manager puede registrarlos igualmente para otra persona **siempre que cumpla esa condición**.

:::

## La pestaña Sexenios

![Pestaña Sexenios con las líneas de tiempo, el formulario para añadir y la lista de periodos](/img/docs/02-core-features/12-sexenios-tab.png)

*Pestaña **Sexenios**: líneas de tiempo de investigación y transferencia, formulario para añadir y lista de periodos.*

- **Sexenios de investigación.** Una línea de tiempo con cada periodo coloreado por su estado, una marca roja para **Hoy** y el **próximo periodo** con trazo discontinuo. Debajo, el texto «Próximo periodo de investigación: 2026–2031. Podrás solicitarlo a partir de 2032».
- **Sexenios de transferencia.** Solo registro histórico. No tiene periodo siguiente.
- **Todos los periodos.** La lista de todo lo registrado, del más reciente al más antiguo, con el botón **Editar** de cada fila.

### Estados de un sexenio

| Estado | Significado |
|---|---|
| **Concedido** | La ANECA lo ha concedido. Solo los concedidos cuentan en los contadores y mueven el próximo periodo. |
| **Solicitado** | Presentado y pendiente de resolución. |
| **En preparación** | Lo estás preparando. Es el estado para el que usas la justificación. |
| **Denegado** | Resuelto en negativo. No bloquea otros periodos ni es bloqueado por ellos. |

### El próximo periodo y la barra de avance

El próximo periodo de investigación empieza **el año siguiente al fin del último sexenio concedido** y dura **6 años**. Se podrá solicitar **el año después de que termine**.

La **barra de avance** indica qué parte de ese próximo periodo ha transcurrido, contando **años naturales completos** (el año en curso cuenta como transcurrido). Por ejemplo, con el último concedido 2020–2025 y el próximo 2026–2031, en 2026 la barra marca **17 %** y dice «Quedan 5 años del periodo». Al terminar el periodo llega al **100 %** y aparece «Ya puedes solicitarlo».

:::info[Cuándo no hay barra]

Si la persona **no tiene ningún sexenio de investigación concedido**, no hay un «último concedido» del que partir, así que no se muestra la barra ni el próximo periodo: aparece «Aún no hay un próximo periodo de investigación». Lo mismo pasa si la persona no tiene una vinculación elegible. Los sexenios en preparación, solicitados o denegados, y los de transferencia, no mueven el pronóstico.

:::

## Añadir un sexenio

En el formulario **Añadir sexenio** (columna derecha de la pestaña):

1. Elige el **Tipo**: **Investigación** o **Transferencia**.
2. Escribe el año de **Desde** o el de **Hasta**. En los sexenios de **investigación** el otro año se **rellena solo**: un sexenio dura exactamente **6 años**, así que *Hasta = Desde + 5* (si escribes Hasta = 2025, Desde pasa a 2020).
3. Elige el **Estado**.
4. Opcionalmente adjunta un **documento PDF** (por ejemplo, la resolución).
5. Pulsa **Guardar sexenio**.

![Formulario Añadir sexenio con el aviso de que los años se solapan con un sexenio ya registrado](/img/docs/02-core-features/12-sexenios-add-overlap.png)

*El formulario avisa antes de guardar: ya existe un sexenio de investigación en 2020–2025 y los años no pueden solaparse.*

:::warning[Reglas de los años]

- **Investigación: exactamente 6 años.** Un periodo de 5 años, por ejemplo 2010–2014, no se puede guardar.
- **Transferencia: sin duración fija.** Se admiten periodos de otra longitud, como el de un solo año de la convocatoria piloto de 2018.
- **No se pueden solapar** dos periodos **del mismo tipo** de la misma persona. Dos periodos consecutivos sí (2010–2015 y 2016–2021). Investigación y transferencia no se afectan entre sí.
- Los periodos **Denegados** se ignoran en esta comprobación.
- El formulario avisa del solape **antes de guardar** y desactiva el botón; el servidor lo vuelve a comprobar.

:::

### Editar o eliminar

Pulsa **Editar** en la fila de **Todos los periodos**. Puedes cambiar tipo, años y estado, gestionar el documento y **Eliminar sexenio** (te pide confirmación). Si el sexenio ya tiene una justificación, **debe seguir siendo de investigación**: elimina antes la justificación para cambiar el tipo.

## Preparar la justificación

Solo los sexenios de **investigación** tienen justificación, en cualquier estado. En la fila del sexenio, o bajo la línea de tiempo si es el que tienes en curso, aparece un enlace:

- **Preparar justificación**, si aún no existe. Al abrirla, pulsa **Empezar justificación**.
- **Añadir publicaciones**, mientras falten aportaciones por elegir (muestra «n de 5»).
- **Ver justificación**, cuando están todas elegidas.

La justificación es un asistente de **tres pasos**, que puedes recorrer en cualquier orden con los botones de arriba. Todo se **guarda automáticamente**.

### Paso 1 · Elegir publicaciones

![Paso 1 del asistente: lista de publicaciones del periodo y huecos de aportaciones principales y suplentes](/img/docs/02-core-features/12-sexenios-wizard-step1.png)

*Paso 1: tus publicaciones del periodo a la izquierda; los huecos de principales y suplentes a la derecha.*

- Arriba a la derecha indica **cuántas te piden**: **principales** y **suplentes**. Por defecto 5 y 2; cámbialo si la convocatoria pide otro número.
- La lista **Mis publicaciones** muestra solo las publicaciones **de las que eres autor y con fecha dentro del periodo** del sexenio. Cada una indica año, revista, cuartil JCR, citas y si eres primer autor o está en acceso abierto.
- Busca por **título o DOI**, ordena por **Más recientes** o **Más citadas** y usa los filtros rápidos **Q1**, **Primer autor**, **Acceso abierto** y **Ya elegidas**.
- Pulsa **+ Principal** o **+ Suplente** para asignar la publicación a un hueco; **Quitar** la libera. Una publicación solo puede elegirse **una vez** por justificación.

### Paso 2 · Redactar cada aportación

![Paso 2 del asistente: formulario con los apartados de una aportación](/img/docs/02-core-features/12-sexenios-wizard-step2.png)

*Paso 2: a la izquierda las aportaciones elegidas; a la derecha los apartados de la seleccionada.*

Los datos de la publicación (título, autores, revista, DOI, cuartil, JIF y citas) **se leen de la publicación**: no hace falta teclearlos. Para cada aportación rellenas los apartados que pide la ANECA:

1. **Contribución personal**: qué hiciste tú en el trabajo.
2. **Resumen breve**: objetivos, resultados y originalidad.
3. **Relevancia del impacto**: por qué es relevante y qué impacto ha tenido.
4. **Depósito en repositorio**: enlace a la copia en abierto. Se rellena con el dato de la publicación si existe; puedes cambiarlo.
5. **Fecha de inclusión en el repositorio** (opcional).
6. **Declaración de IA generativa**: «No se ha usado IA generativa», o «Sí» con la herramienta y el uso.

Además, **Añadir otra evidencia (opcional)**. Cada aportación muestra «n de 5 apartados» y pasa a **Completa** cuando tiene los tres textos (1 a 3), el depósito en repositorio (4) y la declaración de IA (6; si dices que sí, con su descripción). La fecha de inclusión (5) y la otra evidencia son opcionales y no cuentan. Usa **Anterior** y **Siguiente** para moverte entre aportaciones; en la última, el botón lleva al paso 3.

### Paso 3 · Campo y exportación

![Paso 3 del asistente: campo CNEAI, periodo declarado y exportación](/img/docs/02-core-features/12-sexenios-wizard-step3.png)

*Paso 3: resumen de aportaciones, campo y subcampo CNEAI, periodo declarado y exportación.*

- A la izquierda, el resumen de **Aportaciones** con cuáles están completas y enlaces para completarlas.
- Elige el **Campo CNEAI** y, si lo tiene, el **Subcampo**. La lista la mantiene el Manager del grupo (consulta [Campos de sexenios](../04-administration/07-sexenio-fields.md)).
- El **Periodo declarado** se toma del sexenio (del 1 de enero del primer año al 31 de diciembre del último).
- **Vista previa** abre el documento en pantalla.
- **Descargar Word (.docx)** descarga el documento para copiarlo en la solicitud.

![Vista previa de la justificación, con los datos de cada aportación y los apartados pendientes marcados](/img/docs/02-core-features/12-sexenios-preview.png)

*La **Vista previa** muestra lo mismo que el Word, con lo que falta marcado como «Pendiente».*

:::tip[Puedes exportar aunque falten apartados]

Los apartados sin rellenar se marcan como **Pendiente**, tanto en la vista previa como en el Word. Así puedes descargar un borrador en cualquier momento. El Word es editable.

:::

:::note[Citas, cuartil y JIF]

El Word y la vista previa muestran siempre **Cuartil JCR**, **JIF** y **Citas**. Si de una publicación no hay dato, aparece **sin datos** en lugar de omitirse. Las citas proceden de OpenAlex: si una publicación no las tiene, es que aún no se han sincronizado para ella.

:::
