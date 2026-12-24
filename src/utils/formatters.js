/**
 * Formats a number to Uzbek soums with space separators (e.g. 18 000 UZS)
 */
export function formatUZS(amount) {
  if (amount === undefined || amount === null || isNaN(amount)) return '0 UZS';
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} UZS`;
}

/**
 * Shortened revenue formatter for dashboard stats (e.g. 12.5M, 850K)
 */
export function formatCompactUZS(amount) {
  if (!amount || isNaN(amount)) return '0';
  if (amount >= 1000000) {
    const val = (amount / 1000000).toFixed(1).replace('.0', '');
    return `${val}M`;
  }
  if (amount >= 1000) {
    const val = (amount / 1000).toFixed(1).replace('.0', '');
    return `${val}K`;
  }
  return amount.toString();
}

/**
 * Format ISO date string into readable format (e.g. 24.10.2026, 14:30)
 */
export function formatDateTime(isoString) {
  if (!isoString) return '';
  try {
    const date = new Date(isoString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${day}.${month}.${year}, ${hours}:${minutes}`;
  } catch {
    return isoString;
  }
}

/**
 * Format Uzbek phone numbers: +998 (90) 123-45-67
 */
export function formatPhone(phone) {
  if (!phone) return '';
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 12 && cleaned.startsWith('998')) {
    return `+998 (${cleaned.slice(3, 5)}) ${cleaned.slice(5, 8)}-${cleaned.slice(8, 10)}-${cleaned.slice(10, 12)}`;
  }
  return phone;
}

/**
 * Sanitize and format Uzbek phone input strictly to digits: +998 XX XXX XX XX
 */
export function formatUzPhoneInput(raw) {
  let digits = (raw || '').replace(/\D/g, '');
  // If user pasted or typed with 998 prefix, strip the prefix once
  if (digits.startsWith('998')) {
    digits = digits.slice(3);
  } else if (raw && raw.startsWith('+') && digits.length <= 3) {
    // User is editing/backspacing inside "+998"
    digits = '';
  }
  // Keep maximum 9 local digits
  digits = digits.slice(0, 9);

  if (!digits) return '+998 ';
  let formatted = '+998 ';
  if (digits.length > 0) formatted += digits.slice(0, 2);
  if (digits.length > 2) formatted += ' ' + digits.slice(2, 5);
  if (digits.length > 5) formatted += ' ' + digits.slice(5, 7);
  if (digits.length > 7) formatted += ' ' + digits.slice(7, 9);
  return formatted;
}

/**
 * Block non-digit single character keystrokes in phone inputs
 */
export function handleNumericKeyDown(e) {
  if (
    e.ctrlKey ||
    e.metaKey ||
    e.altKey ||
    ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab', 'Home', 'End', 'Enter'].includes(e.key)
  ) {
    return;
  }
  if (!/^\d$/.test(e.key)) {
    e.preventDefault();
  }
}

/**
 * Check if a phone string contains a complete Uzbek mobile number (+998 + 9 digits)
 */
export function isValidUzPhone(phone) {
  const digits = (phone || '').replace(/\D/g, '');
  return digits.length === 12 && digits.startsWith('998');
}

/**
 * Display-friendly localized payment method name
 */
export function getPaymentMethodLabel(method, lang = 'uz') {
  if (method === 'end_of_month') {
    return lang === 'en'
      ? 'Pay at End of Month'
      : lang === 'ru'
      ? 'Оплата в конце месяца'
      : "Oy oxirida to'lash";
  }
  if (method === 'cash') {
    return lang === 'en'
      ? 'Cash on Delivery'
      : lang === 'ru'
      ? 'Наличные при получении'
      : "Naqd to'lov";
  }
  return method || '';
}
