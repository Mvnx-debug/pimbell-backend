# Formatos de Data Suportados

O endpoint `GET /agenda/date-range` agora suporta múltiplos formatos de data para os parâmetros **opcionais** `startDate` e `endDate`.

## Formatos Aceitos

### 1. Formato DD/MM/YYYY (apenas data)
```
startDate=01/02/2025
endDate=28/02/2025
```

### 2. Formato DD-MM-YYYY (apenas data)
```
startDate=01-02-2025
endDate=28-02-2025
```

### 3. Formato DD/MM/YYYY HH:mm (data com hora e minutos)
```
startDate=01/02/2025 14:30
endDate=28/02/2025 18:45
```

### 4. Formato DD-MM-YYYY HH:mm (data com hora e minutos)
```
startDate=01-02-2025 14:30
endDate=28-02-2025 18:45
```

### 5. Formato DD/MM/YYYY HH:mm:ss (data com hora, minutos e segundos)
```
startDate=01/02/2025 14:30:45
endDate=28/02/2025 18:45:30
```

### 6. Formato DD-MM-YYYY HH:mm:ss (data com hora, minutos e segundos)
```
startDate=01-02-2025 14:30:45
endDate=28-02-2025 18:45:30
```

### 7. Formato ISO 8601 (original)
```
startDate=2025-02-01T00:00:00.000Z
endDate=2025-02-28T23:59:59.000Z
```

## Como Funciona

O sistema automaticamente detecta o formato da data e converte para o formato ISO correto:

- **DD/MM/YYYY** ou **DD-MM-YYYY** → **YYYY-MM-DDTHH:mm:ss.sssZ**
- Exemplo: `01/02/2025` → `2025-02-01T00:00:00.000Z`

## Cenários de Uso

### 1. Intervalo de Datas (apenas data)
Buscar agendas entre duas datas específicas:
```http
GET /agenda/date-range?startDate=01/02/2025&endDate=28/02/2025&creatorUserId=abc123
```

### 2. Intervalo com Horários Específicos
Buscar agendas entre horários específicos do mesmo dia:
```http
GET /agenda/date-range?startDate=15/02/2025 08:30&endDate=15/02/2025 17:45&creatorUserId=abc123
```

### 3. Filtro "A partir de" com Horário
Buscar agendas a partir de um horário específico:
```http
GET /agenda/date-range?startDate=15/02/2025 14:30:00&creatorUserId=abc123
```

### 4. Filtro "Até" com Horário
Buscar agendas até um horário específico:
```http
GET /agenda/date-range?endDate=15/02/2025 18:45&creatorUserId=abc123
```

### 5. Período de Trabalho
Buscar agendas durante horário comercial:
```http
GET /agenda/date-range?startDate=01-02-2025 09:00&endDate=28-02-2025 18:00&creatorUserId=abc123
```

### 6. Sem Filtro de Data
Buscar todas as agendas (sem filtro de data):
```http
GET /agenda/date-range?creatorUserId=abc123
```

## Exemplos com Diferentes Formatos

### Requisição com formato brasileiro (DD/MM/YYYY)
```http
GET /agenda/date-range?startDate=01/02/2025&endDate=28/02/2025&creatorUserId=abc123
```

### Requisição com formato alternativo (DD-MM-YYYY)
```http
GET /agenda/date-range?startDate=01-02-2025&endDate=28-02-2025&creatorUserId=abc123
```

### Requisição com formato ISO (original)
```http
GET /agenda/date-range?startDate=2025-02-01T00:00:00.000Z&endDate=2025-02-28T23:59:59.000Z&creatorUserId=abc123
```

## Vantagens

✅ **Mais amigável para o frontend**: Não precisa converter datas para ISO
✅ **Flexibilidade**: Suporta múltiplos formatos de data e hora
✅ **Precisão temporal**: Permite filtros por horários específicos, não apenas datas
✅ **Parâmetros opcionais**: Permite filtros flexíveis (apenas início, apenas fim, ou sem filtro)
✅ **Compatibilidade**: Mantém suporte ao formato original
✅ **Segundos opcionais**: Suporte a formatos com ou sem segundos (HH:mm ou HH:mm:ss)
✅ **Timezone seguro**: Sempre converte para UTC (00:00:00.000Z)
✅ **Casos de uso variados**: Suporta diferentes necessidades de filtragem
✅ **Facilidade de uso**: Formatos intuitivos para desenvolvedores brasileiros

## Tratamento de Erros

O sistema valida todas as datas fornecidas e retorna erro **400 Bad Request** com a mensagem "Datas inválidas" nos seguintes casos:

- **Datas inexistentes**: `32/01/2024`, `15/13/2024`
- **Horários inválidos**: `15/02/2024 25:30`, `15/02/2024 14:70:30`
- **Formatos incorretos**: `abc123`, `2024-15-32`
- **Valores fora do intervalo**: Mês > 12, dia > 31, hora > 23, minuto/segundo > 59

### Exemplo de Resposta de Erro
```json
{
  "statusCode": 400,
  "message": "Datas inválidas",
  "error": "Bad Request"
}
```

## Notas Importantes

- Todas as datas são convertidas para UTC (timezone Z)
- Formatos DD/MM/YYYY e DD-MM-YYYY assumem horário 00:00:00.000Z quando não especificado
- O sistema mantém compatibilidade com o formato ISO 8601 original
- Parâmetros são opcionais, permitindo filtros flexíveis
- **Validação rigorosa**: Datas inválidas retornam erro 400 ao invés de erro 500