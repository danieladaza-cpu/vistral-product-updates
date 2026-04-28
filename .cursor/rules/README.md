# Cursor Rules – Vistral Lab

Este directorio contiene las reglas modulares de Cursor para el proyecto Vistral Supply.

## Archivos

| Archivo | Descripción | Scope |
|---------|-------------|-------|
| `00-core.mdc` | Stack, estructura, workflow de planificación, zonas protegidas | Siempre (`**/*`) |
| `01-security.mdc` | Guardrails de seguridad y protección de credenciales | Siempre (`**/*`) |
| `02-design-system.mdc` | Tokens Prophero, CVA, cn(), grid responsivo | `**/components/**`, `**/*.tsx`, `**/*.css` |
| `03-supabase.mdc` | Clientes browser/servidor, tipos, migraciones, demo mode | `**/lib/supabase/**`, `**/app/api/**`, `**/hooks/**` |
| `04-auth-permissions.mdc` | Capas de auth, AppRole, permisos centralizados, layout raíz | `**/lib/auth/**`, `**/app/**/layout.tsx` |
| `05-forms-ui.mdc` | react-hook-form + Zod, patrones de componentes UI | `**/*.tsx`, `**/components/ui/**` |
| `06-api-routes.mdc` | Seguridad en rutas API, respuestas consistentes | `**/app/api/**` |
| `07-domain-boundaries.mdc` | No cruzar dominios (supply, admin, reno) sin solicitud | `**/app/supply/**`, `**/app/admin/**`, `**/app/reno/**` |

## Formato de Archivos

Cada archivo `.mdc` incluye YAML frontmatter con los siguientes campos:

```yaml
---
version: 1.0
owner: Vistral Lab
lastUpdated: 2026-02-26
glob: ["**/components/**"]   # array o string
alwaysApply: false           # true = aplica siempre
description: "Descripción de la regla"
---
```

## Glob Patterns

- `**/*` — Todos los archivos
- `**/components/**` — Solo archivos en components/
- `["**/lib/supabase/**", "**/app/api/**"]` — Múltiples patrones

## Agregar Nuevas Reglas

1. Crear archivo `XX-description.mdc`
2. Agregar frontmatter con `version`, `owner`, `glob`, etc.
3. Escribir contenido en markdown con ejemplos ✅/❌
4. Actualizar este README
5. Commit con mensaje descriptivo

## Versionado

- **Patch (1.0 → 1.1):** Correcciones menores, clarificaciones
- **Minor (1.1 → 1.2):** Nuevas reglas o secciones
- **Major (1.x → 2.0):** Cambios breaking o refactorización importante

Actualizar `lastUpdated` en cada cambio.

## Documento Maestro

Para documentación completa del equipo, ver `VISTRAL_LAB_RULES.md` en la raíz del proyecto.
