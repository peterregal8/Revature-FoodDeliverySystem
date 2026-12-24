import React, { useState } from 'react';

const formatUSD = (raw) => {
  // Remove everything except digits and decimal point
  const cleaned = raw.replace(/[^0-9.]/g, '');
  if (!cleaned) return '';

  // Prevent multiple decimals and cap at 2 decimal places
  const [integerPart, ...decimalParts] = cleaned.split('.');
  const formattedInt = Number(integerPart || '0').toLocaleString('en-US');

  if (decimalParts.length > 0) {
    const cents = decimalParts.join('').slice(0, 2);
    return `$${formattedInt}.${cents}`;
  }

  return `$${formattedInt}`;
};

export function UsdInput({
  value,
  onChange,
  placeholder = '$0.00',
  className = '',
}) {
  const [displayValue, setDisplayValue] = useState(() =>
    value != null ? formatUSD(value.toString()) : ''
  );

  const handleChange = (e) => {
    const input = e.target.value;

    // Allow clearing the input completely (including deleting the '$')
    if (input === '' || input === '$') {
      setDisplayValue('');
      onChange?.(null);
      return;
    }

    const formatted = formatUSD(input);
    setDisplayValue(formatted);

    // Emit clean float (or Math.round(num * 100) if you prefer integer cents)
    const numeric = parseFloat(formatted.replace(/[^0-9.]/g, ''));
    onChange?.(isNaN(numeric) ? null : numeric);
  };

  return (
    <input
      type="text"
      inputMode="decimal"
      value={displayValue}
      onChange={handleChange}
      placeholder={placeholder}
      className={className}
      aria-label="USD Amount"
    />
  );
}