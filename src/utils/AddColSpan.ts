// Função utilitária para aplicar a classe "col-span-2" nas posições desejadas
export function getColSpanClass(index: number): string {
	// Calcula a posição relativa no bloco de 8
	const positionInBlock = index % 8;

	// Verifica as posições específicas
	if (positionInBlock === 0 || positionInBlock === 4 || positionInBlock === 6) {
		return "lg:col-span-2";
	}
	return ""; // Sem classe adicional se não for um dos índices específicos
}
