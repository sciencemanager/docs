---
id: member-profile
title: Perfil de una Persona
sidebar_label: Perfil de una Persona
---

# Perfil de una Persona

La ficha de cada miembro del equipo es su **perfil**: un único lugar donde se ven todas sus contribuciones al grupo. Desde ella consultas sus publicaciones, los proyectos en los que participa, sus eventos y divulgación, sus patentes, sus capítulos de libro, su formación, sus estancias y sus contratos, sin recorrer cada módulo por separado.

Se llega desde **Equipo → Equipo** pulsando sobre el nombre de la persona. La dirección tiene la forma `/<grupo>/teams/<nombre-apellido>`; por ejemplo, `/nanotech-lab/teams/carlos-garcia`.

:::note[Un enlace estable por persona]

El nombre en la dirección es un identificador legible (*slug*). Los enlaces antiguos con un código largo siguen funcionando, pero el navegador los sustituye por el enlace corto. Cada pestaña tiene además su propia dirección, así que puedes copiarla, enviarla o recargarla sin perder el sitio.

:::

## 🧱 Estructura del perfil \{#estructura-del-perfil}

Bajo la cabecera con el avatar y el nombre de la persona, las secciones se abren desde el menú **⋮** (a la derecha del nombre): diez secciones, más una undécima, **CV**, que solo ven la propia persona, los **Reviewer** y los **Manager**. La propia persona también tiene **CV** en el menú lateral, bajo *Mi cuenta*.

| Sección | Qué contiene | Dirección |
|---|---|---|
| **Detalles** | Datos personales e identificadores. | `/teams/carlos-garcia` |
| **Perfil académico** | Titulaciones y tesis. | `…/academic-profile` |
| **Proyectos** | Proyectos en los que participa. | `…/projects` |
| **Publicaciones** | Artículos en los que figura como autor. | `…/publications` |
| **Eventos** | Contribuciones a congresos y actividades de divulgación. | `…/events` |
| **Estancias** | Estancias de investigación. | `…/stays` |
| **Patentes** | Patentes en las que figura como autor o inventor. | `…/patents` |
| **Capítulos de libro** | Capítulos de libro en los que figura como autor. | `…/book-chapters` |
| **Vinculaciones** | Contratos con el grupo. | `…/employment-records` |
| **Sexenios** | Sexenios de investigación y de transferencia, y su justificación. | `…/sexenios` |
| **CV** | Currículums generados a partir de todos los datos anteriores. | `…/cv` |

Si escribes una sección que no existe, se muestra **Detalles**.

**Cada pestaña reúne datos de un módulo:**

```mermaid
flowchart LR
    P(["👤 Perfil"])
    P --> T1["🧾 Detalles"] --> M1(["Equipo"])
    P --> T2["🎓 Perfil académico"] --> M2(["Dirección Académica"])
    P --> T3["🗂️ Proyectos"] --> M3(["Proyectos"])
    P --> T4["📚 Publicaciones"] --> M4(["Publicaciones"])
    P --> T5["🎤 Eventos"] --> M5(["Eventos"])
    P --> T6["✈️ Estancias"] --> M6(["Estancias"])
    P --> T7["💡 Patentes"] --> M7(["Patentes"])
    P --> T8["📖 Capítulos de libro"] --> M8(["Capítulos de Libro"])
    P --> T9["📑 Vinculaciones"] --> M9(["Vinculación con el Equipo"])
    P --> T10["🏅 Sexenios"] --> M10(["Sexenios"])
    P --> T11["📄 CV"] --> M11(["Currículum (CV)"])
```

### Cabecera: avatar, nombre y categoría \{#cabecera}

Bajo el nombre, junto al avatar, se muestra la **categoría** de la vinculación vigente de la persona (por ejemplo «Investigador Postdoctoral», «Personal de Gestión de Proyectos» o «Catedrático de Universidad»): es el mismo valor que la columna **Categoría** de la tabla de Equipo. Si no tiene ninguna vinculación en vigor, no se muestra nada.

## 🧾 Detalles \{#detalles}

Es la portada del perfil, en **dos columnas** (con menos de 1100 px de ancho se apilan en una). Cada cifra indica de dónde procede.

**Columna izquierda**

