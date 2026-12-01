const TYPE_SAMPLE_SIZE = 40;

export function inferType(rows, column) {
  const values = rows
    .slice(0, TYPE_SAMPLE_SIZE)
    .map((row) => row.values[column])
    .filter((value) => value !== '' && value != null);

  if (!values.length) return 'text';
  if (values.every((value) => /^(true|false)$/i.test(String(value)))) return 'boolean';
  if (values.every((value) => String(value).trim() !== '' && Number.isFinite(Number(value)))) return 'number';
  if (values.every((value) => !Number.isNaN(Date.parse(value)) && /\d/.test(value))) return 'date';
  return 'text';
}

export function operatorsFor(type) {
  if (type === 'number' || type === 'date') {
    return [
      ['equals', 'is'],
      ['notEquals', 'is not'],
      ['greater', 'is greater than'],
      ['greaterOrEqual', 'is at least'],
      ['less', 'is less than'],
      ['lessOrEqual', 'is at most']
    ];
  }
  if (type === 'boolean') {
    return [['equals', 'is'], ['notEquals', 'is not']];
  }
  return [
    ['contains', 'contains'],
    ['notContains', 'does not contain'],
    ['equals', 'is exactly'],
    ['notEquals', 'is not'],
    ['startsWith', 'starts with'],
    ['endsWith', 'ends with']
  ];
}

export function compareValue(raw, filter, type) {
  const { operator, value } = filter;
  if (operator === 'isEmpty') return raw == null || String(raw).trim() === '';
  if (operator === 'isNotEmpty') return raw != null && String(raw).trim() !== '';
  if (raw == null) return false;

  const left = String(raw);
  if (type === 'number') {
    const a = Number(left);
    const b = Number(value);
    if (!Number.isFinite(a) || !Number.isFinite(b)) return false;
    return {
      equals: a === b,
      notEquals: a !== b,
      greater: a > b,
      greaterOrEqual: a >= b,
      less: a < b,
      lessOrEqual: a <= b
    }[operator] ?? false;
  }
  if (type === 'date') {
    const a = Date.parse(left);
    const b = Date.parse(value);
    if (Number.isNaN(a) || Number.isNaN(b)) return false;
    return {
      equals: a === b,
      notEquals: a !== b,
      greater: a > b,
      greaterOrEqual: a >= b,
      less: a < b,
      lessOrEqual: a <= b
    }[operator] ?? false;
  }
  if (type === 'boolean') {
    const equal = left.toLowerCase() === String(value).toLowerCase();
    return operator === 'notEquals' ? !equal : equal;
  }

  const a = left.toLocaleLowerCase();
  const b = String(value).toLocaleLowerCase();
  return {
    contains: a.includes(b),
    notContains: !a.includes(b),
    equals: a === b,
    notEquals: a !== b,
    startsWith: a.startsWith(b),
    endsWith: a.endsWith(b)
  }[operator] ?? false;
}

export function compareRows(a, b, column, type, direction) {
  const left = a.values[column] ?? '';
  const right = b.values[column] ?? '';
  const comparison = type === 'number'
    ? Number(left) - Number(right)
    : type === 'date'
      ? Date.parse(left) - Date.parse(right)
      : String(left).localeCompare(String(right), undefined, { numeric: true, sensitivity: 'base' });
  return direction === 'asc' ? comparison : -comparison;
}
