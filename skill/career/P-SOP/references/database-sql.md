# Database SQL

Use the project's authoritative SQL, migration tool, or ORM layout first. Link its executable entry points from the relevant task or technical design. Use the conventions below when P-SOP owns the SQL. Create only the directories the delivery needs under `psop/DEV/DATA/`.

## Incremental changes to an existing database

Store schema changes in `DDL/` and row changes in `DML/`. Name each hand-maintained script `YYYYMMDD_operation_table.sql` using the change date and the actual table name, including case and underscores. Use only these verbs for new scripts. Keep feature names and column details inside the SQL.

| Operation | DDL example | DML example |
| --- | --- | --- |
| `add` | Add a column | Insert rows |
| `update` | Change a column definition | Update rows |
| `del` | Drop a column | Delete rows |

For example, two column additions to `appUser` on November 30, 2026 belong in `DDL/20261130_add_appUser.sql` if they ship together and preserve dependency order. Group same-day changes only within the same directory, operation, table, and unapplied batch. Preserve applied or released scripts. If a separate same-day batch would collide, extend the date field with the time, for example `20261130T154200_add_appUser.sql`. Preserve tool-required naming and ordering for managed migrations. Use `MIGRATION/` or `ROLLBACK/` when the delivery requires them.

## Initialization of a new, empty database

When fresh installation is in scope, reuse the project's supported bootstrap path. Where P-SOP supplies the bootstrap SQL, maintain two fixed files in place:

1. `INIT/init-DDL.sql` creates the complete schema required by the target service version, including constraints and indexes.
2. `INIT/init-DML.sql` supplies only the seed data required for startup and baseline use. If no rows are required, a SQL comment stating that is sufficient.

Keep the baseline current in the same change that alters the required schema or seed data. Existing installations use the appropriate incremental changes. A fresh installation applies the baseline once in the order above and skips migrations already represented in it. For a migration-managed project, follow its supported bootstrap and version-tracking procedure.

Maintain one current entry point per operation in existing database and deployment instructions. Distinguish empty bootstrap, data-preserving upgrade and destructive rebuild. Label historical alternatives. Never direct a fresh install or upgrade to a reset script. Require explicit destructive authorization and a recovery plan before reset.

Record the SQL dialect, target environment, prerequisites, dependencies, and recovery steps in the existing task or design as applicable. SQL execution requires separate authorization. To verify a fresh install, agree on an empty supported database and a minimal service operation. Apply the bootstrap, start the target service, and confirm it connects and completes that operation. Record the result in the existing task, or mark verification pending until performed.
