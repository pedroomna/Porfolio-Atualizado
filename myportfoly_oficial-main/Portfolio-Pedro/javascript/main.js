/* PARTICLES INIT - Efeito Tech Pro */
particlesJS("particles-js", {
  particles: {
    number: {
      value: 100, // Aumentado para uma rede mais densa
      density: {
        enable: true,
        value_area: 800
      }
    },
    color: {
      value: ["#12f7ff", "#ffffff", "#00d2ff"]
    },
    shape: {
      type: "circle"
    },
    opacity: {
      value: 0.5,
      random: true,
      anim: {
        enable: true,
        speed: 1,
        opacity_min: 0.1,
        sync: false
      }
    },
    size: {
      value: 2, // Partículas menores ficam mais profissionais
      random: true
    },
    line_linked: {
      enable: true,
      distance: 150,
      color: "#12f7ff",
      opacity: 0.4,
      width: 1
    },
    move: {
      enable: true,
      speed: 2, // Movimento fluido
      direction: "none",
      random: false,
      straight: false,
      out_mode: "out",
      bounce: false
    }
  },
  interactivity: {
    detect_on: "canvas",
    events: {
      onhover: {
        enable: true,
        mode: "grab" // Cria conexões ao passar o mouse
      },
      onclick: {
        enable: true,
        mode: "push"
      },
      resize: true
    },
    modes: {
      grab: {
        distance: 200,
        line_linked: {
          opacity: 1
        }
      }
    }
  },
  retina_detect: true
});
function googleTranslateElementInit() {
    new google.translate.TranslateElement({
        pageLanguage: 'pt',
        includedLanguages: 'en,es,pt', // Idiomas que você quer
        autoDisplay: false
    }, 'google_translate_element');
}

function changeLanguage(lang) {
    var selectField = document.querySelector("select.goog-te-combo");
    if (selectField) {
        selectField.value = lang;
        selectField.dispatchEvent(new Event('change'));
    }
}
const chatWindow = document.getElementById('chat-window');
const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');

function toggleChat() {
    if (chatWindow.style.display === 'none' || chatWindow.style.display === '') {
        chatWindow.style.display = 'flex';
        // Só manda a saudação na primeira vez que abrir
        if (chatMessages.innerHTML === '') {
            startChat();
        }
    } else {
        chatWindow.style.display = 'none';
    }
}

function startChat() {
    addMessage("Olá! Eu sou o <strong>Pedro Digital</strong>. 👋", 'bot-msg');
    setTimeout(() => {
        addMessage("Como posso te ajudar com o portfólio hoje?", 'bot-msg');
    }, 800);
}

function addMessage(text, className) {
    const div = document.createElement('div');
    div.className = `message ${className}`;
    div.innerHTML = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function handleKeyPress(e) {
    if (e.key === 'Enter') sendMessage();
}

function sendMessage() {
    const text = userInput.value.trim();
    if (text === "") return;

    addMessage(text, 'user-msg');
    userInput.value = "";

    // Simulação de resposta (adicione sua lógica aqui)
    setTimeout(() => {
        addMessage("Entendi! O Pedro vai gostar de saber sobre seu interesse em: " + text, 'bot-msg');
    }, 1000);
}
document.addEventListener('DOMContentLoaded', () => {
    const lightbox = document.getElementById('custom-lightbox');
    const mainImg = document.getElementById('lb-main-image');
    const caption = document.getElementById('lb-caption');
    const downloadBtn = document.getElementById('lb-download-btn');
    const imgContainer = document.querySelector('.lightbox-img-container');
    
    let currentIndex = 0;
    const triggers = document.querySelectorAll('.trigger-lightbox');
    const projects = Array.from(triggers).map(t => ({
        src: t.getAttribute('data-full-img'),
        title: t.getAttribute('data-title')
    }));

    const updateLightbox = () => {
        mainImg.src = projects[currentIndex].src;
        caption.textContent = projects[currentIndex].title;
        downloadBtn.href = projects[currentIndex].src;
        imgContainer.classList.remove('zoomed');
    };

    triggers.forEach((btn, i) => {
        btn.onclick = () => {
            currentIndex = i;
            updateLightbox();
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        };
    });

    document.getElementById('lb-close-btn').onclick = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    document.getElementById('lb-next-btn').onclick = () => {
        currentIndex = (currentIndex + 1) % projects.length;
        updateLightbox();
    };

    document.getElementById('lb-prev-btn').onclick = () => {
        currentIndex = (currentIndex - 1 + projects.length) % projects.length;
        updateLightbox();
    };

    document.getElementById('lb-zoom-btn').onclick = () => {
        imgContainer.classList.toggle('zoomed');
    };
});
 
// Configurações do Pedro
const whatsappNumber = "5585996723691";
const nomeConsultor = "Pedro";

// Base de Conhecimento (Perguntas e Respostas Verdadeiras)
const baseDeConhecimento = {
    "servicos": "Eu trabalho com desenvolvimento de sites, sistemas web, apps e design UI/UX. Qual desses você precisa?",
    "portfolio": "Você pode ver meus projetos logo acima na seção 'Portfolio' deste site!",
    "preco": "O valor depende da complexidade do projeto. Se quiser um orçamento real, posso te passar para o meu WhatsApp agora. Deseja?",
    "localizacao": "Estou localizado em Araranguá, Santa Catarina, mas atendo clientes de todo o Brasil!",
    "contato": "Você pode me chamar no WhatsApp pelo número (85) 99672-3691.",
    "ajuda": "Eu posso falar sobre meus serviços, preços, localização ou te enviar para o WhatsApp. O que prefere?"
};

// Mensagem inicial ao abrir
window.onload = () => {
    adicionarMensagem("bot", `Olá! Sou o assistente virtual do ${nomeConsultor}. Como posso te ajudar com seu projeto hoje?`);
};

function sendMessage() {
    const input = document.getElementById('user-input');
    const texto = input.value.trim().toLowerCase();
    
    if (texto === "") return;

    adicionarMensagem("user", input.value);
    input.value = "";

    // Lógica de Resposta "Verdadeira"
    setTimeout(() => {
        let resposta = "Não entendi bem, mas posso te transferir para o meu WhatsApp para conversarmos melhor. Pode ser?";
        
        // Verifica se alguma palavra-chave está na pergunta do usuário
        for (let chave in baseDeConhecimento) {
            if (texto.includes(chave)) {
                resposta = baseDeConhecimento[chave];
                break;
            }
        }

        adicionarMensagem("bot", resposta);

        // Se o usuário pedir contato ou o bot não souber, oferece o link após 2 segundos
        if (texto.includes("whatsapp") || texto.includes("sim") || resposta.includes("transferir")) {
            setTimeout(() => {
                const linkWA = `https://wa.me/${whatsappNumber}?text=Olá Pedro, vim pelo site e gostaria de tirar uma dúvida.`;
                adicionarMensagem("bot", `<a href="${linkWA}" target="_blank" style="color: #00d2ff; text-decoration: underline;">Clique aqui para falar no WhatsApp</a>`);
            }, 1000);
        }
    }, 800);
}

function adicionarMensagem(tipo, texto) {
    const chatMessages = document.getElementById('chat-messages');
    const div = document.createElement('div');
    div.className = `message ${tipo === "bot" ? "bot-msg" : "user-msg"}`;
    div.innerHTML = texto; // Usamos innerHTML para permitir links
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function handleKeyPress(e) {
    if (e.key === "Enter") sendMessage();
}

function toggleChat() {
    const chat = document.getElementById('chat-window');
    chat.style.display = (chat.style.display === 'flex') ? 'none' : 'flex';
}
