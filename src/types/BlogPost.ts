export interface IBlogPost {
	id: string;
	title: string;
	slug: string;
	subtitle: string;
	coverImage: {
		url: string;
	};
	author: {
		name: string;
	};
	content: {
		html: string;
	};

	createdAt: string;
}

export interface Post {
	slug: string;
	title: string;
	subtitle: string;
	createdAt: string;
	coverImage: {
		url: string;
		width: number;
		height: number;
	};
}
