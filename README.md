# Enterprise Agent Platform — MVP1-04

This archive contains the Agent Catalog UI feature. It builds on MVP1-02 shared UI components and does not include a standalone app.

## Integrate
1. Copy `frontend/src/features/catalog/` into the same path in your repository.
2. Connect `/catalog` in the existing application navigation to `AgentCatalogPage`.
3. Run `npm run build` from `frontend/`.

The page uses `Badge`, `Card`, and `PageHeader` from MVP1-02. No API, authentication, authorization, publishing, or invocation is implemented. Demo records are explicitly labeled.
