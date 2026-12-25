# Mudar o site da Netlify para o Cloudflare Pages

O site não sai do ar durante a mudança: a Netlify continua a servir até ao passo 5.
O registro do `falcaoobras.pt` fica na **one.com** (o Cloudflare não registra domínios `.pt`);
o que muda é o DNS e a hospedagem.

## 1. Criar o projeto (feito em 25/12/2026)

Cloudflare → *Workers & Pages → Create → Pages → Import an existing Git repository*:

| Campo | Valor |
|---|---|
| Repositório | `JNTelados/falcao-obras` |
| Nome do projeto | `falcao-obras` (https://falcao-obras.pages.dev) |
| Branch de produção | `main` |
| Framework preset | *None* |
| Build command | `pnpm build:static` |
| Build output directory | `out` |
| Variável `NODE_VERSION` | `22` |
| Variável `PNPM_VERSION` | `11.28.5` |
| Variável `NEXT_PUBLIC_SITE_URL` | `https://falcaoobras.pt` |

Conferir o site no endereço `*.pages.dev` antes de continuar.

## 2. Adicionar o domínio ao Cloudflare (feito em 25/12/2026)

*Add a domain* → `falcaoobras.pt` → plano **Free**. Conferir que os registros atuais foram
importados, com a nuvem **cinzenta** (*DNS only*), para o site continuar na Netlify por enquanto:

| Tipo | Nome | Valor |
|---|---|---|
| A | `falcaoobras.pt` | `75.2.60.5` |
| CNAME | `www` | `cozy-flan-064b94.netlify.app` |
| MX | `falcaoobras.pt` | `.` (prioridade 0: o domínio não recebe e-mail) |

## 3. Desligar o DNSSEC na one.com

O domínio tem DNSSEC ativo. Trocar os nameservers com ele ligado **derruba o site**.
Desligar na one.com e só continuar quando o registro DS desaparecer (pode levar até um dia).

## 4. Trocar os nameservers na one.com

Substituir `ns01.one.com` e `ns02.one.com` por `logan.ns.cloudflare.com` e `olivia.ns.cloudflare.com`.
Esperar o domínio aparecer como *Active* no Cloudflare.

## 5. Ligar o domínio ao Pages

Projeto → *Custom domains* → adicionar `falcaoobras.pt` e `www.falcaoobras.pt`.
Depois criar uma *Redirect Rule* de `www.falcaoobras.pt` para `https://falcaoobras.pt` (301).

## 6. Acabamento

- Conferir https://falcaoobras.pt (cadeado, imagens, sem o selo da Netlify).
- Ligar o DNSSEC no Cloudflare e colar o registro DS na one.com.
- Só então apagar o projeto na Netlify.
