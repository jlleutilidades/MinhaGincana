/**
 * ========================================
 * SISTEMA DE GINCANA - JAVASCRIPT
 * ========================================
 * 
 * FUNCIONALIDADES:
 * - CRUD de turmas e itens
 * - Registro de entregas
 * - Ranking automático
 * - Backup e restauração
 * - Histórico de ações
 * - Interface interativa
 * ========================================
 */

// ========================================
// DECLARAÇÃO DE VARIÁVEIS GLOBAIS
// ========================================

let turmas = [];
let itens = [];
let entregas = [];
let historico = [];
let liderOculto = true;
let backups = [];
let ultimoBackup = null;
let menuAberto = false;
let editandoTipo = null;
let editandoId = null;

let accordionState = {
    turmas: true,
    itens: true
};

// ========================================
// RELÓGIO EM TEMPO REAL
// ========================================

function atualizarRelogio() {
    const agora = new Date();
    
    const horas = String(agora.getHours()).padStart(2, '0');
    const minutos = String(agora.getMinutes()).padStart(2, '0');
    const segundos = String(agora.getSeconds()).padStart(2, '0');
    const horaCompleta = `${horas}:${minutos}:${segundos}`;
    
    const dia = String(agora.getDate()).padStart(2, '0');
    const mes = String(agora.getMonth() + 1).padStart(2, '0');
    const ano = agora.getFullYear();
    
    const diasSemana = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
    const diaSemana = diasSemana[agora.getDay()];
    
    const meses = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
    const nomeMes = meses[agora.getMonth()];
    
    document.getElementById('clockTime').textContent = horaCompleta;
    document.getElementById('clockDate').textContent = `${diaSemana}, ${dia} de ${nomeMes} de ${ano}`;
}

setInterval(atualizarRelogio, 1000);
atualizarRelogio();

// ========================================
// FUNÇÕES DE ORDENAÇÃO
// ========================================

function moverTurma(index, direcao) {
    const novoIndex = index + direcao;
    if (novoIndex < 0 || novoIndex >= turmas.length) return;
    
    const temp = turmas[index];
    turmas[index] = turmas[novoIndex];
    turmas[novoIndex] = temp;
    
    salvarDados();
    atualizarListaTurmas();
    atualizarSelects();
    showAlert(`Turma movida ${direcao === -1 ? 'para cima' : 'para baixo'}!`, 'info');
}

// ========================================
// FUNÇÕES DO ACCORDION
// ========================================

function toggleCollapsible(id) {
    const body = document.getElementById(id);
    const icon = document.getElementById(id === 'turmasCollapse' ? 'turmasIcon' : 'itensIcon');
    
    if (!body) return;
    
    const isOpen = body.classList.contains('open');
    
    if (isOpen) {
        body.classList.remove('open');
        if (icon) icon.classList.remove('rotated');
        accordionState[id === 'turmasCollapse' ? 'turmas' : 'itens'] = false;
    } else {
        body.classList.add('open');
        if (icon) icon.classList.add('rotated');
        accordionState[id === 'turmasCollapse' ? 'turmas' : 'itens'] = true;
    }
}

// ========================================
// ATUALIZAR ANO NO RODAPÉ
// ========================================

function atualizarAnoRodape() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        const anoAtual = new Date().getFullYear();
        yearElement.textContent = anoAtual;
    }
}

// ========================================
// FUNÇÕES DO MENU
// ========================================

function toggleMenu() {
    menuAberto = !menuAberto;
    const menu = document.getElementById('menuDropdown');
    const toggle = document.getElementById('menuToggle');
    
    if (menuAberto) {
        menu.classList.add('active');
        toggle.classList.add('active');
        toggle.textContent = '✕';
    } else {
        menu.classList.remove('active');
        toggle.classList.remove('active');
        toggle.textContent = '☰';
    }
}

function fecharMenu() {
    const menu = document.getElementById('menuDropdown');
    const toggle = document.getElementById('menuToggle');
    if (menu) menu.classList.remove('active');
    if (toggle) {
        toggle.classList.remove('active');
        toggle.textContent = '☰';
    }
    menuAberto = false;
}

// Fechar menu ao clicar fora
document.addEventListener('click', function(event) {
    const menuContainer = document.querySelector('.menu-container');
    if (menuContainer && !menuContainer.contains(event.target)) {
        fecharMenu();
    }
});

// ========================================
// FUNÇÕES DE CARREGAMENTO E SALVAMENTO
// ========================================

