# 🎯 Sistema de Gincana

> Sistema completo para controle de gincanas escolares com cadastro de turmas, itens, pontuação em tempo real, ranking, histórico e backups automáticos.

![Versão](https://img.shields.io/badge/version-1.0-blue)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Status](https://img.shields.io/badge/status-finalizado-brightgreen)

---

## 📋 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades](#-funcionalidades)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Como Usar](#-como-usar)
- [Guia de Uso](#-guia-de-uso)
- [Segurança e Backup](#-segurança-e-backup)
- [Responsividade](#-responsividade)
- [Autor](#-autor)
- [Licença](#-licença)

---

## 📖 Sobre o Projeto

O **Sistema de Gincana** é uma aplicação web desenvolvida para facilitar o controle e gerenciamento de gincanas escolares. Com uma interface intuitiva e visualmente agradável, o sistema permite gerenciar turmas, itens, pontuações e rankings de forma simples e eficiente.

### 🎯 Objetivo

Simplificar o processo de organização de gincanas, eliminando a necessidade de planilhas manuais e proporcionando uma experiência digital completa para organizadores e participantes.

---

## ⚡ Funcionalidades

### 📌 Gestão de Turmas
| Funcionalidade | Descrição |
|----------------|-----------|
| ✅ Cadastrar | Adicione novas turmas participantes |
| ✅ Editar | Modifique o nome das turmas |
| ✅ Excluir | Remova turmas do sistema |
| ✅ Reordenar | Organize a lista manualmente (⬆ ⬇) |
| ✅ Pontuação | Visualize a pontuação total de cada turma |

### 📦 Gestão de Itens
| Funcionalidade | Descrição |
|----------------|-----------|
| ✅ Cadastrar | Crie itens com pontuação personalizada |
| ✅ Editar | Altere nome e pontuação dos itens |
| ✅ Excluir | Remova itens do sistema |
| ✅ Listar | Visualize todos os itens disponíveis |

### 🎯 Controle de Entregas
| Funcionalidade | Descrição |
|----------------|-----------|
| ✅ Registrar | Registre entregas por turma |
| ✅ Quantidade | Selecione a quantidade de itens |
| ✅ Ajuste rápido | Adicione/remova itens no modal |
| ✅ Tempo real | Atualização instantânea de pontuação |

### 🏆 Ranking
| Funcionalidade | Descrição |
|----------------|-----------|
| ✅ Automático | Ordenação por pontuação |
| ✅ Destaques | Medalhas para os 3 primeiros (🥇🥈🥉) |
| ✅ Detalhes | Visualize itens por turma |
| ✅ Scroll | Barra de rolagem para muitas turmas |

### 📜 Histórico
| Funcionalidade | Descrição |
|----------------|-----------|
| ✅ Registro | Todas as ações são registradas |
| ✅ Data/Hora | Cada operação tem timestamp |
| ✅ Pontos | Visualização de pontos ganhos/perdidos |
| ✅ Limpeza | Opção para limpar o histórico |

### 💾 Backup e Segurança
| Funcionalidade | Descrição |
|----------------|-----------|
| ✅ Backup Manual | Salve com um clique |
| ✅ Backup Automático | A cada 5 minutos |
| ✅ Restauração | Recupere backups salvos |
| ✅ Exportação | Salve dados em JSON |
| ✅ Importação | Carregue arquivos de backup |
| ✅ Persistência | Armazenamento local (LocalStorage) |

### 🎨 Interface
| Funcionalidade | Descrição |
|----------------|-----------|
| ✅ Design Moderno | Gradiente azul royal |
| ✅ Menu Hambúrguer | Ações organizadas |
| ✅ Listas Recolhíveis | Accordion para economia de espaço |
| ✅ Relógio Digital | Data e hora em tempo real |
| ✅ Rodapé Dinâmico | Direitos autorais com ano automático |
| ✅ Responsivo | Adapta-se a todos os dispositivos |

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Versão | Descrição |
|------------|--------|-----------|
| **HTML5** | - | Estrutura semântica da página |
| **CSS3** | - | Estilização, animações e responsividade |
| **JavaScript** | ES6+ | Lógica do sistema e manipulação do DOM |
| **LocalStorage** | - | Persistência de dados no navegador |
| **Flexbox/Grid** | - | Layout responsivo e moderno |

---

## 📁 Estrutura do Projeto
📂 sistema-gincana/
│
├── 📄 index.html # Página principal do sistema
├── 📄 README.md # Documentação completa
├── 📄 LICENSE # Licença MIT
│
├── 📂 css/
│ └── 📄 style.css # Todos os estilos (16KB)
│
├── 📂 js/
│ └── 📄 script.js # Lógica completa (35KB)
│
└── 📂 assets/
└── 📄 favicon.svg # Ícone do sistema (alvo)


🎯 Primeiros Passos

1. 📝 Cadastre as turmas participantes
   ↓
2. 📦 Cadastre os itens com pontuações
   ↓
3. 🎁 Registre as entregas
   ↓
4. 🏆 Acompanhe o ranking em tempo real
   ↓
5. 💾 Faça backup regularmente

   📚 Guia de Uso
🔹 Cadastrar Turma

Passo 1: Digite o nome da turma
Passo 2: Clique em "➕ Cadastrar Turma"
Passo 3: A turma aparecerá na lista

🔹 Cadastrar Item

Passo 1: Digite o nome do item
Passo 2: Defina a pontuação (ex: 10)
Passo 3: Clique em "➕ Cadastrar Item"
Passo 4: O item aparecerá na lista

🔹 Registrar Entrega

Passo 1: Selecione a turma
Passo 2: Selecione o item
Passo 3: Defina a quantidade
Passo 4: Clique em "✅ Registrar Entrega"
Passo 5: O ranking é atualizado automaticamente

🔹 Gerenciar Entregas

Passo 1: Clique em 📋 no ranking
Passo 2: Use + para adicionar
Passo 3: Use − para remover
Passo 4: A pontuação atualiza instantaneamente

🔹 Fazer Backup

Passo 1: Clique no menu ☰ (canto superior direito)
Passo 2: Selecione "💾 Fazer Backup"
Passo 3: Confirme a ação
Passo 4: O backup será salvo automaticamente

🔹 Restaurar Backup

Passo 1: Clique no menu ☰
Passo 2: Selecione "↩️ Restaurar Backup"
Passo 3: Escolha um backup da lista
Ou: Carregue um arquivo .json externo

🔹 Exportar Dados

Passo 1: Clique no menu ☰
Passo 2: Selecione "📤 Exportar Dados"
Passo 3: O arquivo JSON será baixado automaticamente

🔹 Imprimir Relatório

Passo 1: Clique no menu ☰
Passo 2: Selecione "🖨️ Imprimir Relatório"
Passo 3: Use as opções de impressão do navegador
Passo 4: Salve como PDF ou imprima em papel

🔹 Ocultar/Mostrar Líder

Opção 1: Clique no card "🏆 Turma Líder"
Opção 2: Clique novamente para mostrar
Opção 3: O estado é salvo automaticamente

🔒 Segurança e Backup

📌 Armazenamento Local
Característica	Detalhe
Tipo	LocalStorage do navegador
Persistência	Dados permanecem mesmo fechando o navegador
Conexão	Não necessita de internet
Capacidade	~5-10MB por domínio
Segurança	Dados isolados por navegador

📌 Backup Automático
Característica	Detalhe
Intervalo	A cada 5 minutos
Quantidade	Mantém os últimos 10 backups
Disparo	Automático quando há dados
Restauração	Simples e rápida

📌 Exportação Manual
Característica	Detalhe
Formato	JSON
Conteúdo	Todos os dados do sistema
Uso	Backup externo, transferência
Restauração	Importação via interface

💡 Recomendações de Segurança

✅ Faça backup manual antes de grandes alterações
✅ Exporte os dados regularmente
✅ Salve os arquivos em mais de um lugar (nuvem + local)
✅ Mantenha o navegador atualizado
✅ Não compartilhe os dados com pessoas não autorizadas

📱 Responsividade
O sistema se adapta perfeitamente a diferentes dispositivos:

💻 Desktop (≥ 1024px)
Layout completo com duas colunas

Menu hambúrguer compacto

Cards lado a lado

📱 Tablet (768px - 1023px)
Layout em uma coluna

Elementos ajustados

Menus adaptados

📱 Smartphone (< 768px)
Layout vertical

Fontes menores

Botões maiores para toque

Scroll horizontal em tabelas

📊 Testes de Compatibilidade

Navegador	Versão	Status
Chrome	90+	✅ Total
Firefox	88+	✅ Total
Edge	90+	✅ Total
Safari	14+	✅ Total
Opera	76+	✅ Total

👨‍💻 Autor
Edivaldo Chaves

Desenvolvedor Full Stack com foco em soluções web práticas e eficientes.

Contato	Link

📞 Suporte e Contato
💬 Canais de Suporte
Canal	Descrição
📧 Email	edivaldo.dichaves@gmail.com
🐛 Issues	GitHub Issues
💬 Chat	Discord

📄 Licença

Licença MIT Copyright (c) 2025-2026 Edivaldo Chaves. Por meio deste, é concedida permissão, gratuitamente, a qualquer pessoa que obtenha uma cópia deste software e dos arquivos de documentação associados (o "Software"), para lidar com o Software sem restrições, incluindo, sem limitação, os direitos de usar, copiar, modificar, mesclar, publicar, distribuir, sublicenciar e/ou vender cópias do Software, e permitir que as pessoas a quem o Software for fornecido façam o mesmo, sujeito às seguintes condições: O aviso de copyright acima e este aviso de permissão devem ser incluídos em todas as cópias ou partes substanciais do Software.
O SOFTWARE É FORNECIDO "NO ESTADO EM QUE SE ENCONTRA", SEM GARANTIA DE QUALQUER TIPO, EXPRESSA OU IMPLÍCITA, INCLUINDO, MAS NÃO SE LIMITANDO ÀS GARANTIAS DE COMERCIABILIDADE, ADEQUAÇÃO A UM DETERMINADO FIM E NÃO VIOLAÇÃO. EM NENHUMA HIPÓTESE OS AUTORES OU TITULARES DE DIREITOS AUTORAIS SERÃO RESPONSÁVEIS POR QUALQUER RECLAMAÇÃO, DANO OU OUTRA RESPONSABILIDADE, SEJA EM AÇÃO DE CONTRATO, DELITO OU OUTRO, DECORRENTE DE, FORA OU EM CONEXÃO COM O SOFTWARE OU O USO OU OUTRAS NEGOCIAÇÕES NO SOFTWARE.


🐛 Reportar Problemas

Ao reportar um problema, inclua:

Passos para reproduzir

Comportamento esperado vs real

Navegador e versão

Captura de tela (se possível)

💡 Sugestões de Melhoria

Sugestões são sempre bem-vindas! Abra uma issue com a tag enhancement.

⭐ Agradecimentos

A todos os professores e organizadores que inspiram este projeto

À comunidade open source por tornar isso possível

Aos usuários que contribuíram com feedbacks e sugestões

📊 Status do Projeto

🟢 Em produção
📈 Uso ativo
🔧 Manutenção contínua
  
🌟 Se este projeto te ajudou, não esqueça de dar uma estrela! 🌟

https://img.shields.io/github/stars/seu-usuario/sistema-gincana?style=social
