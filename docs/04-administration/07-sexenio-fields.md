---
id: sexenio-fields
title: Campos de sexenios
sidebar_label: Campos de sexenios
---

# Campos de sexenios

Cuando una persona prepara la [justificación de un sexenio](../02-core-features/12-sexenios.md), elige un **campo** y, si lo tiene, un **subcampo** de la lista de la convocatoria. Esa lista la mantiene el **Manager** del grupo en esta pantalla.

:::note[Science Manager no incluye la lista oficial]

Copia aquí los campos que aparecen en la convocatoria vigente de la ANECA y actualízalos cuando cambien.

:::

## Dónde está

En **Administración**, la tarjeta **Sexenios** («Mantén la lista de campos CNEAI que los investigadores eligen al preparar la justificación de un sexenio»). La dirección es `/<grupo>/admin/sexenios`.

:::info[Permisos requeridos]

Solo los **Manager** del grupo (y el administrador). Los demás no ven esta pantalla.

:::

![Pantalla Sexenios · Configuración del grupo, con la lista de campos y el formulario para añadir](/img/docs/04-administration/07-sexenio-fields.png)

*Pantalla **Sexenios · Configuración del grupo**: lista de campos a la izquierda y formulario para añadir a la derecha.*

## Añadir un campo o subcampo

En **Añadir campo o subcampo**:

1. Escribe el **Código** (por ejemplo, `3` o `6.2`). **No puede repetirse** dentro del grupo.
2. Escribe el **Nombre**, tal como aparece en la convocatoria.
3. Si es un subcampo, elige en **Pertenece al campo** el campo al que pertenece; si es un campo, déjalo en **Ninguno**. Solo hay **dos niveles**.
4. Pulsa **Añadir**.

El orden de la lista es el que verá el investigador. Los nuevos se añaden al final.

## Editar, desactivar y eliminar

- **Editar** cambia el código, el nombre y si el campo está **Activo**.
- **Desactivar** un campo lo oculta para las **nuevas** justificaciones. Las que ya lo usan **lo siguen mostrando**.
- **Eliminar** solo es posible si el campo **no tiene subcampos** y **no lo usa ninguna justificación**. Si está en uso, la fila indica que lo desactives en su lugar.