function carregarDados() {
    try {
        const savedTurmas = localStorage.getItem('gincana_turmas');
        const savedItens = localStorage.getItem('gincana_itens');
        const savedEntregas = localStorage.getItem('gincana_entregas');
        const savedHistorico = localStorage.getItem('gincana_historico');
        const savedLiderOculto = localStorage.getItem('gincana_lider_oculto');
        const savedBackups = localStorage.getItem('gincana_backups');
        const savedUltimoBackup = localStorage.getItem('gincana_ultimo_backup');
        
        if (savedTurmas) turmas = JSON.parse(savedTurmas);
        if (savedItens) itens = JSON.parse(savedItens);
        if (savedEntregas) entregas = JSON.parse(savedEntregas);
        if (savedHistorico) historico = JSON.parse(savedHistorico);
        
        if (savedLiderOculto !== null && savedLiderOculto !== undefined) {
            liderOculto = JSON.parse(savedLiderOculto);
        } else {
            liderOculto = true;
        }
        
        if (savedBackups) backups = JSON.parse(savedBackups);
        if (savedUltimoBackup) ultimoBackup = savedUltimoBackup;
        
        atualizarTudo();
        atualizarInfoBackup();
        atualizarStatusLider();
        atualizarAnoRodape();
    } catch (error) {
        console.error('Erro ao carregar dados:', error);
        showAlert('Erro ao carregar dados do localStorage!', 'error');
    }
}

function salvarDados() {
    try {
        localStorage.setItem('gincana_turmas', JSON.stringify(turmas));
        localStorage.setItem('gincana_itens', JSON.stringify(itens));
        localStorage.setItem('gincana_entregas', JSON.stringify(entregas));
        localStorage.setItem('gincana_historico', JSON.stringify(historico));
        localStorage.setItem('gincana_lider_oculto', JSON.stringify(liderOculto));
    } catch (error) {
        console.error('Erro ao salvar dados:', error);
        showAlert('Erro ao salvar dados!', 'error');
    }
}

// ========================================
// FUNÇÕES DE UI
// ========================================

function atualizarStatusLider() {
    const statusElement = document.getElementById('leaderStatus');
    if (statusElement) {
        if (liderOculto) {
            statusElement.textContent = '🔒 Oculto (clique para mostrar)';
            statusElement.style.color = '#f44336';
        } else {
            statusElement.textContent = '👆 Clique para ocultar';
            statusElement.style.color = '#666';
        }
    }
}

function atualizarInfoBackup() {
    const info = document.getElementById('ultimoBackup');
    if (info) {
        if (ultimoBackup) {
            const data = new Date(ultimoBackup);
            info.textContent = `Último backup: ${data.toLocaleString('pt-BR')}`;
        } else {
            info.textContent = 'Sem backup';
        }
    }
}

function showAlert(message, type = 'success') {
    const alert = document.createElement('div');
    alert.className = `alert ${type}`;
    alert.innerHTML = message;
    document.body.appendChild(alert);
    
    setTimeout(() => {
        if (alert.parentNode) alert.remove();
    }, 4000);
}

// ========================================
// FUNÇÕES DE BACKUP E SEGURANÇA
// ========================================

function fazerBackup() {
    try {
        const dados = {
            turmas, itens, entregas, historico, liderOculto,
            data: new Date().toISOString(),
            versao: '1.0'
        };

        const dataAtual = new Date();
        const nomeBackup = `backup_${dataAtual.getFullYear()}-${String(dataAtual.getMonth()+1).padStart(2,'0')}-${String(dataAtual.getDate()).padStart(2,'0')}`;
        const backupKey = `gincana_backup_${Date.now()}`;
        
        localStorage.setItem(backupKey, JSON.stringify(dados));
        
        backups.push({
            id: Date.now(),
            nome: nomeBackup,
            data: dataAtual.toISOString(),
            tamanho: JSON.stringify(dados).length,
            key: backupKey
        });
        
        if (backups.length > 10) {
            const removido = backups.shift();
            localStorage.removeItem(removido.key);
        }
        
        localStorage.setItem('gincana_backups', JSON.stringify(backups));
        ultimoBackup = dataAtual.toISOString();
        localStorage.setItem('gincana_ultimo_backup', ultimoBackup);
        
        atualizarInfoBackup();
        showAlert('💾 Backup criado com sucesso!', 'info');
        fecharMenu();
    } catch (error) {
        console.error('Erro ao fazer backup:', error);
        showAlert('Erro ao criar backup!', 'error');
    }
}

function abrirRestaurarBackup() {
    const backupList = document.getElementById('backupList');
    if (!backupList) return;
    
    if (backups.length === 0) {
        backupList.innerHTML = '<p style="text-align: center; color: #999; padding: 20px;">Nenhum backup disponível</p>';
    } else {
        backupList.innerHTML = '';
        const backupsReverso = [...backups].reverse();
        backupsReverso.forEach(backup => {
            const div = document.createElement('div');
            div.className = 'backup-item';
            const data = new Date(backup.data);
            const tamanhoKB = (backup.tamanho / 1024).toFixed(2);
            
            div.innerHTML = `
                <div class="backup-info">
                    <strong>${backup.nome}</strong>
                    <div class="backup-date">${data.toLocaleString('pt-BR')}</div>
                    <div class="backup-size">${tamanhoKB} KB</div>
                </div>
                <div class="backup-actions">
                    <button class="btn-restore-backup" onclick="restaurarBackup(${backup.id})">↩️</button>
                    <button class="btn-delete-backup" onclick="deletarBackup(${backup.id})">🗑️</button>
                </div>
            `;
            backupList.appendChild(div);
        });
    }
    
    document.getElementById('restoreBackupModal').style.display = 'flex';
    fecharMenu();
}

