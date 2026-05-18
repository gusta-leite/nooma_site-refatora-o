// 🚀 Nooma Digital - Sistema de Formulários
// Integração com Azure Functions + SendGrid

class FormHandler {
    constructor() {
        this.apiUrl = 'https://nooma-functions.azurewebsites.net/api'; // Substituir pela URL real
        this.isSubmitting = false;
    }

    // 📝 Handler principal para formulários
    async handleFormSubmit(event, formType = 'contact') {
        event.preventDefault();
        
        if (this.isSubmitting) return;
        this.isSubmitting = true;

        const form = event.target;
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.textContent;

        try {
            // UI Feedback
            this.showLoading(submitBtn, 'Enviando...');

            // Extrair dados do formulário
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());
            data.type = formType;

            // Validação básica
            if (!this.validateForm(data, formType)) {
                this.showError('Por favor, preencha todos os campos obrigatórios.');
                return;
            }

            // Enviar para Azure Function
            const response = await fetch(`${this.apiUrl}/contact-form`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (response.ok && result.success) {
                this.showSuccess('✅ Mensagem enviada com sucesso! Entraremos em contato em breve.');
                form.reset();
                
                // Analytics (opcional)
                this.trackConversion(formType, data);
            } else {
                this.showError(result.message || 'Erro ao enviar mensagem. Tente novamente.');
            }

        } catch (error) {
            console.error('Erro no envio:', error);
            this.showError('Erro de conexão. Verifique sua internet e tente novamente.');
        } finally {
            this.isSubmitting = false;
            submitBtn.textContent = originalBtnText;
            submitBtn.disabled = false;
        }
    }

    // ✅ Validação de formulários
    validateForm(data, type) {
        const required = ['name', 'email', 'message'];
        
        // Validações específicas por tipo
        if (type === 'career') {
            required.push('area');
        }

        for (const field of required) {
            if (!data[field] || data[field].trim() === '') {
                return false;
            }
        }

        // Validar email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            return false;
        }

        return true;
    }

    // 🔄 Estados visuais
    showLoading(button, text) {
        button.textContent = text;
        button.disabled = true;
        button.style.opacity = '0.7';
    }

    showSuccess(message) {
        this.showNotification(message, 'success');
    }

    showError(message) {
        this.showNotification(message, 'error');
    }

    showNotification(message, type) {
        // Remover notificações existentes
        const existing = document.querySelector('.form-notification');
        if (existing) existing.remove();

        // Criar notificação
        const notification = document.createElement('div');
        notification.className = `form-notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">${type === 'success' ? '✅' : '❌'}</span>
                <span class="notification-message">${message}</span>
                <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
            </div>
        `;

        // Adicionar estilos inline para funcionar sem CSS externo
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 10000;
            max-width: 400px;
            background: ${type === 'success' ? 'linear-gradient(135deg, #00C851, #007AFF)' : 'linear-gradient(135deg, #ff3366, #ff6b35)'};
            color: white;
            padding: 15px;
            border-radius: 10px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.3);
            animation: slideIn 0.3s ease-out;
        `;

        notification.querySelector('.notification-content').style.cssText = `
            display: flex;
            align-items: center;
            gap: 10px;
        `;

        notification.querySelector('.notification-close').style.cssText = `
            background: none;
            border: none;
            color: white;
            font-size: 18px;
            cursor: pointer;
            margin-left: auto;
        `;

        document.body.appendChild(notification);

        // Auto-remover após 5 segundos
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
    }

    // 📊 Analytics (Google Analytics / Azure Application Insights)
    trackConversion(formType, data) {
        try {
            // Google Analytics 4
            if (typeof gtag !== 'undefined') {
                gtag('event', 'form_submit', {
                    form_type: formType,
                    company: data.company || 'não_informado'
                });
            }

            // Azure Application Insights
            if (typeof appInsights !== 'undefined') {
                appInsights.trackEvent({
                    name: 'FormSubmission',
                    properties: {
                        formType: formType,
                        hasCompany: !!data.company,
                        timestamp: new Date().toISOString()
                    }
                });
            }
        } catch (error) {
            console.warn('Erro no tracking:', error);
        }
    }

    // 📱 Handler para formulário de leads (guia low-code)
    async handleLeadForm(event) {
        await this.handleFormSubmit(event, 'lead');
    }

    // 💼 Handler para formulário de carreiras
    async handleCareerForm(event) {
        await this.handleFormSubmit(event, 'career');
    }
}

// 🚀 Instanciar handler global
const formHandler = new FormHandler();

// 📝 Funções globais para compatibilidade
function handleFormSubmit(event) {
    return formHandler.handleFormSubmit(event);
}

function handleLeadForm(event) {
    return formHandler.handleLeadForm(event);
}

function handleCareerForm(event) {
    return formHandler.handleCareerForm(event);
}

// 🎨 Adicionar CSS de animação
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .form-notification {
        animation: slideIn 0.3s ease-out;
    }
`;
document.head.appendChild(style);

// 💡 Auto-inicialização quando DOM estiver pronto
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Sistema de formulários Nooma Digital carregado!');
    
    // Encontrar e configurar formulários automaticamente
    document.querySelectorAll('form.modern-form').forEach(form => {
        if (!form.onsubmit) {
            form.onsubmit = handleFormSubmit;
        }
    });
});