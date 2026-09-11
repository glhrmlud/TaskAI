function taksCardAi (info) {
  return `
    <div class="task-card">
        <!-- Cabeçalho: Título e Prioridade -->
        <div class="task-header">
            <h3 class="task-title"> ${info.title}</h3>
            <span class="task-priority priority-alta">${info.priority}</span>
        </div>
        
        <!-- Corpo: Descrição -->
        <div class="task-body">
            <p class="task-description">
                ${info.desc}
            </p>
        </div>
        
        <!-- Rodapé: Data e Botão de Adicionar (dentro do card) -->
        <div class="task-footer">
            <div class="task-date">
                <!-- Ícone de calendário -->
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
                <span>${info.datePre}</span>
            </div>
            
            <!-- Botão de + no próprio card -->
            <button class="btn-card-add" aria-label="Adicionar item" title="Adicionar item à tarefa" data-info='${JSON.stringify(info)}'>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
            </button>
        </div>
    </div>
  `
}

function showAiLoader() {
    const respAi = document.getElementById('ai-resp');
    const loaderHTML = `
        <div id="ai-loader" class="ai-thinking">
            <div class="dot"></div>
            <div class="dot"></div>
            <div class="dot"></div>
        </div>
    `;
    respAi.insertAdjacentHTML('beforeend', loaderHTML);
}

function hideAiLoader() {
    const loader = document.getElementById('ai-loader');
    if (loader) {
        loader.remove();
    }
}

function showAiResponse(data, text) {
  if (data.istask) {
    const respAi = document.getElementById('ai-resp');

    // 1. Injeta o prompt do usuário imediatamente (mantém sua função original)
    const userPrompt = createUserPrompt(text);
    respAi.insertAdjacentHTML('beforeend', userPrompt);

    // 2. Cria o container para a mensagem e adiciona a classe do cursor animado
    const messageElement = document.createElement('p');
    messageElement.classList.add('typing-cursor'); 
    respAi.appendChild(messageElement);

    // 3. Lógica de digitação (Typewriter)
    let i = 0;
    const speed = 20; // Velocidade da digitação em milissegundos
    const message = data.message;

    function typeWriter() {
      if (i < message.length) {
        messageElement.textContent += message.charAt(i);
        i++;
        setTimeout(typeWriter, speed);
      } else {
        // 4. Quando a digitação termina, remove o cursor e injeta os cards de tarefa
        messageElement.classList.remove('typing-cursor');
        
        const cardsHTML = data.tasks.map(task => taksCardAi(task)).join('');
        const gridContainerHTML = `<div class="task-resp">${cardsHTML}</div>`;
        respAi.insertAdjacentHTML('beforeend', gridContainerHTML);
      }
    }

    // Inicia a animação de texto
    typeWriter();
  }
} 

const promptElement = document.getElementById('prompt');

function createUserPrompt(text) {
  return `
    <div class='user-prompt'> <p>${text}</p> </div>
  `
}

async function talkToAi(text) {
  promptElement.value = ''
  const response = await fetch('api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ promptUser: text })
  });

  const data = await response.json();
  try {
    const dataConverted = JSON.parse(data.response);
    return dataConverted;
  }
  catch {
    console.log(data);
    alert('Erro ao gerar resposta, por favor tente novamente mais tarde');
    promptElement.value = text
    return false
  }
}


function saveTask (dataTask) {
  const localtext = localStorage.getItem('tasks')
  let arrayTask = localtext ? JSON.parse(localtext) : [];
  console.log(localtext);
  arrayTask.push(dataTask);
  arrayTask = JSON.stringify(arrayTask);
  localStorage.setItem('tasks', arrayTask);
}

function addTaskAi (element) {
  const taskInfo = element.dataset.info;
  saveTask(taskInfo);
}

const aiFormElement = document.getElementById('ai-form');

aiFormElement.addEventListener('submit', async (e) => {
  e.preventDefault();
  const userPrompt = promptElement.value;
  console.log(userPrompt);
  const responseAi = await talkToAi(userPrompt);
  if(responseAi) {
    showAiResponse(responseAi, userPrompt);
  }
});

document.addEventListener('click', (e) => {
  const element = e.target
  if(element.matches('.btn-card-add')) {
    console.log('clicado com sucesso!');
    console.log(element)
    addTaskAi(element)
  }
})