function fecharRestaurarBackup() {
    document.getElementById('restoreBackupModal').style.display = 'none';
}

function restaurarBackup(id) {
    const backup = backups.find(b => b.id === id);
    if (!backup) {
        showAlert('Backup não encontrado!', 'error');
        return;
    }
    
    if (!confirm(`Tem certeza que deseja restaurar o backup "${backup.nome}"?\n\nATENÇÃO: Os dados atuais serão substituídos!`)) {
        return;
    }
    
    try {
        const dadosStr = localStorage.getItem(backup.key);
        if (!dadosStr) {
            showAlert('Arquivo de backup não encontrado!', 'error');
            return;
        }
        
        const dados = JSON.parse(dadosStr);
        
        turmas = dados.turmas || [];
        itens = dados.itens || [];
        entregas = dados.entregas || [];
        historico = dados.historico || [];
        liderOculto = dados.liderOculto !== undefined ? dados.liderOculto : true;
        
        salvarDados();
        atualizarTudo();
        atualizarStatusLider();
        
        fecharRestaurarBackup();
        showAlert(`✅ Backup "${backup.nome}" restaurado com sucesso!`, 'info');
    } catch (error) {
        console.error('Erro ao restaurar backup:', error);
        showAlert('Erro ao restaurar backup!', 'error');
    }
}

function deletarBackup(id) {
    if (!confirm('Tem certeza que deseja deletar este backup?')) return;
    
    const backup = backups.find(b => b.id === id);
    if (backup) {
        try {
            localStorage.removeItem(backup.key);
            backups = backups.filter(b => b.id !== id);
            localStorage.setItem('gincana_backups', JSON.stringify(backups));
            abrirRestaurarBackup();
            showAlert('Backup deletado com sucesso!');
        } catch (error) {
            console.error('Erro ao deletar backup:', error);
            showAlert('Erro ao deletar backup!', 'error');
        }
    }
}

function restaurarBackupArquivo() {
    document.getElementById('fileInput').click();
}

function carregarBackupArquivo(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const dados = JSON.parse(e.target.result);
            
            if (!confirm(`Tem certeza que deseja restaurar o backup do arquivo "${file.name}"?\n\nATENÇÃO: Os dados atuais serão substituídos!`)) {
                return;
            }
            
            turmas = dados.turmas || [];
            itens = dados.itens || [];
            entregas = dados.entregas || [];
            historico = dados.historico || [];
            liderOculto = dados.liderOculto !== undefined ? dados.liderOculto : true;
            
            salvarDados();
            atualizarTudo();
            atualizarStatusLider();
            
            fecharRestaurarBackup();
            showAlert(`✅ Backup do arquivo "${file.name}" restaurado com sucesso!`, 'info');
        } catch (error) {
            console.error('Erro ao ler arquivo de backup:', error);
            showAlert('Erro ao ler o arquivo de backup!', 'error');
        }
    };
    reader.readAsText(file);
    event.target.value = '';
}

function exportarDados() {
    try {
        const dados = {
            turmas, itens, entregas, historico, liderOculto,
            dataExportacao: new Date().toISOString(),
            versao: '1.0'
        };
        
        const json = JSON.stringify(dados, null, 2);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const dataAtual = new Date();
        const nomeArquivo = `gincana_${dataAtual.getFullYear()}-${String(dataAtual.getMonth()+1).padStart(2,'0')}-${String(dataAtual.getDate()).padStart(2,'0')}.json`;
        
        const a = document.createElement('a');
        a.href = url;
        a.download = nomeArquivo;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        showAlert('📤 Dados exportados com sucesso!', 'info');
        fecharMenu();
    } catch (error) {
        console.error('Erro ao exportar dados:', error);
        showAlert('Erro ao exportar dados!', 'error');
    }
}

function backupAutomatico() {
    try {
        if (ultimoBackup) {
            const ultimo = new Date(ultimoBackup);
            const agora = new Date();
            const diff = (agora - ultimo) / 60000;
            if (diff < 5) return;
        }
        
        const dados = {
            turmas, itens, entregas, historico, liderOculto,
            data: new Date().toISOString(),
            versao: '1.0',
            automatico: true
        };

        const dataAtual = new Date();
        const nomeBackup = `backup_auto_${dataAtual.getFullYear()}-${String(dataAtual.getMonth()+1).padStart(2,'0')}-${String(dataAtual.getDate()).padStart(2,'0')}`;
        const backupKey = `gincana_backup_${Date.now()}`;
        
        localStorage.setItem(backupKey, JSON.stringify(dados));
        
        backups.push({
            id: Date.now(),
            nome: nomeBackup,
            data: dataAtual.toISOString(),
            tamanho: JSON.stringify(dados).length,
            key: backupKey,
            automatico: true
        });
        
        if (backups.length > 10) {
            const removido = backups.shift();
            localStorage.removeItem(removido.key);
        }
        
        localStorage.setItem('gincana_backups', JSON.stringify(backups));
        ultimoBackup = dataAtual.toISOString();
        localStorage.setItem('gincana_ultimo_backup', ultimoBackup);
        
        atualizarInfoBackup();
    } catch (error) {
        console.error('Erro no backup automático:', error);
    }
}

