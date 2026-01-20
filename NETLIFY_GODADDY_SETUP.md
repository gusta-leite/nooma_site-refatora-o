# 🚀 Guia: Publicar Site Netlify no Domínio GoDaddy

## Configuração: nooma.digital → Netlify

### 📋 **PARTE 1: Configurar Domínio no Netlify**

#### Passo 1: Acessar Configurações do Site
1. Acesse: https://app.netlify.com/sites/gorgeous-custard-20a571/settings/domain
2. Em **"Custom domains"**, clique em **"Add custom domain"**
3. Digite: `nooma.digital`
4. Clique em **"Verify"** e depois **"Add domain"**

#### Passo 2: Adicionar WWW (opcional mas recomendado)
1. Clique novamente em **"Add domain alias"**
2. Digite: `www.nooma.digital`
3. Clique em **"Add domain"**

#### Passo 3: Anotar as Configurações DNS
O Netlify vai mostrar as seguintes informações que você precisará:

**Para domínio principal (nooma.digital):**
- Tipo A Record apontando para: `75.2.60.5`

**Para www (www.nooma.digital):**
- Tipo CNAME apontando para: `gorgeous-custard-20a571.netlify.app`

---

### 📋 **PARTE 2: Configurar DNS no GoDaddy**

#### Passo 1: Acessar DNS do GoDaddy
1. Faça login em: https://dcc.godaddy.com/
2. Clique em **"Meus Produtos"**
3. Em **"Domínios"**, encontre `nooma.digital`
4. Clique nos **3 pontinhos** → **"Gerenciar DNS"**

#### Passo 2: Remover/Editar Registros Existentes
**IMPORTANTE:** Anote os registros atuais antes de apagar!

1. **Registro A (@):**
   - Clique em **"Editar"** no registro A existente
   - Ou clique em **"Adicionar"** se não existir
   - **Tipo:** A
   - **Nome:** @ (ou deixe em branco)
   - **Valor/Aponta para:** `75.2.60.5`
   - **TTL:** 600 segundos (ou padrão)
   - Clique em **"Salvar"**

2. **Registro CNAME (www):**
   - Clique em **"Editar"** no CNAME "www" existente
   - Ou clique em **"Adicionar"** se não existir
   - **Tipo:** CNAME
   - **Nome:** www
   - **Valor/Aponta para:** `gorgeous-custard-20a571.netlify.app`
   - **TTL:** 600 segundos (ou padrão)
   - Clique em **"Salvar"**

#### Passo 3: Verificar Configuração
Após salvar, seus registros DNS devem ficar assim:

```
Tipo    Nome    Valor/Destino                          TTL
A       @       75.2.60.5                              600
CNAME   www     gorgeous-custard-20a571.netlify.app    600
```

---

### 📋 **PARTE 3: Ativar HTTPS no Netlify**

#### Aguardar Propagação DNS (15min - 48h)
1. Aguarde de 15 minutos a 48 horas (geralmente 1-2 horas)
2. Acesse: https://app.netlify.com/sites/gorgeous-custard-20a571/settings/domain
3. Quando DNS propagar, vai aparecer **"HTTPS"** com status verde

#### Verificar HTTPS
1. Role até **"HTTPS"**
2. Clique em **"Verify DNS configuration"**
3. Se tudo OK, clique em **"Provision certificate"**
4. Aguarde 1-2 minutos para gerar o certificado SSL

#### Forçar HTTPS (Recomendado)
1. Ative a opção **"Force HTTPS"**
2. Isso redireciona HTTP → HTTPS automaticamente

---

### 📋 **PARTE 4: Configurações Extras (Opcional)**

#### Redirecionar WWW → Domínio Principal
No Netlify, em **"Domain settings"**:
1. Clique em **"Options"** ao lado de `www.nooma.digital`
2. Selecione **"Set as primary domain"** em `nooma.digital`
3. Isso redireciona www.nooma.digital → nooma.digital

Ou o inverso, se preferir usar o www como principal.

---

### ✅ **VERIFICAÇÃO FINAL**

Após configurar tudo, teste:

1. **Sem WWW:**
   - http://nooma.digital → deve redirecionar para https://nooma.digital

2. **Com WWW:**
   - http://www.nooma.digital → deve redirecionar para https://nooma.digital
   - https://www.nooma.digital → deve redirecionar para https://nooma.digital

3. **Formulários:**
   - Teste em https://nooma.digital/contato.html

---

### 🔍 **TROUBLESHOOTING**

#### DNS não propaga
```bash
# Verificar DNS atual (macOS/Linux)
dig nooma.digital
dig www.nooma.digital

# Verificar online
# https://dnschecker.org/
```

#### Certificado SSL não gera
- Aguarde mais tempo (até 48h para DNS propagar)
- Verifique se registros DNS estão corretos
- Clique em "Retry" no Netlify

#### Site não abre
- Limpe cache do navegador (Cmd+Shift+R no Mac)
- Teste em navegador anônimo
- Aguarde propagação DNS completa

---

### 📞 **SUPORTE**

- **Netlify Docs:** https://docs.netlify.com/domains-https/custom-domains/
- **GoDaddy DNS:** https://www.godaddy.com/help/add-an-a-record-19238
- **Verificar DNS:** https://dnschecker.org/

---

### 🎯 **RESUMO RÁPIDO**

1. ✅ Netlify: Adicionar domínio customizado `nooma.digital`
2. ✅ GoDaddy: Configurar registro A → `75.2.60.5`
3. ✅ GoDaddy: Configurar CNAME www → `gorgeous-custard-20a571.netlify.app`
4. ✅ Aguardar propagação DNS (1-2 horas)
5. ✅ Netlify: Ativar HTTPS
6. ✅ Testar site em https://nooma.digital

**Tempo total:** 1-2 horas (incluindo propagação DNS)
