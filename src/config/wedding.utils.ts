export const formatWeddingDate = (date: string) => {
  const [day, month, year] = date.split(".").map(Number);
  const value = new Date(year, month - 1, day);

  return value.toLocaleDateString("ru-RU", { day: "numeric", month: "long" }) + " " + year;
};
