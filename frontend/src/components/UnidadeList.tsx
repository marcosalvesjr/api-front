import { useEffect, useState } from 'react';
import { api, type Unidade } from '../services/api';
import { Layers, MapPin, Building, Key, Loader2, Database, Search } from 'lucide-react';

interface UnidadeListProps {
    refreshTrigger: number;
}

export default function UnidadeList({ refreshTrigger }: UnidadeListProps) {
    const [unidades, setUnidades] = useState<Unidade[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const fetchUnidades = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const data = await api.getUnidades();
                setUnidades(data);
            } catch (err: any) {
                setError(err.message || 'Erro ao carregar unidades');
            } finally {
                setIsLoading(false);
            }
        };
        fetchUnidades();
    }, [refreshTrigger]);

    const filteredUnidades = unidades.filter(u =>
        u.identificacao_unidade.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (isLoading) {
        return (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-12 flex flex-col items-center justify-center text-slate-400 h-[400px]">
                <Loader2 className="animate-spin mb-4" size={32} />
                <p>Carregando unidades...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-6 flex flex-col items-center justify-center text-red-400 h-[200px]">
                <p className="font-medium">{error}</p>
                <button
                    onClick={() => setUnidades([]) /* triggers re-render temporarily or you can pass a reload func */}
                    className="mt-4 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-colors text-sm"
                >
                    Tentar novamente
                </button>
            </div>
        );
    }

    if (unidades.length === 0) {
        return (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-12 flex flex-col items-center justify-center text-slate-500 h-[400px] text-center">
                <Database size={48} className="mb-4 opacity-50" />
                <h3 className="text-xl font-medium text-slate-300 mb-2">Nenhuma unidade</h3>
                <p className="max-w-md">Não há unidades cadastradas no condomínio ainda. Utilize o formulário ao lado para adicionar a primeira unidade.</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-4">

            {/* Search Bar */}
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Search size={18} className="text-slate-400" />
                </div>
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Pesquisar unidade por identificação..."
                    className="w-full bg-white/5 border border-white/10 focus:border-indigo-500 rounded-xl pl-11 pr-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all backdrop-blur-xl"
                />
            </div>

            {/* Scrollable Area */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 overflow-y-auto max-h-[calc(100vh-340px)] pr-2 pb-2">
                {filteredUnidades.length > 0 ? (
                    filteredUnidades.map((unidade) => (
                        <div key={unidade.id} className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-indigo-500/50 rounded-2xl p-5 transition-all duration-300 flex flex-col relative overflow-hidden">

                            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-indigo-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />

                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 bg-black/30 rounded-full flex items-center justify-center border border-white/5">
                                        <Key size={16} className="text-indigo-400" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-lg text-white leading-tight">{unidade.identificacao_unidade}</h4>
                                        <p className="text-xs text-slate-400 font-mono mt-0.5" title={unidade.id}>
                                            {unidade.id?.substring(0, 8)}...
                                        </p>
                                    </div>
                                </div>
                                <div className="px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-400 text-xs font-semibold border border-indigo-500/20 flex items-center gap-1.5">
                                    <Building size={12} />
                                    Condomínio
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3 mt-auto pt-4 border-t border-white/5">
                                <div className="flex items-center gap-2 text-sm text-slate-300">
                                    <Layers size={14} className="text-slate-500" />
                                    <span>Andar <strong className="text-white">{unidade.andar}</strong></span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-slate-300">
                                    <MapPin size={14} className="text-slate-500" />
                                    <span>Bloco <strong className="text-white">{unidade.bloco}</strong></span>
                                </div>
                            </div>

                        </div>
                    ))
                ) : (
                    <div className="col-span-1 md:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-8 flex flex-col items-center justify-center text-center mt-2">
                        <Search size={32} className="text-slate-500 mb-3" />
                        <p className="text-slate-400 font-medium">Nenhuma unidade encontrada para "{searchQuery}"</p>
                    </div>
                )}
            </div>
        </div>
    );
}
