import { useState, useEffect } from "react";
import { getServices } from "@/services/services";
import type { Service } from "@/components/header";

export function useServices(initialServices: Service[], locale: string) {
	const [services, setServices] = useState(initialServices);

	useEffect(() => {
		const fetchServices = async () => {
			const newServices = await getServices(locale as "pt" | "en");
			setServices(newServices);
		};
		fetchServices();
	}, [locale]);

	return { services };
}