// ========================================
// FUNÇÃO DE ATUALIZAÇÃO INSTANTÂNEA DOS ITENS
// ========================================

function atualizarItemQuantidade(turmaId, itemId, delta) {
    const entrega = entregas.find(e => e.turmaId === turmaId && e.itemId === itemId);
    if (!entrega) {
        showAlert('Item não encontrado!', 'error');
        return;
    }
    
    const turma = turmas.find(t => t.id === turmaId);
    const item = itens.find(i => i.id === itemId);
    
    if (!turma || !item) {
        showAlert('Turma ou item não encontrado!', 'error');
        return;
    }
    
    const novaQuantidade = entrega.quantidade + delta;
    
    if (novaQuantidade <= 0) {
        if (confirm(`Remover completamente "${item.nome}" da turma "${turma.nome}"?`)) {
            entregas = entregas.filter(e => !(e.turmaId === turmaId && e.itemId === itemId));
            
            historico.push({
                id: Date.now(),
                turmaNome: turma.nome,
                itemNome: item.nome,
                quantidade: -entrega.quantidade,
                pontos: -(item.pontos * entrega.quantidade),
                data: new Date().toLocaleString('pt-BR')
            });
            
            salvarDados();
            atualizarTudo();
            
            const modal = document.getElementById('modal');
            if (modal.style.display === 'flex') {
                verItensTurma(turmaId);
            }
            
            showAlert(`🗑️ "${item.nome}" removido completamente de "${turma.nome}"!`, 'warning');
        }
        return;
    }
    
    entrega.quantidade = novaQuantidade;
    
    const pontos = delta * item.pontos;
    historico.push({
        id: Date.now(),
        turmaNome: turma.nome,
        itemNome: item.nome,
        quantidade: delta,
        pontos: pontos,
        data: new Date().toLocaleString('pt-BR')
    });
    
    salvarDados();
    atualizarTudo();
    
    // Atualizar o modal instantaneamente
    const modalItems = document.getElementById('modalItems');
    if (modalItems) {
        const itemElements = modalItems.querySelectorAll('.modal-item');
        for (const element of itemElements) {
            const itemNameElement = element.querySelector('.modal-item-info strong');
            if (itemNameElement && itemNameElement.textContent === item.nome) {
                const quantitySpan = element.querySelector('.quantity');
                if (quantitySpan) {
                    quantitySpan.textContent = novaQuantidade;
                    quantitySpan.classList.remove('pulse');
                    setTimeout(() => quantitySpan.classList.add('pulse'), 10);
                    setTimeout(() => quantitySpan.classList.remove('pulse'), 300);
                }
                
                const totalElement = element.querySelector('.item-total');
                if (totalElement) {
                    totalElement.textContent = `${novaQuantidade * item.pontos} pts`;
                }
                break;
            }
        }
    }
    
    const sinal = delta > 0 ? '+' : '';
    showAlert(`${sinal}${delta} ${item.nome} ${delta > 0 ? 'adicionado' : 'removido'}! ${pontos > 0 ? '+' : ''}${pontos} pts`, 'info');
}

// ========================================
// FUNÇÕES PRINCIPAIS DO SISTEMA
// ========================================

function cadastrarTurma() {
    const nome = document.getElementById('turmaNome').value.trim();
    if (!nome) {
        showAlert('Por favor, digite o nome da turma!', 'error');
        return;
    }
    
    const turma = {
        id: Date.now(),
        nome: nome,
        dataCadastro: new Date().toISOString()
    };
    
    turmas.push(turma);
    document.getElementById('turmaNome').value = '';
    salvarDados();
    atualizarTudo();
    backupAutomatico();
    showAlert(`Turma ${nome} cadastrada com sucesso!`);
    
    const turmasBody = document.getElementById('turmasCollapse');
    const turmasIcon = document.getElementById('turmasIcon');
    if (turmasBody && !turmasBody.classList.contains('open')) {
        turmasBody.classList.add('open');
        if (turmasIcon) turmasIcon.classList.add('rotated');
        accordionState.turmas = true;
    }
}

function cadastrarItem() {
    const nome = document.getElementById('itemNome').value.trim();
    const pontos = parseInt(document.getElementById('itemPontos').value);
    
    if (!nome) {
        showAlert('Por favor, digite o nome do item!', 'error');
        return;
    }
    if (!pontos || pontos <= 0) {
        showAlert('Por favor, digite uma pontuação válida!', 'error');
        return;
    }
    
    const item = {
        id: Date.now(),
        nome: nome,
        pontos: pontos
    };
    
    itens.push(item);
    document.getElementById('itemNome').value = '';
    document.getElementById('itemPontos').value = '';
    salvarDados();
    atualizarTudo();
    backupAutomatico();
    showAlert(`Item ${nome} (${pontos} pts) cadastrado com sucesso!`);
    
    const itensBody = document.getElementById('itensCollapse');
    const itensIcon = document.getElementById('itensIcon');
    if (itensBody && !itensBody.classList.contains('open')) {
        itensBody.classList.add('open');
        if (itensIcon) itensIcon.classList.add('rotated');
        accordionState.itens = true;
    }
}

