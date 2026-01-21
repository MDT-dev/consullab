export const formatDate = (dateString: string, locale: string) => {
	const date = new Date(dateString);

	return new Intl.DateTimeFormat(locale, {
		day: "numeric",
		month: "long",
		year: "numeric",
	}).format(date);
};
