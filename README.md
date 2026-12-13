# UmiFlow Contract Validator

Deterministic typed-output contract validation for multi-step AI workflows.

UmiFlow Contract Validator is the open-source validation core used to check structured LLM outputs before they reach downstream APIs, webhooks, or human approval checkpoints. It provides a small, dependency-free JavaScript library and CLI for reproducible batch verification.

## Quickstart

```bash
git clone https://github.com/sivien10969/umiflow-contract-validator.git
cd umiflow-contract-validator
npm test
npm run validate:example
```

Expected result: both example records pass and the CLI exits with status `0`.

## Library usage

```js
import { validateBatch } from "umiflow-contract-validator";

const result = validateBatch(contract, records);
if (!result.ok) {
  console.error(result.errors);
}
```

## What it validates

- Required fields and primitive types
- String length and regular-expression patterns
- Numeric ranges, including confidence scores
- Enumerated workflow states
- Unexpected fields when `additionalProperties` is `false`
- Batch summaries with deterministic, field-level errors

## Project status

Public beta (`v0.1.0`). The hosted UmiFlow platform, Web Playground, and workflow orchestration service are separate from this Apache-2.0 validation library.

- Website: https://umisiven.com
- Documentation: https://umisiven.com/docs
- Playground: https://umisiven.com/app

## Maintainer

Primary maintainer: **Siven Yuan**, founder of UmiSiven. Maintenance includes issue triage, pull-request review, releases, CI, and security reports.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Security reports should follow [SECURITY.md](SECURITY.md).

## License

Apache-2.0. See [LICENSE](LICENSE).