function editarTurma(id) {
    const turma = turmas.find(t => t.id === id);
    if (!turma) return;
    
    editandoTipo = 'turma';
    editandoId = id;
    document.getElementById('editModalTitle').textContent = '✏️ Editar Turma';
    document.getElementById('editLabel').textContent = 'Nome da Turma';
    document.getElementById('editInput').value = turma.nome;
    document.getElementById('editPontosGroup').style.display = 'none';
    document.getElementById('editModal').style.display = 'flex';
}

function editarItem(id) {
    const item = itens.find(i => i.id === id);
    if (!item) return;
    
    editandoTipo = 'item';
    editandoId = id;
    document.getElementById('editModalTitle').textContent = '✏️ Editar Item';
    document.getElementById('editLabel').textContent = 'Nome do Item';
    document.getElementById('editInput').value = item.nome;
    document.getElementById('editPontos').value = item.pontos;
    document.getElementById('editPontosGroup').style.display = 'block';
    document.getElementById('editModal').style.display = 'flex';
}

function salvarEdicao() {
    const novoNome = document.getElementById('editInput').value.trim();
    
    if (editandoTipo === 'turma') {
        if (!novoNome) {
            showAlert('Digite um nome válido!', 'error');
            return;
        }
        const turma = turmas.find(t => t.id === editandoId);
        if (turma) {
            turma.nome = novoNome;
            salvarDados();
            atualizarTudo();
            backupAutomatico();
            showAlert('Turma editada com sucesso!');
        }
    } else if (editandoTipo === 'item') {
        const novosPontos = parseInt(document.getElementById('editPontos').value);
        if (!novoNome || !novosPontos || novosPontos <= 0) {
            showAlert('Preencha todos os campos corretamente!', 'error');
            return;
        }
        const item = itens.find(i => i.id === editandoId);
        if (item) {
            item.nome = novoNome;
            item.pontos = novosPontos;
            salvarDados();
            atualizarTudo();
            backupAutomatico();
            showAlert('Item editado com sucesso!');
        }
    }
    
    fecharEditModal();
}

function excluirTurma(id) {
    const turma = turmas.find(t => t.id === id);
    if (!turma) return;
    
    if (!confirm(`Tem certeza que deseja excluir a turma "${turma.nome}"? Isso também excluirá todas as entregas desta turma.`)) return;
    
    entregas = entregas.filter(e => e.turmaId !== id);
    turmas = turmas.filter(t => t.id !== id);
    
    salvarDados();
    atualizarTudo();
    backupAutomatico();
    showAlert(`Turma ${turma.nome} excluída com sucesso!`);
}

function excluirItem(id) {
    const item = itens.find(i => i.id === id);
    if (!item) return;
    
    if (!confirm(`Tem certeza que deseja excluir o item "${item.nome}"? Isso também removerá este item de todas as entregas.`)) return;
    
    entregas = entregas.filter(e => e.itemId !== id);
    itens = itens.filter(i => i.id !== id);
    
    salvarDados();
    atualizarTudo();
    backupAutomatico();
    showAlert(`Item ${item.nome} excluído com sucesso!`);
}

function registrarEntrega() {
    const turmaId = parseInt(document.getElementById('selectTurma').value);
    const itemId = parseInt(document.getElementById('selectItem').value);
    const quantidade = parseInt(document.getElementById('quantidade').value);
    
    if (!turmaId) {
        showAlert('Selecione uma turma!', 'error');
        return;
    }
    if (!itemId) {
        showAlert('Selecione um item!', 'error');
        return;
    }
    if (!quantidade || quantidade <= 0) {
        showAlert('Quantidade inválida!', 'error');
        return;
    }
    
    const turma = turmas.find(t => t.id === turmaId);
    const item = itens.find(i => i.id === itemId);
    
    if (!turma || !item) {
        showAlert('Turma ou item não encontrado!', 'error');
        return;
    }
    
    const pontosTotais = item.pontos * quantidade;
    
    const entregaExistente = entregas.find(e => e.turmaId === turmaId && e.itemId === itemId);
    
    if (entregaExistente) {
        entregaExistente.quantidade += quantidade;
    } else {
        const entrega = {
            id: Date.now(),
            turmaId: turmaId,
            itemId: itemId,
            quantidade: quantidade,
            data: new Date().toISOString()
        };
        entregas.push(entrega);
    }
    
    historico.push({
        id: Date.now(),
        turmaNome: turma.nome,
        itemNome: item.nome,
        quantidade: quantidade,
        pontos: pontosTotais,
        data: new Date().toLocaleString('pt-BR')
    });
    
    document.getElementById('quantidade').value = '1';
    salvarDados();
    atualizarTudo();
    backupAutomatico();
    
    showAlert(`✅ Entrega registrada! ${turma.nome} recebeu +${pontosTotais} pontos!`);
}

