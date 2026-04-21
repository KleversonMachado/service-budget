export function formatCurrency(value: number) {
  return value.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function formatOnlyNumbers(value: string) {
  const numeric = value.replace(/\D/g, "");

  const number = Number(numeric) / 100;

  return formatCurrency(number);
}

export function formatDate(date: string) {
  const dateFormat = new Date(date);
  if (dateFormat.toString() === "Invalid Date") {
    return date;
  }

  return new Date(dateFormat).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}
