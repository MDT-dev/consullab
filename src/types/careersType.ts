interface RichText {
	__typename: "RichText";
	html: string;
}

interface Career {
	__typename: "Career";
	id: string;
	name: string;
	slug: string;
	descriptions: RichText;
	linkToGoogle: string;
}

// For single career query response
interface CareerResponse {
	career: Career;
}

export type { Career, CareerResponse, RichText };
