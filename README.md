# Git-Flow

## 1. Clonagem de repositório
**Clonar um repositório existente do GitHub para o computador:**
git clone URL_DO_REPOSITORIO
**Entrar na pasta do repositório:**
cd nome-do-repositorio

## 2. Criação de commits
**Verificar as alterações realizadas:**
git status
**Adicionar os arquivos para o commit:**
git add .
**Criar um commit com uma mensagem:**
git commit -m "mensagem do commit"

## 3. Envio de alterações
**Enviar os commits para o GitHub:**
git push
**Enviar alterações para uma branch específica:**
git push origin nome-da-branch
**Enviar uma branch pela primeira vez:**
git push -u origin nome-da-branch

## 4. Criação de branches
**Criar uma branch:**
git branch nome-da-branch
**Criar e entrar em uma nova branch:**
git checkout -b nome-da-branch

## 5. Troca de branches
**Visualizar as branches existentes:**
git branch
**Trocar para outra branch:**
git checkout nome-da-branch

## 6. Conserto e correção de commits
**Corrigir a mensagem do último commit:**
git commit --amend -m "nova mensagem"
**Adicionar arquivos esquecidos ao último commit:**
git add .
git commit --amend --no-edit
**Desfazer o último commit mantendo as alterações preparadas:**
git reset --soft HEAD~1
**Desfazer um commit criando outro commit para reverter suas alterações:**
git revert HEAD

## 7. Atualização do repositório
**Buscar atualizações do repositório remoto:**
git fetch
**Baixar e integrar as alterações do GitHub:**
git pull
