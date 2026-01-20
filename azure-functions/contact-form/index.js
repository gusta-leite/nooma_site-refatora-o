const sgMail = require('@sendgrid/mail');

module.exports = async function (context, req) {
    context.log('Formulário de contato recebido');

    // CORS headers
    context.res = {
        headers: {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "POST, OPTIONS",
            "Access-Control-Allow-Headers": "Content-Type"
        }
    };

    if (req.method === 'OPTIONS') {
        context.res.status = 200;
        return;
    }

    try {
        // Validação dos dados
        const { name, email, company, phone, message, type = 'contact' } = req.body;

        if (!name || !email || !message) {
            context.res = {
                ...context.res,
                status: 400,
                body: { error: 'Campos obrigatórios: nome, email e mensagem' }
            };
            return;
        }

        // Configurar SendGrid
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);

        // Template para contato
        const contactTemplate = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: linear-gradient(135deg, #007AFF, #ff3366); padding: 20px; border-radius: 10px 10px 0 0;">
                <h1 style="color: white; margin: 0;">Novo ${type === 'contact' ? 'Contato' : 'Candidato'} - Nooma Digital</h1>
            </div>
            <div style="background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px;">
                <h2 style="color: #333;">📋 Detalhes:</h2>
                <table style="width: 100%; border-collapse: collapse;">
                    <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Nome:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${name}</td></tr>
                    <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Email:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${email}</td></tr>
                    ${company ? `<tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Empresa:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${company}</td></tr>` : ''}
                    ${phone ? `<tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Telefone:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${phone}</td></tr>` : ''}
                </table>
                <h3 style="color: #333; margin-top: 20px;">💬 Mensagem:</h3>
                <div style="background: white; padding: 15px; border-radius: 5px; border-left: 4px solid #007AFF;">
                    ${message}
                </div>
                <div style="margin-top: 20px; padding: 15px; background: #e3f2fd; border-radius: 5px;">
                    <small style="color: #666;">
                        📅 Recebido em: ${new Date().toLocaleString('pt-BR')}
                        <br>🌐 Origem: ${req.headers['user-agent'] || 'N/A'}
                    </small>
                </div>
            </div>
        </div>`;

        // Email para Nooma
        const msgToCompany = {
            to: 'contato@nooma.digital',
            from: 'noreply@nooma.digital',
            subject: `🔔 Novo ${type === 'contact' ? 'Contato' : 'Candidato'}: ${name}`,
            html: contactTemplate
        };

        // Email de confirmação para cliente
        const confirmationTemplate = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: linear-gradient(135deg, #007AFF, #ff3366); padding: 20px; border-radius: 10px 10px 0 0;">
                <h1 style="color: white; margin: 0;">✅ Mensagem Recebida!</h1>
            </div>
            <div style="background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px;">
                <h2 style="color: #333;">Olá, ${name}!</h2>
                <p>Recebemos sua mensagem e agradecemos pelo interesse na Nooma Digital.</p>
                <p><strong>Nossa equipe entrará em contato em até 24 horas.</strong></p>
                
                <div style="background: #e8f5e8; padding: 15px; border-radius: 5px; margin: 20px 0;">
                    <h3 style="color: #2e7d32; margin: 0 0 10px 0;">📋 Resumo da sua mensagem:</h3>
                    <p style="margin: 0; color: #333;">${message.substring(0, 150)}${message.length > 150 ? '...' : ''}</p>
                </div>
                
                <div style="text-align: center; margin-top: 30px;">
                    <a href="https://nooma.digital" style="background: linear-gradient(135deg, #007AFF, #ff3366); color: white; padding: 12px 30px; border-radius: 25px; text-decoration: none; font-weight: bold;">🌐 Visite nosso site</a>
                </div>
                
                <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;">
                <p style="color: #666; font-size: 14px; text-align: center;">
                    <strong>Nooma Digital</strong><br>
                    Sistemas digitais com IA aceleradora<br>
                    🌐 nooma.digital
                </p>
            </div>
        </div>`;

        const msgToClient = {
            to: email,
            from: 'contato@nooma.digital',
            subject: '✅ Mensagem recebida - Nooma Digital',
            html: confirmationTemplate
        };

        // Enviar emails
        await sgMail.send(msgToCompany);
        await sgMail.send(msgToClient);

        // Salvar no Azure Table Storage (opcional)
        // const tableService = require('azure-storage').createTableService(process.env.AZURE_STORAGE_CONNECTION_STRING);
        // const entity = { ... dados do formulário ... };

        context.res = {
            ...context.res,
            status: 200,
            body: {
                success: true,
                message: 'Mensagem enviada com sucesso! Entraremos em contato em breve.'
            }
        };

    } catch (error) {
        context.log.error('Erro ao processar formulário:', error);
        
        context.res = {
            ...context.res,
            status: 500,
            body: {
                success: false,
                message: 'Erro interno. Tente novamente ou entre em contato diretamente.'
            }
        };
    }
};