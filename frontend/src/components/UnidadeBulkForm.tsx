import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { api, type Unidade } from '../services/api';
import { toast } from 'sonner';
import { Building, MapPin, Layers, CopyPlus, SaveAll } from 'lucide-react';
import { useState } from 'react';

const bulkFormSchema = z.object({
    quantidade_andar: z.number().min(1, 'Deve ter pelo menos 1 andar'),
    quantidade_unidades_por_andar: z.number().min(1, 'Deve ter pelo menos 1 unidade/andar'),
    bloco: z.string().min(1, 'O bloco é obrigatório'),
    id_de_condominio: z.string().uuid('Deve ser um UUID válido')
});

interface UnidadeBulkFormProps {
    onSuccess: () => void;
}

export default function UnidadeBulkForm({ onSuccess }: UnidadeBulkFormProps) {
    const [isLoading, setIsLoading] = useState(false);

    const { register, handleSubmit, reset, formState: { errors } } = useForm<z.infer<typeof bulkFormSchema>>({
        resolver: zodResolver(bulkFormSchema),
        defaultValues: {
            quantidade_andar: 1,
            quantidade_unidades_por_andar: 4,
            bloco: '',
            id_de_condominio: '8604d538-636c-4835-8664-58e578c93717'
        }
    });

    const onSubmit = async (data: z.infer<typeof bulkFormSchema>) => {
        setIsLoading(true);
        try {
            const unidadesParaCriar: Unidade[] = [];

            for (let andarAtual = 1; andarAtual <= data.quantidade_andar; andarAtual++) {
                
                for (let numUnidade = 1; numUnidade <= data.quantidade_unidades_por_andar; numUnidade++) {
                    // Example: floor 1, unit 1 => 101, floor 5 unit 12 => 512
                    const numeroUnidadeFormatado = `${andarAtual}${numUnidade.toString().padStart(2, '0')}`;
                    const identificacaoStr = `${data.bloco} - ${numeroUnidadeFormatado}`;

                    unidadesParaCriar.push({
                        identificacao_unidade: identificacaoStr,
                        andar: andarAtual,
                        bloco: data.bloco,
                        id_de_condominio: data.id_de_condominio,
                    });
                }
            }

            await api.createUnidadesBulk(unidadesParaCriar);
            toast.success(`${unidadesParaCriar.length} unidades cadastradas com sucesso!`);
            reset();
            onSuccess();
        } catch (error: unknown) {
            toast.error('Erro no cadastro em lote', { description: (error as Error).message });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-indigo-500/20 text-indigo-400 rounded-lg">
                    <CopyPlus size={20} />
                </div>
                <div>
                    <h3 className="text-xl font-semibold text-white">Cadastro em Lote</h3>
                    <p className="text-xs text-slate-400 mt-1">Gere múltiplas unidades de uma vez</p>
                </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

                {/* Quantidades Row */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-slate-300 ml-1 flex items-center gap-2">
                            <Layers size={14} className="text-slate-400" />
                            Qtd. Andares
                        </label>
                        <input
                            type="number"
                            {...register('quantidade_andar', { valueAsNumber: true })}
                            className={`w-full bg-black/40 border ${errors.quantidade_andar ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-indigo-500'} rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all`}
                            placeholder="Ex: 5"
                        />
                        {errors.quantidade_andar && <p className="text-red-400 text-xs mt-1 ml-1">{errors.quantidade_andar.message}</p>}
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-slate-300 ml-1 flex items-center gap-2">
                            <MapPin size={14} className="text-slate-400" />
                            Unid. por Andar
                        </label>
                        <input
                            type="number"
                            {...register('quantidade_unidades_por_andar', { valueAsNumber: true })}
                            className={`w-full bg-black/40 border ${errors.quantidade_unidades_por_andar ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-indigo-500'} rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all`}
                            placeholder="Ex: 4"
                        />
                        {errors.quantidade_unidades_por_andar && <p className="text-red-400 text-xs mt-1 ml-1">{errors.quantidade_unidades_por_andar.message}</p>}
                    </div>
                </div>

                {/* Bloco */}
                <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-300 ml-1 flex items-center gap-2">
                        <Building size={14} className="text-slate-400" />
                        Bloco da Torre
                    </label>
                    <input
                        {...register('bloco')}
                        className={`w-full bg-black/40 border ${errors.bloco ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-indigo-500'} rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all`}
                        placeholder="Ex: Bloco A"
                    />
                    {errors.bloco && <p className="text-red-400 text-xs mt-1 ml-1">{errors.bloco.message}</p>}
                </div>

                {/* Condomínio ID */}
                <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-300 ml-1 flex items-center gap-2">
                        <Building size={14} className="text-slate-400" />
                        ID do Condomínio (UUID)
                    </label>
                    <input
                        {...register('id_de_condominio')}
                        className={`w-full bg-black/40 border ${errors.id_de_condominio ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-indigo-500'} rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all font-mono`}
                        placeholder="Ex: 3fa85f64-5717-4562-b3fc-2c963f66afa6"
                    />
                    {errors.id_de_condominio && <p className="text-red-400 text-xs mt-1 ml-1">{errors.id_de_condominio.message}</p>}
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-indigo-500 hover:bg-indigo-600 active:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium py-3 rounded-xl transition-all flex items-center justify-center gap-2 mt-2 shadow-lg shadow-indigo-500/25"
                >
                    {isLoading ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                        <>
                            <SaveAll size={18} />
                            Gerar e Cadastrar Todas
                        </>
                    )}
                </button>

            </form>
        </div>
    );
}
