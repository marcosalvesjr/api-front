# Cadastro em Lote: Entendendo o Endpoint da API (Backend)

O recurso de cadastro em massa (bulk) foi implementado para resolver o problema de eficiência ao adicionar múltiplas unidades (apartamentos/salas) a um condomínio de uma única vez. 

Em um cenário real, um prédio pode ter centenas de unidades. Fazer uma requisição HTTP individual (`POST /unidades`) para cada uma das 100 unidades sobrecarregaria a rede, criaria gargalos de conexão e aumentaria muito o tempo de processamento lateral e de banco de dados.

## O que o Endpoint faz?

O endpoint `/unidades/bulk` no Spring Boot foi desenhado para receber uma **Lista** de objetos JSON em uma única transação HTTP.

### 1. A Rota na Controller
No `UnidadeController.java`, foi criado um método que mapeia requisições `POST` no caminho `/bulk`:

```java
@PostMapping("/bulk")
@Operation(summary = "Cadastro em massa de unidades")
public ResponseEntity<List<Unidade>> createBulk(@Valid @RequestBody List<Unidade> unidades) {
    List<Unidade> saved = service.saveAll(unidades);
    return new ResponseEntity<>(saved, HttpStatus.CREATED);
}
```
A grande diferença de um POST comum está no parâmetro `@RequestBody List<Unidade> unidades`. O Spring Boot deserealiza o Array JSON que vem do Frontend e o converte nativamente para uma lista tipada no Java.

### 2. A Camada de Serviço e Repositório
A lista é repassada para o `UnidadeService`, que usa o método nativo do Spring Data JPA `.saveAll(unidades)`.

Diferente de fazer um loop `for` chamando `.save()` 100 vezes, o `saveAll()` otimiza as inserções a nível de Hibernate/JPA. Dependendo de como as propriedades de `batch_size` estão configuradas no Spring, ele agrupa as querys (como num `INSERT INTO unidades (...) VALUES (...), (...), (...)`) e despacha em pacotes grandes para o **MySQL**, o que é centenas de vezes mais rápido do que inserir uma de cada vez.

### 3. Retorno
A conexão é mantida aberta o menor tempo possível e, em caso de sucesso, o endpoint retorna o `HttpStatus.CREATED` (201) junto com um JSON da Lista contendo as propriedades agora instanciadas com os novos `IDs` (UUIDs) criados pelo banco de dados.
