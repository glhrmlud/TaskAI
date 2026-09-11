# 🤖 AI Task Assistant (Dark Mode)

Um assistente de chat com Inteligência Artificial focado na geração, sugestão e organização de tarefas em tempo real.

Este é um **projeto de fim de semana** desenvolvido com o objetivo de explorar na prática a integração de modelos de IA com interfaces dinâmicas em JavaScript.

---

## 📌 Sobre o Projeto

O objetivo principal do projeto foi aprender como consumir APIs de IA e estruturar respostas dinâmicas em formatos visuais ricos (como cards de tarefas interativos) de forma fluida para o usuário.

### 💡 Principais Funcionalidades

- **Geração Dinâmica de Tarefas:** Sugestões estruturadas retornadas em um grid de cards com tags de prioridade, datas e botões de ação.
- **Armazenamento via LocalStorage:** Ao adicionar uma tarefa sugerida pela IA, ela é salva diretamente no **Web Storage (LocalStorage)** do navegador. *(Nota: A visualização da lista completa de tarefas salvas em uma tela/página dedicada não foi implementada).*

---

## 🛠️ Tecnologias Utilizadas

- **HTML5:** Estruturação semântica da aplicação.
- **CSS3:** Flexbox, CSS Grid, variáveis nativas, efeitos de *glow* e animações keyframes (sem frameworks externos).
- **JavaScript (ES6+):** Manipulação assíncrona do DOM (`fetch`, `async/await`), manipulação do LocalStorage e efeito de digitação.
- **NodeJs:** Conexão com a IA e bibliotecas auxiliares.
