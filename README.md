# OrcaFácil

Aplicação web para criar, enviar e acompanhar orçamentos comerciais. Reúne clientes, produtos, serviços e propostas em um só lugar, com geração de PDF e envio por WhatsApp ou e-mail.

Feita para prestadores de serviço, autônomos e pequenas empresas.

## Diferenciais

- **Proposta pronta em poucos passos:** escolha o cliente, adicione os itens e gere o orçamento com os totais calculados na hora.
- **PDF com a sua marca:** logotipo e dados da empresa no documento.
- **Envio direto:** mensagem de WhatsApp já formatada, e-mail e compartilhamento nativo do celular.
- **Proposta online:** cada orçamento tem uma página própria, acessada por link.
- **Histórico preservado:** os dados do cliente e os itens são gravados no orçamento, então alterações no cadastro não mudam propostas antigas.
- **Personalização:** 14 cores de tema, além dos modos claro e escuro.
- **Instalável (PWA):** pode ser adicionada à tela inicial do celular ou do computador.

## Funcionalidades

### Dashboard

- Faturamento aprovado, valores em aberto, taxa de conversão e clientes atendidos.
- Gráfico de orçamentos e resumo por situação.
- Filtro por período: hoje, últimos 7 ou 30 dias, este mês, mês passado, este ano, todo o período ou intervalo personalizado.

### Orçamentos

- Numeração sequencial automática (`ORC-AAAA-0001`).
- Produtos e serviços na mesma proposta, com quantidade e preço ajustáveis por item.
- Desconto em percentual ou valor, além de acréscimos e impostos.
- Validade (15 dias por padrão), condição de pagamento e observações.
- Acompanhamento por status, como rascunho, enviado, aprovado e recusado.
- Busca, filtro, visualização, edição e exclusão.

### Compartilhamento

- Download do orçamento em PDF.
- WhatsApp com resumo, itens, valores e link da proposta.
- E-mail e compartilhamento do PDF pelos recursos do dispositivo, quando disponíveis.

### Clientes

- Cadastro de pessoa física e jurídica.
- Busca por nome ou CPF/CNPJ e filtro por tipo.
- Detalhes, edição e exclusão. Clientes com orçamentos vinculados não podem ser excluídos.

### Produtos e serviços

- Catálogo com código interno, unidade e preço unitário.
- Ativação e inativação de itens.
- Produtos também aceitam imagem (por URL) e quantidade em estoque.

### Configurações

- Nome ou razão social, CNPJ/CPF, telefone, endereço e logotipo (por URL).
- Escolha da cor do tema.

## Tecnologias

| Camada | Ferramentas |
| --- | --- |
| Framework | Next.js 15 (App Router, Server Actions, Middleware) |
| Interface | React 19, TypeScript |
| Estilo | Tailwind CSS 4, shadcn/ui, Radix UI, Lucide, next-themes |
| Formulários e validação | React Hook Form, Zod |
| Banco de dados | PostgreSQL 16, Prisma 7 com adaptador `pg` |
| Autenticação | Better Auth com login do Google |
| PDF | @react-pdf/renderer |
| Gráficos e datas | Recharts, date-fns, React Day Picker |
| Estado e notificações | Zustand, Sonner |
| PWA | Web App Manifest e service worker |
| Ambiente local | Docker Compose |

## Estrutura do projeto

```text
actions/       Server Actions (acesso aos dados)
app/
  (auth)/      Login
  (dashboard)/ Área interna: dashboard, clientes, produtos, serviços, orçamentos
  orcamento/   Página online da proposta
  api/         Autenticação e proxy de imagens
components/    Componentes de interface, formulários e PDFs
hooks/         Carregamento de dados no cliente
lib/           Autenticação, Prisma, WhatsApp e utilitários
prisma/        Schema e migrations
public/        Ícones e service worker
store/         Estado global
types/         Tipos compartilhados
```

## Como executar

### Pré-requisitos

- Node.js 20.19+, 22.12+ ou 24+
- Docker (ou um PostgreSQL já disponível)
- Credenciais OAuth do Google, necessárias para o login

### Passo a passo

```bash
git clone https://github.com/Augusto9237/orcafacil.git
cd orcafacil
cp .env.example .env        # preencha as variáveis
docker compose up -d        # sobe o PostgreSQL
npm install                 # instala e gera o Prisma Client
npx prisma migrate deploy   # cria as tabelas
npm run dev
```

Acesse <http://localhost:3000>.

### Variáveis de ambiente

| Variável | Descrição |
| --- | --- |
| `DATABASE_URL` | Conexão com o PostgreSQL |
| `BETTER_AUTH_SECRET` | Segredo das sessões (gere com `openssl rand -base64 32`) |
| `BETTER_AUTH_URL` | URL da aplicação (`http://localhost:3000` em desenvolvimento) |
| `GOOGLE_CLIENT_ID` | ID do cliente OAuth do Google |
| `GOOGLE_CLIENT_SECRET` | Chave secreta do cliente OAuth |

No Google Cloud Console, cadastre este URI de redirecionamento:

```text
http://localhost:3000/api/auth/callback/google
```

Em produção, troque `http://localhost:3000` pelo domínio da aplicação.

### Dados de exemplo

Depois de entrar, acesse `/seed` para criar clientes, produtos e serviços fictícios.

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia em desenvolvimento |
| `npm run build` | Gera o Prisma Client e o build de produção |
| `npm start` | Executa o build |
| `npm run db:migrate` | Cria e aplica migrations em desenvolvimento |
| `npm run db:push` | Sincroniza o schema sem criar migration |
| `npm run db:studio` | Abre o Prisma Studio |

## Próximos passos

- **Ordens de serviço:** o modelo de dados e o layout do PDF já existem. Falta a interface para criar e gerenciar as ordens.

## Autor

Desenvolvido por [Augusto9237](https://github.com/Augusto9237).