// ========================================
// FUNÇÕES DE CÁLCULO
// ========================================

function calcularPontuacaoTurma(turmaId) {
    let total = 0;
    const entregasTurma = entregas.filter(e => e.turmaId === turmaId);
    
    for (const entrega of entregasTurma) {
        const item = itens.find(i => i.id === entrega.itemId);
        if (item) {
            total += item.pontos * entrega.quantidade;
        }
    }
    
    return total;
}

function getItensPorTurma(turmaId) {
    const entregasTurma = entregas.filter(e => e.turmaId === turmaId);
    const itensMap = new Map();
    
    for (const entrega of entregasTurma) {
        const item = itens.find(i => i.id === entrega.itemId);
        if (item) {
            const key = item.id;
            if (itensMap.has(key)) {
                itensMap.get(key).quantidade += entrega.quantidade;
            } else {
                itensMap.set(key, {
                    id: item.id,
                    nome: item.nome,
                    pontos: item.pontos,
                    quantidade: entrega.quantidade,
                    totalPontos: item.pontos * entrega.quantidade
                });
            }
        }
    }
    
    return Array.from(itensMap.values());
}

// ========================================
// TOGGLE LÍDER
// ========================================

function toggleLeader() {
    liderOculto = !liderOculto;
    const leaderCard = document.getElementById('leaderCard');
    const leaderHidden = leaderCard ? leaderCard.querySelector('.leader-hidden') : null;
    
    if (liderOculto) {
        if (leaderHidden) leaderHidden.style.display = 'block';
        document.getElementById('turmaLider').textContent = '🔒 Oculto';
    } else {
        if (leaderHidden) leaderHidden.style.display = 'none';
        atualizarStats();
    }
    
    atualizarStatusLider();
    salvarDados();
}

// ========================================
// FUNÇÕES DE ATUALIZAÇÃO
// ========================================

function atualizarStats() {
    document.getElementById('totalTurmas').textContent = turmas.length;
    document.getElementById('totalItens').textContent = itens.length;
    
    const turmasCount = document.getElementById('turmasCount');
    const itensCount = document.getElementById('itensCount');
    if (turmasCount) turmasCount.textContent = turmas.length;
    if (itensCount) itensCount.textContent = itens.length;
    
    if (!liderOculto) {
        let lider = '-';
        let maiorPontuacao = -1;
        
        for (const turma of turmas) {
            const pontos = calcularPontuacaoTurma(turma.id);
            if (pontos > maiorPontuacao) {
                maiorPontuacao = pontos;
                lider = turma.nome;
            }
        }
        
        document.getElementById('turmaLider').textContent = lider;
    }
}

function atualizarListaTurmas() {
    const turmasList = document.getElementById('turmasList');
    if (!turmasList) return;
    
    if (turmas.length === 0) {
        turmasList.innerHTML = '<p class="empty-message">Nenhuma turma cadastrada ainda</p>';
        return;
    }
    
    turmasList.innerHTML = '';
    turmas.forEach((turma, index) => {
        const div = document.createElement('div');
        div.className = 'turma-row';
        
        const isFirst = index === 0;
        const isLast = index === turmas.length - 1;
        
        div.innerHTML = `
            <div class="turma-info">
                <span class="turma-order">#${index + 1}</span>
                <span class="turma-name">${turma.nome}</span>
            </div>
            <div class="turma-actions no-print">
                <button class="action-btn move-up" onclick="moverTurma(${index}, -1)" ${isFirst ? 'disabled' : ''} title="Subir">
                    ⬆
                </button>
                <button class="action-btn move-down" onclick="moverTurma(${index}, 1)" ${isLast ? 'disabled' : ''} title="Descer">
                    ⬇
                </button>
                <span class="divider-vertical"></span>
                <button class="action-btn edit-btn" onclick="editarTurma(${turma.id})" title="Editar">✏️</button>
                <button class="action-btn delete-btn" onclick="excluirTurma(${turma.id})" title="Excluir">🗑️</button>
            </div>
        `;
        turmasList.appendChild(div);
    });
}

function atualizarListaItens() {
    const itemsList = document.getElementById('itemsList');
    if (!itemsList) return;
    
    if (itens.length === 0) {
        itemsList.innerHTML = '<p class="empty-message">Nenhum item cadastrado ainda</p>';
        return;
    }
    
    itemsList.innerHTML = '';
    itens.forEach(item => {
        const div = document.createElement('div');
        div.className = 'item-row';
        div.innerHTML = `
            <div class="item-info">
                <span class="item-name">${item.nome}</span>
                <span class="item-points">${item.pontos} pts</span>
            </div>
            <div class="item-actions no-print">
                <button class="action-btn edit-btn" onclick="editarItem(${item.id})" title="Editar">✏️</button>
                <button class="action-btn delete-btn" onclick="excluirItem(${item.id})" title="Excluir">🗑️</button>
            </div>
        `;
        itemsList.appendChild(div);
    });
}