- **Datos personales:** **Nombre**, **Apellidos**, **Segundo apellido**, **Correo electrónico**, **ORCID**, **ResearcherID (WOS)**, **Director / supervisor**, **Institución actual** (la afiliación actual según el proveedor; si hay varias, las demás aparecen al pasar el ratón sobre «+N») y un enlace **Ver perfil** al perfil de autor en OpenAlex. En una fila a todo el ancho, **Firmas de autor**: todos los nombres con los que esta persona figura como autora en publicaciones y trabajos (los registros de *Autores* vinculados a su usuario), separados por «·».
- **Publicaciones más relevantes:** tres publicaciones de Science Manager con año, autores, revista, citas, cuartil JCR, JIF, tipo y *Open Access*. Arriba tienes un **buscador** y los desplegables de **Año**, **Tipo** (solo los valores que esa persona tiene) y orden (**Más relevantes: citas**, **Más recientes**, **Más antiguas**). **Ver todas las publicaciones →** abre la sección Publicaciones.
- **Sexenios:** contadores de sexenios **Investigación** y **Transferencia** concedidos, el próximo sexenio de investigación con su estado y una barra de avance. Al pulsarla se abre la pestaña **Sexenios**; consulta [Sexenios](./12-sexenios.md).

**Columna derecha**

- **Resumen** (junto al título hay un icono de información con el detalle de las cifras): **Publicaciones**, **Citas**, **Índice h**, **Índice i10** (si el proveedor lo da), **Proyectos** y **Eventos**. Publicaciones, citas e índices son del proveedor elegido por el grupo (hoy OpenAlex); proyectos y eventos, de Science Manager. El icono de información explica de cuántas obras salen las citas («Citas 1.128 · de 54 obras registradas en OpenAlex») y que OpenAlex y Science Manager pueden contar obras distintas: en el tooltip se ven **ambas** cifras. Debajo, un gráfico de barras de **publicaciones por año** (al pasar el ratón por una barra aparece «año: n»; el eje empieza en el primer año que devuelve el proveedor). **Ver evolución de citas** abre, solo al pulsarlo, la evolución a partir del historial de actualizaciones (hacen falta al menos dos). Al pie: «Fuente: OpenAlex · sincronizado el …» y **Ver en OpenAlex**.
- **Líneas de investigación:** los temas del autor según el proveedor, con el número de obras. Se ven **tres**; si hay más aparece **Ver todas (N)**, que despliega el resto, y **Ver menos**, que vuelve a mostrar tres.
- **Instituciones colaboradoras:** con su número de obras. Igual que las líneas de investigación: **tres** y un botón **Ver todas (N)** / **Ver menos**.

El botón **Actualizar** de la tarjeta Resumen solo lo ven los **Manager** y **Admin**, y sincroniza a esa persona. Los miembros no pueden sincronizarse a sí mismos (el servidor lo rechaza con 403); cualquier miembro del grupo ve los resultados.

:::info[Cuando no hay datos del proveedor]

La tarjeta Resumen nunca muestra ceros que parezcan datos. Explica el motivo: **no hay ORCID registrado** (el ORCID es la única forma de identificar a la persona en OpenAlex), **las métricas de autor no están activadas** en el grupo, **todavía no se ha sincronizado**, **no se ha encontrado ningún autor** con ese ORCID, o **la última actualización falló**. Si hay una actualización anterior correcta, se muestra esa. Los contadores de Science Manager sí se ven siempre. Cómo se activa y se lanza la sincronización: **Administración → Conexiones con terceros**.

:::

![Pestaña Detalles del perfil de Carlos García López](/img/docs/02-core-features/56-member-profile-details.png)
*Pestaña **Detalles** vista por un usuario sin rol de revisión: no se muestran nacionalidad, DNI ni fecha de nacimiento.*

:::warning[Datos personales protegidos]

**Nacionalidad**, **DNI / Identificación** y **Fecha de nacimiento** solo los ven los **Reviewer**, los **Manager** y la propia persona. Para el resto no aparecen y tampoco se indica si están rellenados.

:::

Si la persona aún no tiene perfil académico, no se muestran los identificadores ni los sexenios y aparece un aviso en su lugar.

## 📚 Publicaciones \{#publicaciones}

Es **exactamente la misma tabla** del módulo [Publicaciones](./publications), limitada a esta persona: con su cuadro de búsqueda (título o DOI), el panel de filtros, la tabla (**Título**, **Autores**, **Revista**, **Año** y **Citas**; con **Columnas** se activan **Tipo**, **DOI** y **Fecha de creación**), el selector **Tabla / Tarjetas** y la paginación. Un candado verde indica acceso abierto. Igual que en el listado general, solo el título (abre la publicación) y la revista (abre su ficha) son enlaces.

