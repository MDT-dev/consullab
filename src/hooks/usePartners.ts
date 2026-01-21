import { useQuery } from "@apollo/client";
import { GET_ALL_PARTNERS } from "@/lib/queries";

export interface Partner {
	id: string;
	image: {
		url: string;
	};
	name: string;
	saying: string;
}

export function usePartners(locale: string) {
	const { data, loading, error } = useQuery<{ partners: Partner[] }>(
		GET_ALL_PARTNERS,
		{
			variables: { locale },
		},
	);

	return {
		partners: data?.partners || [],
		loading,
		error,
	};
}
