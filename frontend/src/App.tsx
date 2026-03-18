import { useState } from 'react'
import { Toaster } from 'sonner'
import UnidadeForm from './components/UnidadeForm'
import UnidadeList from './components/UnidadeList'
import UnidadeBulkForm from './components/UnidadeBulkForm'
import { Building2, Plus, CopyPlus } from 'lucide-react'

function App() {
  const [refreshKey, setRefreshKey] = useState(0)
  const [activeTab, setActiveTab] = useState<'single' | 'bulk'>('single')

  const handleCreated = () => {
    setRefreshKey(prev => prev + 1)
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-indigo-500/30 font-sans">
      <Toaster theme="dark" position="bottom-right" />

      {/* Header */}
      <header className="border-b border-white/10 bg-black/20 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
            <Building2 size={18} />
          </div>
          <h1 className="text-xl font-medium tracking-tight">Condo<span className="text-indigo-400">Manage</span></h1>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col mb-10">
          <h2 className="text-3xl font-semibold tracking-tight">Unidades</h2>
          <p className="text-slate-400 mt-2">Gerencie as unidades do condomínio, adicione novas ou visualize as existentes.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Section */}
          <div className="lg:col-span-4 sticky top-24 space-y-4">

            {/* Form Toggle Tabs */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-1.5 flex shadow-lg">
              <button
                onClick={() => setActiveTab('single')}
                className={`flex-1 py-2 px-3 flex items-center justify-center gap-2 rounded-xl text-sm font-medium transition-all ${activeTab === 'single' ? 'bg-indigo-500 text-white shadow-md' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
              >
                <Plus size={16} /> Individual
              </button>
              <button
                onClick={() => setActiveTab('bulk')}
                className={`flex-1 py-2 px-3 flex items-center justify-center gap-2 rounded-xl text-sm font-medium transition-all ${activeTab === 'bulk' ? 'bg-indigo-500 text-white shadow-md' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
              >
                <CopyPlus size={16} /> Em Lote
              </button>
            </div>

            {activeTab === 'single' ? (
              <UnidadeForm onSuccess={handleCreated} />
            ) : (
              <UnidadeBulkForm onSuccess={handleCreated} />
            )}

          </div>

          {/* List Section */}
          <div className="lg:col-span-8">
            <UnidadeList refreshTrigger={refreshKey} />
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