![Publicaciones de un miembro (vista de User)](/img/docs/publications/member-publications-user.png)
*Pestaña **Publicaciones**, vista de User.*

![Publicaciones de un miembro (vista de Contributor)](/img/docs/publications/member-publications-contributor.png)
*Vista de Contributor.*

![Publicaciones de un miembro (vista de Manager)](/img/docs/publications/member-publications-manager.png)
*Vista de Manager.*

Se buscan por la **persona**, no por un nombre concreto: si firma con variantes de su nombre, se muestran todas sus publicaciones. Desde aquí no se pueden crear publicaciones; para ello usa el módulo de Publicaciones.

## 🗂️ Proyectos \{#proyectos}

Lista los proyectos en los que la persona tiene una participación activa, ya sea como **IP**, como miembro del **equipo de investigación** o del **equipo de trabajo**. Es la misma tabla que el módulo [Proyectos](./01-projects.md): **Título** (con la entidad financiadora y el código), **IP**, **Fechas**, **Estado**, **Importe** y **Avance**, con los filtros rápidos **Activos**, **Pendientes** y **Finalizados**, el botón **Más filtros** y el menú de tres puntos de cada fila.

![Proyectos de Carlos García López](/img/docs/02-core-features/58-member-profile-projects.png)
*Pestaña **Proyectos**: se incluyen los proyectos finalizados y los activos.*

La columna **IP** muestra las iniciales de los investigadores principales del proyecto, no las de la persona del perfil.

## 🎤 Eventos \{#eventos}

Recoge todas sus contribuciones a congresos y actividades de divulgación, con independencia del evento. Para cada una se ve la **Contribución**, el **Congreso o evento** (con sus fechas), los **Autores**, la **Participación** y la **Economía**. Arriba hay un selector de vista, un cuadro de búsqueda y un panel de filtros. Pulsa una fila para abrir la contribución. Más información en [Eventos y Divulgación](./05-events.md).

![Eventos de Carlos García López](/img/docs/02-core-features/59-member-profile-events.png)
*Pestaña **Eventos**: una ponencia invitada en un congreso y una mesa redonda de divulgación.*

Si la persona no tiene contribuciones, se muestra «Este usuario no tiene contribuciones registradas».

## 💡 Patentes \{#patentes}

Es el mismo explorador del módulo [Patentes](./06-patents.md), limitado a las patentes en las que la persona figura como autor o inventor. Mantiene el cuadro de búsqueda por título, el panel de filtros (**país** y **proyectos**), la tabla (**título**, **autores**, **número de patente**, **país** y **año**) y la paginación.

Igual que en Publicaciones, la búsqueda se hace por la **persona**, no por un nombre concreto. Desde aquí no se pueden crear patentes; para ello usa el módulo de Patentes.

## 📖 Capítulos de libro \{#capítulos-de-libro}

Es el mismo explorador del módulo [Capítulos de Libro](./07-book-chapters.md), limitado a los capítulos en los que la persona figura como autor. La tabla muestra el **título del capítulo**, los **autores**, el **título del libro** y el **año**, con su cuadro de búsqueda, filtros y paginación.

Desde aquí no se pueden crear capítulos; para ello usa el módulo de Capítulos de Libro.

## 🏅 Sexenios \{#sexenios}

Reúne los sexenios de **investigación** y de **transferencia** de la persona en una línea temporal, con los periodos concedidos, denegados, solicitados y en preparación. Cualquier miembro del grupo ve el resumen; el detalle (documentos y justificación) solo lo ven la propia persona y los **Manager**. Cómo se registran y cómo se prepara la justificación: [Sexenios](./12-sexenios.md).

## 🎓 Perfil académico y Estancias \{#perfil-académico-y-estancias}

Ambas pestañas son tablas de solo lectura sobre una persona ajena:

- **Perfil académico:** **Título de la titulación**, **Universidad o institución**, **Fechas** y **Estado**. Pulsa una fila para ver el detalle de la titulación sin salir del perfil. Ver [Dirección Académica](./03-academic-direction.md).
- **Estancias:** **Institución de acogida**, **País**, **Tipo de estancia**, **Fechas** y **Duración (meses)**. Ver [Movilidad](./04-mobility.md).

