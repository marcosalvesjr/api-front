export interface Unidade {
    id?: string;
    identificacao_unidade: string;
    andar: number;
    bloco: string;
    id_de_condominio: string;
}

const API_URL = 'http://localhost:8080';

export const api = {
    getUnidades: async (): Promise<Unidade[]> => {
        const res = await fetch(`${API_URL}/unidades`);
        if (!res.ok) throw new Error('Failed to fetch unidades');
        return res.json();
    },

    createUnidade: async (data: Unidade): Promise<Unidade> => {
        const res = await fetch(`${API_URL}/unidades`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });

        if (!res.ok) {
            const errorData = await res.json().catch(() => ({}));
            throw new Error(errorData.message || 'Failed to create unidade');
        }
        return res.json();
    },

    createUnidadesBulk: async (data: Unidade[]): Promise<Unidade[]> => {
        const res = await fetch(`${API_URL}/unidades/bulk`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });

        if (!res.ok) {
            const errorData = await res.json().catch(() => ({}));
            throw new Error(errorData.message || 'Failed to create bulk unidades');
        }
        return res.json();
    }
};
