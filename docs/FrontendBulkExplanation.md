# Cadastro em Lote: A Lógica do Frontend (React)

Enquanto o Backend foi preparado para receber e persistir listas pesadas de uma vez, o papel do Frontend é oferecer uma **Experiência de Usuário (UX)** indolor e processar a lógica matemática de varredura das unidades.

O usuário não precisa digitar os dados de 100 apartamentos manualmente. O componente `UnidadeBulkForm.tsx` resolve isso gerando os dados na memória do navegador a partir de parâmetros lógicos.

## Fluxo de Funcionamento

O formulário coleta apenas 4 parâmetros chaves do usuário:
1. **Quantidade de Andares** (ex: 5)
2. **Quantidade de Unidades por Andar** (ex: 4)
3. **Bloco** (ex: "Torre Sul")
4. **Condomínio ID** (agora preenchido nativamente com o UUID do usuário)

### A Geração do Array (A Lógica "Core")

Quando o usuário clica em "Gerar e Cadastrar Todas", o fluxo cai na função `onSubmit` amarrada pelo Hook Form e engatilha um ***Loop* Aninhado (Nested Loop)** para gerar os objetos na memória:

```typescript
const unidadesParaCriar: Unidade[] = []; // Array base, começa vazio

// O primeiro loop percorre os andares (de 1 até o limite, ex: 5)
for (let andarAtual = 1; andarAtual <= data.quantidade_andar; andarAtual++) {
    
    // O segundo loop, para cada andar, percorre as portas (de 1 até, ex: 4)
    for (let numUnidade = 1; numUnidade <= data.quantidade_unidades_por_andar; numUnidade++) {
        
        // Formata a unidade com zero à esquerda (ex: se andar é 5 e numUnidade é 2, vira "502")
        const numeroUnidadeFormatado = `${andarAtual}${numUnidade.toString().padStart(2, '0')}`;
        const identificacaoStr = `${data.bloco} - ${numeroUnidadeFormatado}`;

        // Alimenta o array de objetos
        unidadesParaCriar.push({
            identificacao_unidade: identificacaoStr,
            andar: andarAtual,
            bloco: data.bloco,
            id_de_condominio: data.id_de_condominio,
        });
    }
}
```

Neste passo temporal, a variável `unidadesParaCriar` torna-se um Array contendo dezenas de objetos JSON perfeitos (ex: `Torre Sul - 101`, `Torre Sul - 102`, `Torre Sul - 504`, etc.), cada qual com seu respectivo andar mapeado.

### O Envio e a Comunicação (Services)

Com a massa de dados pronta e em conformidade estrutural com a interface `Unidade[]`, o Frontend interage com a nossa camada de Serviços API (`api.ts`):

```typescript
await api.createUnidadesBulk(unidadesParaCriar);
```

Este método pega o array inteiro, formata usando `JSON.stringify()`, envia o `POST` para `http://localhost:8080/unidades/bulk` com cabeçalho de aplicação JSON e aguarda a resposta do Backend. Em caso positivo, o usuário recebe a notificação toast com a contagem exata (ex: "20 unidades cadastradas com sucesso!"), através do componente visual **Sonner**, e o formulário é zerado, atualizando a listagem lateral automaticamente.
