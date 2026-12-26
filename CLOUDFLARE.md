# O site no Cloudflare Pages

O https://falcaoobras.pt está no Cloudflare desde **26/12/2026, 16:01**. Antes estava na Netlify.

- **Hospedagem e DNS:** Cloudflare, plano Free.
- **Registro do domínio:** continua na **one.com** (o Cloudflare não registra domínios `.pt`).
  É lá que o domínio se renova.
- **Publicar:** basta enviar para a `main` no GitHub. O Cloudflare gera e publica sozinho.

## Projeto

*Workers & Pages → falcao-obras* (cópia em https://falcao-obras.pages.dev)

| Campo | Valor |
|---|---|
| Repositório | `JNTelados/falcao-obras` |
| Branch de produção | `main` |
| Framework preset | *None* |
| Build command | `pnpm build:static` |
| Build output directory | `out` |
| Variável `NODE_VERSION` | `22` |
| Variável `PNPM_VERSION` | `11.28.5` |
| Variável `NEXT_PUBLIC_SITE_URL` | `https://falcaoobras.pt` |

## Domínio

Nameservers na one.com: `logan.ns.cloudflare.com` e `olivia.ns.cloudflare.com`.

| Tipo | Nome | Valor | Nuvem |
|---|---|---|---|
| CNAME | `falcaoobras.pt` | `falcao-obras.pages.dev` | laranja |
| CNAME | `www` | `falcao-obras.pages.dev` | laranja |
| MX | `falcaoobras.pt` | `.` (prioridade 0: o domínio não recebe e-mail) | - |

**Redirecionamento** (*Rules → Redirect Rules*, regra "www para o endereco principal"): o `www` vai para
`https://falcaoobras.pt` com 301, mantendo o caminho. A pasta `/.well-known/` fica de fora, para não
atrapalhar as verificações do Cloudflare.

**DNSSEC:** a assinatura é feita no Cloudflare (*DNS → Settings*) e o registro DS está na one.com
(*DNS → Servidores de nomes → Registos DS*): key tag `2371`, algoritmo `13`, tipo de digest `2`.

> **Antes de trocar de nameservers outra vez:** apagar o registro DS na one.com e esperar que ele
> desapareça do `.pt`. Trocar com o DS ativo **derruba o site**.

## Reserva na Netlify

O projeto antigo (`cozy-flan-064b94.netlify.app`) continua lá e ainda recebe cada envio à `main`, mas o
domínio já não passa por ele. Pode ser apagado quando não for mais preciso. O `netlify.toml` e o
`.github/workflows/deploy.yml` só servem a essa reserva.
