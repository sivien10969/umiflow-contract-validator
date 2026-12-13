const typeChecks = {
  string: (value) => typeof value === "string",
  number: (value) => typeof value === "number" && Number.isFinite(value),
  integer: (value) => Number.isInteger(value),
  boolean: (value) => typeof value === "boolean",
  array: (value) => Array.isArray(value),
  object: (value) => value !== null && typeof value === "object" && !Array.isArray(value),
};

export function validateRecord(contract, record, index = 0) {
  const errors = [];
  const fields = contract?.fields ?? {};

  if (!typeChecks.object(record)) {
    return [{ index, path: "$", message: "record must be an object" }];
  }

  for (const [name, rule] of Object.entries(fields)) {
    const value = record[name];
    const path = `$.${name}`;

    if (value === undefined) {
      if (rule.required) errors.push({ index, path, message: "is required" });
      continue;
    }

    if (rule.type && !typeChecks[rule.type]?.(value)) {
      errors.push({ index, path, message: `must be ${rule.type}` });
      continue;
    }

    if (rule.enum && !rule.enum.includes(value)) {
      errors.push({ index, path, message: `must be one of: ${rule.enum.join(", ")}` });
    }

    if (typeof value === "string") {
      if (rule.minLength !== undefined && value.length < rule.minLength) {
        errors.push({ index, path, message: `must be at least ${rule.minLength} characters` });
      }
      if (rule.maxLength !== undefined && value.length > rule.maxLength) {
        errors.push({ index, path, message: `must be at most ${rule.maxLength} characters` });
      }
      if (rule.pattern && !new RegExp(rule.pattern).test(value)) {
        errors.push({ index, path, message: `must match pattern ${rule.pattern}` });
      }
    }

    if (typeof value === "number") {
      if (rule.minimum !== undefined && value < rule.minimum) {
        errors.push({ index, path, message: `must be >= ${rule.minimum}` });
      }
      if (rule.maximum !== undefined && value > rule.maximum) {
        errors.push({ index, path, message: `must be <= ${rule.maximum}` });
      }
    }

    if (Array.isArray(value) && rule.minItems !== undefined && value.length < rule.minItems) {
      errors.push({ index, path, message: `must contain at least ${rule.minItems} items` });
    }
  }

  if (contract?.additionalProperties === false) {
    for (const name of Object.keys(record)) {
      if (!(name in fields)) {
        errors.push({ index, path: `$.${name}`, message: "is not allowed" });
      }
    }
  }

  return errors;
}

export function validateBatch(contract, records) {
  if (!Array.isArray(records)) throw new TypeError("records must be an array");
  const errors = records.flatMap((record, index) => validateRecord(contract, record, index));
  return {
    ok: errors.length === 0,
    total: records.length,
    valid: records.length - new Set(errors.map((error) => error.index)).size,
    errors,
  };
}
