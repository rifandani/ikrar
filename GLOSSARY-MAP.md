# Glossary Map

## Contexts

- [spa](./apps/spa/GLOSSARY.md) — React SPA
- [core](./packages/core/GLOSSARY.md) — shared libraries and cross-app vocabulary

## Relationships

- **spa → core**: spa consumes core Locales (`toLocale` maps `navigator.language`), Message Catalogs and `initI18n`, and keeps its Session and Persistence through core (on `localStorage`)
