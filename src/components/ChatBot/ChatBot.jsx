import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaComments,
  FaTimes,
  FaPaperPlane,
  FaRobot,
  FaUser,
  FaClock,
  FaCheckCircle,
  FaExclamationTriangle,
  FaLightbulb
} from 'react-icons/fa';
import './ChatBot.css';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: 'Olá! 👋 Sou o Little Dev, seu assistente virtual! Como posso te ajudar hoje?',
      timestamp: new Date(),
      suggestions: [
        'Site carregando lento',
        'Página não encontrada (404)',
        'Formulário não funciona',
        'Site não carrega',
        'Problema no celular',
        'Erro de JavaScript'
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const mockResponses = {
    // Problemas específicos com soluções práticas
    carregamento_lento: [
      {
        content: '🔧 **Site carregando lento?** Aqui vão as soluções mais eficazes:\n\n⚡ **Otimização imediata:**\n• Comprimir imagens (use TinyPNG ou ImageOptim)\n• Ativar compressão GZIP no servidor\n• Minificar CSS/JS (remover espaços desnecessários)\n• Usar CDN para arquivos estáticos\n\n📊 **Ferramentas para testar:**\n• Google PageSpeed Insights\n• GTmetrix\n• WebPageTest\n\n🎯 **Resultado esperado:** Redução de 50-80% no tempo de carregamento\n\nSe o problema persistir, posso otimizar seu site profissionalmente. Qual é o URL do seu site?',
        suggestions: ['Otimizar imagens', 'Configurar CDN', 'Testar velocidade', 'Preciso de ajuda profissional']
      }
    ],
    erro_404: [
      {
        content: '🚨 **Página não encontrada (404)?**\n\n🔍 **Possíveis causas:**\n• Link quebrado ou URL incorreta\n• Arquivo movido ou deletado\n• Problema no arquivo .htaccess\n• Erro no sistema de roteamento\n\n🛠️ **Soluções rápidas:**\n1. Verifique se a URL está correta\n2. Limpe o cache do navegador (Ctrl+F5)\n3. Teste em modo anônimo\n4. Verifique se o arquivo existe no servidor\n\n📝 **Se for um site WordPress:**\n• Vá em Configurações > Links Permanentes\n• Clique em "Salvar alterações" (sem modificar nada)\n\nSe o problema for recorrente, preciso analisar seu site. Qual página está com erro 404?',
        suggestions: ['Verificar URL', 'Limpar cache', 'Problema no WordPress', 'Analisar site completo']
      }
    ],
    formulario_nao_funciona: [
      {
        content: '📧 **Formulário não está funcionando?**\n\n🔧 **Verificações essenciais:**\n• **JavaScript habilitado?** (muitos formulários precisam de JS)\n• **Conexão com internet?** (formulários online precisam)\n• **Campos obrigatórios preenchidos?**\n• **Email válido?** (formato correto)\n\n🛠️ **Soluções por tipo:**\n\n**Formulário de contato:**\n• Verificar se o email do destinatário está correto\n• Testar com diferentes provedores de email\n• Verificar configurações SMTP/PHP Mail\n\n**Formulário de login:**\n• Caps Lock desativado?\n• Senha correta? (diferencia maiúsculas/minúsculas)\n• Conta ativa?\n\n📞 **Teste simples:** Tente enviar o formulário e veja se aparece alguma mensagem de erro específica.',
        suggestions: ['Verificar JavaScript', 'Testar conexão', 'Problema de email', 'Erro de validação']
      }
    ],
    site_nao_carrega: [
      {
        content: '🌐 **Site não carrega?** Vamos resolver isso!\n\n🔍 **Diagnóstico rápido:**\n\n1. **Teste básico:**\n• Outros sites funcionam? (problema de internet)\n• Mesmo resultado em outro navegador?\n• Mesmo resultado no celular?\n\n2. **Possíveis causas:**\n• 🔧 Servidor fora do ar\n• 🔒 Certificado SSL expirado\n• 📡 Problema de DNS\n• 🚫 Bloqueio do firewall/antivírus\n• 💾 Disco cheio no servidor\n\n🛠️ **Soluções imediatas:**\n• Limpar cache DNS: `ipconfig /flushdns` (Windows)\n• Testar em modo anônimo\n• Desabilitar temporariamente antivírus\n• Verificar status do domínio\n\n📊 **Ferramentas úteis:**\n• DownDetector (verificar se outros usuários têm o mesmo problema)\n• Ping do domínio\n\nSe for um problema do servidor, posso verificar remotamente. Qual é o URL do site?',
        suggestions: ['Limpar cache DNS', 'Testar em outro navegador', 'Verificar servidor', 'Problema de DNS']
      }
    ],
    erro_ssl: [
      {
        content: '🔒 **Erro de certificado SSL?**\n\n⚠️ **Tipos comuns de erro:**\n• "Conexão não é privada"\n• "Certificado expirado"\n• "Nome comum inválido"\n• "Emissor não confiável"\n\n🛠️ **Soluções por erro:**\n\n**Certificado expirado:**\n• Renovar o certificado SSL\n• Verificar data de validade\n• Configurar renovação automática\n\n**Nome comum inválido:**\n• Certificado não cobre o subdomínio\n• Precisa de certificado wildcard (*.dominio.com)\n\n**Emissor não confiável:**\n• Certificado auto-assinado (não recomendado para produção)\n• Autoridade certificadora não reconhecida\n\n🚀 **Verificação rápida:**\nUse SSL Labs (ssllabs.com/ssltest) para analisar seu certificado\n\nPosso configurar SSL correto para seu site. Qual é o erro específico que você está vendo?',
        suggestions: ['Renovar certificado', 'Configurar SSL', 'Verificar validade', 'Testar certificado']
      }
    ],
    problema_responsivo: [
      {
        content: '📱 **Site não funciona no celular?**\n\n🔧 **Problemas comuns de responsividade:**\n\n1. **Viewport meta tag ausente:**\n```html\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n```\n\n2. **CSS não otimizado para mobile:**\n• Usar unidades relativas (%, em, rem)\n• Media queries adequadas\n• Flexbox/Grid ao invés de floats\n\n3. **Imagens não responsivas:**\n• Usar `max-width: 100%`\n• Implementar `srcset` para diferentes resoluções\n\n🛠️ **Teste rápido:**\n• Abra o site no celular\n• Teste em diferentes tamanhos de tela\n• Use as ferramentas do desenvolvedor (F12 > toggle device)\n\n📏 **Breakpoints recomendados:**\n• Mobile: até 768px\n• Tablet: 768px - 1024px\n• Desktop: acima de 1024px\n\nPosso otimizar a responsividade do seu site. Qual dispositivo está com problema?',
        suggestions: ['Verificar viewport', 'Otimizar CSS', 'Ajustar imagens', 'Testar breakpoints']
      }
    ],
    erro_javascript: [
      {
        content: '⚠️ **Erro de JavaScript?**\n\n🔍 **Como identificar:**\n• Abra o console do navegador (F12 > Console)\n• Procure mensagens de erro em vermelho\n• Anote o arquivo e linha do erro\n\n🛠️ **Erros comuns e soluções:**\n\n**"Uncaught ReferenceError: X is not defined"**\n• Variável/função não declarada\n• Arquivo JS não carregado\n• Ordem incorreta de carregamento\n\n**"TypeError: Cannot read property"**\n• Tentando acessar propriedade de null/undefined\n• Elemento DOM não encontrado\n\n**"SyntaxError: Unexpected token"**\n• Erro de sintaxe no código\n• Ponto e vírgula faltando\n• Chaves desbalanceadas\n\n🧪 **Depuração:**\n• Use `console.log()` para debugar\n• Verifique se arquivos estão sendo carregados\n• Teste em diferentes navegadores\n\nPosso analisar e corrigir os erros JS do seu site. Qual é a mensagem de erro específica?',
        suggestions: ['Verificar console', 'Erro de referência', 'Erro de sintaxe', 'Problema de carregamento']
      }
    ],
    // Respostas gerais melhoradas
    suporte: [
      {
        content: '🆘 **Precisa de suporte técnico?**\n\nAntes de entrar em contato, vamos tentar resolver juntos:\n\n🔧 **Informações importantes:**\n• Qual é o problema específico?\n• Em qual página ocorre?\n• Que navegador você está usando?\n• Aparece alguma mensagem de erro?\n\n📞 **Se nada funcionar acima, entre em contato:**\n• WhatsApp: (62) 98431-7595\n• Email: emannueldevfullstacksolutions@gmail.com\n\n⏰ **Horário de atendimento:**\nSegunda a Sexta: 8h às 18h\n\nVou te ajudar a resolver isso!',
        suggestions: ['Site não carrega', 'Erro 404', 'Formulário quebrado', 'Problema no mobile']
      }
    ],
    duvidas: [
      {
        content: '🤔 **Dúvidas sobre desenvolvimento?**\n\n💡 **Perguntas frequentes:**\n\n**Sobre tecnologias:**\n• React é melhor que Vue? (Depende do projeto)\n• Node.js vs Python? (Ambos são excelentes)\n• SQL ou NoSQL? (Híbrido é ideal)\n\n**Sobre processos:**\n• Prazo médio: 2-8 semanas dependendo da complexidade\n• Metodologia: Ágil com entregas semanais\n• Suporte: 30 dias gratuito + planos de manutenção\n\n**Sobre custos:**\n• Landing page: R$ 1.500 - R$ 3.000\n• Site institucional: R$ 3.000 - R$ 8.000\n• E-commerce: R$ 8.000 - R$ 25.000\n• Sistema personalizado: R$ 15.000+\n\nQual dúvida específica você tem?',
        suggestions: ['Tecnologias', 'Prazos e processos', 'Preços', 'Suporte e manutenção']
      }
    ],
    orcamento: [
      {
        content: '💰 **Orçamento personalizado**\n\n📋 **Para dar um orçamento preciso, preciso saber:**\n\n🔍 **Sobre o projeto:**\n• Que tipo de site/sistema você precisa?\n• Quantas páginas/telas?\n• Quais funcionalidades específicas?\n\n⏱️ **Prazos:**\n• Quando precisa estar pronto?\n• Há flexibilidade no cronograma?\n\n💵 **Orçamento disponível:**\n• Qual é sua faixa de investimento?\n• Preferência por pagamento único ou parcelado?\n\n📞 **Vamos conversar:**\nWhatsApp: (62) 98431-7595\nEmail: emannueldevfullstacksolutions@gmail.com\n\nQuanto mais detalhes você fornecer, mais preciso será o orçamento!',
        suggestions: ['Landing page', 'Site institucional', 'E-commerce', 'Sistema personalizado']
      }
    ],
    projetos: [
      {
        content: '🚀 **Meus trabalhos recentes:**\n\n🏪 **Cardápio Online**\n• Sistema completo para restaurantes\n• Pedidos via WhatsApp integrados\n• Painel administrativo\n• Relatórios de vendas\n\n🛒 **E-commerce**\n• Plataformas de vendas completas\n• Pagamento integrado (Mercado Pago, Stripe)\n• Gestão de estoque\n• Área do cliente\n\n💼 **Sistemas Empresariais**\n• Dashboards administrativos\n• Gestão de usuários e permissões\n• Relatórios e analytics\n• APIs RESTful\n\n🌐 **Sites Institucionais**\n• Design moderno e responsivo\n• SEO otimizado\n• Formulários de contato funcionais\n• Integração com redes sociais\n\nQuer ver algum projeto específico ou discutir uma ideia?',
        suggestions: ['Ver portfólio completo', 'Exemplos de e-commerce', 'Sistemas empresariais', 'Sites institucionais']
      }
    ],
    default: [
      {
        content: '👋 **Olá! Sou o Little Dev, especialista em desenvolvimento web!**\n\n💻 **Posso ajudar com:**\n\n**Desenvolvimento:**\n• Sites modernos e responsivos\n• Aplicações web interativas\n• E-commerce completo\n• Sistemas de gestão\n\n**Otimização:**\n• Performance e velocidade\n• SEO e posicionamento\n• Segurança\n• Manutenção\n\n**Tecnologias:**\n• Frontend: React, Vue, HTML5/CSS3\n• Backend: Node.js, Python, PHP\n• Banco: MySQL, PostgreSQL, MongoDB\n• DevOps: Docker, AWS, Vercel\n\n**Suporte:**\n• Correção de bugs\n• Melhorias e atualizações\n• Consultoria técnica\n\nMe diga especificamente o que você precisa e vou te dar uma solução prática!',
        suggestions: ['Quero desenvolver um site', 'Preciso otimizar meu site', 'Sistema personalizado', 'Correção de problemas']
      }
    ]
  };

  const getBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase();

    // Problemas específicos com soluções práticas
    if (message.includes('lento') || message.includes('devagar') || message.includes('carregamento') || message.includes('performance')) {
      return mockResponses.carregamento_lento[Math.floor(Math.random() * mockResponses.carregamento_lento.length)];
    }

    if (message.includes('404') || message.includes('não encontrada') || message.includes('página não existe') || message.includes('link quebrado')) {
      return mockResponses.erro_404[Math.floor(Math.random() * mockResponses.erro_404.length)];
    }

    if (message.includes('formulário') || message.includes('form') || message.includes('contato') && (message.includes('não funciona') || message.includes('quebrado') || message.includes('erro'))) {
      return mockResponses.formulario_nao_funciona[Math.floor(Math.random() * mockResponses.formulario_nao_funciona.length)];
    }

    if (message.includes('não carrega') || message.includes('site fora') || message.includes('servidor') || message.includes('indisponível')) {
      return mockResponses.site_nao_carrega[Math.floor(Math.random() * mockResponses.site_nao_carrega.length)];
    }

    if (message.includes('ssl') || message.includes('certificado') || message.includes('https') || message.includes('conexão não é privada')) {
      return mockResponses.erro_ssl[Math.floor(Math.random() * mockResponses.erro_ssl.length)];
    }

    if (message.includes('celular') || message.includes('mobile') || message.includes('responsivo') || message.includes('telefone') || message.includes('tablet')) {
      return mockResponses.problema_responsivo[Math.floor(Math.random() * mockResponses.problema_responsivo.length)];
    }

    if (message.includes('javascript') || message.includes('js') || message.includes('script') || message.includes('console') || message.includes('uncaught')) {
      return mockResponses.erro_javascript[Math.floor(Math.random() * mockResponses.erro_javascript.length)];
    }

    // Categorias gerais
    if (message.includes('suporte') || message.includes('ajuda') || message.includes('problema') || message.includes('erro') || message.includes('quebrado')) {
      return mockResponses.suporte[Math.floor(Math.random() * mockResponses.suporte.length)];
    }

    if (message.includes('duvida') || message.includes('pergunta') || message.includes('como') || message.includes('serviço') || message.includes('funciona')) {
      return mockResponses.duvidas[Math.floor(Math.random() * mockResponses.duvidas.length)];
    }

    if (message.includes('orcamento') || message.includes('preço') || message.includes('valor') || message.includes('custo') || message.includes('quanto custa')) {
      return mockResponses.orcamento[Math.floor(Math.random() * mockResponses.orcamento.length)];
    }

    if (message.includes('projeto') || message.includes('portfolio') || message.includes('trabalho') || message.includes('exemplo') || message.includes('feito')) {
      return mockResponses.projetos[Math.floor(Math.random() * mockResponses.projetos.length)];
    }

    return mockResponses.default[Math.floor(Math.random() * mockResponses.default.length)];
  };

  const handleSendMessage = async (message = inputValue) => {
    if (!message.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      content: message,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const botResponse = getBotResponse(message);
      const botMessage = {
        id: messages.length + 2,
        type: 'bot',
        content: botResponse.content,
        timestamp: new Date(),
        suggestions: botResponse.suggestions
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 2000);
  };

  const handleSuggestionClick = (suggestion) => {
    handleSendMessage(suggestion);
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Chat Button */}
      <motion.button
        className="chatbot-toggle"
        onClick={toggleChat}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 10 }}
      >
        <div className="little-dev-icon">
          <FaRobot />
          <span className="dev-text">LD</span>
        </div>
        <span className="chat-pulse" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="chatbot-window"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            {/* Header */}
            <div className="chatbot-header">
              <div className="chatbot-avatar">
                <FaRobot />
              </div>
              <div className="chatbot-info">
                <h3>Little Dev</h3>
                <div className="chatbot-status">
                  <div className="status-dot online" />
                  <span>Online</span>
                </div>
              </div>
              <button className="chatbot-close" onClick={toggleChat}>
                <FaTimes />
              </button>
            </div>

            {/* Messages */}
            <div className="chatbot-messages">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  className={`message ${message.type}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="message-avatar">
                    {message.type === 'bot' ? <FaRobot /> : <FaUser />}
                  </div>
                  <div className="message-content">
                    <div className="message-text">
                      {message.content.split('\n').map((line, index) => (
                        <span key={index}>
                          {line}
                          {index < message.content.split('\n').length - 1 && <br />}
                        </span>
                      ))}
                    </div>
                    <div className="message-time">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <motion.div
                  className="message bot typing"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="message-avatar">
                    <FaRobot />
                  </div>
                  <div className="message-content">
                    <div className="typing-indicator">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Suggestions */}
              {messages[messages.length - 1]?.suggestions && !isTyping && (
                <motion.div
                  className="message-suggestions"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  {messages[messages.length - 1].suggestions.map((suggestion, index) => (
                    <motion.button
                      key={index}
                      className="suggestion-btn"
                      onClick={() => handleSuggestionClick(suggestion)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <FaLightbulb />
                      {suggestion}
                    </motion.button>
                  ))}
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="chatbot-input">
              <input
                type="text"
                placeholder="Digite sua mensagem..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                disabled={isTyping}
              />
              <motion.button
                className="send-btn"
                onClick={() => handleSendMessage()}
                disabled={!inputValue.trim() || isTyping}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaPaperPlane />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;