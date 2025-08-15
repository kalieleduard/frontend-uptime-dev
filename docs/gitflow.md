# Git Flow

## Branches Principais

### non-prod

Função: Branch base do desenvolvimento.

Ambiente: Homologação do cliente.

Observação: Sempre sincronizada com as alterações aprovadas.

### master

Função: Branch estável usada para testes internos (QA).

Ambiente: QA interno.

## Passo a Passo

### 1. Início da Tarefa

#### Atualizar a branch non-prod local:

```
git checkout non-prod
git pull origin non-prod
```

#### Criar uma branch para a tarefa:

```
git checkout -b feat/123
```

Nome da branch deve seguir o padrão:

- feat/ para novas funcionalidades

- fix/ para correções de bugs

- chore/ para tarefas de manutenção

- Incluindo o número/título da task.

#### Realizar o desenvolvimento e subir a branch:

```
git push -u origin feat/123
```

### 2. Revisão de Código

- Abrir um Pull Request (PR) da sua branch de tarefa (feat/123) para a master.

- O código será revisado por outro desenvolvedor.

- Ajustes solicitados devem ser feitos na mesma branch da tarefa.

### 3. Teste Interno (QA)

- Uma vez aprovada, a branch master é atualizada.

- O QA interno realiza os testes no ambiente de QA.

- Caso haja falhas, são feitos ajustes na mesma branch da tarefa e o PR é atualizado.

### 4. Homologação do Cliente

Após aprovação do QA interno:

É feito o merge da master ou das branchs de tarefas aprovadas na non-prod:

```
git checkout non-prod
git merge master // ou git merge feat/123
git push origin non-prod
```

O cliente testa a funcionalidade no ambiente de homologação.

### 5. Boas Práticas

- Sempre atualizar a non-prod antes de criar uma nova branch.

- Commits claros e descritivos.

- Não subir código diretamente para master ou non-prod.

- Revisões de código obrigatórias antes de qualquer merge.