function atualizarSelects() {
    const selectTurma = document.getElementById('selectTurma');
    const selectItem = document.getElementById('selectItem');
    
    if (!selectTurma || !selectItem) return;
    
    selectTurma.innerHTML = '<option value="">Selecione uma turma</option>';
    selectItem.innerHTML = '<option value="">Selecione um item</option>';
    
    turmas.forEach(turma => {
        selectTurma.innerHTML += `<option value="${turma.id}">${turma.nome}</option>`;
    });
    
    itens.forEach(item => {
        selectItem.innerHTML += `<option value="${item.id}">${item.nome} (${item.pontos} pts)</option>`;
    });
}

function atualizarRanking() {
    const rankingBody = document.getElementById('rankingBody');
    if (!rankingBody) return;
    
    if (turmas.length === 0) {
        rankingBody.innerHTML = '<tr><td colspan="4" style="text-align: center;">Nenhuma turma cadastrada</td></tr>';
        return;
    }
    
    const turmasComPontos = turmas.map(turma => ({
        ...turma,
        pontos: calcularPontuacaoTurma(turma.id)
    }));
    
    turmasComPontos.sort((a, b) => b.pontos - a.pontos);
    
    rankingBody.innerHTML = '';
    turmasComPontos.forEach((turma, index) => {
        const row = rankingBody.insertRow();
        row.innerHTML = `
            <td>${index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : index + 1}º</td>
            <td><strong>${turma.nome}</strong></td>
            <td class="points">${turma.pontos} pts</td>
            <td><button class="btn-view-items no-print" onclick="verItensTurma(${turma.id})">📋</button></td>
        `;
    });
}

// ========================================
// RELATÓRIO
// ========================================

