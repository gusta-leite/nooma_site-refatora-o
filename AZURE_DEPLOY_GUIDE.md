# 🚀 Guia Completo: Deploy Nooma Digital na Azure

## 📋 **PASSO 1: Preparar SendGrid**

### 1.1 Criar conta SendGrid
```bash
# No portal Azure, criar recurso SendGrid
# Ou usar conta gratuita: https://sendgrid.com/free/
# Limite gratuito: 100 emails/dia
```

### 1.2 Obter API Key
```bash
# SendGrid Dashboard > Settings > API Keys
# Criar nova chave: "Nooma-Forms"
# Guardar: sg.XXXXXXXXXXXXXXXXXXXXXXX
```

## 📋 **PASSO 2: Deploy Azure Functions**

### 2.1 Instalar Azure CLI
```bash
# Instalar: https://docs.microsoft.com/en-us/cli/azure/install-azure-cli
az login
```

### 2.2 Criar Function App
```bash
# Criar Resource Group
az group create --name rg-nooma-forms --location "East US"

# Criar Storage Account
az storage account create \
  --name noomaformsstorage \
  --resource-group rg-nooma-forms \
  --location "East US" \
  --sku Standard_LRS

# Criar Function App
az functionapp create \
  --name nooma-forms-functions \
  --resource-group rg-nooma-forms \
  --storage-account noomaformsstorage \
  --runtime node \
  --runtime-version 18 \
  --consumption-plan-location "East US"
```

### 2.3 Configurar Variáveis de Ambiente
```bash
# Adicionar SendGrid API Key
az functionapp config appsettings set \
  --name nooma-forms-functions \
  --resource-group rg-nooma-forms \
  --settings "SENDGRID_API_KEY=sg.XXXXXXXXXX"
```

### 2.4 Deploy do código
```bash
# Navegar para pasta azure-functions
cd azure-functions

# Instalar Azure Functions Core Tools
npm install -g azure-functions-core-tools@4 --unsafe-perm true

# Deploy
func azure functionapp publish nooma-forms-functions
```

## 📋 **PASSO 3: Deploy Site Estático**

### 3.1 Azure Static Web Apps
```bash
# Criar Static Web App
az staticwebapp create \
  --name nooma-digital \
  --resource-group rg-nooma-forms \
  --source https://github.com/SEU-USUARIO/nooma-site \
  --location "East US2" \
  --branch main \
  --app-location "/" \
  --api-location "azure-functions"
```

### 3.2 Configurar Custom Domain
```bash
# No portal Azure > Static Web App > Custom domains
# Adicionar: nooma.digital
# Configurar DNS CNAME: www -> gentle-sea-xxx.azurestaticapps.net
```

## 📋 **PASSO 4: Atualizar URLs no Frontend**

### 4.1 Editar form-handler.js
```javascript
// Substituir URL da API
this.apiUrl = 'https://nooma-forms-functions.azurewebsites.net/api';
```

### 4.2 Configurar CORS
```bash
# Adicionar domínio permitido na Function App
az functionapp cors add \
  --name nooma-forms-functions \
  --resource-group rg-nooma-forms \
  --allowed-origins "https://nooma.digital"
```

## 📋 **PASSO 5: Testes**

### 5.1 Testar Formulários
- [ ] Formulário de contato
- [ ] Formulário de carreiras  
- [ ] Formulário de leads
- [ ] Emails de confirmação
- [ ] Notificações no site

### 5.2 Monitoramento
```bash
# Application Insights (opcional)
az monitor app-insights component create \
  --app nooma-insights \
  --location "East US" \
  --resource-group rg-nooma-forms
```

## 💰 **CUSTOS ESTIMADOS**

| Serviço | Custo Mensal (estimado) |
|---------|------------------------|
| Static Web Apps | **GRATUITO** (100GB) |
| Azure Functions | **GRATUITO** (1M execuções) |
| SendGrid | **GRATUITO** (100 emails/dia) |
| **TOTAL** | **R$ 0,00** |

## 🔧 **CONFIGURAÇÕES FINAIS**

### Custom Domain SSL
- SSL automático incluído
- Renovação automática

### Backup
- Código no GitHub
- Configurações exportáveis

### Monitoramento
- Azure Monitor incluído
- Alertas configuráveis

## 🚀 **URLs FINAIS**

- **Site**: https://nooma.digital
- **API**: https://nooma-forms-functions.azurewebsites.net
- **Admin**: Portal Azure

## 📞 **SUPORTE**

Para dúvidas:
1. Azure Documentation
2. SendGrid Support  
3. GitHub Issues