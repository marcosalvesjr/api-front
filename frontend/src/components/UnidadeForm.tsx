import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { api, type Unidade } from '../services/api';
import { toast } from 'sonner';
import { Building, MapPin, Layers, Hash, Send } from 'lucide-react';
import { useState } from 'react';

const formSchema = z.object({
    identificacao_unidade: z.string().min(1, 'A identificação é obrigatória'),
    andar: z.number(),
    bloco: z.string().min(1, 'O bloco é obrigatório'),
    id_de_condominio: z.string().uuid('Deve ser um UUID válido (ex: 3fa85f64...)')
});

interface UnidadeFormProps {
    onSuccess: () => void;
}

export default function UnidadeForm({ onSuccess }: UnidadeFormProps) {
    const [isLoading, setIsLoading] = useState(false);

    const { register, handleSubmit, reset, formState: { errors } } = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            identificacao_unidade: '',
            andar: 0,
            bloco: '',
            id_de_condominio: '8604d538-636c-4835-8664-58e578c93717' // Default or from context if available
        }
    });

    const onSubmit = async (data: z.infer<typeof formSchema>) => {
        setIsLoading(true);
        try {
            await api.createUnidade(data as Unidade);
            toast.success('Unidade cadastrada com sucesso!');
            reset();
            onSuccess();
        } catch (error: unknown) {
            toast.error('Erro ao cadastrar unidade', { description: (error as Error).message });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-indigo-500/20 text-indigo-400 rounded-lg">
                    <Building size={20} />
                </div>
                <h3 className="text-xl font-semibold text-white">Nova Unidade</h3>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

                {/* Identificação */}
                <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-300 ml-1 flex items-center gap-2">
                        <Hash size={14} className="text-slate-400" />
                        Identificação da Unidade
                    </label>
                    <input
                        {...register('identificacao_unidade')}
                        className={`w-full bg-black/40 border ${errors.identificacao_unidade ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-indigo-500'} rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all`}
                        placeholder="Ex: Apt 101"
                    />
                    {errors.identificacao_unidade && <p className="text-red-400 text-xs mt-1 ml-1">{errors.identificacao_unidade.message}</p>}
                </div>

                {/* Andar e Bloco Row */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-slate-300 ml-1 flex items-center gap-2">
                            <Layers size={14} className="text-slate-400" />
                            Andar
                        </label>
                        <input
                            type="number"
                            {...register('andar', { valueAsNumber: true })}
                            className={`w-full bg-black/40 border ${errors.andar ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-indigo-500'} rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all`}
                            placeholder="Ex: 0"
                        />
                        {errors.andar && <p className="text-red-400 text-xs mt-1 ml-1">{errors.andar.message}</p>}
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-slate-300 ml-1 flex items-center gap-2">
                            <MapPin size={14} className="text-slate-400" />
                            Bloco
                        </label>
                        <input
                            {...register('bloco')}
                            className={`w-full bg-black/40 border ${errors.bloco ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-indigo-500'} rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all`}
                            placeholder="Ex: A"
                        />
                        {errors.bloco && <p className="text-red-400 text-xs mt-1 ml-1">{errors.bloco.message}</p>}
                    </div>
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
                            <Send size={18} />
                            Cadastrar Unidade
                        </>
                    )}
                </button>

            </form>
        </div>
    );
}