function gerarRelatorio() {
    document.getElementById('reportData').textContent = `Data: ${new Date().toLocaleString('pt-BR')}`;
    
    const reportRanking = document.getElementById('reportRanking');
    if (turmas.length === 0) {
        reportRanking.innerHTML = '<p style="text-align: center; color: #999;">Nenhuma turma cadastrada</p>';
    } else {
        let html = '<table class="ranking-table">';
        html += `<thead><tr><th>Posição</th><th>Turma</th><th>Pontuação</th></tr></thead><tbody>`;
        
        const turmasComPontos = turmas.map(turma => ({
            ...turma,
            pontos: calcularPontuacaoTurma(turma.id)
        }));
        turmasComPontos.sort((a, b) => b.pontos - a.pontos);
        
        turmasComPontos.forEach((turma, index) => {
            const medalha = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}º`;
            html += `<tr>
                <td>${medalha}</td>
                <td><strong>${turma.nome}</strong></td>
                <td class="points">${turma.pontos} pts</td>
            </tr>`;
        });
        
        html += '</tbody></table>';
        reportRanking.innerHTML = html;
    }
    
    const reportDetalhamento = document.getElementById('reportDetalhamento');
    if (turmas.length === 0) {
        reportDetalhamento.innerHTML = '<p style="text-align: center; color: #999;">Nenhuma turma cadastrada</p>';
    } else {
        let html = '';
        
        const turmasOrdenadas = [...turmas].map(turma => ({
            ...turma,
            pontos: calcularPontuacaoTurma(turma.id)
        })).sort((a, b) => b.pontos - a.pontos);
        
        turmasOrdenadas.forEach(turma => {
            const itensEntregues = getItensPorTurma(turma.id);
            const totalPontos = calcularPontuacaoTurma(turma.id);
            
            html += `<div class="report-turma">`;
            html += `<h4>🏫 ${turma.nome} - Total: ${totalPontos} pts</h4>`;
            
            if (itensEntregues.length === 0) {
                html += `<p style="color: #999;">Nenhum item entregue</p>`;
            } else {
                html += `<table>
                    <thead>
                        <tr>
                            <th>Item</th>
                            <th>Quantidade</th>
                            <th>Valor Unitário</th>
                            <th>Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>`;
                
                itensEntregues.forEach(item => {
                    html += `<tr>
                        <td>${item.nome}</td>
                        <td>${item.quantidade}x</td>
                        <td>${item.pontos} pts</td>
                        <td>${item.totalPontos} pts</td>
                    </tr>`;
                });
                
                html += `</tbody></table>`;
                html += `<div class="report-total">Total: ${totalPontos} pontos</div>`;
            }
            
            html += `</div>`;
        });
        
        reportDetalhamento.innerHTML = html;
    }
}

// ========================================
// MODAIS
// ========================================

function verItensTurma(turmaId) {
    const turma = turmas.find(t => t.id === turmaId);
    if (!turma) return;
    
    const itensEntregues = getItensPorTurma(turmaId);
    
    document.getElementById('modalTitle').textContent = `📦 Itens - ${turma.nome}`;
    const modalItems = document.getElementById('modalItems');
    
    if (itensEntregues.length === 0) {
        modalItems.innerHTML = '<li style="text-align: center; padding: 20px;">Nenhum item entregue ainda</li>';
    } else {
        modalItems.innerHTML = '';
        itensEntregues.forEach(item => {
            const li = document.createElement('li');
            li.className = 'modal-item';
            li.innerHTML = `
                <div class="modal-item-info">
                    <strong>${item.nome}</strong>
                    <small>${item.pontos} pts/unidade</small>
                </div>
                <div class="quantity-controls no-print">
                    <button class="quantity-btn minus" onclick="atualizarItemQuantidade(${turmaId}, ${item.id}, -1)" title="Remover um">
                        −
                    </button>
                    <span class="quantity" id="qty_${turmaId}_${item.id}">${item.quantidade}</span>
                    <button class="quantity-btn" onclick="atualizarItemQuantidade(${turmaId}, ${item.id}, 1)" title="Adicionar um">
                        +
                    </button>
                </div>
                <div class="item-total" id="total_${turmaId}_${item.id}">${item.totalPontos} pts</div>
            `;
            modalItems.appendChild(li);
        });
    }
    
    document.getElementById('modal').style.display = 'flex';
}

function abrirHistorico() {
    const historyList = document.getElementById('historyList');
    
    if (historico.length === 0) {
        historyList.innerHTML = '<p style="text-align: center; color: #999; padding: 20px;">Nenhuma entrega registrada ainda</p>';
    } else {
        historyList.innerHTML = '';
        const historicoReverso = [...historico].reverse();
        historicoReverso.forEach(item => {
            const div = document.createElement('div');
            div.className = 'history-item';
            const pontosText = item.pontos >= 0 ? `+${item.pontos}` : `${item.pontos}`;
            div.innerHTML = `
                <div class="history-info">
                    <strong>${item.turmaNome}</strong> - ${item.itemNome}
                    <span class="history-date">${item.data}</span>
                </div>
                <div>
                    <span style="margin-right: 10px;">${item.quantidade > 0 ? '➕' : '➖'} ${Math.abs(item.quantidade)}x</span>
                    <span class="history-points">${pontosText} pts</span>
                </div>
            `;
            historyList.appendChild(div);
        });
    }
    
    document.getElementById('historyModal').style.display = 'flex';
    fecharMenu();
}

function fecharHistorico() {
    document.getElementById('historyModal').style.display = 'none';
}

function limparHistorico() {
    if (confirm('Tem certeza que deseja limpar todo o histórico? Isso não afetará as pontuações atuais.')) {
        historico = [];
        salvarDados();
        showAlert('Histórico limpo com sucesso!');
        fecharHistorico();
    }
}

function abrirConfirmacaoReset() {
    document.getElementById('resetConfirmModal').style.display = 'flex';
    fecharMenu();
}

function fecharConfirmacaoReset() {
    document.getElementById('resetConfirmModal').style.display = 'none';
}

function resetarGincana() {
    fazerBackup();
    
    turmas = [];
    itens = [];
    entregas = [];
    historico = [];
    liderOculto = true;
    
    salvarDados();
    atualizarTudo();
    atualizarStatusLider();
    fecharConfirmacaoReset();
    
    showAlert('🔄 Gincana resetada com sucesso! Um backup automático foi criado.');
}

function imprimirRelatorio() {
    gerarRelatorio();
    fecharMenu();
    setTimeout(() => window.print(), 300);
}

function fecharModal() {
    document.getElementById('modal').style.display = 'none';
}

function fecharEditModal() {
    document.getElementById('editModal').style.display = 'none';
    editandoTipo = null;
    editandoId = null;
}

// ========================================
// ATUALIZAR TUDO
// ========================================

function atualizarTudo() {
    atualizarStats();
    atualizarListaTurmas();
    atualizarListaItens();
    atualizarSelects();
    atualizarRanking();
}

// ========================================
// EVENTOS
// ========================================

window.onclick = function(event) {
    const modals = ['modal', 'editModal', 'historyModal', 'resetConfirmModal', 'restoreBackupModal'];
    const actions = {
        'modal': fecharModal,
        'editModal': fecharEditModal,
        'historyModal': fecharHistorico,
        'resetConfirmModal': fecharConfirmacaoReset,
        'restoreBackupModal': fecharRestaurarBackup
    };
    
    for (const modalId of modals) {
        const modal = document.getElementById(modalId);
        if (event.target === modal && actions[modalId]) {
            actions[modalId]();
        }
    }
};

// Backup automático a cada 5 minutos
setInterval(() => {
    if (turmas.length > 0 || itens.length > 0 || entregas.length > 0) {
        backupAutomatico();
    }
}, 300000);

// ========================================
// INICIALIZAR SISTEMA
// ========================================

function init() {
    carregarDados();
    atualizarAnoRodape();
    atualizarRelogio();
    
    setTimeout(() => {
        const turmasBody = document.getElementById('turmasCollapse');
        const itensBody = document.getElementById('itensCollapse');
        const turmasIcon = document.getElementById('turmasIcon');
        const itensIcon = document.getElementById('itensIcon');
        
        if (turmasBody && accordionState.turmas) {
            turmasBody.classList.add('open');
            if (turmasIcon) turmasIcon.classList.add('rotated');
        }
        if (itensBody && accordionState.itens) {
            itensBody.classList.add('open');
            if (itensIcon) itensIcon.classList.add('rotated');
        }
    }, 100);
}

// Inicializar
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}