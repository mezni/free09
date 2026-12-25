# Enterprise Agent Platform — MVP1-05

This archive contains the Executions UI feature. It builds on MVP1-02 shared UI components and is not a standalone application.

## Integrate
1. Copy `frontend/src/features/executions/` into the same path in your repository.
2. Connect `/executions` to `ExecutionsPage` in the existing navigation/page switch.
3. Run `npm run build` from `frontend/`.

Requires shared `Badge`, `Card`, and `PageHeader` components from MVP1-02. No live execution API, runtime action, cancellation, or retry is implemented. All records are static demo fixtures.