Si todavía no hay registros, verás «Todavía no se han registrado estudios» o «Todavía no se han registrado estancias».

## 📑 Vinculaciones \{#vinculaciones}

Muestra los contratos de la persona con el grupo: **Categoría** (con régimen y dedicación), **Fechas** y **Estado** (**Activo** o **Finalizado**). Ver [Vinculaciones](./06-employment-records.md).

![Vinculaciones de Carlos García López](/img/docs/02-core-features/62-member-profile-employment.png)
*Pestaña **Vinculaciones** vista por un Manager, con el menú de tres puntos para añadir una nueva.*

:::info[🔐 Permisos requeridos]

Consulta qué es cada rol en [Modelo de Roles y Accesos](../01-getting-started/02-roles-and-access.md).

| Acción | Quién puede |
|---|---|
| Ver **Detalles**, **Perfil académico**, **Proyectos**, **Publicaciones**, **Eventos**, **Estancias**, **Patentes**, **Capítulos de libro** y el resumen de **Sexenios** | Cualquier usuario del grupo |
| Ver **Nacionalidad**, **DNI** y **Fecha de nacimiento** | **Reviewer**, **Manager** y la propia persona |
| Ver y generar el **CV** de una persona | **Reviewer**, **Manager** y la propia persona (borrarlo: **Manager** y la propia persona) |
| Ver las **Vinculaciones** de una persona | **Manager**, la propia persona y el **IP** que la supervisa actualmente |
| Añadir o editar una **Vinculación** | Solo **Manager** |
| **Editar perfil** de otra persona | Solo **Manager** |
| Añadir titulaciones o estancias | La propia persona (un **Manager** también puede añadir estancias a otros) |
| Cambiar la imagen de perfil (foto, avatar 3D o color de fondo) | La propia persona, desde su avatar, y un **Manager** para las personas de su grupo |

Si no tienes permiso, la acción no aparece. En el perfil de otra persona sin acciones disponibles no se muestra el menú de tres puntos.

:::

:::warning[Las Vinculaciones no son públicas]

Un **Reviewer** que no sea IP de la persona **no ve** sus contratos aunque la pestaña aparezca en la barra. Es una restricción de la API, no un error de carga.

:::

## 🙋 Tu propio perfil \{#tu-propio-perfil}

Tu perfil es el de cualquier otra persona, con dos diferencias: puedes cambiar tu avatar pulsando sobre él y puedes añadir tus propias titulaciones y estancias desde el menú de tres puntos de la pestaña correspondiente.

### Tu imagen de perfil \{#imagen-de-perfil}

Pulsa sobre tu avatar para abrir **Personaliza tu imagen de perfil**. Tiene tres pestañas:

| Pestaña | Qué hace |
|---|---|
| **Subir foto** | Sube una foto tuya en **JPG o PNG**, de **5 MB como máximo**. Antes de guardar puedes encuadrarla y ajustar el zoom. |
| **Avatares 3D** | Elige uno de los avatares ilustrados de la plataforma. |
| **Color de fondo** | Elige el color que aparece detrás de tu imagen o de tus iniciales, de la paleta o con el selector de color. |

Solo se muestra una imagen a la vez:

- Si subes una foto, sustituye a tu avatar 3D.
- Si eliges un avatar 3D, tu foto se **borra** de la plataforma.
- Si quitas la foto y no tienes avatar 3D, se muestran tus iniciales.
- Cambiar el color de fondo no afecta a tu foto ni a tu avatar.

Tu imagen aparece en todas partes donde sale tu nombre: el equipo, las listas de autores de publicaciones, los investigadores de los proyectos y el panel de inicio. La ven las personas de todos los grupos a los que perteneces.

:::note[Qué pasa con tus fotos anteriores]

Cuando cambias o quitas tu foto, la anterior se elimina del almacenamiento en ese momento: la plataforma no guarda un historial de tus fotos.

:::

:::tip[Prepara tu CV o una memoria]

Las pestañas **Proyectos**, **Publicaciones**, **Eventos**, **Patentes** y **Capítulos de libro** reúnen en una sola vista toda la producción de una persona. Para convertirla en un currículum en Word, usa la pestaña **CV**: ver [Currículum (CV) de una Persona](./11-member-cv.md).

:::

Para editar los datos del perfil y gestionar el directorio, consulta [Equipo](./06-team.md).
