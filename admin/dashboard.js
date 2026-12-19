let agendamentos = [];
let servicosAdmin = [];
let pacotesAdmin = [];
let filtroRapidoPacoteAtual = "todos";
let clientesAdmin = [];
let pacoteClienteAutoPreenchido = false;
let clienteSelecionadoAdminId = null;
let crmHistorico = [];
let crmCategoriaSelecionada = "todas";
let crmRegistrosCalculados = [];
let crmRegistrosPorChave = new Map();
let crmUltimaAtualizacao = null;
let crmVisaoAtual = "pendentes";
let clubePetlyneResgates = [];
let clubePetlyneResumos = [];
let clubeFiltroAtivo = "todos";
const racasPorteGatosPetlyneAdmin = [{"raca": "Abissínio", "porte": "Único"}, {"raca": "American Bobtail", "porte": "Único"}, {"raca": "American Curl", "porte": "Único"}, {"raca": "American Shorthair", "porte": "Único"}, {"raca": "Angorá Turco", "porte": "Único"}, {"raca": "Azul Russo", "porte": "Único"}, {"raca": "Balinês", "porte": "Único"}, {"raca": "Bengal", "porte": "Único"}, {"raca": "Birmanês", "porte": "Único"}, {"raca": "Bobtail Japonês", "porte": "Único"}, {"raca": "Bombay", "porte": "Único"}, {"raca": "British Longhair", "porte": "Único"}, {"raca": "British Shorthair", "porte": "Único"}, {"raca": "Burmilla", "porte": "Único"}, {"raca": "Burmês", "porte": "Único"}, {"raca": "Chartreux", "porte": "Único"}, {"raca": "Chausie", "porte": "Único"}, {"raca": "Cornish Rex", "porte": "Único"}, {"raca": "Cymric", "porte": "Único"}, {"raca": "Devon Rex", "porte": "Único"}, {"raca": "Egyptian Mau", "porte": "Único"}, {"raca": "Exótico", "porte": "Único"}, {"raca": "Havana Brown", "porte": "Único"}, {"raca": "Himalaio", "porte": "Único"}, {"raca": "Khao Manee", "porte": "Único"}, {"raca": "Kurilian Bobtail", "porte": "Único"}, {"raca": "LaPerm", "porte": "Único"}, {"raca": "Maine Coon", "porte": "Único"}, {"raca": "Manx", "porte": "Único"}, {"raca": "Munchkin", "porte": "Único"}, {"raca": "Norueguês da Floresta", "porte": "Único"}, {"raca": "Ocicat", "porte": "Único"}, {"raca": "Oriental Longhair", "porte": "Único"}, {"raca": "Oriental Shorthair", "porte": "Único"}, {"raca": "Persa", "porte": "Único"}, {"raca": "Peterbald", "porte": "Único"}, {"raca": "Ragdoll", "porte": "Único"}, {"raca": "Savannah", "porte": "Único"}, {"raca": "Scottish Fold", "porte": "Único"}, {"raca": "Selkirk Rex", "porte": "Único"}, {"raca": "Sem Raça Definida (SRD)", "porte": "Único"}, {"raca": "Siamês", "porte": "Único"}, {"raca": "Siberiano", "porte": "Único"}, {"raca": "Singapura", "porte": "Único"}, {"raca": "Somali", "porte": "Único"}, {"raca": "Sphynx", "porte": "Único"}, {"raca": "Tonquinês", "porte": "Único"}, {"raca": "Toyger", "porte": "Único"}];
const racasPorteBanhoTosaAdmin = [{"raca": "Akita", "porte": "Grande"}, {"raca": "Akita Americano", "porte": "Grande"}, {"raca": "Alaskan Malamute", "porte": "Grande"}, {"raca": "American Pit Bull Terrier", "porte": "Médio"}, {"raca": "American Staffordshire Terrier", "porte": "Médio"}, {"raca": "Australian Shepherd", "porte": "Médio"}, {"raca": "Basset Hound", "porte": "Médio"}, {"raca": "Beagle", "porte": "Médio"}, {"raca": "Bernese Mountain Dog", "porte": "Grande"}, {"raca": "Bichon Frisé", "porte": "Pequeno"}, {"raca": "Border Collie", "porte": "Médio"}, {"raca": "Boston Terrier", "porte": "Pequeno"}, {"raca": "Boxer", "porte": "Grande"}, {"raca": "Buldogue Francês", "porte": "Pequeno"}, {"raca": "Bulldog Inglês", "porte": "Médio"}, {"raca": "Bullmastiff", "porte": "Grande"}, {"raca": "Cane Corso", "porte": "Grande"}, {"raca": "Cavalier King Charles Spaniel", "porte": "Pequeno"}, {"raca": "Chihuahua", "porte": "Pequeno"}, {"raca": "Chow Chow", "porte": "Médio"}, {"raca": "Cocker Spaniel Americano", "porte": "Médio"}, {"raca": "Cocker Spaniel Inglês", "porte": "Médio"}, {"raca": "Coton de Tuléar", "porte": "Pequeno"}, {"raca": "Dachshund (Salsicha)", "porte": "Pequeno"}, {"raca": "Dobermann", "porte": "Grande"}, {"raca": "Dogue Alemão", "porte": "Grande"}, {"raca": "Dogue de Bordeaux", "porte": "Grande"}, {"raca": "Dálmata", "porte": "Grande"}, {"raca": "Fila Brasileiro", "porte": "Grande"}, {"raca": "Fox Paulistinha (Terrier Brasileiro)", "porte": "Pequeno"}, {"raca": "Golden Retriever", "porte": "Grande"}, {"raca": "Greyhound", "porte": "Grande"}, {"raca": "Husky Siberiano", "porte": "Médio"}, {"raca": "Jack Russell Terrier", "porte": "Pequeno"}, {"raca": "Komondor", "porte": "Grande"}, {"raca": "Kuvasz", "porte": "Grande"}, {"raca": "Labrador Retriever", "porte": "Grande"}, {"raca": "Leonberger", "porte": "Grande"}, {"raca": "Lhasa Apso", "porte": "Pequeno"}, {"raca": "Maltês", "porte": "Pequeno"}, {"raca": "Mastiff", "porte": "Grande"}, {"raca": "Mastino Napolitano", "porte": "Grande"}, {"raca": "Papillon", "porte": "Pequeno"}, {"raca": "Pastor Alemão", "porte": "Grande"}, {"raca": "Pastor Belga", "porte": "Grande"}, {"raca": "Pequinês", "porte": "Pequeno"}, {"raca": "Pinscher", "porte": "Pequeno"}, {"raca": "Poodle Mini", "porte": "Pequeno"}, {"raca": "Poodle Standard", "porte": "Médio"}, {"raca": "Poodle Toy", "porte": "Pequeno"}, {"raca": "Pug", "porte": "Pequeno"}, {"raca": "Rhodesian Ridgeback", "porte": "Grande"}, {"raca": "Rottweiler", "porte": "Grande"}, {"raca": "Samoieda", "porte": "Médio"}, {"raca": "Schnauzer Miniatura", "porte": "Pequeno"}, {"raca": "Schnauzer Standard", "porte": "Médio"}, {"raca": "Sem Raça Grande", "porte": "Grande"}, {"raca": "Sem Raça Médio", "porte": "Médio"}, {"raca": "Sem Raça Pequeno", "porte": "Pequeno"}, {"raca": "Setter Inglês", "porte": "Médio"}, {"raca": "Setter Irlandês", "porte": "Médio"}, {"raca": "Shar Pei", "porte": "Médio"}, {"raca": "Shiba Inu", "porte": "Pequeno"}, {"raca": "Shih Tzu", "porte": "Pequeno"}, {"raca": "Spitz Alemão (Lulu da Pomerânia)", "porte": "Pequeno"}, {"raca": "Springer Spaniel", "porte": "Médio"}, {"raca": "São Bernardo", "porte": "Grande"}, {"raca": "Terra Nova", "porte": "Grande"}, {"raca": "Weimaraner", "porte": "Médio"}, {"raca": "West Highland White Terrier", "porte": "Pequeno"}, {"raca": "Whippet", "porte": "Médio"}, {"raca": "Wolfhound Irlandês", "porte": "Grande"}, {"raca": "Yorkshire Terrier", "porte": "Pequeno"}];
let bloqueiosAgenda = [];
let mesBloqueioReferencia = new Date();
let diasSelecionadosBloqueio = [];
let tipoBloqueioSelecionado = "Compromisso";
let filtroAgendaPeriodo = "todos";
let filtroFaturamentoAtual = "mes";
let referenciaFinanceira = "";
let filtrosInterativosFinanceiros = {
    origem: "",
    intervalo: null,
    servico: "",
    diaSemana: "",
    perfilCliente: ""
};

let chartFaturamentoDia = null;
let chartEspecie = null;
let chartServico = null;
let chartDiaSemana = null;
let chartPerfilCliente = null;
let bucketsEvolucaoFinanceira = [];

const horasAgenda = [];

for (let hora = 9; hora <= 16; hora++) {
    horasAgenda.push(`${hora.toString().padStart(2, "0")}:00`);
    horasAgenda.push(`${hora.toString().padStart(2, "0")}:30`);
}



// V6.4 - Controle de carregamento sob demanda e cache de sessão
const estadoCargaModulos = {
    agendamentos: { carregado: false, carregando: null, atualizadoEm: 0 },
    servicos: { carregado: false, carregando: null, atualizadoEm: 0 },
    pacotes: { carregado: false, carregando: null, atualizadoEm: 0 },
    clientes: { carregado: false, carregando: null, atualizadoEm: 0 },
    bloqueios: { carregado: false, carregando: null, atualizadoEm: 0 },
    crmHistorico: { carregado: false, carregando: null, atualizadoEm: 0 },
    clubeResgates: { carregado: false, carregando: null, atualizadoEm: 0 },
    logs: { carregado: false, carregando: null, atualizadoEm: 0 }
};

const CACHE_MODULO_MS = 5 * 60 * 1000;
let logsSistemaAdmin = [];

function cacheModuloValido(nome) {
    const estado = estadoCargaModulos[nome];
    return Boolean(estado?.carregado && (Date.now() - estado.atualizadoEm) < CACHE_MODULO_MS);
}

async function executarCargaUnica(nome, executor, forcar = false) {
    const estado = estadoCargaModulos[nome];
    if (!estado) return executor();
    if (!forcar && cacheModuloValido(nome)) return;
    if (estado.carregando) return estado.carregando;

    estado.carregando = (async () => {
        try {
            await executor();
            estado.carregado = true;
            estado.atualizadoEm = Date.now();
        } catch (error) {
            await registrarLogSistemaAdmin({
                modulo: nome,
                funcao: 'executarCargaUnica',
                mensagem: error?.message || String(error),
                codigo: error?.code || 'erro-carregamento',
                nivel: 'erro'
            });
            throw error;
        } finally {
            estado.carregando = null;
        }
    })();

    return estado.carregando;
}

function invalidarCacheModulo(...nomes) {
    nomes.forEach(nome => {
        if (estadoCargaModulos[nome]) {
            estadoCargaModulos[nome].carregado = false;
            estadoCargaModulos[nome].atualizadoEm = 0;
        }
    });
}

async function registrarLogSistemaAdmin(dados = {}) {
    try {
        if (typeof db === 'undefined' || !auth.currentUser) return;
        await db.collection('logsSistema').add({
            origem: 'Painel Admin',
            modulo: dados.modulo || 'Admin',
            funcao: dados.funcao || '',
            nivel: dados.nivel || 'erro',
            codigo: dados.codigo || '',
            mensagem: String(dados.mensagem || 'Erro não identificado').slice(0, 1200),
            detalhes: String(dados.detalhes || '').slice(0, 2500),
            url: window.location.href,
            navegador: navigator.userAgent.slice(0, 500),
            criadoEm: firebase.firestore.FieldValue.serverTimestamp(),
            resolvido: false
        });
    } catch (erroLog) {
        console.warn('Não foi possível registrar o log administrativo:', erroLog);
    }
}

window.addEventListener('error', event => {
    registrarLogSistemaAdmin({
        modulo: 'JavaScript',
        funcao: 'window.error',
        mensagem: event.message,
        detalhes: `${event.filename || ''}:${event.lineno || ''}:${event.colno || ''}`
    });
});

window.addEventListener('unhandledrejection', event => {
    const motivo = event.reason || {};
    registrarLogSistemaAdmin({
        modulo: 'JavaScript',
        funcao: 'unhandledrejection',
        mensagem: motivo.message || String(motivo),
        codigo: motivo.code || ''
    });
});


auth.onAuthStateChanged(user => {
    if (!user) {
        window.location.href = "index.html";
        return;
    }

    iniciarDashboard();
});

async function iniciarDashboard() {
    // Apenas a agenda é necessária na primeira tela. Os demais módulos são carregados ao serem abertos.
    await Promise.all([
        executarCargaUnica("agendamentos", () => carregarAgendamentos(true)),
        executarCargaUnica("bloqueios", () => carregarBloqueiosAgenda(true))
    ]);

    renderizarAgenda();
    preencherHorariosBloqueio();
    configurarMascaraTelefonePacote();
}

function sair() {
    auth.signOut();
}

async function abrirSecao(secao) {
    document.querySelectorAll(".admin-section").forEach(item => item.classList.remove("active"));
    document.querySelectorAll(".tab-button").forEach(item => item.classList.remove("active"));

    document.getElementById(`secao-${secao}`).classList.add("active");

    const mapaSecoes = ["agendamentos", "faturamento", "dias-horarios", "clientes", "crm", "clube", "pacotes", "servicos", "prospect-callback", "logs", "contas-pagar"];
    const indice = mapaSecoes.indexOf(secao);
    const botoes = document.querySelectorAll(".tab-button");
    if (indice >= 0 && botoes[indice]) botoes[indice].classList.add("active");

    try {
        if (secao === "agendamentos") {
            await Promise.all([
                executarCargaUnica("agendamentos", () => carregarAgendamentos(true)),
                executarCargaUnica("bloqueios", () => carregarBloqueiosAgenda(true))
            ]);
            renderizarAgenda();
        }

        if (secao === "faturamento") {
            await Promise.all([
                executarCargaUnica("agendamentos", () => carregarAgendamentos(true)),
                executarCargaUnica("pacotes", () => carregarPacotesAdmin(true))
            ]);
            await limparAgendamentosOrfaosPacotes();
            atualizarFaturamento();
        }

        if (secao === "dias-horarios") {
            await executarCargaUnica("bloqueios", () => carregarBloqueiosAgenda(true));
            renderizarCalendarioBloqueios();
            atualizarTextoDiasSelecionados();
            renderizarBloqueiosAgenda();
        }

        if (secao === "clientes") {
            await executarCargaUnica("clientes", () => carregarClientesAdmin(true));
            configurarMascaraNovoCliente();
            renderizarClientesAdmin();
        }

        if (secao === "crm") {
            await Promise.all([
                executarCargaUnica("agendamentos", () => carregarAgendamentos(true)),
                executarCargaUnica("clientes", () => carregarClientesAdmin(true)),
                executarCargaUnica("crmHistorico", () => carregarHistoricoCRM(true))
            ]);
            calcularCRM();
            crmUltimaAtualizacao = new Date();
            renderizarCRM();
        }

        if (secao === "clube") {
            await Promise.all([
                executarCargaUnica("agendamentos", () => carregarAgendamentos(true)),
                executarCargaUnica("clientes", () => carregarClientesAdmin(true)),
                executarCargaUnica("clubeResgates", () => carregarClubePetlyneResgates(true)),
                carregarClubePetlyneResumos()
            ]);
            await sincronizarResumosClubePetlyne();
            renderizarClubePetlyne();
        }

        if (secao === "pacotes") {
            await Promise.all([
                executarCargaUnica("pacotes", () => carregarPacotesAdmin(true)),
                executarCargaUnica("agendamentos", () => carregarAgendamentos(true))
            ]);
            await executarCargaUnica("clientes", () => carregarClientesAdmin(true));
            await limparAgendamentosOrfaosPacotes();
            preencherHorariosPacote();
            atualizarPreviaPacote();
            atualizarClientePacotePorTelefone();
            renderizarPacotes();
        }

        if (secao === "servicos") {
            await executarCargaUnica("servicos", () => carregarServicosAdmin(true));
            renderizarServicosAdmin();
        }

        if (secao === "contas-pagar") await carregarContasV9();
        if (secao === "prospect-callback") {
            await carregarAgendamentos(true);
            await carregarProspectCallbacks(true);
            renderizarProspectCallbacks();
        }

        if (secao === "logs") {
            await carregarLogsSistema(true);
            abrirAbaMonitoramento("saude");
            renderizarMetricasMonitoramento();
            prepararDiagnosticoMonitoramento();
            const atualizado = document.getElementById("monitoramentoUltimaAtualizacao");
            if (atualizado) atualizado.textContent = `Atualizado às ${new Date().toLocaleTimeString("pt-BR")}`;
        }
    } catch (error) {
        console.error(`Erro ao abrir módulo ${secao}:`, error);
        await registrarLogSistemaAdmin({ modulo: secao, funcao: "abrirSecao", mensagem: error.message, codigo: error.code });
        await mostrarAvisoAdmin({ titulo: "Falha ao carregar módulo", mensagem: "Não foi possível carregar os dados agora. Tente novamente.", icone: "⚠️" });
    }
}

async function carregarAgendamentos(forcar = false) {
    const snapshot = await obterDadosAdminV916("agendamentos");
    agendamentos = snapshot.docs.map(doc => ({...doc.data(), id: doc.id})).sort((a,b)=>String(a.data||"").localeCompare(String(b.data||"")));
}

async function carregarServicosAdmin(forcar = false) {
    const snapshot = await consultaAdminV917("servicos", db.collection("servicos").orderBy("nome", "asc"));

    servicosAdmin = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    }));
}

async function carregarPacotesAdmin(forcar = false) {
    const snapshot = await obterDadosAdminV916("pacotes");

    pacotesAdmin = snapshot.docs.map(doc => ({...doc.data(), id: doc.id})).sort((a,b)=>(b.criadoEm?.seconds||0)-(a.criadoEm?.seconds||0));
}

async function carregarBloqueiosAgenda(forcar = false) {
    const snapshot = await consultaAdminV917("bloqueiosAgenda", db.collection("bloqueiosAgenda").orderBy("data", "asc"));

    bloqueiosAgenda = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    }));
}

function formatarMoeda(valor) {
    return Number(valor || 0).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function obterDataLocalISO(data = new Date()) {
    const ano = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, "0");
    const dia = String(data.getDate()).padStart(2, "0");
    return `${ano}-${mes}-${dia}`;
}

function hojeISO() {
    return obterDataLocalISO(new Date());
}

function adicionarDias(dataBase, dias) {
    const data = new Date(dataBase + "T00:00:00");
    data.setDate(data.getDate() + dias);
    return obterDataLocalISO(data);
}

function obterDatasAgendaAberta() {
    const datas = new Set();

    agendamentos.forEach(item => {
        if (item.data && agendamentoBateFiltroProtocolo(item)) {
            datas.add(item.data);
        }
    });

    return Array.from(datas).sort();
}

function obterDatasAgendaPorPeriodo() {
    const hoje = hojeISO();
    const datasComAgendamento = obterDatasAgendaAberta();

    if (filtroAgendaPeriodo === "hoje") {
        return [hoje];
    }

    if (filtroAgendaPeriodo === "ultimos7") {
        const inicio = adicionarDias(hoje, -6);
        return datasComAgendamento.filter(data => data >= inicio && data <= hoje);
    }

    if (filtroAgendaPeriodo === "ultimos15") {
        const inicio = adicionarDias(hoje, -14);
        return datasComAgendamento.filter(data => data >= inicio && data <= hoje);
    }

    return datasComAgendamento;
}

function formatarDataCurta(dataISO) {
    return new Date(dataISO + "T00:00:00").toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit"
    });
}



function horarioParaMinutos(horario) {
    const [hora, minuto] = horario.split(":").map(Number);
    return hora * 60 + minuto;
}

function minutosParaHorario(minutos) {
    const hora = Math.floor(minutos / 60);
    const minuto = minutos % 60;
    return `${hora.toString().padStart(2, "0")}:${minuto.toString().padStart(2, "0")}`;
}

function horariosSobrepostos(inicioA, duracaoA, inicioB, duracaoB) {
    const aInicio = horarioParaMinutos(inicioA);
    const aFim = aInicio + Number(duracaoA || 30);
    const bInicio = horarioParaMinutos(inicioB);
    const bFim = bInicio + Number(duracaoB || 30);

    return aInicio < bFim && aFim > bInicio;
}

function existeConflitoHorario(data, horario, duracaoMinutos = 30, ignorarAgendamentoId = null, lista = agendamentos) {
    return lista.some(item => {
        if (item.id === ignorarAgendamentoId) return false;
        if (item.data !== data) return false;

        return horariosSobrepostos(horario, duracaoMinutos, item.horario, 30);
    });
}


function existeBloqueioHorario(data, horario, duracaoMinutos = 30, ignorarBloqueioId = null, lista = bloqueiosAgenda) {
    return lista.some(bloqueio => {
        if (bloqueio.id === ignorarBloqueioId) return false;
        if (bloqueio.status !== "Ativo") return false;
        if (bloqueio.data !== data) return false;

        const duracaoBloqueio = horarioParaMinutos(bloqueio.fim) - horarioParaMinutos(bloqueio.inicio);

        return horariosSobrepostos(horario, duracaoMinutos, bloqueio.inicio, duracaoBloqueio);
    });
}

function obterBloqueioHorario(data, horario) {
    return bloqueiosAgenda.find(bloqueio => {
        if (bloqueio.status !== "Ativo") return false;
        if (bloqueio.data !== data) return false;

        const duracaoBloqueio = horarioParaMinutos(bloqueio.fim) - horarioParaMinutos(bloqueio.inicio);

        return horariosSobrepostos(horario, 30, bloqueio.inicio, duracaoBloqueio);
    });
}

function existeConflitoAgendaOuBloqueio(data, horario, duracaoMinutos = 30) {
    return existeConflitoHorario(data, horario, duracaoMinutos) || existeBloqueioHorario(data, horario, duracaoMinutos);
}


function obterOpcoesHorarioPacote() {
    return horasAgenda.filter(horario => horario !== "12:00" && horario !== "12:30");
}

function datasPacoteParaValidacao() {
    const tipo = document.getElementById("pacoteTipo")?.value || "Mensal";
    const primeiroBanhoInput = document.getElementById("pacotePrimeiroBanho");
    const primeiroBanho = primeiroBanhoInput?.value || primeiroBanhoInput?.getAttribute("value") || "";

    if (!primeiroBanho) return [];

    return calcularDatasPacote(tipo, primeiroBanho);
}

function preencherHorariosPacote() {
    const select = document.getElementById("pacoteHorario");
    if (!select) return;

    const valorAtual = select.value;
    const datas = datasPacoteParaValidacao();
    const temDatas = datas.length > 0;

    select.innerHTML = `<option value="">Horário</option>`;

    obterOpcoesHorarioPacote().forEach(horario => {
        const option = document.createElement("option");
        option.value = horario;

        if (!temDatas) {
            option.textContent = `${horario} - Selecione o primeiro banho`;
            option.disabled = true;
        } else {
            const conflito = existeConflitoPacote(datas, horario);
            const ocupado = conflito.length > 0;

            option.textContent = ocupado ? `${horario} - Indisponível` : `${horario} - Disponível`;
            option.disabled = ocupado;
        }

        select.appendChild(option);
    });

    const opcaoAtual = Array.from(select.options).find(option => option.value === valorAtual && !option.disabled);
    select.value = opcaoAtual ? valorAtual : "";
}

function atualizarHorariosPacoteDisponiveis() {
    preencherHorariosPacote();
    atualizarPreviaPacote();
}

function obterFiltroProtocoloAgenda() {
    return (document.getElementById("filtroProtocoloAgenda")?.value || "").trim().toLowerCase();
}

function agendamentoBateFiltroProtocolo(agendamento) {
    const filtro = obterFiltroProtocoloAgenda();
    if (!filtro) return true;

    return (agendamento.protocolo || "").toLowerCase().includes(filtro);
}




let scrollAgendaTravado = false;
let scrollAgendaConfigurado = false;
let agendaPosicionadaNaUltimaData = false;

function obterElementosScrollAgenda() {
    return {
        top: document.getElementById("agendaScrollTop"),
        bottom: document.getElementById("agendaScrollBottom"),
        content: document.getElementById("agendaScrollTopContent"),
        grid: document.getElementById("calendarioAgenda")
    };
}

function sincronizarScrollAgenda(origem) {
    const { top, bottom } = obterElementosScrollAgenda();
    if (!top || !bottom || scrollAgendaTravado) return;

    scrollAgendaTravado = true;

    if (origem === "top") {
        bottom.scrollLeft = top.scrollLeft;
    } else {
        top.scrollLeft = bottom.scrollLeft;
    }

    requestAnimationFrame(() => {
        scrollAgendaTravado = false;
    });
}

function configurarScrollSuperiorAgenda() {
    const { top, bottom } = obterElementosScrollAgenda();
    if (!top || !bottom || scrollAgendaConfigurado) return;

    top.addEventListener("scroll", () => sincronizarScrollAgenda("top"), { passive: true });
    bottom.addEventListener("scroll", () => sincronizarScrollAgenda("bottom"), { passive: true });

    scrollAgendaConfigurado = true;
}

function atualizarScrollSuperiorAgenda() {
    const { top, bottom, content, grid } = obterElementosScrollAgenda();
    if (!top || !bottom || !content || !grid) return;

    configurarScrollSuperiorAgenda();

    grid.style.width = "";
    const larguraGrid = grid.scrollWidth;
    const larguraMinima = bottom.clientWidth + 1;
    const larguraFinal = Math.max(larguraGrid, larguraMinima);

    content.style.width = `${larguraFinal}px`;
    grid.style.width = `${larguraFinal}px`;

    top.scrollLeft = bottom.scrollLeft;

    requestAnimationFrame(() => {
        content.style.width = `${Math.max(grid.scrollWidth, bottom.clientWidth + 1)}px`;
        top.scrollLeft = bottom.scrollLeft;
    });
}

function posicionarAgendaNaUltimaData() {
    if (agendaPosicionadaNaUltimaData || filtroAgendaPeriodo !== "todos") return;
    const { bottom, top } = obterElementosScrollAgenda();
    if (!bottom || !top) return;

    const maxScroll = Math.max(0, bottom.scrollWidth - bottom.clientWidth);
    bottom.scrollLeft = maxScroll;
    top.scrollLeft = maxScroll;
    agendaPosicionadaNaUltimaData = true;
}

function moverScrollAgenda(delta) {
    const { bottom, top } = obterElementosScrollAgenda();
    if (!bottom || !top) return;

    bottom.scrollLeft += delta;
    top.scrollLeft = bottom.scrollLeft;
}


function formatarCabecalhoDataAgenda(dataISO) {
    const data = new Date(`${dataISO}T12:00:00`);
    const diaSemana = data.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", "").toUpperCase();
    const diaMes = data.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" }).replace(".", "").toUpperCase();
    return `<span class="agenda-date-weekday">${diaSemana}</span><strong>${diaMes}</strong>`;
}

function atualizarPainelOperacionalAgenda() {
    const hoje = obterDataLocalISO(new Date());
    const doDia = agendamentos.filter(item => item.data === hoje && normalizarTextoCliente(item.status) !== "cancelado");
    const concluidos = doDia.filter(item => normalizarTextoCliente(item.status) === "concluido");
    const pendentes = doDia.length - concluidos.length;
    const previsto = doDia.reduce((total, item) => total + Number(item.valorTotal || 0), 0);
    const avulsos = doDia.filter(item => String(item.protocolo || "").toUpperCase().startsWith("LYNE-")).length;
    const pacotes = doDia.filter(item => String(item.protocolo || "").toUpperCase().startsWith("PACK-")).length;
    const totalSlots = horasAgenda.filter(h => h !== "12:00" && h !== "12:30").length;
    const horariosOcupados = new Set(doDia.map(item => item.horario).filter(Boolean)).size;
    const ocupacao = totalSlots ? Math.min(100, Math.round((horariosOcupados / totalSlots) * 100)) : 0;

    const dataEl = document.getElementById("agendaOpsData");
    if (!dataEl) return;
    dataEl.textContent = new Date(`${hoje}T12:00:00`).toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "long" });
    document.getElementById("agendaOpsTotal").textContent = doDia.length;
    document.getElementById("agendaOpsConcluidos").textContent = concluidos.length;
    document.getElementById("agendaOpsPendentes").textContent = pendentes;
    document.getElementById("agendaOpsPrevisto").textContent = formatarMoeda(previsto);
    document.getElementById("agendaOpsLyne").textContent = avulsos;
    document.getElementById("agendaOpsPack").textContent = pacotes;
    document.getElementById("agendaOpsOcupacao").textContent = `${ocupacao}%`;
    document.getElementById("agendaOpsOcupacaoTexto").textContent = `${horariosOcupados} de ${totalSlots} horários ocupados`;
    document.getElementById("agendaOpsOcupacaoBarra").style.width = `${ocupacao}%`;
}

function renderizarAgenda() {
    const calendario = document.getElementById("calendarioAgenda");
    const filtroInfo = document.getElementById("agendaFiltroInfo");

    calendario.innerHTML = "";
    calendario.style.width = "";

    const datas = obterDatasAgendaPorPeriodo();

    if (datas.length === 0) {
        calendario.style.gridTemplateColumns = "1fr";
        calendario.innerHTML = `<div style="padding:32px;text-align:center;color:#8a737b;font-weight:700;">Nenhum agendamento encontrado neste período.</div>`;
        filtroInfo.textContent = "Nenhuma data com agendamento para exibir.";
        atualizarPainelOperacionalAgenda();
        setTimeout(atualizarScrollSuperiorAgenda, 0);
        return;
    }

    calendario.style.gridTemplateColumns = `64px repeat(${datas.length}, minmax(220px, 260px))`;

    calendario.appendChild(criarCelula("Hora", "agenda-cell agenda-header"));

    datas.forEach(data => {
        calendario.appendChild(criarCelula(formatarCabecalhoDataAgenda(data), `agenda-cell agenda-header ${data === obterDataLocalISO(new Date()) ? "agenda-header-today" : ""}`));
    });

    horasAgenda.forEach(hora => {
        calendario.appendChild(criarCelula(hora, "agenda-cell agenda-hour"));

        datas.forEach(data => {
            const agora = new Date();
            const hojeISO = obterDataLocalISO(agora);
            const minutosAgora = agora.getHours() * 60 + agora.getMinutes();
            const [horaParte, minutoParte] = hora.split(":").map(Number);
            const minutosSlot = horaParte * 60 + minutoParte;
            const slotAtual = data === hojeISO && minutosAgora >= minutosSlot && minutosAgora < minutosSlot + 30;
            const cell = criarCelula("", `agenda-cell ${data === hojeISO ? "agenda-cell-today" : ""} ${slotAtual ? "agenda-cell-now" : ""}`);

            if (hora === "12:00" || hora === "12:30") {
                cell.innerHTML = `<div class="agenda-event"><strong>Almoço</strong></div>`;
            } else {
                const agendamento = agendamentos.find(item =>
                    item.data === data &&
                    agendamentoBateFiltroProtocolo(item) &&
                    horariosSobrepostos(hora, 30, item.horario, 30)
                );

                if (agendamento) {
                    const servicos = Array.isArray(agendamento.servicos)
                        ? agendamento.servicos.map(s => s.nome).join(", ")
                        : "Serviço não informado";

                    const valorServico = formatarMoeda(Number(agendamento.valorTotal || 0));
                    const clienteAgenda = agendamento.cliente || "Cliente não informado";
                    const telefoneAgenda = agendamento.telefone || "Telefone não informado";

                    const status = agendamento.status || "Confirmado";
                    const statusNormalizado = normalizarTextoCliente(status);
                    const statusClasse = statusNormalizado === "concluido" ? "status-concluido" : statusNormalizado === "cancelado" ? "status-inativo" : "status-confirmado";
                    const ehInicio = agendamento.horario === hora;
                    const protocolo = String(agendamento.protocolo || "");
                    const ehPacote = protocolo.toUpperCase().startsWith("PACK-");
                    const especieIcone = normalizarTextoCliente(agendamento.especie).includes("gato") ? "🐱" : "🐶";

                    cell.innerHTML = `
                        <div data-agendamento-id="${escaparV9(agendamento.id)}" class="agenda-event ${ehPacote ? "agenda-event-pack" : "agenda-event-lyne"} ${statusNormalizado === "concluido" ? "agenda-event-done" : "agenda-event-open"} ${!ehInicio ? "agenda-event-bloqueio" : ""}">
                            <div class="agenda-event-header">
                                <strong>${ehInicio ? `${especieIcone} ${agendamento.pet || "Pet"}` : "Horário bloqueado"}</strong>
                                <div class="agenda-header-badges">
                                    ${ehInicio ? `<span class="agenda-type-badge ${ehPacote ? "type-pack" : "type-lyne"}">${ehPacote ? "PACOTE" : "AVULSO"}</span>` : ""}
                                    <span class="status-badge ${statusClasse}">${ehInicio ? status : "Bloqueado"}</span>
                                </div>
                            </div>
                            <div class="agenda-event-info">
                                ${ehInicio ? `
                                    <div class="agenda-compact-line agenda-client-line">
                                        <span title="${clienteAgenda.replace(/"/g, '&quot;')}"><b>👤</b> ${clienteAgenda}</span>
                                        <span title="${telefoneAgenda.replace(/"/g, '&quot;')}"><b>☎</b> ${telefoneAgenda}</span>
                                    </div>
                                    ${renderizarPetsCardAgendaV99(agendamento)}
                                    ${agendamento.beneficioClube ? `<div class="agenda-compact-line agenda-beneficio-clube"><b>🎁</b> Prêmio Clube PetLyne: ${agendamento.beneficioClube.tipo === "hidratacao" ? "Hidratação" : "Banho grátis"} • ${agendamento.beneficioClube.pet || agendamento.pet || ""} • <strong>${agendamento.beneficioClube.status || "Reservado"}</strong></div>` : ""}
                                    <div class="agenda-compact-line agenda-meta-line">
                                        <span class="agenda-value"><b>${valorServico}</b></span>
                                        <span>${agendamento.especie || "Não informada"}</span>
                                        <span class="agenda-protocolo">${agendamento.protocolo || ""}</span>
                                    </div>

                                ` : `Continuação de ${agendamento.horario}`}
                            </div>
                            ${ehInicio ? `
                                <div class="agenda-event-actions">
                                    <button onclick="editarAgendamentoV9('${agendamento.id}')">Editar</button>
                                    <button onclick="concluirAgendamento('${agendamento.id}')">Concluir</button>
                                    <button class="secondary-button" onclick="cancelarAgendamento('${agendamento.id}')">Cancelar</button>
                                </div>
                            ` : ""}
                        </div>
                    `;
                } else {
                    const bloqueio = obterBloqueioHorario(data, hora);

                    if (bloqueio) {
                        const ehInicioBloqueio = bloqueio.inicio === hora;

                        cell.innerHTML = `
                            <div class="agenda-event agenda-event-bloqueio-temporario">
                                <div class="agenda-event-header">
                                    <strong>${ehInicioBloqueio ? "Ausência Temporária" : "Horário bloqueado"}</strong>
                                    <span class="status-badge status-inativo">Bloqueado</span>
                                </div>
                                <div class="agenda-event-info">
                                    ${ehInicioBloqueio ? `${bloqueio.inicio} até ${bloqueio.fim}<br>${bloqueio.motivo || "Ausência Temporária"}` : `Continuação até ${bloqueio.fim}`}
                                </div>
                            </div>
                        `;
                    }
                }
            }

            calendario.appendChild(cell);
        });
    });

    const textosPeriodo = {
        todos: "Exibindo agenda aberta com todas as datas cadastradas.",
        hoje: "Exibindo agendamentos de hoje.",
        ultimos7: "Exibindo últimos 7 dias.",
        ultimos15: "Exibindo últimos 15 dias."
    };

    filtroInfo.textContent = textosPeriodo[filtroAgendaPeriodo] || textosPeriodo.todos;
    atualizarPainelOperacionalAgenda();

    setTimeout(() => {
        atualizarScrollSuperiorAgenda();
        posicionarAgendaNaUltimaData();
    }, 0);
    setTimeout(() => {
        atualizarScrollSuperiorAgenda();
        posicionarAgendaNaUltimaData();
    }, 250);
}

function criarCelula(conteudo, classe) {
    const div = document.createElement("div");
    div.className = classe;
    div.innerHTML = conteudo;
    return div;
}

function filtrarAgendamentosHoje() {
    filtrarAgendaPeriodo("hoje");
}

function filtrarAgendaPeriodo(periodo) {
    filtroAgendaPeriodo = periodo;
    agendaPosicionadaNaUltimaData = periodo !== "todos";
    const {top,bottom}=obterElementosScrollAgenda();
    if(bottom)bottom.scrollLeft=0;
    if(top)top.scrollLeft=0;
    renderizarAgenda();
}

function limparFiltroAgendamentos() {
    filtroAgendaPeriodo = "todos";
    agendaPosicionadaNaUltimaData = false;

    const filtroProtocolo = document.getElementById("filtroProtocoloAgenda");
    if (filtroProtocolo) filtroProtocolo.value = "";

    renderizarAgenda();
}

function agendamentoEhRealizadoFinanceiro(item) {
    const concluido = agendamentoConcluidoCRM(item);
    const ehAvulso = protocoloEhLyne(item?.protocolo);
    const ehVisitaPacote = normalizarTextoCliente(item?.origem) === "pacote" || String(item?.protocolo || "").toUpperCase().startsWith("PACK-");
    return concluido && (ehAvulso || ehVisitaPacote);
}

function dataTimestampFinanceiroISO(valor) {
    const data = valor?.toDate?.() || (valor instanceof Date ? valor : null);
    if (!data || Number.isNaN(data.getTime())) return "";
    return obterDataLocalISO(data);
}

function dataAgendamentoFinanceiroISO(item) {
    // Receita pertence sempre à data do atendimento. concluidoEm é apenas auditoria.
    return item?.data || "";
}

function dataNoIntervaloFinanceiro(data, intervalo) {
    if (!data) return false;
    if (intervalo?.inicio && data < intervalo.inicio) return false;
    if (intervalo?.fim && data > intervalo.fim) return false;
    return true;
}

function obterReferenciaFinanceira() {
    if (!referenciaFinanceira) referenciaFinanceira = hojeISO();
    return referenciaFinanceira;
}

function inicioSemanaISO(dataISO) {
    const data = new Date(`${dataISO}T12:00:00`);
    const dia = data.getDay();
    const ajuste = dia === 0 ? -6 : 1 - dia;
    return adicionarDias(dataISO, ajuste);
}

function fimSemanaISO(dataISO) {
    return adicionarDias(inicioSemanaISO(dataISO), 6);
}

function inicioMesISO(dataISO) {
    return `${dataISO.slice(0, 7)}-01`;
}

function fimMesISO(dataISO) {
    const [ano, mes] = dataISO.split("-").map(Number);
    const ultimo = new Date(ano, mes, 0).getDate();
    return `${ano}-${String(mes).padStart(2, "0")}-${String(ultimo).padStart(2, "0")}`;
}

function formatarMesAnoFinanceiro(dataISO) {
    const data = new Date(`${dataISO.slice(0, 7)}-01T12:00:00`);
    return data.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
}

function obterIntervaloFinanceiroAtual() {
    const ref = obterReferenciaFinanceira();
    if (filtroFaturamentoAtual === "hoje") return { inicio: ref, fim: ref, label: formatarDataCurta(ref) };
    if (filtroFaturamentoAtual === "semana") {
        const inicio = inicioSemanaISO(ref);
        const fim = fimSemanaISO(ref);
        return { inicio, fim, label: `${formatarDataCurta(inicio)} a ${formatarDataCurta(fim)}` };
    }
    if (filtroFaturamentoAtual === "mes") {
        return { inicio: inicioMesISO(ref), fim: fimMesISO(ref), label: formatarMesAnoFinanceiro(ref) };
    }
    if (filtroFaturamentoAtual === "ano") {
        const ano = ref.slice(0, 4);
        return { inicio: `${ano}-01-01`, fim: `${ano}-12-31`, label: ano };
    }
    if (filtroFaturamentoAtual === "personalizado") {
        const inicio = document.getElementById("dataInicioFaturamento")?.value || "";
        const fim = document.getElementById("dataFimFaturamento")?.value || "";
        return { inicio, fim, label: inicio && fim ? `${formatarDataCurta(inicio)} a ${formatarDataCurta(fim)}` : "Período personalizado" };
    }
    return { inicio: "", fim: "", label: "Todo o histórico" };
}

function navegarPeriodoFinanceiro(direcao) {
    if (!["hoje", "semana", "mes", "ano"].includes(filtroFaturamentoAtual)) return;
    const ref = obterReferenciaFinanceira();
    const data = new Date(`${ref}T12:00:00`);
    if (filtroFaturamentoAtual === "hoje") data.setDate(data.getDate() + direcao);
    if (filtroFaturamentoAtual === "semana") data.setDate(data.getDate() + (7 * direcao));
    if (filtroFaturamentoAtual === "mes") data.setMonth(data.getMonth() + direcao);
    if (filtroFaturamentoAtual === "ano") data.setFullYear(data.getFullYear() + direcao);
    referenciaFinanceira = obterDataLocalISO(data);
    filtrosInterativosFinanceiros.intervalo = null;
    atualizarFaturamento();
}

function obterFiltrosFaturamentoAvancados() {
    return {
        especie: document.getElementById("filtroEspecieFaturamento")?.value || "",
        porte: document.getElementById("filtroPorteFaturamento")?.value || "",
        servico: document.getElementById("filtroServicoFaturamento")?.value || ""
    };
}

function agendamentoTemServico(agendamento, filtroServico) {
    if (!filtroServico) return true;
    const nomes = Array.isArray(agendamento?.servicos) ? agendamento.servicos.map(s => normalizarTextoCliente(s?.nome)) : [];
    if (filtroServico === "banho") return nomes.some(nome => nome.includes("banho"));
    if (filtroServico === "tosa") return nomes.some(nome => nome.includes("tosa"));
    if (filtroServico === "avulsos") return nomes.some(nome => !nome.includes("banho") && !nome.includes("tosa") && !nome.includes("pacote"));
    return true;
}

function aplicarFiltrosAvancadosFaturamento(dados) {
    const filtros = obterFiltrosFaturamentoAvancados();
    return dados.filter(item => {
        const especieOk = !filtros.especie || item.especie === filtros.especie;
        const porteOk = !filtros.porte || item.porte === filtros.porte;
        const servicoOk = agendamentoTemServico(item, filtros.servico);
        return especieOk && porteOk && servicoOk;
    });
}

function obterMapaPrimeiroAtendimentoCliente() {
    const agendamentos=todosPetsAgendadosV9();
    const mapa = new Map();
    agendamentos.filter(agendamentoEhRealizadoFinanceiro).forEach(item => {
        const telefone = normalizarTelefoneCliente(item.telefone || item.telefoneNormalizado || "");
        const data = dataAgendamentoFinanceiroISO(item);
        if (!telefone || !data) return;
        const atual = mapa.get(telefone);
        if (!atual || data < atual) mapa.set(telefone, data);
    });
    return mapa;
}

function enriquecerLancamentoFinanceiro(item, mapaPrimeiroAtendimento) {
    const origemFinanceira = normalizarTextoCliente(item?.origem) === "pacote" || String(item?.protocolo || "").toUpperCase().startsWith("PACK-") ? "pacote" : "avulso";
    const telefone = normalizarTelefoneCliente(item.telefone || item.telefoneNormalizado || "");
    const primeiraData = telefone ? mapaPrimeiroAtendimento.get(telefone) : "";
    const perfilCliente = !telefone ? "sem cadastro" : primeiraData === item.data ? "novo" : "recorrente";
    const dataObj = item.data ? new Date(`${item.data}T12:00:00`) : null;
    const nomesDia = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
    return {
        ...item,
        data: dataAgendamentoFinanceiroISO(item),
        origemFinanceira,
        perfilCliente,
        diaSemanaFinanceiro: dataObj && !Number.isNaN(dataObj.getTime()) ? nomesDia[dataObj.getDay()] : "Não informado"
    };
}

function obterLancamentosFinanceirosBase(intervalo = obterIntervaloFinanceiroAtual()) {
    const mapaPrimeiro = obterMapaPrimeiroAtendimentoCliente();
    const realizados = agendamentos.flatMap(expandirPetsV9)
        .filter(item => agendamentoEhRealizadoFinanceiro(item) && dataNoIntervaloFinanceiro(dataAgendamentoFinanceiroISO(item), intervalo))
        .map(item => enriquecerLancamentoFinanceiro(item, mapaPrimeiro));
    return aplicarFiltrosAvancadosFaturamento(realizados);
}

function itemPossuiServicoExatoFinanceiro(item, servico) {
    if (!servico) return true;
    return Array.isArray(item?.servicos) && item.servicos.some(s => String(s?.nome || "") === servico);
}

function aplicarFiltrosInterativosFinanceiros(dados) {
    const f = filtrosInterativosFinanceiros;
    return dados.filter(item => {
        if (f.origem && item.origemFinanceira !== f.origem) return false;
        if (f.intervalo && !dataNoIntervaloFinanceiro(item.data, f.intervalo)) return false;
        if (f.servico && !itemPossuiServicoExatoFinanceiro(item, f.servico)) return false;
        if (f.diaSemana && item.diaSemanaFinanceiro !== f.diaSemana) return false;
        if (f.perfilCliente && item.perfilCliente !== f.perfilCliente) return false;
        return true;
    });
}

function obterLancamentosFinanceirosAtuais(intervalo = obterIntervaloFinanceiroAtual(), aplicarInterativos = true) {
    const base = obterLancamentosFinanceirosBase(intervalo);
    return aplicarInterativos ? aplicarFiltrosInterativosFinanceiros(base) : base;
}

async function limparAgendamentosOrfaosPacotes(){
 const conhecidos=new Set(pacotesAdmin.map(p=>p.id));
 const candidatos=agendamentos.filter(a=>normalizarTextoCliente(a.origem)==='pacote'&&a.pacoteId&&!conhecidos.has(a.pacoteId)&&!agendamentoConcluidoCRM(a));
 const grupos=new Map();candidatos.forEach(a=>{if(!grupos.has(a.pacoteId))grupos.set(a.pacoteId,[]);grupos.get(a.pacoteId).push(a);});
 let removidos=0;
 for(const [pacoteId,visitas]of grupos){
  for(let i=0;i<visitas.length;i+=450){
   const resultado=await db.runTransaction(async tx=>{
    const pacote=await tx.get(db.collection('pacotes').doc(pacoteId));
    if(pacote.exists)return {pacote,conferidos:[],excluidos:[]};
    const conferidos=await Promise.all(visitas.slice(i,i+450).map(a=>tx.get(db.collection('agendamentos').doc(a.id))));
    const excluir=conferidos.filter(d=>d.exists&&d.data().pacoteId===pacoteId&&normalizarTextoCliente(d.data().origem)==='pacote'&&!agendamentoConcluidoCRM(d.data()));
    excluir.forEach(d=>tx.delete(db.collection('agendamentos').doc(d.id)));
    return {pacote,conferidos,excluidos:excluir.map(d=>d.id)};
   });
   if(resultado.pacote.exists){await incorporarDocumentosCacheV919('pacotes',[resultado.pacote]);await carregarPacotesAdmin();break;}
   const ids=new Set(resultado.excluidos);removidos+=ids.size;
   await incorporarDocumentosCacheV919('agendamentos',resultado.conferidos.filter(d=>!ids.has(d.id)));
  }
 }
 if(grupos.size)await carregarAgendamentos();
 return removidos;
}

function filtrarFaturamento(tipo) {
    filtroFaturamentoAtual = tipo;
    if (!referenciaFinanceira) referenciaFinanceira = hojeISO();
    filtrosInterativosFinanceiros.intervalo = null;
    atualizarFaturamento();
}

function limparFiltroFaturamento() {
    filtroFaturamentoAtual = "mes";
    referenciaFinanceira = hojeISO();
    filtrosInterativosFinanceiros = { origem: "", intervalo: null, servico: "", diaSemana: "", perfilCliente: "" };
    const inicio = document.getElementById("dataInicioFaturamento");
    const fim = document.getElementById("dataFimFaturamento");
    if (inicio) inicio.value = "";
    if (fim) fim.value = "";
    ["filtroEspecieFaturamento", "filtroPorteFaturamento", "filtroServicoFaturamento"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = "";
    });
    atualizarFaturamento();
}

function aplicarFiltroOrigemFinanceiro(origem) {
    filtrosInterativosFinanceiros.origem = filtrosInterativosFinanceiros.origem === origem ? "" : origem;
    atualizarFaturamento();
}

function aplicarFiltroDiaSemanaFinanceiro(dia) {
    filtrosInterativosFinanceiros.diaSemana = filtrosInterativosFinanceiros.diaSemana === dia ? "" : dia;
    atualizarFaturamento();
}

function aplicarFiltroServicoFinanceiro(servico) {
    filtrosInterativosFinanceiros.servico = filtrosInterativosFinanceiros.servico === servico ? "" : servico;
    atualizarFaturamento();
}

function aplicarFiltroPerfilClienteFinanceiro(perfil) {
    filtrosInterativosFinanceiros.perfilCliente = filtrosInterativosFinanceiros.perfilCliente === perfil ? "" : perfil;
    atualizarFaturamento();
}

function aplicarFiltroIntervaloFinanceiro(inicio, fim, label = "") {
    const atual = filtrosInterativosFinanceiros.intervalo;
    if (atual?.inicio === inicio && atual?.fim === fim) filtrosInterativosFinanceiros.intervalo = null;
    else filtrosInterativosFinanceiros.intervalo = { inicio, fim, label: label || `${formatarDataCurta(inicio)} a ${formatarDataCurta(fim)}` };
    atualizarFaturamento();
}

function limparFiltroInterativoFinanceiro(tipo) {
    if (tipo === "intervalo") filtrosInterativosFinanceiros.intervalo = null;
    else if (tipo in filtrosInterativosFinanceiros) filtrosInterativosFinanceiros[tipo] = "";
    atualizarFaturamento();
}

function limparFiltrosInterativosFinanceiros() {
    filtrosInterativosFinanceiros = { origem: "", intervalo: null, servico: "", diaSemana: "", perfilCliente: "" };
    atualizarFaturamento();
}

function renderizarFiltrosAtivosFinanceiros() {
    const el = document.getElementById("financeActiveFilters");
    if (!el) return;
    const itens = [];
    const f = filtrosInterativosFinanceiros;
    if (f.origem) itens.push({ tipo: "origem", texto: f.origem === "avulso" ? "Avulso" : "Pacote" });
    if (f.intervalo) itens.push({ tipo: "intervalo", texto: f.intervalo.label || `${formatarDataCurta(f.intervalo.inicio)} a ${formatarDataCurta(f.intervalo.fim)}` });
    if (f.servico) itens.push({ tipo: "servico", texto: f.servico });
    if (f.diaSemana) itens.push({ tipo: "diaSemana", texto: f.diaSemana });
    if (f.perfilCliente) itens.push({ tipo: "perfilCliente", texto: f.perfilCliente === "novo" ? "Clientes novos" : f.perfilCliente === "recorrente" ? "Clientes recorrentes" : "Sem cadastro" });
    if (!itens.length) {
        el.innerHTML = '<span class="finance-filter-hint">Clique nos gráficos, cards ou linhas da tabela para cruzar a análise.</span>';
        definirTexto("financeSelectionSummary", "Sem filtros adicionais");
        return;
    }
    el.innerHTML = `<span class="finance-filter-label">Filtros ativos:</span>${itens.map(i => `<button type="button" class="finance-filter-chip" onclick="limparFiltroInterativoFinanceiro('${i.tipo}')">${escaparHtmlFinanceiro(i.texto)} <b>×</b></button>`).join("")}<button type="button" class="finance-clear-all" onclick="limparFiltrosInterativosFinanceiros()">Limpar cruzamentos</button>`;
    definirTexto("financeSelectionSummary", `${itens.length} filtro${itens.length > 1 ? "s" : ""} aplicado${itens.length > 1 ? "s" : ""}`);
}

function obterPacotesAtivosFaturamento() {
    return pacotesAdmin.filter(pacote => normalizarTextoCliente(pacote.status) === "ativo");
}

function pacoteDataCriacaoISO(pacote) {
    return dataTimestampFinanceiroISO(pacote?.criadoEm) || pacote?.dataInicio || pacote?.primeiroBanho || "";
}

function obterPacotesVendidosNoIntervalo(intervalo) {
    if (filtrosInterativosFinanceiros.origem === "avulso") return [];
    return pacotesAdmin.filter(pacote => dataNoIntervaloFinanceiro(pacoteDataCriacaoISO(pacote), intervalo));
}

function calcularReceitaFuturaPacotes() {
    const ativos = obterPacotesAtivosFaturamento();
    let valor = 0;
    let visitas = 0;
    ativos.forEach(pacote => {
        const lista = Array.isArray(pacote.visitas) ? pacote.visitas : [];
        const totalVisitas = Number(pacote.quantidadeTotal || lista.length || 0);
        const valorVisita = totalVisitas > 0 ? Number(pacote.valorPacote || 0) / totalVisitas : 0;
        const pendentes = lista.length ? lista.filter(v => normalizarTextoCliente(v.status) !== "realizado").length : Number(pacote.quantidadePendente || 0);
        visitas += pendentes;
        valor += pendentes * valorVisita;
    });
    return { valor, visitas, ativos: ativos.length };
}

function somarValorFinanceiro(dados) {
    return dados.reduce((acc, item) => acc + Number(item.valorTotal || 0), 0);
}

function atualizarFaturamento() {
    const intervalo = obterIntervaloFinanceiroAtual();
    const dadosBase = obterLancamentosFinanceirosBase(intervalo);
    const lancamentos = aplicarFiltrosInterativosFinanceiros(dadosBase);
    const quantidade = lancamentos.length;
    const valorTotal = somarValorFinanceiro(lancamentos);
    const ticketMedio = quantidade > 0 ? valorTotal / quantidade : 0;
    const avulsos = lancamentos.filter(i => i.origemFinanceira === "avulso");
    const pacotes = lancamentos.filter(i => i.origemFinanceira === "pacote");
    const valorAvulsos = somarValorFinanceiro(avulsos);
    const valorPacotesRealizados = somarValorFinanceiro(pacotes);
    const pacotesVendidos = obterPacotesVendidosNoIntervalo(intervalo);
    const valorPacotesVendidos = pacotesVendidos.reduce((a, p) => a + Number(p.valorPacote || 0), 0);

    definirTexto("kpiValorTotal", formatarMoeda(valorTotal));
    definirTexto("kpiReceitaAvulso", formatarMoeda(valorAvulsos));
    definirTexto("kpiReceitaPacote", formatarMoeda(valorPacotesRealizados));
    definirTexto("kpiReceitaAvulsoPct", `${valorTotal ? ((valorAvulsos / valorTotal) * 100).toFixed(1).replace(".", ",") : "0,0"}% da receita`);
    definirTexto("kpiReceitaPacotePct", `${valorTotal ? ((valorPacotesRealizados / valorTotal) * 100).toFixed(1).replace(".", ",") : "0,0"}% da receita`);
    definirTexto("kpiAtendimentos", quantidade);
    definirTexto("kpiTicketMedio", formatarMoeda(ticketMedio));
    definirTexto("kpiPacotesVendidos", formatarMoeda(valorPacotesVendidos));
    definirTexto("kpiPacotesVendidosQtd", `${pacotesVendidos.length} pacote${pacotesVendidos.length === 1 ? "" : "s"} cadastrado${pacotesVendidos.length === 1 ? "" : "s"} no período`);

    const contexto = calcularContextoFinanceiro(lancamentos, dadosBase, valorTotal, ticketMedio, intervalo);
    renderizarInteligenciaFinanceira(lancamentos, contexto);
    renderizarGraficos(lancamentos, dadosBase);
    renderizarTabelaDiariaFinanceira(lancamentos);
    renderizarDetalhamentoFinanceiro(lancamentos);
    renderizarPerformancePacotesFinanceira(lancamentos);
    renderizarFiltrosAtivosFinanceiros();
    atualizarEstadoFiltrosFinanceiros();
}

function definirTexto(id, valor) {
    const el = document.getElementById(id);
    if (el) el.textContent = valor;
}

function calcularContextoFinanceiro(dados, dadosBase, valorTotal, ticketMedio, intervalo) {
    const meta = Number(localStorage.getItem("petlyneMetaMensal") || 5000);
    const hoje = hojeISO();
    const inicioMesAtual = inicioMesISO(hoje);
    const fimMesAtual = fimMesISO(hoje);
    const receitaMes = somarValorFinanceiro(obterLancamentosFinanceirosBase({ inicio: inicioMesAtual, fim: fimMesAtual }));
    const [ano, mes, dia] = hoje.split("-").map(Number);
    const diasMes = new Date(ano, mes, 0).getDate();
    const diasDecorridos = Math.min(dia, diasMes);
    const esperadoAteHoje = meta > 0 ? (meta / diasMes) * diasDecorridos : 0;
    const projecaoMes = diasDecorridos > 0 ? (receitaMes / diasDecorridos) * diasMes : 0;
    const percentualMeta = meta > 0 ? (receitaMes / meta) * 100 : 0;
    return { meta, receitaMes, esperadoAteHoje, projecaoMes, percentualMeta, intervalo, valorTotal, ticketMedio, dadosBase };
}

function renderizarInteligenciaFinanceira(dados, c) {
    definirTexto("financePeriodLabel", c.intervalo.label);
    definirTexto("financePeriodNavLabel", c.intervalo.label);
    const metaInput = document.getElementById("metaMensalFaturamento");
    if (metaInput && document.activeElement !== metaInput) metaInput.value = c.meta || "";
    definirTexto("financeGoalPercent", `${c.percentualMeta.toFixed(0)}%`);
    definirTexto("financeGoalValue", `${formatarMoeda(c.receitaMes)} de ${formatarMoeda(c.meta)}`);
    definirTexto("financeGoalExpected", formatarMoeda(c.esperadoAteHoje));
    definirTexto("financeGoalForecast", formatarMoeda(c.projecaoMes));
    const goalBar = document.getElementById("financeGoalBar");
    if (goalBar) goalBar.style.width = `${Math.min(100, c.percentualMeta)}%`;
    const diferencaEsperada = c.receitaMes - c.esperadoAteHoje;
    definirTexto("financeGoalProjection", c.meta <= 0 ? "Defina uma meta para acompanhar a projeção." : `${diferencaEsperada >= 0 ? "Acima" : "Abaixo"} do ritmo esperado em ${formatarMoeda(Math.abs(diferencaEsperada))}.`);
    renderizarComparacaoFinanceira(dados, c);
    renderizarInsightsFinanceiros(dados, c);
}

function obterIntervaloAnteriorFinanceiro(intervalo) {
    if (!intervalo?.inicio || !intervalo?.fim) return null;
    const inicio = new Date(`${intervalo.inicio}T12:00:00`);
    const fim = new Date(`${intervalo.fim}T12:00:00`);
    const dias = Math.max(1, Math.round((fim - inicio) / 86400000) + 1);
    const antFim = adicionarDias(intervalo.inicio, -1);
    const antInicio = adicionarDias(antFim, -(dias - 1));
    return { inicio: antInicio, fim: antFim };
}

function renderizarComparacaoFinanceira(dados, c) {
    const anteriorIntervalo = obterIntervaloAnteriorFinanceiro(c.intervalo);
    if (!anteriorIntervalo || filtroFaturamentoAtual === "todos") {
        definirTexto("kpiReceitaComparacao", "Acumulado selecionado");
        definirTexto("kpiAtendimentosComparacao", `${dados.length} lançamentos de receita`);
        definirTexto("kpiTicketComparacao", "Receita média por atendimento");
        return;
    }
    const anterior = aplicarFiltrosInterativosFinanceiros(obterLancamentosFinanceirosBase(anteriorIntervalo));
    const valorAnterior = somarValorFinanceiro(anterior);
    const atual = somarValorFinanceiro(dados);
    const variacao = valorAnterior > 0 ? ((atual - valorAnterior) / valorAnterior) * 100 : null;
    definirTexto("kpiReceitaComparacao", variacao === null ? "Sem base anterior" : `${variacao >= 0 ? "▲" : "▼"} ${Math.abs(variacao).toFixed(1).replace(".", ",")}% vs período anterior`);
    definirTexto("kpiAtendimentosComparacao", `${dados.length - anterior.length >= 0 ? "+" : ""}${dados.length - anterior.length} vs período anterior`);
    const ticketAnt = anterior.length ? valorAnterior / anterior.length : 0;
    definirTexto("kpiTicketComparacao", ticketAnt ? `${c.ticketMedio >= ticketAnt ? "▲" : "▼"} ${formatarMoeda(Math.abs(c.ticketMedio - ticketAnt))} vs período anterior` : "Sem base anterior");
}

function agruparReceitaPorDiaSemana(dados) {
    const nomes = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
    const resultado = {};
    nomes.forEach(nome => resultado[nome] = 0);
    dados.forEach(item => {
        const nome = item.diaSemanaFinanceiro || "Não informado";
        resultado[nome] = (resultado[nome] || 0) + Number(item.valorTotal || 0);
    });
    return resultado;
}

function agruparServicos(dados) {
    const resultado = {};
    dados.forEach(item => {
        if (!Array.isArray(item.servicos)) return;
        item.servicos.forEach(servico => {
            const nome = servico?.nome || "Não informado";
            resultado[nome] = (resultado[nome] || 0) + Number(servico?.valor || 0);
        });
    });
    return resultado;
}

function renderizarInsightsFinanceiros(dados, c) {
    const insights = [];
    const servicos = Object.entries(agruparServicos(dados)).sort((a, b) => b[1] - a[1]);
    if (servicos[0]) insights.push({ icone: "01", titulo: `${servicos[0][0]} lidera a receita`, texto: `${formatarMoeda(servicos[0][1])} em itens de serviço no filtro atual.` });
    const dias = agruparReceitaPorDiaSemana(dados);
    const topDia = Object.entries(dias).sort((a, b) => b[1] - a[1])[0];
    if (topDia?.[1]) insights.push({ icone: "02", titulo: `${topDia[0]} é o dia mais forte`, texto: `${formatarMoeda(topDia[1])} de faturamento acumulado no período selecionado.` });
    const avulso = somarValorFinanceiro(dados.filter(i => i.origemFinanceira === "avulso"));
    const pacote = somarValorFinanceiro(dados.filter(i => i.origemFinanceira === "pacote"));
    const total = avulso + pacote;
    if (total > 0) insights.push({ icone: "03", titulo: `${((pacote / total) * 100).toFixed(0)}% da receita vem de pacotes`, texto: pacote > avulso ? "Pacotes são a principal origem de receita neste recorte." : "Avulsos ainda representam a maior parcela da receita." });
    insights.push({ icone: "04", titulo: `Ticket médio de ${formatarMoeda(c.ticketMedio)}`, texto: dados.length ? `${dados.length} atendimento${dados.length > 1 ? "s" : ""} concluído${dados.length > 1 ? "s" : ""} no recorte atual.` : "Não há atendimentos concluídos neste recorte." });
    const container = document.getElementById("financeInsights");
    if (container) container.innerHTML = insights.map(i => `<article><span>${i.icone}</span><div><strong>${escaparHtmlFinanceiro(i.titulo)}</strong><p>${escaparHtmlFinanceiro(i.texto)}</p></div></article>`).join("");
}

function salvarMetaMensalFinanceira() {
    const valor = Number(document.getElementById("metaMensalFaturamento")?.value || 0);
    localStorage.setItem("petlyneMetaMensal", String(valor));
    atualizarFaturamento();
}

function alternarFiltrosFinanceiros() {
    document.getElementById("financeFiltersPanel")?.classList.toggle("is-open");
}

function atualizarEstadoFiltrosFinanceiros() {
    document.querySelectorAll("#financePeriodChips button").forEach(btn => btn.classList.toggle("active", btn.dataset.periodo === filtroFaturamentoAtual));
    const nav = document.querySelector(".finance-period-navigation");
    if (nav) nav.classList.toggle("disabled", !["hoje", "semana", "mes", "ano"].includes(filtroFaturamentoAtual));
}

function escaparHtmlFinanceiro(valor) {
    return String(valor ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function formatarMoedaGrafico(valor) {
    return Number(valor || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function obterCorFinanceiraOrigem(origem, alpha = 1) {
    if (origem === "pacote") return alpha === 1 ? "#8e4c64" : `rgba(142,76,100,${alpha})`;
    return alpha === 1 ? "#d65a7e" : `rgba(214,90,126,${alpha})`;
}

function obterSeriesEvolucaoFinanceira(dados) {
    const intervalo = obterIntervaloFinanceiroAtual();
    let mensal = filtroFaturamentoAtual === "ano";
    if (filtroFaturamentoAtual === "todos" || filtroFaturamentoAtual === "personalizado") {
        if (intervalo.inicio && intervalo.fim) {
            const dias = Math.round((new Date(`${intervalo.fim}T12:00:00`) - new Date(`${intervalo.inicio}T12:00:00`)) / 86400000) + 1;
            mensal = dias > 100;
        } else {
            const datas = dados.map(i => i.data).filter(Boolean).sort();
            if (datas.length >= 2) {
                const dias = Math.round((new Date(`${datas[datas.length - 1]}T12:00:00`) - new Date(`${datas[0]}T12:00:00`)) / 86400000) + 1;
                mensal = dias > 100;
            }
        }
    }
    const mapa = new Map();
    dados.forEach(item => {
        const chave = mensal ? item.data.slice(0, 7) : item.data;
        if (!mapa.has(chave)) mapa.set(chave, { avulso: 0, pacote: 0 });
        mapa.get(chave)[item.origemFinanceira] += Number(item.valorTotal || 0);
    });
    const entradas = Array.from(mapa.entries()).sort((a, b) => a[0].localeCompare(b[0]));
    bucketsEvolucaoFinanceira = entradas.map(([chave]) => {
        if (mensal) {
            const inicio = `${chave}-01`;
            const fim = fimMesISO(inicio);
            return { inicio, fim, label: formatarMesAnoFinanceiro(inicio) };
        }
        return { inicio: chave, fim: chave, label: formatarDataCurta(chave) };
    });
    return {
        labels: bucketsEvolucaoFinanceira.map(b => mensal ? b.label.split(" de ")[0].slice(0, 3) + "/" + b.inicio.slice(2, 4) : b.label.slice(0, 5)),
        avulso: entradas.map(([, v]) => v.avulso),
        pacote: entradas.map(([, v]) => v.pacote),
        total: entradas.map(([, v]) => v.avulso + v.pacote)
    };
}

function opcoesBaseGraficoFinanceiro() {
    return {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { labels: { color: "#5f4951", usePointStyle: true, pointStyle: "circle", font: { weight: "bold" } } },
            tooltip: { callbacks: { label: context => `${context.dataset.label || "Valor"}: ${formatarMoedaGrafico(context.raw)}` } }
        },
        scales: {
            x: { grid: { display: false }, ticks: { color: "#806b72", maxRotation: 0, autoSkip: true } },
            y: { beginAtZero: true, grid: { color: "rgba(214,90,126,.10)" }, ticks: { color: "#806b72", callback: value => formatarMoedaGrafico(value) } }
        }
    };
}

function renderizarGraficos(dados) {
    if (chartFaturamentoDia) chartFaturamentoDia.destroy();
    if (chartEspecie) chartEspecie.destroy();
    if (chartServico) chartServico.destroy();
    if (chartDiaSemana) chartDiaSemana.destroy();
    if (chartPerfilCliente) chartPerfilCliente.destroy();

    const evolucao = obterSeriesEvolucaoFinanceira(dados);
    const canvasEvolucao = document.getElementById("graficoFaturamentoDia");
    if (canvasEvolucao) {
        const opcoes = opcoesBaseGraficoFinanceiro();
        opcoes.interaction = { mode: "index", intersect: false };
        opcoes.onClick = (_, elementos) => {
            if (!elementos.length) return;
            const bucket = bucketsEvolucaoFinanceira[elementos[0].index];
            if (bucket) aplicarFiltroIntervaloFinanceiro(bucket.inicio, bucket.fim, bucket.label);
        };
        chartFaturamentoDia = new Chart(canvasEvolucao, {
            type: "line",
            data: {
                labels: evolucao.labels,
                datasets: [
                    { label: "Avulso", data: evolucao.avulso, borderColor: "#d65a7e", backgroundColor: "rgba(214,90,126,.10)", tension: .32, pointRadius: 4, pointHoverRadius: 7, borderWidth: 3 },
                    { label: "Pacote", data: evolucao.pacote, borderColor: "#8e4c64", backgroundColor: "rgba(142,76,100,.08)", tension: .32, pointRadius: 4, pointHoverRadius: 7, borderWidth: 3 },
                    { label: "Total", data: evolucao.total, borderColor: "#4e3941", borderDash: [6, 5], backgroundColor: "transparent", tension: .28, pointRadius: 2, borderWidth: 2 }
                ]
            },
            options: opcoes
        });
    }
    definirTexto("financeTrendSummary", formatarMoeda(somarValorFinanceiro(dados)));

    const mix = [
        { nome: "Avulso", chave: "avulso", valor: somarValorFinanceiro(dados.filter(i => i.origemFinanceira === "avulso")) },
        { nome: "Pacote", chave: "pacote", valor: somarValorFinanceiro(dados.filter(i => i.origemFinanceira === "pacote")) }
    ];
    const canvasMix = document.getElementById("graficoEspecie");
    if (canvasMix) chartEspecie = new Chart(canvasMix, {
        type: "doughnut",
        data: { labels: mix.map(i => i.nome), datasets: [{ data: mix.map(i => i.valor), backgroundColor: ["#d65a7e", "#8e4c64"], borderColor: "#fff", borderWidth: 5, hoverOffset: 7 }] },
        options: { responsive: true, maintainAspectRatio: false, cutout: "64%", plugins: { legend: { position: "bottom", labels: { color: "#5f4951", usePointStyle: true, font: { weight: "bold" } } }, tooltip: { callbacks: { label: c => `${c.label}: ${formatarMoedaGrafico(c.raw)}` } } }, onClick: (_, elementos) => { if (elementos.length) aplicarFiltroOrigemFinanceiro(mix[elementos[0].index].chave); } }
    });

    const perfis = [
        { nome: "Novos", chave: "novo", valor: somarValorFinanceiro(dados.filter(i => i.perfilCliente === "novo")) },
        { nome: "Recorrentes", chave: "recorrente", valor: somarValorFinanceiro(dados.filter(i => i.perfilCliente === "recorrente")) }
    ];
    const canvasPerfil = document.getElementById("graficoPerfilCliente");
    if (canvasPerfil) chartPerfilCliente = new Chart(canvasPerfil, {
        type: "doughnut",
        data: { labels: perfis.map(i => i.nome), datasets: [{ data: perfis.map(i => i.valor), backgroundColor: ["#f1a7bb", "#a94a69"], borderColor: "#fff", borderWidth: 5, hoverOffset: 7 }] },
        options: { responsive: true, maintainAspectRatio: false, cutout: "64%", plugins: { legend: { position: "bottom", labels: { color: "#5f4951", usePointStyle: true, font: { weight: "bold" } } }, tooltip: { callbacks: { label: c => `${c.label}: ${formatarMoedaGrafico(c.raw)}` } } }, onClick: (_, elementos) => { if (elementos.length) aplicarFiltroPerfilClienteFinanceiro(perfis[elementos[0].index].chave); } }
    });

    const porDiaSemana = agruparReceitaPorDiaSemana(dados);
    const diasOrdenados = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];
    const canvasSemana = document.getElementById("graficoDiaSemana");
    if (canvasSemana) {
        const opcoes = opcoesBaseGraficoFinanceiro();
        opcoes.plugins.legend.display = false;
        opcoes.onClick = (_, elementos) => { if (elementos.length) aplicarFiltroDiaSemanaFinanceiro(diasOrdenados[elementos[0].index]); };
        chartDiaSemana = new Chart(canvasSemana, { type: "bar", data: { labels: diasOrdenados.map(n => n.slice(0, 3)), datasets: [{ label: "Faturamento", data: diasOrdenados.map(n => porDiaSemana[n] || 0), backgroundColor: "rgba(214,90,126,.78)", borderRadius: 10, borderSkipped: false }] }, options: opcoes });
    }

    const servicos = Object.entries(agruparServicos(dados)).sort((a, b) => b[1] - a[1]).slice(0, 12);
    const canvasServico = document.getElementById("graficoServico");
    if (canvasServico) {
        const opcoes = opcoesBaseGraficoFinanceiro();
        opcoes.indexAxis = "y";
        opcoes.plugins.legend.display = false;
        opcoes.scales.x = { beginAtZero: true, grid: { color: "rgba(214,90,126,.10)" }, ticks: { color: "#806b72", callback: value => formatarMoedaGrafico(value) } };
        opcoes.scales.y = { grid: { display: false }, ticks: { color: "#5f4951", font: { weight: "bold" }, autoSkip: false } };
        opcoes.onClick = (_, elementos) => { if (elementos.length) aplicarFiltroServicoFinanceiro(servicos[elementos[0].index][0]); };
        chartServico = new Chart(canvasServico, { type: "bar", data: { labels: servicos.map(i => i[0]), datasets: [{ label: "Receita", data: servicos.map(i => i[1]), backgroundColor: "rgba(214,90,126,.76)", borderColor: "#bd4267", borderWidth: 1, borderRadius: 9, borderSkipped: false }] }, options: opcoes });
    }
}

function renderizarTabelaDiariaFinanceira(dados) {
    const tbody = document.getElementById("financeDailyTableBody");
    if (!tbody) return;
    const mapa = new Map();
    dados.forEach(item => {
        if (!mapa.has(item.data)) mapa.set(item.data, { avulso: 0, pacote: 0, qtd: 0 });
        const linha = mapa.get(item.data);
        linha[item.origemFinanceira] += Number(item.valorTotal || 0);
        linha.qtd += 1;
    });
    const linhas = Array.from(mapa.entries()).sort((a, b) => b[0].localeCompare(a[0]));
    if (!linhas.length) {
        tbody.innerHTML = '<tr><td colspan="6" class="finance-table-empty">Nenhum lançamento concluído neste recorte.</td></tr>';
        return;
    }
    tbody.innerHTML = linhas.map(([data, item]) => {
        const total = item.avulso + item.pacote;
        const ticket = item.qtd ? total / item.qtd : 0;
        return `<tr class="finance-daily-row" onclick="aplicarFiltroIntervaloFinanceiro('${data}','${data}','${formatarDataCurta(data)}')"><td><strong>${formatarDataCurta(data)}</strong></td><td>${formatarMoeda(item.avulso)}</td><td>${formatarMoeda(item.pacote)}</td><td><strong>${formatarMoeda(total)}</strong></td><td>${item.qtd}</td><td>${formatarMoeda(ticket)}</td></tr>`;
    }).join("");
}

function resumoServicosFinanceiro(item) {
    if (!Array.isArray(item.servicos) || !item.servicos.length) return "—";
    return item.servicos.map(s => s.nome || "Serviço").join(", ");
}

function renderizarDetalhamentoFinanceiro(dados) {
    const tbody = document.getElementById("financeDetailTableBody");
    if (!tbody) return;
    const ordenados = [...dados].sort((a, b) => `${b.data || ""} ${b.horario || ""}`.localeCompare(`${a.data || ""} ${a.horario || ""}`));
    definirTexto("financeDetailCount", `${ordenados.length} lançamento${ordenados.length === 1 ? "" : "s"} • ${formatarMoeda(somarValorFinanceiro(ordenados))}`);
    if (!ordenados.length) {
        tbody.innerHTML = '<tr><td colspan="6" class="finance-table-empty">Nenhum lançamento para exibir.</td></tr>';
        return;
    }
    tbody.innerHTML = ordenados.slice(0, 300).map(item => `<tr><td>${formatarDataCurta(item.data)}</td><td><strong>${escaparHtmlFinanceiro(item.cliente || "Não informado")}</strong></td><td>${escaparHtmlFinanceiro(item.pet || "—")}</td><td>${escaparHtmlFinanceiro(resumoServicosFinanceiro(item))}</td><td><span class="finance-origin-badge ${item.origemFinanceira}">${item.origemFinanceira === "pacote" ? "Pacote" : "Avulso"}</span></td><td><strong>${formatarMoeda(item.valorTotal || 0)}</strong></td></tr>`).join("");
}

function renderizarPerformancePacotesFinanceira(dados) {
    const futuro = calcularReceitaFuturaPacotes();
    const realizado = somarValorFinanceiro(dados.filter(i => i.origemFinanceira === "pacote"));
    definirTexto("financePacotesAtivos", futuro.ativos);
    definirTexto("financePacotesRealizado", formatarMoeda(realizado));
    definirTexto("financePacotesFuturo", formatarMoeda(futuro.valor));
    definirTexto("financePacotesVisitas", futuro.visitas);
    const tipos = {};
    obterPacotesAtivosFaturamento().forEach(p => {
        const tipo = p.tipo || "Não informado";
        if (!tipos[tipo]) tipos[tipo] = { qtd: 0, valor: 0 };
        tipos[tipo].qtd += 1;
        tipos[tipo].valor += Number(p.valorPacote || 0);
    });
    const el = document.getElementById("financePacotesTipos");
    if (!el) return;
    const entradas = Object.entries(tipos).sort((a, b) => b[1].valor - a[1].valor);
    el.innerHTML = entradas.length ? entradas.map(([tipo, info]) => `<div><span>${escaparHtmlFinanceiro(tipo)}</span><strong>${info.qtd} • ${formatarMoeda(info.valor)}</strong></div>`).join("") : '<p class="finance-empty">Nenhum pacote ativo.</p>';
}


function normalizarTextoCliente(valor) {
    return (valor || "")
        .toString()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

function normalizarTelefoneCliente(valor) {
    let numeros = (valor || "").replace(/\D/g, "");
    if (numeros.startsWith("55") && (numeros.length === 12 || numeros.length === 13)) {
        numeros = numeros.slice(2);
    }
    return numeros;
}

function telefoneBrasileiroValidoCliente(valor) {
    const numeros = normalizarTelefoneCliente(valor);
    return numeros.length === 10 || numeros.length === 11;
}

function variantesTelefoneCliente(valor) {
    const numeros = normalizarTelefoneCliente(valor);
    const variantes = new Set();
    if (numeros.length === 10 || numeros.length === 11) variantes.add(numeros);
    // Telefones celulares antigos podem estar salvos sem o nono dígito.
    if (numeros.length === 10) variantes.add(`${numeros.slice(0, 2)}9${numeros.slice(2)}`);
    if (numeros.length === 11 && numeros.charAt(2) === "9") variantes.add(`${numeros.slice(0, 2)}${numeros.slice(3)}`);
    return variantes;
}

function telefonesEquivalentesCliente(a, b) {
    const va = variantesTelefoneCliente(a);
    const vb = variantesTelefoneCliente(b);
    return Array.from(va).some(numero => vb.has(numero));
}

function criarClienteId(telefone, pet) {
    const tel = normalizarTelefoneCliente(telefone) || "semtelefone";
    const petNormalizado = normalizarTextoCliente(pet || "sempet")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

    return `${tel}_${petNormalizado || "sempet"}`;
}

function chaveClientePet(item) {
    return `${normalizarTelefoneCliente(item.telefone)}|${normalizarTextoCliente(item.pet)}`;
}

function montarClienteAPartirAgendamento(item) {
    return {
        id: criarClienteId(item.telefone, item.pet),
        cliente: item.cliente || "",
        telefone: item.telefone || "",
        pet: item.pet || "",
        especie: item.especie || "",
        sexo: item.sexo || "",
        raca: item.raca || "",
        porte: item.porte || "",
        observacaoPet: item.observacaoPet || ""
    };
}

async function carregarClientesAdmin(forcar = false) {
    // Reconstrói clientes históricos somente após carregar a agenda compartilhada.
    await carregarAgendamentos();
    const mapa = new Map();
    const telefonesPetsJaSalvos = new Set();
    const clientesExcluidos = new Set();

    // Um cliente excluído do cadastro não deve ser recriado visualmente apenas
    // porque ainda existem agendamentos históricos vinculados a ele.
    try {
        const snapshotExcluidos = await obterDadosAdminV916("clientesExcluidos");
        snapshotExcluidos.docs.forEach(doc => {
            const dados = doc.data() || {};
            if (dados.chaveClientePet) clientesExcluidos.add(dados.chaveClientePet);
        });
    } catch (error) {
        console.warn("Coleção de clientes excluídos ainda não disponível:", error);
    }

    try {
        const snapshotClientes = await obterDadosAdminV916("clientes");

        snapshotClientes.docs.forEach(doc => {
            const data = { id: doc.id, ...doc.data(), origemCadastro: "clientes" };
            const chave = chaveClientePet(data);

            // Um cadastro principal existente sempre prevalece. Isso também
            // permite que um cliente volte a aparecer caso seja cadastrado novamente.
            mapa.set(chave, data);
            telefonesPetsJaSalvos.add(chave);
        });
    } catch (error) {
        console.warn("Coleção clientes ainda não disponível:", error);
    }

    try {
        agendamentos.flatMap(expandirPetsV9).forEach(agendamento => {
            const cliente = { ...montarClienteAPartirAgendamento(agendamento), origemCadastro: "agendamentos" };
            const chave = chaveClientePet(cliente);

            if (
                !clientesExcluidos.has(chave) &&
                !telefonesPetsJaSalvos.has(chave) &&
                !mapa.has(chave)
            ) {
                mapa.set(chave, cliente);
            }
        });
    } catch (error) {
        console.warn("Erro ao montar clientes a partir de agendamentos:", error);
    }

    clientesAdmin = Array.from(mapa.values())
        .filter(item => item.telefone || item.cliente || item.pet)
        .sort((a, b) => {
            const clienteA = `${a.cliente || ""} ${a.pet || ""}`;
            const clienteB = `${b.cliente || ""} ${b.pet || ""}`;

            return clienteA.localeCompare(clienteB);
        });

    renderizarClientesAdmin();
}

function clienteAdminBateFiltro(item) {
    const filtro = normalizarTextoCliente(document.getElementById("filtroClientes")?.value || "");

    if (!filtro) return true;

    return [
        item.cliente,
        item.telefone,
        item.pet,
        item.especie,
        item.raca
    ].some(valor => normalizarTextoCliente(valor).includes(filtro));
}

function optionSelecionada(valorAtual, valorOption) {
    return valorAtual === valorOption ? "selected" : "";
}


function obterListaRacasAdminPorEspecie(especie) {
    if (especie === "Gato") return racasPorteGatosPetlyneAdmin;
    if (especie === "Cão") return racasPorteBanhoTosaAdmin;
    return [];
}

function gerarOptionsRacasAdmin(racaAtual, especieAtual = "") {
    const lista = obterListaRacasAdminPorEspecie(especieAtual);

    return [
        `<option value="">${especieAtual ? "Selecione a raça" : "Selecione a espécie primeiro"}</option>`,
        ...lista.map(item =>
            `<option value="${item.raca}" ${optionSelecionada(racaAtual, item.raca)}>${item.raca}</option>`
        )
    ].join("");
}

function obterPortePorRacaAdmin(raca, especieAtual = "") {
    if (especieAtual === "Gato" && raca) {
        return "Único";
    }

    const lista = obterListaRacasAdminPorEspecie(especieAtual);

    const item = lista.find(registro =>
        (registro.raca || "").toLowerCase() === (raca || "").toLowerCase()
    );

    return item ? item.porte : "";
}

function atualizarRacasClienteAdmin(id) {
    const especie = document.getElementById(`cliente-especie-${id}`)?.value || "";
    const selectRaca = document.getElementById(`cliente-raca-${id}`);
    const campoPorte = document.getElementById(`cliente-porte-${id}`);

    if (!selectRaca) return;

    selectRaca.innerHTML = gerarOptionsRacasAdmin("", especie);

    if (campoPorte) campoPorte.value = "";
}

function atualizarPorteClienteAdmin(id) {
    const especie = document.getElementById(`cliente-especie-${id}`)?.value || "";
    const raca = document.getElementById(`cliente-raca-${id}`)?.value || "";
    const porte = obterPortePorRacaAdmin(raca, especie);

    const campoPorte = document.getElementById(`cliente-porte-${id}`);
    if (campoPorte) campoPorte.value = porte || "";
}



function alternarFormularioNovoCliente() {
    const formulario = document.getElementById("formNovoCliente");
    if (!formulario) return;

    const abrir = formulario.style.display === "none" || formulario.style.display === "";
    formulario.style.display = abrir ? "block" : "none";

    if (abrir) {
        configurarMascaraNovoCliente();
        document.getElementById("novoClienteNome")?.focus();
    }
}

function configurarMascaraNovoCliente() {
    const input = document.getElementById("novoClienteTelefone");
    if (!input || input.dataset.mascaraConfigurada === "true") return;

    input.addEventListener("input", () => {
        input.value = formatarTelefonePacote(input.value);
    });

    input.dataset.mascaraConfigurada = "true";
}

function atualizarRacasNovoCliente() {
    const especie = document.getElementById("novoClienteEspecie")?.value || "";
    const selectRaca = document.getElementById("novoClienteRaca");
    const campoPorte = document.getElementById("novoClientePorte");

    if (!selectRaca) return;

    selectRaca.innerHTML = gerarOptionsRacasAdmin("", especie);

    if (campoPorte) {
        campoPorte.value = "";
    }
}

function atualizarPorteNovoCliente() {
    const especie = document.getElementById("novoClienteEspecie")?.value || "";
    const raca = document.getElementById("novoClienteRaca")?.value || "";
    const porte = obterPortePorRacaAdmin(raca, especie);
    const campoPorte = document.getElementById("novoClientePorte");

    if (campoPorte) {
        campoPorte.value = porte || "";
    }
}

function limparFormularioNovoCliente() {
    ["novoClienteNome", "novoClienteTelefone", "novoClientePet", "novoClienteProfissional"].forEach(id => {
        const campo = document.getElementById(id);
        if (campo) campo.value = "";
    });

    ["novoClienteEspecie", "novoClienteSexo", "novoClienteObservacao"].forEach(id => {
        const campo = document.getElementById(id);
        if (campo) campo.value = "";
    });

    const selectRaca = document.getElementById("novoClienteRaca");
    const campoPorte = document.getElementById("novoClientePorte");

    if (selectRaca) {
        selectRaca.innerHTML = `<option value="">Selecione a espécie primeiro</option>`;
    }

    if (campoPorte) {
        campoPorte.value = "";
    }
}

async function gravarNovoCliente() {
    const dados = {
        cliente: document.getElementById("novoClienteNome")?.value.trim() || "",
        telefone: document.getElementById("novoClienteTelefone")?.value.trim() || "",
        pet: document.getElementById("novoClientePet")?.value.trim() || "",
        especie: document.getElementById("novoClienteEspecie")?.value || "",
        sexo: document.getElementById("novoClienteSexo")?.value || "",
        raca: document.getElementById("novoClienteRaca")?.value || "",
        porte: document.getElementById("novoClientePorte")?.value || "",
        observacaoPet: document.getElementById("novoClienteObservacao")?.value || "",
        observacaoProfissional: document.getElementById("novoClienteProfissional")?.value || "",
        criadoEm: firebase.firestore.FieldValue.serverTimestamp(),
        atualizadoEm: firebase.firestore.FieldValue.serverTimestamp()
    };

    if (
        !dados.cliente ||
        !dados.telefone ||
        !dados.pet ||
        !dados.especie ||
        !dados.sexo ||
        !dados.raca ||
        !dados.porte ||
        !dados.observacaoPet
    ) {
        await mostrarAvisoAdmin({
            titulo: "Campos obrigatórios",
            mensagem: "Preencha todos os campos do cadastro.",
            icone: "⚠️"
        });
        return;
    }

    const telefoneNumeros = normalizarTelefoneCliente(dados.telefone);

    if (!telefoneBrasileiroValidoCliente(dados.telefone)) {
        await mostrarAvisoAdmin({
            titulo: "Telefone inválido",
            mensagem: "Informe um telefone com DDD, com 8 ou 9 dígitos. Exemplos: (61) 8566-5654 ou (11) 99999-9999.",
            icone: "⚠️"
        });
        return;
    }

    const clienteId = criarClienteId(dados.telefone, dados.pet);
    const existente = await db.collection("clientes").doc(clienteId).get();

    if (existente.exists) {
        await mostrarAvisoAdmin({
            titulo: "Cadastro já existente",
            mensagem: "Já existe um cadastro para este telefone e pet. Use a pesquisa para editar o registro.",
            icone: "⚠️"
        });
        return;
    }

    await db.collection("clientes").doc(clienteId).set(dados);

    limparFormularioNovoCliente();

    const formulario = document.getElementById("formNovoCliente");
    if (formulario) {
        formulario.style.display = "none";
    }

    await carregarClientesAdmin();

    const filtro = document.getElementById("filtroClientes");
    if (filtro) {
        filtro.value = dados.telefone;
        clienteSelecionadoAdminId = clienteId;
        renderizarClientesAdmin();
    }

    await mostrarAvisoAdmin({
        titulo: "Cliente cadastrado",
        mensagem: "O novo cliente foi gravado com sucesso e já está disponível no agendamento online.",
        icone: "✅"
    });
}


function selecionarClienteAdmin(id) {
    clienteSelecionadoAdminId = id;
    renderizarClientesAdmin();
}

function renderizarClientesAdmin() {
    const lista = document.getElementById("listaClientesAdmin");
    const resultados = document.getElementById("resultadoBuscaClientes");

    if (!lista) return;

    const filtro = document.getElementById("filtroClientes")?.value || "";
    const dados = clientesAdmin.filter(clienteAdminBateFiltro);

    if (!filtro.trim()) {
        clienteSelecionadoAdminId = null;
        if (resultados) resultados.innerHTML = "";
        lista.innerHTML = `<p class="empty-state">Pesquise pelo nome do cliente, telefone ou nome do pet para carregar o cadastro.</p>`;
        return;
    }

    if (dados.length === 0) {
        clienteSelecionadoAdminId = null;
        if (resultados) resultados.innerHTML = "";
        lista.innerHTML = `<p class="empty-state">Nenhum cliente encontrado.</p>`;
        return;
    }

    if (!clienteSelecionadoAdminId || !dados.some(item => item.id === clienteSelecionadoAdminId)) {
        clienteSelecionadoAdminId = dados[0].id;
    }

    const item = clientesAdmin.find(cliente => cliente.id === clienteSelecionadoAdminId) || dados[0];

    if (resultados) {
        resultados.innerHTML = `
            <div class="clientes-resultados-header">
                <strong>${dados.length} cadastro(s) encontrado(s)</strong>
                <span>Selecione um cadastro para editar</span>
            </div>
            <div class="clientes-resultados-lista">
                ${dados.map(cliente => `
                    <button type="button" class="cliente-resultado-item ${cliente.id === item.id ? "active" : ""}" onclick="selecionarClienteAdmin('${cliente.id}')">
                        <strong>${cliente.cliente || "Cliente sem nome"}</strong>
                        <span>${cliente.pet || "Pet sem nome"} • ${cliente.telefone || "Sem telefone"}</span>
                    </button>
                `).join("")}
            </div>
        `;
    }

    lista.innerHTML = `
        <div class="cliente-card-admin cliente-card-admin-unico">
            <div class="cliente-card-title">
                <div>
                    <h3>${item.cliente || "Cliente sem nome"}</h3>
                    <strong>${item.pet || "Pet sem nome"}</strong>
                </div>
                <span>${item.telefone || "Sem telefone"}</span>
            </div>

            <div class="cliente-form-grid">
                <label><span>Nome do Cliente</span><input type="text" id="cliente-nome-${item.id}" value="${item.cliente || ""}"></label>
                <label><span>Telefone</span><input type="text" id="cliente-telefone-${item.id}" value="${formatarTelefonePacote(item.telefone || "")}" inputmode="numeric" maxlength="15" oninput="this.value = formatarTelefonePacote(this.value)"></label>
                <label><span>Nome do Pet</span><input type="text" id="cliente-pet-${item.id}" value="${item.pet || ""}"></label>

                <label><span>Espécie</span><select id="cliente-especie-${item.id}" onchange="atualizarRacasClienteAdmin('${item.id}')">
                    <option value="">Selecione</option>
                    <option value="Cão" ${optionSelecionada(item.especie, "Cão")}>Cão</option>
                    <option value="Gato" ${optionSelecionada(item.especie, "Gato")}>Gato</option>
                </select></label>

                <label><span>Sexo</span><select id="cliente-sexo-${item.id}">
                    <option value="">Selecione</option>
                    <option value="Macho" ${optionSelecionada(item.sexo, "Macho")}>Macho</option>
                    <option value="Fêmea" ${optionSelecionada(item.sexo, "Fêmea")}>Fêmea</option>
                </select></label>

                <label><span>Raça</span><select id="cliente-raca-${item.id}" onchange="atualizarPorteClienteAdmin('${item.id}')">
                    ${gerarOptionsRacasAdmin(item.raca, item.especie)}
                </select></label>

                <label><span>Porte</span><select id="cliente-porte-${item.id}" disabled>
                    <option value="">Selecione</option>
                    <option value="Pequeno" ${optionSelecionada(item.porte, "Pequeno")}>Pequeno</option>
                    <option value="Médio" ${optionSelecionada(item.porte, "Médio")}>Médio</option>
                    <option value="Grande" ${optionSelecionada(item.porte, "Grande")}>Grande</option>
                    <option value="Único" ${optionSelecionada(item.porte, "Único")}>Único</option>
                </select></label>

                <label><span>Observações do Pet</span><select id="cliente-observacao-${item.id}">
                    <option value="">Selecione</option>
                    <option value="Sem Observação" ${optionSelecionada(item.observacaoPet, "Sem Observação")}>Sem Observação</option>
                    <option value="Bravo" ${optionSelecionada(item.observacaoPet, "Bravo")}>Bravo</option>
                    <option value="Não gosta de secador" ${optionSelecionada(item.observacaoPet, "Não gosta de secador")}>Não gosta de secador</option>
                    <option value="Alérgico" ${optionSelecionada(item.observacaoPet, "Alérgico")}>Alérgico</option>
                    <option value="Ansioso" ${optionSelecionada(item.observacaoPet, "Ansioso")}>Ansioso</option>
                    <option value="Idoso" ${optionSelecionada(item.observacaoPet, "Idoso")}>Idoso</option>
                    <option value="Filhote" ${optionSelecionada(item.observacaoPet, "Filhote")}>Filhote</option>
                </select></label>
            </div>

            <label class="cliente-observacao-profissional"><span>Observação do profissional (somente Admin)</span><textarea id="cliente-profissional-${item.id}" rows="4">${escaparV9(item.observacaoProfissional || "")}</textarea></label>
            <div class="cliente-card-actions cliente-card-actions-duplo">
                <button onclick="salvarClienteAdmin('${item.id}')">Salvar Alterações</button>
                <button class="secondary-button" onclick="excluirClienteAdmin('${item.id}')">Excluir Cadastro</button>
            </div>
        </div>
    `;
}

async function salvarClienteAdmin(idAtual) {
    const cadastroAnterior = clientesAdmin.find(item => item.id === idAtual) || {};
    const dados = {
        cliente: document.getElementById(`cliente-nome-${idAtual}`).value.trim(),
        telefone: document.getElementById(`cliente-telefone-${idAtual}`).value.trim(),
        pet: document.getElementById(`cliente-pet-${idAtual}`).value.trim(),
        especie: document.getElementById(`cliente-especie-${idAtual}`).value,
        sexo: document.getElementById(`cliente-sexo-${idAtual}`).value,
        raca: document.getElementById(`cliente-raca-${idAtual}`).value.trim(),
        porte: document.getElementById(`cliente-porte-${idAtual}`).value,
        observacaoPet: document.getElementById(`cliente-observacao-${idAtual}`).value,
        observacaoProfissional: document.getElementById(`cliente-profissional-${idAtual}`).value,
        origemCadastro: "clientes",
        criadoEm: cadastroAnterior.criadoEm || firebase.firestore.FieldValue.serverTimestamp(),
        atualizadoEm: firebase.firestore.FieldValue.serverTimestamp()
    };

    if (!dados.cliente || !dados.telefone || !dados.pet) {
        await mostrarAvisoAdmin({
            titulo: "Campos obrigatórios",
            mensagem: "Informe pelo menos nome do cliente, telefone e nome do pet.",
            icone: "⚠️"
        });
        return;
    }

    if (!telefoneBrasileiroValidoCliente(dados.telefone)) {
        await mostrarAvisoAdmin({
            titulo: "Telefone inválido",
            mensagem: "Informe um telefone com DDD, com 8 ou 9 dígitos.",
            icone: "⚠️"
        });
        return;
    }

    const novoId = criarClienteId(dados.telefone, dados.pet);

    await db.collection("clientes").doc(novoId).set(dados, { merge: true });

    // Caso este cliente tenha sido excluído anteriormente, o novo salvamento
    // reativa o cadastro e remove a marca que impedia sua reconstrução histórica.
    const chaveAtualizada = chaveClientePet(dados);
    const marcadorId = criarClienteId(dados.telefone, dados.pet);
    try {
        await db.collection("clientesExcluidos").doc(marcadorId).delete();
    } catch (error) {
        console.warn("Não foi necessário remover marcador de exclusão:", error);
    }

    if (novoId !== idAtual) {
        try {
            await db.collection("clientes").doc(idAtual).delete();
        } catch (error) {
            console.warn("Registro antigo não encontrado para exclusão:", error);
        }
    }

    clientesAdmin = clientesAdmin
        .filter(item => item.id !== idAtual && item.id !== novoId)
        .concat([{ id: novoId, ...dados }]);

    await mostrarAvisoAdmin({
        titulo: "Cliente atualizado",
        mensagem: "As alterações foram salvas no cadastro principal do cliente.",
        icone: "✅"
    });

    await carregarClientesAdmin();
}


async function excluirClienteAdmin(idAtual) {
    const cliente = clientesAdmin.find(item => item.id === idAtual);

    if (!cliente) return;

    const confirmar = await mostrarConfirmacaoAdmin({
        titulo: "Excluir cadastro",
        mensagem: `Deseja excluir o cadastro de ${cliente.cliente || "cliente"} / ${cliente.pet || "pet"}? Esta ação remove apenas o cadastro principal, não apaga agendamentos já realizados.`,
        icone: "🗑️",
        textoConfirmar: "Excluir",
        textoCancelar: "Voltar"
    });

    if (!confirmar) return;

    try {
        const chave = chaveClientePet(cliente);
        const marcadorId = criarClienteId(cliente.telefone, cliente.pet);
        const lote = db.batch();

        // Remove o documento principal, quando existir.
        lote.delete(db.collection("clientes").doc(idAtual));

        // Registra que este cliente/pet não deve ser reconstruído na tela a
        // partir de agendamentos antigos. Os agendamentos permanecem intactos.
        lote.set(db.collection("clientesExcluidos").doc(marcadorId), {
            chaveClientePet: chave,
            cliente: cliente.cliente || "",
            pet: cliente.pet || "",
            telefone: cliente.telefone || "",
            excluidoEm: firebase.firestore.FieldValue.serverTimestamp()
        });

        await lote.commit();

        clientesAdmin = clientesAdmin.filter(item => chaveClientePet(item) !== chave);
        clienteSelecionadoAdminId = null;

        calcularCRM();
        crmUltimaAtualizacao = new Date();
        renderizarCRM();
        renderizarClientesAdmin();

        await mostrarAvisoAdmin({
            titulo: "Cadastro excluído",
            mensagem: "O cliente foi removido do cadastro. Os agendamentos históricos foram preservados.",
            icone: "✅"
        });

        await carregarClientesAdmin();
        calcularCRM();
        renderizarCRM();
    } catch (error) {
        console.error("Erro ao excluir cadastro do cliente:", error);
        await mostrarAvisoAdmin({
            titulo: "Não foi possível excluir",
            mensagem: "O cadastro não foi removido. Atualize a página e tente novamente. Se o problema continuar, verifique as permissões do Firestore.",
            icone: "⚠️"
        });
    }
}

function preencherHorariosBloqueio() {
    const inicio = document.getElementById("bloqueioInicio");
    const fim = document.getElementById("bloqueioFim");

    if (!inicio || !fim) return;

    inicio.innerHTML = "";
    fim.innerHTML = "";

    obterOpcoesHorarioPacote().forEach(horario => {
        const optInicio = document.createElement("option");
        optInicio.value = horario;
        optInicio.textContent = horario;
        inicio.appendChild(optInicio);
    });

    [...horasAgenda, "17:00"]
        .filter(horario => horario !== "12:30")
        .forEach(horario => {
            const optFim = document.createElement("option");
            optFim.value = horario;
            optFim.textContent = horario;
            fim.appendChild(optFim);
        });

    inicio.value = "09:00";
    fim.value = "12:00";
}

function obterNomeMes(data) {
    return data.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
}

function dataISOAnoMesDia(ano, mes, dia) {
    return `${ano}-${String(mes + 1).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;
}

function mudarMesBloqueio(delta) {
    mesBloqueioReferencia.setMonth(mesBloqueioReferencia.getMonth() + delta);
    renderizarCalendarioBloqueios();
}

function atualizarTextoDiasSelecionados() {
    const texto = document.getElementById("diasSelecionadosBloqueio");
    if (!texto) return;

    if (diasSelecionadosBloqueio.length === 0) {
        texto.textContent = "Nenhum dia selecionado.";
        return;
    }

    const datasFormatadas = [...diasSelecionadosBloqueio]
        .sort()
        .map(data => formatarDataCurta(data));

    texto.textContent = datasFormatadas.join(", ");
}

function selecionarDataBloqueio(dataISO) {
    const input = document.getElementById("bloqueioData");
    if (input) input.value = dataISO;

    // O calendário principal funciona como navegação de dia único.
    // Seleções de vários dias devem ser feitas pelos modos Período ou Recorrência
    // do criador de bloqueios, evitando a falsa impressão de multisseleção.
    diasSelecionadosBloqueio = [dataISO];

    atualizarTextoDiasSelecionados();
    renderizarCalendarioBloqueios();
    renderizarDetalheDiaAgenda(dataISO);
}

function selecionarDataManualBloqueio() {
    const dataISO = document.getElementById("bloqueioData").value;
    if (!dataISO) return;

    diasSelecionadosBloqueio = [dataISO];

    atualizarTextoDiasSelecionados();
    renderizarCalendarioBloqueios();
    renderizarDetalheDiaAgenda(dataISO);
}

function limparSelecaoDiasBloqueio() {
    diasSelecionadosBloqueio = [];
    const input = document.getElementById("bloqueioData");
    if (input) input.value = "";

    atualizarTextoDiasSelecionados();
    renderizarCalendarioBloqueios();
}

function renderizarCalendarioBloqueios() {
    const container = document.getElementById("calendarioBloqueios");
    const titulo = document.getElementById("tituloMesBloqueio");
    if (!container || !titulo) return;

    try {
        const ano = mesBloqueioReferencia.getFullYear();
        const mes = mesBloqueioReferencia.getMonth();
        const selecionada = document.getElementById("bloqueioData")?.value || "";
        titulo.textContent = obterNomeMes(mesBloqueioReferencia);
        container.innerHTML = "";

        ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].forEach(dia => {
            const header = document.createElement("div");
            header.className = "bloqueio-dia-header";
            header.textContent = dia;
            container.appendChild(header);
        });

        const primeiroDiaMes = new Date(ano, mes, 1);
        const inicioGrade = new Date(ano, mes, 1 - primeiroDiaMes.getDay());
        const hoje = hojeISO();

        // Sempre desenha seis semanas completas. Isso evita calendário quebrado,
        // alturas variáveis e meses mostrando apenas parte dos dias.
        for (let indice = 0; indice < 42; indice++) {
            const dataCelula = new Date(inicioGrade);
            dataCelula.setDate(inicioGrade.getDate() + indice);
            const dataISO = dataISOAnoMesDia(dataCelula.getFullYear(), dataCelula.getMonth(), dataCelula.getDate());
            const pertenceMes = dataCelula.getMonth() === mes;

            const bloqueiosDia = (Array.isArray(bloqueiosAgenda) ? bloqueiosAgenda : []).filter(item =>
                item && item.status === "Ativo" && String(item.data || "") === dataISO
            );
            const agendamentosDia = (Array.isArray(agendamentos) ? agendamentos : []).filter(item => {
                if (!item || String(item.data || "") !== dataISO) return false;
                return normalizarTextoCliente(String(item.status || "")) !== "cancelado";
            });

            const temBloqueio = bloqueiosDia.length > 0;
            const temAgendamento = agendamentosDia.length > 0;
            const classeEstado = temBloqueio && temAgendamento
                ? "dia-misto"
                : temBloqueio
                    ? "com-bloqueio"
                    : temAgendamento
                        ? "com-agendamento"
                        : "dia-livre";

            const celula = document.createElement("button");
            celula.type = "button";
            celula.className = `bloqueio-dia ${classeEstado} ${pertenceMes ? "" : "outro-mes"} ${dataISO === hoje ? "dia-hoje" : ""} ${selecionada === dataISO ? "selecionado" : ""}`;
            celula.setAttribute("aria-label", `${dataCelula.toLocaleDateString("pt-BR")}: ${agendamentosDia.length} agendamento(s), ${bloqueiosDia.length} bloqueio(s)`);
            celula.onclick = () => {
                if (!pertenceMes) {
                    mesBloqueioReferencia = new Date(dataCelula.getFullYear(), dataCelula.getMonth(), 1);
                }
                selecionarDataBloqueio(dataISO);
            };
            celula.innerHTML = `
                <div class="schedule-day-number"><strong>${dataCelula.getDate()}</strong>${dataISO === hoje ? '<em>Hoje</em>' : ''}</div>
                <div class="schedule-day-signals">
                    ${temAgendamento ? `<span class="signal-booked">${agendamentosDia.length} atend.</span>` : ""}
                    ${temBloqueio ? `<span class="signal-blocked">${bloqueiosDia.length} bloq.</span>` : ""}
                    ${!temAgendamento && !temBloqueio && pertenceMes ? '<span class="signal-free">Livre</span>' : ""}
                </div>`;
            container.appendChild(celula);
        }

        atualizarCockpitDiasHorarios();
        const diaPainel = selecionada || diasSelecionadosBloqueio[diasSelecionadosBloqueio.length - 1];
        if (diaPainel) renderizarDetalheDiaAgenda(diaPainel);
    } catch (erro) {
        console.error("Erro ao montar calendário de dias e horários:", erro);
        container.innerHTML = '<div class="schedule-calendar-error">Não foi possível montar o calendário. Atualize a página. Se continuar, abra o console para verificar o erro.</div>';
    }
}

function obterBloqueiosMesAtual() {
    const ano = mesBloqueioReferencia.getFullYear();
    const mes = mesBloqueioReferencia.getMonth();
    return (Array.isArray(bloqueiosAgenda) ? bloqueiosAgenda : []).filter(item => {
        if (item.status !== "Ativo" || !item.data) return false;
        const data = new Date(item.data + "T00:00:00");
        return data.getFullYear() === ano && data.getMonth() === mes;
    });
}

function atualizarCockpitDiasHorarios() {
    const bloqueiosMes = obterBloqueiosMesAtual();
    const diasUnicos = new Set(bloqueiosMes.map(item => item.data));
    const minutosBloqueados = bloqueiosMes.reduce((total, item) => total + Math.max(0, horarioParaMinutos(item.fim) - horarioParaMinutos(item.inicio)), 0);
    const totalDiasMes = new Date(mesBloqueioReferencia.getFullYear(), mesBloqueioReferencia.getMonth() + 1, 0).getDate();
    const diasOperacionais = Array.from({ length: totalDiasMes }, (_, i) => new Date(mesBloqueioReferencia.getFullYear(), mesBloqueioReferencia.getMonth(), i + 1)).filter(d => ![0,3].includes(d.getDay())).length;
    const minutosDisponiveis = Math.max(1, diasOperacionais * 14 * 30);
    const disponibilidade = Math.max(0, Math.round((1 - minutosBloqueados / minutosDisponiveis) * 100));
    const proximos = (Array.isArray(bloqueiosAgenda) ? bloqueiosAgenda : []).filter(item => item && item.status === "Ativo" && item.data && item.data >= hojeISO()).sort((a,b) => `${a.data}${a.inicio}`.localeCompare(`${b.data}${b.inicio}`));
    const proximo = proximos[0];

    const setText = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
    setText("agendaKpiBloqueios", bloqueiosMes.length);
    setText("agendaKpiHoras", `${(minutosBloqueados / 60).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}h`);
    setText("agendaKpiDias", diasUnicos.size);
    setText("agendaKpiDisponibilidade", `${disponibilidade}%`);
    setText("agendaKpiProximo", proximo ? formatarDataCurta(proximo.data) : "—");
    setText("agendaKpiProximoDetalhe", proximo ? `${proximo.inicio}–${proximo.fim} · ${proximo.motivo || "Bloqueio"}` : "Agenda livre");
}

function renderizarDetalheDiaAgenda(dataISO) {
    const titulo = document.getElementById("agendaDiaTitulo");
    const resumo = document.getElementById("agendaDiaResumo");
    const stats = document.getElementById("agendaDiaStats");
    const timeline = document.getElementById("agendaDiaTimeline");
    if (!titulo || !timeline) return;

    const data = new Date(dataISO + "T00:00:00");
    titulo.textContent = data.toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "long" });
    const atendimentos = (Array.isArray(agendamentos) ? agendamentos : []).filter(a => a && String(a.data || "") === dataISO && normalizarTextoCliente(a.status || "") !== "cancelado");
    const bloqueios = bloqueiosAgenda.filter(b => b.status === "Ativo" && b.data === dataISO);
    const ocupados = new Set(atendimentos.map(a => a.horario));
    const bloqueados = new Set();
    bloqueios.forEach(b => horasAgenda.forEach(h => {
        const min = horarioParaMinutos(h);
        if (min >= horarioParaMinutos(b.inicio) && min < horarioParaMinutos(b.fim)) bloqueados.add(h);
    }));
    const livres = horasAgenda.filter(h => h !== "12:00" && h !== "12:30" && !ocupados.has(h) && !bloqueados.has(h)).length;
    resumo.textContent = `${atendimentos.length} atendimento(s), ${bloqueios.length} bloqueio(s) e ${livres} horário(s) livre(s).`;
    if (stats) stats.innerHTML = `<span><strong>${atendimentos.length}</strong> Atendimentos</span><span><strong>${bloqueios.length}</strong> Bloqueios</span><span><strong>${livres}</strong> Livres</span>`;

    timeline.innerHTML = horasAgenda.map(hora => {
        if (hora === "12:00" || hora === "12:30") return `<div class="schedule-slot slot-lunch"><time>${hora}</time><div><strong>Almoço</strong><span>Indisponível</span></div></div>`;
        const atendimento = atendimentos.find(a => a.horario === hora);
        const bloqueio = bloqueios.find(b => horarioParaMinutos(hora) >= horarioParaMinutos(b.inicio) && horarioParaMinutos(hora) < horarioParaMinutos(b.fim));
        if (atendimento) return `<div class="schedule-slot slot-booked"><time>${hora}</time><div><strong>${atendimento.pet || "Atendimento"}</strong><span>${atendimento.cliente || "Cliente"} · ${atendimento.protocolo || ""}</span></div><em>${String(atendimento.protocolo || "").startsWith("PACK") ? "Pacote" : "Avulso"}</em></div>`;
        if (bloqueio) return `<div class="schedule-slot slot-blocked"><time>${hora}</time><div><strong>${bloqueio.motivo || "Bloqueio"}</strong><span>${bloqueio.inicio} até ${bloqueio.fim}</span></div>${bloqueio.inicio === hora ? `<button type="button" onclick="excluirBloqueioAgenda('${bloqueio.id}')">Desbloquear</button>` : ""}</div>`;
        return `<div class="schedule-slot slot-free"><time>${hora}</time><div><strong>Livre</strong><span>Disponível para agendamento</span></div></div>`;
    }).join("");
}

function abrirComposerBloqueio() {
    document.getElementById("composerBloqueio")?.classList.add("open");
    document.getElementById("bloqueioData")?.focus();
}
function fecharComposerBloqueio() { document.getElementById("composerBloqueio")?.classList.remove("open"); }
function abrirComposerParaDiaSelecionado() {
    const data = document.getElementById("bloqueioData")?.value;
    abrirComposerBloqueio();
    if (!data) document.getElementById("bloqueioData")?.focus();
}
function selecionarTipoBloqueio(botao) {
    tipoBloqueioSelecionado = botao.dataset.tipo || "Compromisso";
    document.querySelectorAll("#bloqueioTipoChips button").forEach(item => item.classList.toggle("active", item === botao));
    const motivo = document.getElementById("bloqueioMotivo");
    if (motivo && !motivo.value.trim() && tipoBloqueioSelecionado !== "Outro") motivo.value = tipoBloqueioSelecionado;
}
function irParaHojeBloqueio() {
    mesBloqueioReferencia = new Date();
    const hoje = hojeISO();
    const input = document.getElementById("bloqueioData");
    if (input) input.value = hoje;
    diasSelecionadosBloqueio = [hoje];
    atualizarTextoDiasSelecionados();
    renderizarCalendarioBloqueios();
    renderizarDetalheDiaAgenda(hoje);
}

function atualizarModoBloqueio() {
    const modo = document.getElementById("bloqueioModo")?.value || "unico";
    document.getElementById("bloqueioDataFinalLabel")?.classList.toggle("is-hidden", modo !== "periodo");
    document.getElementById("bloqueioRecorrenciaFimLabel")?.classList.toggle("is-hidden", modo !== "semanal");
}

function enumerarDatasEntre(inicioISO, fimISO) {
    if (!inicioISO || !fimISO || fimISO < inicioISO) return [];
    const datas = [];
    const atual = new Date(inicioISO + "T12:00:00");
    const fim = new Date(fimISO + "T12:00:00");
    while (atual <= fim && datas.length < 370) {
        datas.push(dataISOAnoMesDia(atual.getFullYear(), atual.getMonth(), atual.getDate()));
        atual.setDate(atual.getDate() + 1);
    }
    return datas;
}

function obterDatasDoComposerBloqueio() {
    const modo = document.getElementById("bloqueioModo")?.value || "unico";
    const dataInicial = document.getElementById("bloqueioData")?.value || "";

    if (modo === "periodo") {
        const dataFinal = document.getElementById("bloqueioDataFinal")?.value || "";
        return enumerarDatasEntre(dataInicial, dataFinal);
    }

    if (modo === "semanal") {
        const repeticaoFim = document.getElementById("bloqueioRecorrenciaFim")?.value || "";
        if (!dataInicial || !repeticaoFim || repeticaoFim < dataInicial) return [];
        const datas = [];
        const cursor = new Date(dataInicial + "T12:00:00");
        const fim = new Date(repeticaoFim + "T12:00:00");
        while (cursor <= fim && datas.length < 60) {
            datas.push(dataISOAnoMesDia(cursor.getFullYear(), cursor.getMonth(), cursor.getDate()));
            cursor.setDate(cursor.getDate() + 7);
        }
        return datas;
    }

    return diasSelecionadosBloqueio.length > 0
        ? [...new Set(diasSelecionadosBloqueio)]
        : [dataInicial].filter(Boolean);
}

async function salvarBloqueioAgenda() {
    const datas = obterDatasDoComposerBloqueio();
    const inicio = document.getElementById("bloqueioInicio").value;
    const fim = document.getElementById("bloqueioFim").value;
    const motivo = document.getElementById("bloqueioMotivo").value.trim() || "Ausência Temporária";

    if (datas.length === 0 || !inicio || !fim) {
        await mostrarAvisoAdmin({
            titulo: "Campos obrigatórios",
            mensagem: "Selecione pelo menos um dia, o horário inicial e o horário final do bloqueio.",
            icone: "⚠️"
        });
        return;
    }

    await criarBloqueiosAgenda(datas, inicio, fim, motivo);
}

async function bloquearDiasSelecionadosDiaTodo() {
    const datas = obterDatasDoComposerBloqueio();
    const motivo = document.getElementById("bloqueioMotivo").value.trim() || "Ausência Temporária";

    if (datas.length === 0) {
        await mostrarAvisoAdmin({
            titulo: "Nenhum dia selecionado",
            mensagem: "Selecione um ou mais dias no calendário antes de bloquear o dia todo.",
            icone: "⚠️"
        });
        return;
    }

    await criarBloqueiosAgenda(datas, "09:00", "17:00", motivo, true);
}

async function criarBloqueiosAgenda(datas, inicio, fim, motivo, diaTodo = false) {
    const duracao = horarioParaMinutos(fim) - horarioParaMinutos(inicio);

    if (duracao <= 0) {
        await mostrarAvisoAdmin({
            titulo: "Horário inválido",
            mensagem: "O horário final precisa ser maior que o horário inicial.",
            icone: "⚠️"
        });
        return;
    }

    const atuais = await consultarDiasAgendaAdminV919(datas);
    const conflitos = [];

    datas.forEach(data => {
        if (existeConflitoHorario(data, inicio, duracao, null, atuais.agendamentos)) {
            conflitos.push(formatarDataCurta(data));
        }
    });

    if (conflitos.length > 0) {
        await mostrarAvisoAdmin({
            titulo: "Bloqueio não permitido",
            mensagem: `Existem agendamentos avulsos ou pacotes nos seguintes dias/horários: ${conflitos.join(", ")}. Cancele ou remaneje antes de bloquear.`,
            icone: "⚠️"
        });
        return;
    }

    const duplicados = [];

    datas.forEach(data => {
        if (existeBloqueioHorario(data, inicio, duracao, null, atuais.bloqueios)) {
            duplicados.push(formatarDataCurta(data));
        }
    });

    if (duplicados.length > 0) {
        await mostrarAvisoAdmin({
            titulo: "Bloqueio duplicado",
            mensagem: `Já existe ausência temporária cadastrada nesse período para: ${duplicados.join(", ")}.`,
            icone: "⚠️"
        });
        return;
    }

    const batch = db.batch();

    datas.forEach(data => {
        const ref = db.collection("bloqueiosAgenda").doc();

        batch.set(ref, {
            data,
            inicio,
            fim,
            motivo,
            diaTodo,
            status: "Ativo",
            criadoEm: firebase.firestore.FieldValue.serverTimestamp()
        });
    });

    await batch.commit();

    document.getElementById("bloqueioMotivo").value = "";
    const dataFinal = document.getElementById("bloqueioDataFinal");
    const recorrenciaFim = document.getElementById("bloqueioRecorrenciaFim");
    if (dataFinal) dataFinal.value = "";
    if (recorrenciaFim) recorrenciaFim.value = "";
    limparSelecaoDiasBloqueio();

    await carregarBloqueiosAgenda();

    renderizarAgenda();
    renderizarBloqueiosAgenda();
    renderizarCalendarioBloqueios();
    preencherHorariosPacote();
    fecharComposerBloqueio();

    await mostrarAvisoAdmin({
        titulo: "Agenda bloqueada",
        mensagem: datas.length === 1
            ? "O período foi bloqueado com sucesso."
            : `${datas.length} dias/períodos foram bloqueados com sucesso.`,
        icone: "✅"
    });
}

function renderizarBloqueiosAgenda() {
    const lista = document.getElementById("listaBloqueiosAgenda");
    if (!lista) return;
    const proximos = bloqueiosAgenda
        .filter(item => item.status === "Ativo" && item.data >= hojeISO())
        .sort((a,b) => `${a.data}${a.inicio}`.localeCompare(`${b.data}${b.inicio}`))
        .slice(0, 8);
    if (!proximos.length) {
        lista.innerHTML = '<div class="schedule-empty-upcoming">Nenhum bloqueio futuro. A agenda está totalmente disponível.</div>';
        return;
    }
    lista.innerHTML = proximos.map(item => {
        const data = new Date(item.data + "T00:00:00");
        return `<article class="schedule-upcoming-item">
            <div class="schedule-upcoming-date"><strong>${String(data.getDate()).padStart(2,"0")}</strong><span>${data.toLocaleDateString("pt-BR", { month: "short" }).replace(".","")}</span></div>
            <div><strong>${item.motivo || "Bloqueio"}</strong><span>${data.toLocaleDateString("pt-BR", { weekday: "long" })} · ${item.inicio}–${item.fim}</span></div>
            <button type="button" class="secondary-button" onclick="excluirBloqueioAgenda('${item.id}')">Desbloquear</button>
        </article>`;
    }).join("");
}


async function desbloquearDiasSelecionados() {
    const dataCampo = document.getElementById("bloqueioData")?.value;
    const datas = diasSelecionadosBloqueio.length > 0 ? [...diasSelecionadosBloqueio] : [dataCampo].filter(Boolean);

    if (datas.length === 0) {
        await mostrarAvisoAdmin({
            titulo: "Nenhum dia selecionado",
            mensagem: "Selecione um ou mais dias no calendário para desbloquear.",
            icone: "⚠️"
        });
        return;
    }

    const bloqueiosParaExcluir = bloqueiosAgenda.filter(bloqueio =>
        bloqueio.status === "Ativo" &&
        datas.includes(bloqueio.data)
    );

    if (bloqueiosParaExcluir.length === 0) {
        await mostrarAvisoAdmin({
            titulo: "Nenhum bloqueio encontrado",
            mensagem: "Os dias selecionados não possuem bloqueios ativos.",
            icone: "ℹ️"
        });
        return;
    }

    const confirmar = await mostrarConfirmacaoAdmin({
        titulo: "Desbloquear agenda",
        mensagem: `Deseja remover ${bloqueiosParaExcluir.length} bloqueio(s) dos dia(s) selecionado(s)?`,
        icone: "🔓",
        textoConfirmar: "Desbloquear",
        textoCancelar: "Voltar"
    });

    if (!confirmar) return;

    const batch = db.batch();

    bloqueiosParaExcluir.forEach(bloqueio => {
        const ref = db.collection("bloqueiosAgenda").doc(bloqueio.id);
        batch.delete(ref);
    });

    await batch.commit();

    limparSelecaoDiasBloqueio();
    await carregarBloqueiosAgenda();

    renderizarAgenda();
    renderizarCalendarioBloqueios();
    preencherHorariosPacote();

    await mostrarAvisoAdmin({
        titulo: "Agenda desbloqueada",
        mensagem: "Os bloqueios dos dias selecionados foram removidos com sucesso.",
        icone: "✅"
    });
}


async function excluirBloqueioAgenda(id) {
    const confirmar = await mostrarConfirmacaoAdmin({
        titulo: "Desbloquear horário",
        mensagem: "Deseja remover este bloqueio e liberar novamente esse período para agendamentos?",
        icone: "🔓",
        textoConfirmar: "Desbloquear",
        textoCancelar: "Voltar"
    });

    if (!confirmar) return;

    await db.collection("bloqueiosAgenda").doc(id).delete();
    await carregarBloqueiosAgenda();

    renderizarAgenda();
    renderizarBloqueiosAgenda();
    renderizarCalendarioBloqueios();
    preencherHorariosPacote();
    fecharComposerBloqueio();
}


function mostrarAvisoAdmin({ titulo, mensagem, icone = "ℹ️", textoConfirmar = "OK" }) {
    return new Promise(resolve => {
        const modal = document.getElementById("modalConfirmacaoAdmin");
        const tituloEl = document.getElementById("modalConfirmacaoTitulo");
        const mensagemEl = document.getElementById("modalConfirmacaoMensagem");
        const iconeEl = document.getElementById("modalConfirmacaoIcone");
        const btnConfirmar = document.getElementById("btnConfirmarModalAdmin");
        const btnCancelar = document.getElementById("btnCancelarModalAdmin");

        tituloEl.textContent = titulo;
        mensagemEl.textContent = mensagem;
        iconeEl.textContent = icone;
        btnConfirmar.textContent = textoConfirmar;

        btnCancelar.style.display = "none";
        modal.classList.add("ativo");

        const fechar = () => {
            modal.classList.remove("ativo");
            btnCancelar.style.display = "";
            btnConfirmar.onclick = null;
            resolve(true);
        };

        btnConfirmar.onclick = fechar;
    });
}

function configurarMascaraTelefonePacote() {
    const input = document.getElementById("pacoteTelefone");
    if (!input || input.dataset.mascaraConfigurada === "true") return;

    input.addEventListener("input", () => {
        input.value = formatarTelefonePacote(input.value);
        atualizarClientePacotePorTelefone();
    });

    input.addEventListener("blur", atualizarClientePacotePorTelefone);
    input.dataset.mascaraConfigurada = "true";
}

function obterClientesPacotePorTelefone(telefone) {
    const telefoneNormalizado = normalizarTelefoneCliente(telefone);
    if (telefoneNormalizado.length < 10) return [];

    return clientesAdmin.filter(item =>
        item?.telefone && telefonesEquivalentesCliente(item.telefone, telefoneNormalizado)
    );
}

function obterPetsUnicosClientePacote(clientes) {
    const mapa = new Map();

    clientes.forEach(item => {
        const nomePet = String(item?.pet || "").trim();
        if (!nomePet) return;

        const chave = normalizarTextoCliente(nomePet);
        if (!mapa.has(chave)) mapa.set(chave, nomePet);
    });

    return Array.from(mapa.values()).sort((a, b) => a.localeCompare(b, "pt-BR"));
}

function definirCampoPetPacote(pets = []) {
    const inputPet = document.getElementById("pacoteNomePet");
    const selectPet = document.getElementById("pacotePetSelect");
    if (!inputPet || !selectPet) return;

    if (pets.length > 1) {
        inputPet.style.display = "none";
        inputPet.value = "";
        selectPet.style.display = "block";
        selectPet.innerHTML = [
            '<option value="">Selecione o pet</option>',
            ...pets.map(pet => `<option value="${escaparHTMLCRM(pet)}">${escaparHTMLCRM(pet)}</option>`)
        ].join("");
        return;
    }

    selectPet.style.display = "none";
    selectPet.innerHTML = '<option value="">Selecione o pet</option>';
    inputPet.style.display = "block";
    inputPet.value = pets[0] || "";
}

function atualizarClientePacotePorTelefone() {
    const inputTelefone = document.getElementById("pacoteTelefone");
    const inputNome = document.getElementById("pacoteNomeCliente");
    if (!inputTelefone || !inputNome) return;

    const telefoneNormalizado = normalizarTelefoneCliente(inputTelefone.value);
    if (telefoneNormalizado.length < 10) {
        if (pacoteClienteAutoPreenchido) {
            inputNome.value = "";
            definirCampoPetPacote([]);
        }
        pacoteClienteAutoPreenchido = false;
        return;
    }

    const encontrados = obterClientesPacotePorTelefone(inputTelefone.value);

    if (encontrados.length === 0) {
        if (pacoteClienteAutoPreenchido) {
            inputNome.value = "";
            definirCampoPetPacote([]);
        }
        pacoteClienteAutoPreenchido = false;
        return;
    }

    const nomeCliente = encontrados.find(item => String(item?.cliente || "").trim())?.cliente || "";
    const pets = obterPetsUnicosClientePacote(encontrados);

    inputNome.value = nomeCliente;
    definirCampoPetPacote(pets);
    atualizarPortePacoteV9();
    pacoteClienteAutoPreenchido = true;
}

function obterNomePetPacoteSelecionado() {
    const selectPet = document.getElementById("pacotePetSelect");
    if (selectPet && selectPet.style.display !== "none") return selectPet.value.trim();
    return document.getElementById("pacoteNomePet")?.value.trim() || "";
}

function formatarTelefonePacote(valor) {
    const numeros = valor.replace(/\D/g, "").slice(0, 11);
    if (numeros.length <= 2) return numeros;
    if (numeros.length <= 6) return `(${numeros.slice(0, 2)}) ${numeros.slice(2)}`;
    if (numeros.length <= 10) return `(${numeros.slice(0, 2)}) ${numeros.slice(2, 6)}-${numeros.slice(6)}`;
    return `(${numeros.slice(0, 2)}) ${numeros.slice(2, 7)}-${numeros.slice(7)}`;
}

function gerarProtocoloPacote() {
    return `PACK-${Math.floor(10000 + Math.random() * 90000)}`;
}

function calcularDatasPacote(tipo, primeiroBanho) {
    if (!tipo || !primeiroBanho) return [];

    const quantidade = tipo === "Mensal" ? 4 : 2;
    const intervaloDias = tipo === "Mensal" ? 7 : 14;
    const datas = [];

    for (let i = 0; i < quantidade; i++) {
        datas.push(adicionarDias(primeiroBanho, i * intervaloDias));
    }

    return datas;
}

function atualizarPreviaPacote() {
    const tipo = document.getElementById("pacoteTipo")?.value || "Mensal";
    const primeiroBanho = document.getElementById("pacotePrimeiroBanho")?.value || "";
    const horario = document.getElementById("pacoteHorario")?.value || "";
    const dataFimInput = document.getElementById("pacoteDataFim");
    const previa = document.getElementById("pacotePreviaDatas");
    const selectHorarioPacote = document.getElementById("pacoteHorario");

    if (primeiroBanho && selectHorarioPacote && Array.from(selectHorarioPacote.options).some(option => option.textContent.includes("Selecione o primeiro banho"))) {
        preencherHorariosPacote();
    }

    if (!previa || !dataFimInput) return;

    const datas = calcularDatasPacote(tipo, primeiroBanho);

    if (datas.length === 0) {
        dataFimInput.value = "";
        previa.textContent = "Preencha o tipo, data do primeiro banho e horário.";
        return;
    }

    dataFimInput.value = formatarDataCurta(datas[datas.length - 1]);

    previa.innerHTML = datas.map((data, index) => {
        return `<span>${index + 1}º banho: ${formatarDataCurta(data)} ${horario ? "às " + horario : ""}</span>`;
    }).join("");
}

function existeConflitoPacote(datas, horario, reservas = agendamentos, bloqueios = bloqueiosAgenda) {
    return datas
        .map(data => {
            const agendamento = reservas.find(item => {
                if (item.data !== data) return false;
                return horariosSobrepostos(horario, 30, item.horario, 30);
            });

            if (agendamento) return { data, horario, agendamento };

            const bloqueio = bloqueios.find(item => {
                if (item.status !== "Ativo") return false;
                if (item.data !== data) return false;
                const duracaoBloqueio = horarioParaMinutos(item.fim) - horarioParaMinutos(item.inicio);
                return horariosSobrepostos(horario, 60, item.inicio, duracaoBloqueio);
            });

            return bloqueio ? { data, horario, bloqueio } : null;
        })
        .filter(Boolean);
}

async function salvarPacote() {
    const nomeCliente = document.getElementById("pacoteNomeCliente").value.trim();
    const telefone = document.getElementById("pacoteTelefone").value.trim();
    const nomePet = obterNomePetPacoteSelecionado();
    const tipo = document.getElementById("pacoteTipo").value;
    const dataInicio = document.getElementById("pacoteDataInicio").value;
    const primeiroBanho = document.getElementById("pacotePrimeiroBanho").value;
    const horario = document.getElementById("pacoteHorario").value;
    atualizarPrecoPacoteV9();
    const portePacote = document.getElementById("pacotePorte").value;
    const valorPacote = Number(document.getElementById("pacoteValor").value || 0);

    if (!nomeCliente || !telefone || !nomePet || !tipo || !dataInicio || !primeiroBanho || !horario || !valorPacote) {
        await mostrarAvisoAdmin({
            titulo: "Campos obrigatórios",
            mensagem: "Preencha todos os campos do pacote antes de cadastrar.",
            icone: "⚠️"
        });
        return;
    }

    const datas = calcularDatasPacote(tipo, primeiroBanho);
    const atuais = await consultarDiasAgendaAdminV919(datas);
    const conflitos = existeConflitoPacote(datas, horario, atuais.agendamentos, atuais.bloqueios);

    if (conflitos.length > 0) {
        const mensagem = conflitos.map(item => `${formatarDataCurta(item.data)} às ${item.horario}`).join(", ");
        await mostrarAvisoAdmin({
            titulo: "Horário indisponível",
            mensagem: `Não foi possível cadastrar o pacote. Já existe agendamento nos horários: ${mensagem}`,
            icone: "⚠️"
        });
        preencherHorariosPacote();
        return;
    }

    const protocolo = gerarProtocoloPacote();
    const valorPorVisita = valorPacote / datas.length;

    const visitas = datas.map((data, index) => ({
        numero: index + 1,
        data,
        horario,
        status: "Pendente",
        agendamentoId: null
    }));

    const pacoteRef = await db.collection("pacotes").add({
        protocolo,
        nomeCliente,
        telefone,
        nomePet,
        tipo,
        valorPacote,
        porte: portePacote,
        versaoPreco: "9.0.0",
        dataInicio,
        primeiroBanho,
        dataFim: datas[datas.length - 1],
        horario,
        quantidadeTotal: visitas.length,
        quantidadeRealizada: 0,
        quantidadePendente: visitas.length,
        status: "Ativo",
        renovacaoEnviada: false,
        visitas,
        criadoEm: firebase.firestore.FieldValue.serverTimestamp()
    });

    const visitasAtualizadas = [];

    for (const visita of visitas) {
        const agendamentoRef = await db.collection("agendamentos").add({
            protocolo: `${protocolo}-${visita.numero}`,
            cliente: nomeCliente,
            telefone,
            pet: nomePet,
            especie: "Cão",
            sexo: "",
            raca: "",
            porte: portePacote,
            observacaoPet: `Banho ${visita.numero}/${visitas.length} do pacote ${protocolo}`,
            data: visita.data,
            dataFormatada: formatarDataCurta(visita.data),
            horario: visita.horario,
            duracaoMinutos: 30,
            servicos: [{ nome: `Pacote ${tipo}`, valor: valorPorVisita }],
            valorTotal: valorPorVisita,
            status: "Pacote",
            origem: "pacote",
            pacoteId: pacoteRef.id,
            visitaNumero: visita.numero,
            criadoEm: firebase.firestore.FieldValue.serverTimestamp()
        });

        visitasAtualizadas.push({
            ...visita,
            agendamentoId: agendamentoRef.id
        });
    }

    await pacoteRef.update({ visitas: visitasAtualizadas });

    document.getElementById("pacoteNomeCliente").value = "";
    document.getElementById("pacoteTelefone").value = "";
    definirCampoPetPacote([]);
    pacoteClienteAutoPreenchido = false;
    document.getElementById("pacoteTipo").value = "Mensal";
    document.getElementById("pacoteDataInicio").value = "";
    document.getElementById("pacotePrimeiroBanho").value = "";
    document.getElementById("pacoteHorario").value = "";
    document.getElementById("pacoteDataFim").value = "";
    document.getElementById("pacoteValor").value = "";

    await carregarAgendamentos();
    await carregarPacotesAdmin();

    renderizarAgenda();
    renderizarPacotes();
    atualizarFaturamento();
    atualizarPreviaPacote();

    await mostrarAvisoAdmin({
        titulo: "Pacote cadastrado",
        mensagem: "Pacote cadastrado com sucesso.",
        icone: "✅"
    });
}

function dataPacoteLocal(valor) {
    if (!valor) return null;
    const partes = String(valor).split("-").map(Number);
    if (partes.length !== 3 || partes.some(Number.isNaN)) return null;
    return new Date(partes[0], partes[1] - 1, partes[2], 12, 0, 0, 0);
}

function hojePacoteLocal() {
    const agora = new Date();
    return new Date(agora.getFullYear(), agora.getMonth(), agora.getDate(), 12, 0, 0, 0);
}

function diferencaDiasPacote(dataValor) {
    const data = dataPacoteLocal(dataValor);
    if (!data) return null;
    return Math.ceil((data - hojePacoteLocal()) / 86400000);
}

function obterVisitasPacote(pacote) {
    return Array.isArray(pacote?.visitas) ? pacote.visitas : [];
}

function obterProximaVisitaPacote(pacote) {
    return obterVisitasPacote(pacote)
        .filter(visita => visita.status !== "Realizado")
        .sort((a, b) => String(a.data || "").localeCompare(String(b.data || "")))[0] || null;
}

function pacoteTemAtraso(pacote) {
    return obterVisitasPacote(pacote).some(visita => visita.status !== "Realizado" && diferencaDiasPacote(visita.data) < 0);
}

function pacotePrecisaRenovar(pacote) {
    if (pacote.status !== "Ativo") return false;
    const dias = diferencaDiasPacote(pacote.dataFim);
    return dias !== null && dias <= 7;
}

function pacoteTemProximoBanho(pacote) {
    const proxima = obterProximaVisitaPacote(pacote);
    const dias = diferencaDiasPacote(proxima?.data);
    return dias !== null && dias >= 0 && dias <= 7;
}

function aplicarFiltroRapidoPacote(filtro, botao) {
    filtroRapidoPacoteAtual = filtro || "todos";
    document.querySelectorAll("[data-pacote-filter]").forEach(item => {
        item.classList.toggle("active", item.dataset.pacoteFilter === filtroRapidoPacoteAtual);
    });
    if (botao) botao.classList.add("active");
    renderizarPacotes();
}

function obterPacotesFiltrados() {
    const busca = (document.getElementById("filtroPacoteCliente")?.value || "").trim().toLowerCase();
    const status = document.getElementById("filtroPacoteStatus")?.value || "";

    return pacotesAdmin.filter(pacote => {
        const buscaOk = !busca ||
            (pacote.nomeCliente || "").toLowerCase().includes(busca) ||
            (pacote.nomePet || "").toLowerCase().includes(busca) ||
            (pacote.telefone || "").toLowerCase().includes(busca) ||
            (pacote.protocolo || "").toLowerCase().includes(busca);

        const statusOk = !status || pacote.status === status;
        let rapidoOk = true;

        if (filtroRapidoPacoteAtual === "ativos") rapidoOk = pacote.status === "Ativo";
        if (filtroRapidoPacoteAtual === "proximos") rapidoOk = pacoteTemProximoBanho(pacote);
        if (filtroRapidoPacoteAtual === "atrasados") rapidoOk = pacoteTemAtraso(pacote);
        if (filtroRapidoPacoteAtual === "renovar") rapidoOk = pacotePrecisaRenovar(pacote);
        if (filtroRapidoPacoteAtual === "concluidos") rapidoOk = pacote.status === "Concluído";

        return buscaOk && statusOk && rapidoOk;
    });
}

function atualizarCockpitPacotes() {
    const ativos = pacotesAdmin.filter(pacote => pacote.status === "Ativo");
    const pendentes = ativos.reduce((total, pacote) => total + obterVisitasPacote(pacote).filter(v => v.status !== "Realizado").length, 0);
    const receita = ativos.reduce((total, pacote) => total + Number(pacote.valorPacote || 0), 0);
    const renovar = ativos.filter(pacotePrecisaRenovar);
    const atrasados = ativos.filter(pacoteTemAtraso);

    definirTexto("pacoteKpiAtivos", ativos.length);
    definirTexto("pacoteKpiPendentes", pendentes);
    definirTexto("pacoteKpiReceita", formatarMoeda(receita));
    definirTexto("pacoteKpiRenovar", renovar.length);
    definirTexto("pacoteKpiAtrasados", atrasados.length);

    const titulo = document.getElementById("pacoteRadarTitulo");
    const texto = document.getElementById("pacoteRadarTexto");
    const radar = document.getElementById("pacoteRadarRenovacao");
    if (!titulo || !texto || !radar) return;

    radar.classList.remove("atencao", "urgente");
    if (atrasados.length) {
        radar.classList.add("urgente");
        titulo.textContent = `${atrasados.length} pacote${atrasados.length > 1 ? "s" : ""} com banho atrasado`;
        texto.textContent = "Revise as datas pendentes e entre em contato com os clientes.";
    } else if (renovar.length) {
        radar.classList.add("atencao");
        titulo.textContent = `${renovar.length} renovação${renovar.length > 1 ? "ões" : ""} nos próximos 7 dias`;
        texto.textContent = "A carteira possui oportunidades de renovação próximas.";
    } else {
        titulo.textContent = "Carteira em dia";
        texto.textContent = "Nenhum pacote exige contato imediato.";
    }
}


function gerarOptionsHorarioVisitaPacote(horarioAtual) {
    return obterOpcoesHorarioPacote()
        .map(horario => `<option value="${horario}" ${horario === horarioAtual ? "selected" : ""}>${horario}</option>`)
        .join("");
}


function renderizarPacotes() {
    const lista = document.getElementById("listaPacotesAdmin");
    if (!lista) return;

    atualizarCockpitPacotes();
    const pacotes = obterPacotesFiltrados();
    lista.innerHTML = "";

    if (pacotes.length === 0) {
        lista.innerHTML = `<div class="empty-state pacote-empty"><strong>Nenhum pacote encontrado.</strong><span>Ajuste os filtros ou cadastre um novo pacote.</span></div>`;
        return;
    }

    pacotes.forEach(pacote => {
        const visitas = obterVisitasPacote(pacote);
        const realizadas = visitas.filter(v => v.status === "Realizado").length;
        const pendentes = visitas.length - realizadas;
        const progresso = visitas.length ? Math.round((realizadas / visitas.length) * 100) : 0;
        const proximaVisita = obterProximaVisitaPacote(pacote);
        const diasProximo = diferencaDiasPacote(proximaVisita?.data);
        const diasFim = diferencaDiasPacote(pacote.dataFim);
        const atrasado = pacoteTemAtraso(pacote);
        const renovar = pacotePrecisaRenovar(pacote);
        const concluido = pacote.status === "Concluído" || pendentes === 0;
        const saudeClasse = atrasado ? "urgente" : renovar ? "atencao" : concluido ? "concluido" : "saudavel";
        const saudeTexto = atrasado ? "Atrasado" : renovar ? "Renovar" : concluido ? "Concluído" : "Em dia";
        const petIcone = "🐶";
        const proximoTexto = proximaVisita
            ? `${formatarDataCurta(proximaVisita.data)} às ${proximaVisita.horario || pacote.horario || ""}`
            : "Todos os banhos realizados";
        const prazoTexto = diasProximo === null
            ? "Sem próxima data"
            : diasProximo < 0
                ? `${Math.abs(diasProximo)} dia${Math.abs(diasProximo) !== 1 ? "s" : ""} atrasado`
                : diasProximo === 0
                    ? "Hoje"
                    : `Em ${diasProximo} dia${diasProximo !== 1 ? "s" : ""}`;

        const div = document.createElement("article");
        div.className = `pacote-card pacote-card-premium ${saudeClasse}`;
        div.dataset.pacoteId = pacote.id;

        div.innerHTML = `
            <div class="pacote-premium-header">
                <div class="pacote-identidade">
                    <span class="pacote-pet-avatar">${petIcone}</span>
                    <div>
                        <div class="pacote-title-line">
                            <strong>${pacote.nomePet || "Pet"}</strong>
                            <span class="pacote-health ${saudeClasse}">${saudeTexto}</span>
                        </div>
                        <span>${pacote.nomeCliente || "Cliente"} · ${pacote.telefone || "Sem telefone"}</span>
                        <small>${pacote.protocolo || ""} · Pacote ${pacote.tipo || ""}</small>
                    </div>
                </div>
                <div class="pacote-value-block">
                    <span>Valor do pacote</span>
                    <strong>${formatarMoeda(pacote.valorPacote || 0)}</strong>
                </div>
            </div>

            <div class="pacote-progress-area">
                <div class="pacote-progress-copy">
                    <div><strong>${realizadas} de ${visitas.length}</strong><span> banhos realizados</span></div>
                    <strong>${progresso}%</strong>
                </div>
                <div class="pacote-progress-track"><span style="width:${progresso}%"></span></div>
            </div>

            <div class="pacote-operational-grid">
                <div class="pacote-next-card ${atrasado ? "late" : ""}">
                    <span>Próximo banho</span>
                    <strong>${proximoTexto}</strong>
                    <small>${prazoTexto}</small>
                </div>
                <div><span>Início</span><strong>${formatarDataCurta(pacote.dataInicio)}</strong></div>
                <div><span>Fim do ciclo</span><strong>${formatarDataCurta(pacote.dataFim)}</strong><small>${diasFim !== null && diasFim >= 0 ? `faltam ${diasFim} dia${diasFim !== 1 ? "s" : ""}` : diasFim < 0 ? "ciclo encerrado" : ""}</small></div>
                <div><span>Pendentes</span><strong>${pendentes}</strong></div>
            </div>

            <div class="pacote-timeline" aria-label="Linha do tempo dos banhos">
                ${visitas.map(visita => {
                    const realizado = visita.status === "Realizado";
                    const vencido = !realizado && diferencaDiasPacote(visita.data) < 0;
                    return `<div class="pacote-timeline-item ${realizado ? "done" : vencido ? "late" : "pending"}">
                        <span class="pacote-timeline-dot">${realizado ? "✓" : visita.numero}</span>
                        <div><strong>${visita.numero}º banho</strong><small>${formatarDataCurta(visita.data)} · ${visita.horario || ""}</small></div>
                    </div>`;
                }).join("")}
            </div>

            <details class="pacote-manage-details">
                <summary><span>Gerenciar pacote e datas</span><span>⌄</span></summary>
                <div class="pacote-edit-grid pacote-edit-grid-v2 pacote-edit-premium">
                    <label><span>Cliente</span><input type="text" id="pacote-nome-${pacote.id}" value="${pacote.nomeCliente || ""}"></label>
                    <label><span>Telefone</span><input type="text" id="pacote-telefone-${pacote.id}" value="${pacote.telefone || ""}"></label>
                    <label><span>Pet</span><input type="text" id="pacote-pet-${pacote.id}" value="${pacote.nomePet || ""}"></label>
                    <label><span>Valor</span><input type="number" id="pacote-valor-${pacote.id}" value="${pacote.valorPacote || 0}" step="0.01"></label>
                    <label><span>Status</span><select id="pacote-status-${pacote.id}"><option value="Ativo" ${pacote.status === "Ativo" ? "selected" : ""}>Ativo</option><option value="Inativo" ${pacote.status === "Inativo" ? "selected" : ""}>Inativo</option><option value="Concluído" ${pacote.status === "Concluído" ? "selected" : ""} disabled>Concluído automaticamente</option></select></label>
                </div>

                <div class="pacote-visitas pacote-visitas-premium">
                    ${visitas.map(visita => `
                        <div class="pacote-visita ${visita.status === "Realizado" ? "realizada" : ""}">
                            <div class="pacote-visita-main">
                                <span class="pacote-visit-number">${visita.status === "Realizado" ? "✓" : visita.numero}</span>
                                <div><strong>${visita.numero}º banho</strong><small>${visita.status === "Realizado" ? "Realizado" : "Pendente"}</small></div>
                                <div class="pacote-visita-edicao">
                                    <label><span>Data</span><input type="date" id="visita-data-${pacote.id}-${visita.numero}" value="${visita.data || ""}"></label>
                                    <label><span>Horário</span><select id="visita-horario-${pacote.id}-${visita.numero}">${gerarOptionsHorarioVisitaPacote(visita.horario)}</select></label>
                                </div>
                            </div>
                            <div class="pacote-visita-actions">
                                <button onclick="atualizarVisitaPacote('${pacote.id}', ${visita.numero})">Salvar data</button>
                                <button class="${visita.status === "Realizado" ? "secondary-button" : ""}" onclick="alternarStatusVisitaPacote('${pacote.id}', ${visita.numero})">${visita.status === "Realizado" ? "Voltar para pendente" : "Marcar realizado"}</button>
                            </div>
                        </div>`).join("")}
                </div>

                <div class="pacote-actions pacote-actions-premium">
                    <button onclick="atualizarPacote('${pacote.id}')">Salvar alterações</button>
                    <button class="secondary-button" onclick="excluirPacote('${pacote.id}')">Excluir pacote</button>
                </div>
            </details>

            <div class="pacote-renewal-bar ${renovar || concluido ? "show" : ""}">
                <div><span>${concluido ? "Ciclo concluído" : renovar ? "Renovação próxima" : "Acompanhamento"}</span><strong>${concluido ? "Pronto para oferecer um novo pacote" : renovar ? `O ciclo termina ${diasFim === 0 ? "hoje" : diasFim < 0 ? "já terminou" : `em ${diasFim} dia${diasFim !== 1 ? "s" : ""}`}` : "Pacote em andamento"}</strong></div>
                <button class="whatsapp-renovacao ${pacote.renovacaoEnviada ? "renovacao-enviada" : ""}" onclick="enviarRenovacaoPacote('${pacote.id}')"><i class="fa-brands fa-whatsapp whatsapp-mini-icon"></i>${pacote.renovacaoEnviada ? "Renovação enviada" : "Enviar renovação"}</button>
            </div>
        `;
        lista.appendChild(div);
    });
}

async function atualizarPacote(id) {
    const pacoteAtual = pacotesAdmin.find(item => item.id === id);

    const nomeCliente = document.getElementById(`pacote-nome-${id}`).value.trim();
    const telefone = document.getElementById(`pacote-telefone-${id}`).value.trim();
    const nomePet = document.getElementById(`pacote-pet-${id}`).value.trim();
    const valorPacote = Number(document.getElementById(`pacote-valor-${id}`).value || 0);
    const statusSelecionado = document.getElementById(`pacote-status-${id}`).value;

    const status = pacoteAtual?.status === "Concluído" ? "Concluído" : statusSelecionado;

    await db.collection("pacotes").doc(id).update({
        nomeCliente,
        telefone,
        nomePet,
        valorPacote,
        status,
        atualizadoEm: firebase.firestore.FieldValue.serverTimestamp()
    });

    await carregarPacotesAdmin();
    renderizarPacotes();
    atualizarFaturamento();
}


async function atualizarVisitaPacote(pacoteId, visitaNumero) {
    const pacote = pacotesAdmin.find(item => item.id === pacoteId);
    if (!pacote) return;

    const visitas = Array.isArray(pacote.visitas) ? pacote.visitas : [];
    const visitaAtual = visitas.find(visita => Number(visita.numero) === Number(visitaNumero));

    if (!visitaAtual) return;

    const novaData = document.getElementById(`visita-data-${pacoteId}-${visitaNumero}`).value;
    const novoHorario = document.getElementById(`visita-horario-${pacoteId}-${visitaNumero}`).value;

    if (!novaData || !novoHorario) {
        await mostrarAvisoAdmin({
            titulo: "Campos obrigatórios",
            mensagem: "Informe a data e o horário deste banho do pacote.",
            icone: "⚠️"
        });
        return;
    }

    const agendamentoId = visitaAtual.agendamentoId || null;

    const atuais = await consultarDiasAgendaAdminV919([novaData]);
    if (existeConflitoHorario(novaData, novoHorario, 60, agendamentoId, atuais.agendamentos) || existeBloqueioHorario(novaData, novoHorario, 60, null, atuais.bloqueios)) {
        await mostrarAvisoAdmin({
            titulo: "Horário indisponível",
            mensagem: "Não foi possível alterar este banho. Já existe agendamento ou bloqueio nesse horário.",
            icone: "⚠️"
        });
        return;
    }

    const novasVisitas = visitas.map(visita => {
        if (Number(visita.numero) !== Number(visitaNumero)) return visita;

        return {
            ...visita,
            data: novaData,
            horario: novoHorario
        };
    });

    const visitasOrdenadas = [...novasVisitas].sort((a, b) => Number(a.numero) - Number(b.numero));
    const primeiraVisita = visitasOrdenadas[0];
    const ultimaVisita = visitasOrdenadas[visitasOrdenadas.length - 1];

    await db.collection("pacotes").doc(pacoteId).update({
        visitas: novasVisitas,
        primeiroBanho: primeiraVisita?.data || pacote.primeiroBanho,
        dataFim: ultimaVisita?.data || pacote.dataFim,
        horario: primeiraVisita?.horario || pacote.horario,
        atualizadoEm: firebase.firestore.FieldValue.serverTimestamp()
    });

    if (agendamentoId) {
        await db.collection("agendamentos").doc(agendamentoId).update({
            data: novaData,
            dataFormatada: formatarDataCurta(novaData),
            horario: novoHorario,
            atualizadoEm: firebase.firestore.FieldValue.serverTimestamp()
        });
    }

    await carregarAgendamentos();
    await carregarPacotesAdmin();

    renderizarAgenda();
    renderizarPacotes();
    atualizarFaturamento();
    preencherHorariosPacote();

    await mostrarAvisoAdmin({
        titulo: "Banho atualizado",
        mensagem: "A data e o horário deste banho foram atualizados na agenda.",
        icone: "✅"
    });
}


async function alternarStatusVisitaPacote(pacoteId, visitaNumero) {
    const pacote = pacotesAdmin.find(item => item.id === pacoteId);
    if (!pacote) return;

    const visitas = Array.isArray(pacote.visitas) ? pacote.visitas : [];
    const visitaAtual = visitas.find(visita => Number(visita.numero) === Number(visitaNumero));
    if (!visitaAtual) return;

    const marcarRealizado = visitaAtual.status !== "Realizado";
    const novasVisitas = visitas.map(visita => {
        if (Number(visita.numero) !== Number(visitaNumero)) return visita;
        return { ...visita, status: marcarRealizado ? "Realizado" : "Pendente" };
    });

    const realizadas = novasVisitas.filter(v => v.status === "Realizado").length;
    const pendentes = novasVisitas.length - realizadas;
    const statusAutomatico = novasVisitas.length > 0 && realizadas === novasVisitas.length
        ? "Concluído"
        : "Ativo";

    const batch = db.batch();
    const pacoteRef = db.collection("pacotes").doc(pacoteId);
    batch.update(pacoteRef, {
        visitas: novasVisitas,
        quantidadeRealizada: realizadas,
        quantidadePendente: pendentes,
        status: statusAutomatico,
        concluidoEm: statusAutomatico === "Concluído" ? firebase.firestore.FieldValue.serverTimestamp() : null,
        atualizadoEm: firebase.firestore.FieldValue.serverTimestamp()
    });

    if (visitaAtual.agendamentoId) {
        const agendamentoRef = db.collection("agendamentos").doc(visitaAtual.agendamentoId);
        batch.update(agendamentoRef, {
            status: marcarRealizado ? "Concluído" : "Pacote",
            concluidoEm: marcarRealizado ? firebase.firestore.FieldValue.serverTimestamp() : null,
            atualizadoEm: firebase.firestore.FieldValue.serverTimestamp()
        });
    }

    await batch.commit();
    await carregarAgendamentos();
    await carregarPacotesAdmin();
    renderizarAgenda();
    renderizarPacotes();
    atualizarFaturamento();
}

async function enviarRenovacaoPacote(pacoteId) {
    const pacote = pacotesAdmin.find(item => item.id === pacoteId);
    if (!pacote) return;

    const numero = (pacote.telefone || "").replace(/\D/g, "");
    const mensagemTexto = `Olá, ${pacote.nomeCliente}, aqui é da Petlyne, tudo bem?\n\nInformamos que o seu pacote ${pacote.tipo} contratado em ${formatarDataCurta(pacote.dataInicio)}, finalizará em ${formatarDataCurta(pacote.dataFim)}.\n\nAproveite e renove o pacote para manter os cuidados do seu pet em dia!`;
    const mensagem = encodeURIComponent(mensagemTexto);

    await db.collection("pacotes").doc(pacoteId).update({
        renovacaoEnviada: true,
        renovacaoEnviadaEm: firebase.firestore.FieldValue.serverTimestamp()
    });

    await carregarPacotesAdmin();
    renderizarPacotes();

    window.open(`https://wa.me/55${numero}?text=${mensagem}`, "_blank");
}

async function excluirPacote(id) {
    const confirmar = await mostrarConfirmacaoAdmin({
        titulo: "Excluir pacote",
        mensagem: "Deseja excluir este pacote e liberar todos os horários vinculados a ele?",
        icone: "🗑️",
        textoConfirmar: "Excluir",
        textoCancelar: "Voltar"
    });

    if (!confirmar) return;

    const pacote = pacotesAdmin.find(item => item.id === id);
    const idsAgendamentos = new Set(
        (Array.isArray(pacote?.visitas) ? pacote.visitas : [])
            .map(visita => visita?.agendamentoId)
            .filter(Boolean)
    );

    // Busca também pelo pacoteId. Isso remove visitas órfãs mesmo quando o array
    // de visitas do pacote ficou desatualizado ou perdeu algum agendamentoId.
    const vinculadosSnap = await db.collection("agendamentos").where("pacoteId", "==", id).get();
    vinculadosSnap.forEach(doc => idsAgendamentos.add(doc.id));

    const refs = [...idsAgendamentos].map(agendamentoId => db.collection("agendamentos").doc(agendamentoId));
    refs.push(db.collection("pacotes").doc(id));

    // Firestore aceita no máximo 500 operações por batch.
    for (let i = 0; i < refs.length; i += 450) {
        const batch = db.batch();
        refs.slice(i, i + 450).forEach(ref => batch.delete(ref));
        await batch.commit();
    }

    await carregarAgendamentos();
    await carregarPacotesAdmin();

    renderizarAgenda();
    renderizarPacotes();
    atualizarFaturamento();
    preencherHorariosPacote();
}

function limparFiltrosPacotes() {
    filtroRapidoPacoteAtual = "todos";
    document.querySelectorAll("[data-pacote-filter]").forEach(item => item.classList.toggle("active", item.dataset.pacoteFilter === "todos"));
    document.getElementById("filtroPacoteCliente").value = "";
    document.getElementById("filtroPacoteStatus").value = "";
    renderizarPacotes();
}


function mostrarConfirmacaoAdmin({ titulo, mensagem, icone = "⚠️", textoConfirmar = "Confirmar", textoCancelar = "Cancelar" }) {
    return new Promise(resolve => {
        const modal = document.getElementById("modalConfirmacaoAdmin");
        const tituloEl = document.getElementById("modalConfirmacaoTitulo");
        const mensagemEl = document.getElementById("modalConfirmacaoMensagem");
        const iconeEl = document.getElementById("modalConfirmacaoIcone");
        const btnConfirmar = document.getElementById("btnConfirmarModalAdmin");
        const btnCancelar = document.getElementById("btnCancelarModalAdmin");

        tituloEl.textContent = titulo;
        mensagemEl.textContent = mensagem;
        iconeEl.textContent = icone;
        btnConfirmar.textContent = textoConfirmar;
        btnCancelar.textContent = textoCancelar;

        modal.classList.add("ativo");

        const fechar = resultado => {
            modal.classList.remove("ativo");
            btnConfirmar.onclick = null;
            btnCancelar.onclick = null;
            resolve(resultado);
        };

        btnConfirmar.onclick = () => fechar(true);
        btnCancelar.onclick = () => fechar(false);

        modal.onclick = event => {
            if (event.target === modal) fechar(false);
        };
    });
}



async function atualizarDuracaoAgendamento(id, novaDuracao) {
    const agendamento = agendamentos.find(item => item.id === id);
    if (!agendamento) return;

    const duracao = Number(novaDuracao || 60);

    if (existeConflitoHorario(agendamento.data, agendamento.horario, duracao, id) || existeBloqueioHorario(agendamento.data, agendamento.horario, duracao)) {
        await mostrarAvisoAdmin({
            titulo: "Conflito de agenda",
            mensagem: "Não foi possível estender este atendimento, pois o novo período conflita com outro agendamento.",
            icone: "⚠️"
        });
        renderizarAgenda();
        return;
    }

    await db.collection("agendamentos").doc(id).update({
        duracaoMinutos: duracao,
        atualizadoEm: firebase.firestore.FieldValue.serverTimestamp()
    });

    await carregarAgendamentos();
    renderizarAgenda();
    preencherHorariosPacote();
}


async function concluirAgendamento(id) {
    const confirmar = await mostrarConfirmacaoAdmin({
        titulo: "Concluir agendamento",
        mensagem: "Deseja marcar este agendamento como concluído? Ele passará a contar no faturamento.",
        icone: "✅",
        textoConfirmar: "Concluir",
        textoCancelar: "Voltar"
    });

    if (!confirmar) return;

    const agendamentoAtual = agendamentos.find(a => a.id === id);
    await db.collection("agendamentos").doc(id).update({
        status: "Concluído",
        concluidoEm: firebase.firestore.FieldValue.serverTimestamp(),
        ...(agendamentoAtual?.beneficioClube ? {"beneficioClube.status":"Resgatado"} : {})
    });

    // Se o atendimento pertence a um pacote, mantém o documento do pacote
    // sincronizado com o que acabou de ser concluído na Agenda.
    if (agendamentoAtual?.pacoteId) {
        const pacoteRef = db.collection("pacotes").doc(agendamentoAtual.pacoteId);
        const pacoteSnap = await pacoteRef.get();
        if (pacoteSnap.exists) {
            const pacoteDados = pacoteSnap.data() || {};
            const visitas = Array.isArray(pacoteDados.visitas) ? pacoteDados.visitas : [];
            const novasVisitas = visitas.map(visita =>
                (visita.agendamentoId === id || Number(visita.numero) === Number(agendamentoAtual.visitaNumero))
                    ? { ...visita, status: "Realizado", agendamentoId: visita.agendamentoId || id }
                    : visita
            );
            const realizadas = novasVisitas.filter(v => v.status === "Realizado").length;
            const pendentes = Math.max(0, novasVisitas.length - realizadas);
            const pacoteConcluido = novasVisitas.length > 0 && pendentes === 0;
            await pacoteRef.update({
                visitas: novasVisitas,
                quantidadeRealizada: realizadas,
                quantidadePendente: pendentes,
                status: pacoteConcluido ? "Concluído" : "Ativo",
                concluidoEm: pacoteConcluido ? firebase.firestore.FieldValue.serverTimestamp() : null,
                atualizadoEm: firebase.firestore.FieldValue.serverTimestamp()
            });
        }
    }

    if (agendamentoAtual?.beneficioClube) {
        const tel = normalizarTelefoneCliente(agendamentoAtual.telefone);
        const prefixo = agendamentoAtual.beneficioClube.tipo === "hidratacao" ? "hidratacao" : "banhoGratis";
        const resumoRef = db.collection("clubePetlyneResumo").doc(tel);
        await resumoRef.set({
            [`${prefixo}Status`]: "Resgatado",
            [`${prefixo}Protocolo`]: agendamentoAtual.protocolo || id,
            [`${prefixo}Pet`]: agendamentoAtual.beneficioClube.pet || agendamentoAtual.pet || "",
            atualizadoEm: firebase.firestore.FieldValue.serverTimestamp()
        }, {merge:true});

        const chave = clubeChaveCliente(agendamentoAtual.cliente || "Cliente", agendamentoAtual.telefone || "");
        await db.collection("clubePetlyneResgates").add({
            clienteChave: chave,
            cliente: agendamentoAtual.cliente || "",
            telefone: agendamentoAtual.telefone || "",
            pets: [agendamentoAtual.beneficioClube.pet || agendamentoAtual.pet || ""],
            tipoBeneficio: agendamentoAtual.beneficioClube.tipo,
            ciclo: Number(agendamentoAtual.beneficioClube.ciclo || 1),
            status: "Utilizado",
            protocolo: agendamentoAtual.protocolo || id,
            origem: "Agendamento Online",
            criadoEm: firebase.firestore.FieldValue.serverTimestamp()
        });
    }

    await carregarAgendamentos();
    if (agendamentoAtual?.beneficioClube) await atualizarResumoClubeAposMudanca(agendamentoAtual.telefone);
    renderizarAgenda();
    atualizarFaturamento();
}

async function cancelarAgendamento(id) {
    const confirmar = await mostrarConfirmacaoAdmin({
        titulo: "Cancelar agendamento",
        mensagem: "Deseja cancelar e excluir este agendamento? Esta ação não poderá ser desfeita.",
        icone: "🗑️",
        textoConfirmar: "Excluir",
        textoCancelar: "Voltar"
    });

    if (!confirmar) return;

    const agendamentoAtual = agendamentos.find(a => a.id === id);
    if (agendamentoAtual?.beneficioClube?.status === "Reservado" || agendamentoAtual?.beneficioClube) {
        const tel = normalizarTelefoneCliente(agendamentoAtual.telefone);
        const prefixo = agendamentoAtual.beneficioClube.tipo === "hidratacao" ? "hidratacao" : "banhoGratis";
        await db.collection("clubePetlyneResumo").doc(tel).set({
            [`${prefixo}Status`]: "Disponivel",
            [`${prefixo}Protocolo`]: "",
            [`${prefixo}Pet`]: "",
            atualizadoEm: firebase.firestore.FieldValue.serverTimestamp()
        }, {merge:true});
    }

    await db.collection("agendamentos").doc(id).delete();

    await carregarAgendamentos();
    renderizarAgenda();
    atualizarFaturamento();
}


let catalogoAbaAtual = "caes-banho";
let catalogoAlteracoes = new Map();

function normalizarCatalogo(valor) {
    return String(valor || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
}

function moedaCatalogo(valor) {
    return Number(valor || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function escaparCatalogo(valor) {
    return String(valor ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}

function dadosEfetivosCatalogo(servico) {
    return { ...servico, ...(catalogoAlteracoes.get(servico.id) || {}) };
}

function categoriaCatalogo(servicoOriginal) {
    const servico = dadosEfetivosCatalogo(servicoOriginal);
    const nome = normalizarCatalogo(servico.nome);
    const especie = normalizarCatalogo(servico.especie);
    const temVariacao = Boolean(servico.porte || servico.pelagem || servico.tipoTosa);

    if (especie === "gato") return "gatos";
    if (especie === "cao" && nome.includes("banho") && !nome.includes("seco") && (servico.pelagem || servico.porte)) return "caes-banho";
    if (especie === "cao" && nome.includes("tosa") && servico.tipoTosa) return "caes-tosa";
    if (!temVariacao || especie === "ambos" || nome.includes("avul") || nome.includes("hidrat") || nome.includes("parasita") || nome.includes("seco")) return "avulsos";
    return "todos";
}

function servicosDaAbaCatalogo(aba = catalogoAbaAtual) {
    const busca = normalizarCatalogo(document.getElementById("catalogoBusca")?.value);
    return servicosAdmin.filter(item => {
        const dados = dadosEfetivosCatalogo(item);
        const categoria = categoriaCatalogo(item);
        const bateAba = aba === "todos" || categoria === aba || (aba === "avulsos" && categoria === "todos");
        const texto = normalizarCatalogo([dados.nome, dados.especie, dados.porte, dados.pelagem, dados.tipoTosa].join(" "));
        return bateAba && (!busca || texto.includes(busca));
    });
}

function selecionarAbaCatalogo(aba) {
    catalogoAbaAtual = aba;
    document.querySelectorAll("[data-catalog-tab]").forEach(btn => btn.classList.toggle("active", btn.dataset.catalogTab === aba));
    renderizarServicosAdmin();
    atualizarPreviaReajusteCatalogo();
}

function registrarAlteracaoCatalogo(id, campo, valor, elemento) {
    const original = servicosAdmin.find(item => item.id === id);
    if (!original) return;

    const normalizado = campo === "preco" ? Number(valor || 0) : String(valor ?? "");
    const atual = { ...(catalogoAlteracoes.get(id) || {}) };
    const originalValor = campo === "preco" ? Number(original[campo] || 0) : String(original[campo] || "");

    if (normalizado === originalValor) delete atual[campo];
    else atual[campo] = normalizado;

    if (Object.keys(atual).length) catalogoAlteracoes.set(id, atual);
    else catalogoAlteracoes.delete(id);

    if (elemento) elemento.classList.toggle("catalog-field-changed", normalizado !== originalValor);
    atualizarEstadoAlteracoesCatalogo();
    atualizarKpisCatalogo();
}

function atualizarEstadoAlteracoesCatalogo() {
    const qtd = catalogoAlteracoes.size;
    const bar = document.getElementById("catalogoAlteracoesBar");
    const label = document.getElementById("catalogoAlteracoesQtd");
    const salvar = document.getElementById("btnSalvarCatalogo");
    const descartar = document.getElementById("btnDescartarCatalogo");
    if (bar) bar.hidden = qtd === 0;
    if (label) label.textContent = `${qtd} ${qtd === 1 ? "regra alterada" : "regras alteradas"}`;
    if (salvar) salvar.disabled = qtd === 0;
    if (descartar) descartar.disabled = qtd === 0;
}

function atualizarKpisCatalogo() {
    const container = document.getElementById("catalogoKpis");
    if (!container) return;
    const efetivos = servicosAdmin.map(dadosEfetivosCatalogo);
    const precos = efetivos.map(item => Number(item.preco || 0)).filter(v => v > 0);
    const categorias = new Set(servicosAdmin.map(categoriaCatalogo));
    const media = precos.length ? precos.reduce((a,b) => a+b, 0) / precos.length : 0;
    const ultima = efetivos.map(item => item.atualizadoEm?.toDate?.() || item.criadoEm?.toDate?.()).filter(Boolean).sort((a,b)=>b-a)[0];
    container.innerHTML = `
        <article><span>◫</span><div><small>Regras ativas</small><strong>${efetivos.length}</strong><em>${categorias.size} grupos de catálogo</em></div></article>
        <article><span>↓</span><div><small>Menor preço</small><strong>${moedaCatalogo(precos.length ? Math.min(...precos) : 0)}</strong><em>Entrada do catálogo</em></div></article>
        <article><span>↑</span><div><small>Maior preço</small><strong>${moedaCatalogo(Math.max(...precos, 0))}</strong><em>Topo do catálogo</em></div></article>
        <article><span>≈</span><div><small>Preço médio</small><strong>${moedaCatalogo(media)}</strong><em>Média das regras</em></div></article>
        <article class="${catalogoAlteracoes.size ? "attention" : ""}"><span>✎</span><div><small>Alterações pendentes</small><strong>${catalogoAlteracoes.size}</strong><em>${ultima ? `Última edição ${ultima.toLocaleDateString("pt-BR")}` : "Catálogo sincronizado"}</em></div></article>
    `;
}

function inputPrecoCatalogo(servico, classe = "") {
    const dados = dadosEfetivosCatalogo(servico);
    const alterado = catalogoAlteracoes.get(servico.id)?.preco !== undefined;
    return `<div class="catalog-price-input ${classe}"><span>R$</span><input aria-label="Preço de ${escaparCatalogo(dados.nome)}" class="${alterado ? "catalog-field-changed" : ""}" type="number" min="0" step="0.01" value="${Number(dados.preco || 0)}" onchange="registrarAlteracaoCatalogo('${servico.id}','preco',this.value,this)" oninput="registrarAlteracaoCatalogo('${servico.id}','preco',this.value,this)"></div>`;
}

function encontrarRegraCatalogo(lista, porte, variacao, campoVariacao) {
    return lista.find(item => {
        const dados = dadosEfetivosCatalogo(item);
        return normalizarCatalogo(dados.porte) === normalizarCatalogo(porte) && normalizarCatalogo(dados[campoVariacao]) === normalizarCatalogo(variacao);
    });
}

function renderizarMatrizCatalogo(lista, titulo, subtitulo, variacoes, campoVariacao, icone) {
    const portes = ["Pequeno", "Médio", "Grande"];
    const linhas = portes.map(porte => `
        <tr>
            <th><span class="catalog-size-dot size-${normalizarCatalogo(porte)}"></span>${porte}</th>
            ${variacoes.map(variacao => {
                const regra = encontrarRegraCatalogo(lista, porte, variacao, campoVariacao);
                return `<td>${regra ? inputPrecoCatalogo(regra) : `<button class="catalog-empty-cell" onclick="prepararNovaRegraCatalogo('${titulo.startsWith("Banho") ? "Banho" : "Tosa"}','Cão','${porte}','${campoVariacao === "pelagem" ? variacao : ""}','${campoVariacao === "tipoTosa" ? variacao : ""}')">＋ adicionar</button>`}</td>`;
            }).join("")}
        </tr>`).join("");

    return `<section class="catalog-matrix-card">
        <div class="catalog-section-heading">
            <div class="catalog-section-icon">${icone}</div>
            <div><span>TABELA DE PREÇOS</span><h3>${escaparCatalogo(titulo)}</h3><p>${escaparCatalogo(subtitulo)}</p></div>
            <strong>${lista.length} regras</strong>
        </div>
        <div class="catalog-table-scroll">
            <table class="catalog-price-matrix">
                <thead><tr><th>Porte</th>${variacoes.map(v => `<th>${escaparCatalogo(v)}</th>`).join("")}</tr></thead>
                <tbody>${linhas}</tbody>
            </table>
        </div>
        <p class="catalog-table-hint">Toque no preço, digite o novo valor e use TAB para avançar. As mudanças ficam pendentes até o salvamento.</p>
    </section>`;
}

function renderizarCardsCatalogo(lista, titulo, subtitulo, icone) {
    if (!lista.length) return `<div class="catalog-empty-state"><b>${icone}</b><h3>Nenhuma regra encontrada</h3><p>Use “Adicionar nova regra” para cadastrar o primeiro item desta categoria.</p></div>`;
    return `<section class="catalog-cards-section">
        <div class="catalog-section-heading">
            <div class="catalog-section-icon">${icone}</div>
            <div><span>CATÁLOGO</span><h3>${escaparCatalogo(titulo)}</h3><p>${escaparCatalogo(subtitulo)}</p></div>
            <strong>${lista.length} itens</strong>
        </div>
        <div class="catalog-service-cards">${lista.map(servico => {
            const dados = dadosEfetivosCatalogo(servico);
            const detalhe = [dados.especie, dados.porte, dados.pelagem, dados.tipoTosa].filter(Boolean).join(" • ") || "Preço único";
            return `<article class="catalog-service-card">
                <div class="catalog-card-icon">${normalizarCatalogo(dados.especie) === "gato" ? "🐱" : normalizarCatalogo(dados.nome).includes("tosa") ? "✂" : "＋"}</div>
                <div class="catalog-card-copy"><input class="catalog-name-input ${catalogoAlteracoes.get(servico.id)?.nome !== undefined ? "catalog-field-changed" : ""}" value="${escaparCatalogo(dados.nome)}" onchange="registrarAlteracaoCatalogo('${servico.id}','nome',this.value,this)"><small>${escaparCatalogo(detalhe)}</small></div>
                ${inputPrecoCatalogo(servico, "catalog-card-price")}
                <button class="catalog-delete-icon" title="Excluir regra" onclick="excluirServico('${servico.id}')">×</button>
            </article>`;
        }).join("")}</div>
    </section>`;
}

function renderizarTodasRegrasCatalogo(lista) {
    if (!lista.length) return `<div class="catalog-empty-state"><b>⌕</b><h3>Nenhuma regra encontrada</h3><p>Tente mudar a busca ou adicionar uma nova regra.</p></div>`;
    return `<section class="catalog-all-rules">
        <div class="catalog-section-heading"><div class="catalog-section-icon">☷</div><div><span>VISÃO AVANÇADA</span><h3>Todas as regras</h3><p>Edite atributos completos ou exclua registros individualmente.</p></div><strong>${lista.length} regras</strong></div>
        <div class="catalog-rule-list">${lista.map(servico => {
            const d = dadosEfetivosCatalogo(servico);
            const opts = (valores, atual, vazio) => `<option value="" ${!atual ? "selected" : ""}>${vazio}</option>` + valores.map(v => `<option value="${v}" ${atual === v ? "selected" : ""}>${v}</option>`).join("");
            return `<article class="catalog-rule-row">
                <input value="${escaparCatalogo(d.nome)}" onchange="registrarAlteracaoCatalogo('${servico.id}','nome',this.value,this)">
                <select onchange="registrarAlteracaoCatalogo('${servico.id}','especie',this.value,this)">${["Cão","Gato","Ambos"].map(v=>`<option ${d.especie===v?"selected":""}>${v}</option>`).join("")}</select>
                <select onchange="registrarAlteracaoCatalogo('${servico.id}','porte',this.value,this)">${opts(["Pequeno","Médio","Grande"],d.porte,"Sem porte")}</select>
                <select onchange="registrarAlteracaoCatalogo('${servico.id}','pelagem',this.value,this)">${opts(["Curto","Médio","Longo"],d.pelagem,"Sem pelagem")}</select>
                <select onchange="registrarAlteracaoCatalogo('${servico.id}','tipoTosa',this.value,this)">${opts(["Geral","Verão","Bebê","Tesoura"],d.tipoTosa,"Sem tipo")}</select>
                ${inputPrecoCatalogo(servico)}
                <button class="catalog-delete-icon" onclick="excluirServico('${servico.id}')">×</button>
            </article>`;
        }).join("")}</div>
    </section>`;
}

function renderizarServicosAdmin() {
    const lista = document.getElementById("listaServicosAdmin");
    if (!lista) return;
    const filtrados = servicosDaAbaCatalogo();

    if (catalogoAbaAtual === "caes-banho") {
        lista.innerHTML = renderizarMatrizCatalogo(filtrados, "Banho para cães", "Preços por porte e tipo de pelagem.", ["Curto", "Médio", "Longo"], "pelagem", "🛁");
    } else if (catalogoAbaAtual === "caes-tosa") {
        const variacoesExistentes = [...new Set(filtrados.map(item => dadosEfetivosCatalogo(item).tipoTosa).filter(Boolean))];
        const variacoes = ["Verão", "Geral", "Bebê", "Tesoura"].filter(v => variacoesExistentes.includes(v) || ["Verão","Geral"].includes(v));
        lista.innerHTML = renderizarMatrizCatalogo(filtrados, "Tosa para cães", "Preços por porte e técnica de tosa.", variacoes, "tipoTosa", "✂");
    } else if (catalogoAbaAtual === "gatos") {
        lista.innerHTML = renderizarCardsCatalogo(filtrados, "Serviços para gatos", "Valores específicos do catálogo felino.", "🐱");
    } else if (catalogoAbaAtual === "avulsos") {
        lista.innerHTML = renderizarCardsCatalogo(filtrados, "Serviços avulsos", "Adicionais e serviços de preço único.", "＋");
    } else {
        lista.innerHTML = renderizarTodasRegrasCatalogo(filtrados);
    }

    atualizarKpisCatalogo();
    atualizarEstadoAlteracoesCatalogo();
    renderizarHistoricoCatalogo();
}

function arredondarReajusteCatalogo(valor, tipo) {
    if (tipo === "inteiro") return Math.round(valor);
    if (tipo === "cinco") return Math.round(valor / 5) * 5;
    return Math.round(valor * 100) / 100;
}

function calcularNovoPrecoCatalogo(preco) {
    const valor = Number(document.getElementById("catalogoBulkValor")?.value || 0);
    const tipo = document.getElementById("catalogoBulkTipo")?.value || "percentual";
    const arredondamento = document.getElementById("catalogoBulkArredondamento")?.value || "centavos";
    const ajustado = tipo === "percentual" ? preco * (1 + valor / 100) : preco + valor;
    return Math.max(0, arredondarReajusteCatalogo(ajustado, arredondamento));
}

function atualizarPreviaReajusteCatalogo() {
    const label = document.getElementById("catalogoBulkPreview");
    if (!label) return;
    const valor = Number(document.getElementById("catalogoBulkValor")?.value || 0);
    const tipo = document.getElementById("catalogoBulkTipo")?.value || "percentual";
    const escopo = document.getElementById("catalogoBulkEscopo")?.value || "aba";
    const base = escopo === "todos" ? servicosAdmin : servicosDaAbaCatalogo();
    if (!valor || !base.length) {
        label.textContent = "Nenhuma simulação ativa";
        return;
    }
    const exemplo = Number(dadosEfetivosCatalogo(base[0]).preco || 0);
    label.textContent = `${base.length} regras • ${moedaCatalogo(exemplo)} → ${moedaCatalogo(calcularNovoPrecoCatalogo(exemplo))} (${tipo === "percentual" ? `${valor > 0 ? "+" : ""}${valor}%` : `${valor > 0 ? "+" : ""}${moedaCatalogo(valor)}`})`;
}

async function aplicarReajusteCatalogo() {
    const valor = Number(document.getElementById("catalogoBulkValor")?.value || 0);
    if (!valor) {
        await mostrarAvisoAdmin({ titulo: "Informe o reajuste", mensagem: "Digite um percentual ou valor fixo para iniciar a simulação.", icone: "💲" });
        return;
    }
    const escopo = document.getElementById("catalogoBulkEscopo")?.value || "aba";
    const base = escopo === "todos" ? servicosAdmin : servicosDaAbaCatalogo();
    const confirmar = await mostrarConfirmacaoAdmin({
        titulo: "Aplicar reajuste à edição",
        mensagem: `${base.length} regras serão recalculadas na tela. Nada será salvo no Firebase até você clicar em Salvar alterações.`,
        icone: "📊",
        textoConfirmar: "Aplicar",
        textoCancelar: "Voltar"
    });
    if (!confirmar) return;
    base.forEach(item => registrarAlteracaoCatalogo(item.id, "preco", calcularNovoPrecoCatalogo(Number(dadosEfetivosCatalogo(item).preco || 0))));
    renderizarServicosAdmin();
}

async function salvarAlteracoesCatalogo() {
    if (!catalogoAlteracoes.size) return;
    const confirmar = await mostrarConfirmacaoAdmin({
        titulo: "Salvar catálogo",
        mensagem: `${catalogoAlteracoes.size} regras serão atualizadas no Firebase. Os novos preços passarão a valer imediatamente no agendamento online.`,
        icone: "✓",
        textoConfirmar: "Salvar tudo",
        textoCancelar: "Revisar"
    });
    if (!confirmar) return;

    const batch = db.batch();
    const historico = [];
    catalogoAlteracoes.forEach((alteracoes, id) => {
        const original = servicosAdmin.find(item => item.id === id);
        if (!original) return;
        batch.update(db.collection("servicos").doc(id), {
            ...alteracoes,
            ativo: true,
            atualizadoEm: firebase.firestore.FieldValue.serverTimestamp()
        });
        historico.push({ data: new Date().toISOString(), nome: original.nome, alteracoes: Object.keys(alteracoes) });
    });

    try {
        await batch.commit();
        salvarHistoricoCatalogoLocal(historico);
        catalogoAlteracoes.clear();
        await carregarServicosAdmin();
        renderizarServicosAdmin();
        await mostrarAvisoAdmin({ titulo: "Catálogo atualizado", mensagem: "Todas as alterações foram salvas e já estão disponíveis no sistema.", icone: "✅" });
    } catch (error) {
        console.error(error);
        await mostrarAvisoAdmin({ titulo: "Erro ao salvar", mensagem: "Não foi possível salvar todas as alterações. Tente novamente.", icone: "⚠️" });
    }
}

async function descartarAlteracoesCatalogo() {
    if (!catalogoAlteracoes.size) return;
    const confirmar = await mostrarConfirmacaoAdmin({ titulo: "Descartar alterações", mensagem: "Todos os preços e campos ainda não salvos voltarão aos valores atuais do Firebase.", icone: "↶", textoConfirmar: "Descartar", textoCancelar: "Continuar editando" });
    if (!confirmar) return;
    catalogoAlteracoes.clear();
    renderizarServicosAdmin();
}

function salvarHistoricoCatalogoLocal(registros) {
    const atual = JSON.parse(localStorage.getItem("petlyneCatalogoHistorico") || "[]");
    localStorage.setItem("petlyneCatalogoHistorico", JSON.stringify([...registros, ...atual].slice(0, 30)));
}

function renderizarHistoricoCatalogo() {
    const el = document.getElementById("catalogoHistorico");
    if (!el) return;
    const itens = JSON.parse(localStorage.getItem("petlyneCatalogoHistorico") || "[]");
    el.innerHTML = itens.length ? itens.map(item => `<div><strong>${escaparCatalogo(item.nome)}</strong><span>${new Date(item.data).toLocaleString("pt-BR")}</span><small>${item.alteracoes.map(c => c === "preco" ? "Preço" : c).join(", ")}</small></div>`).join("") : "<p>Nenhuma alteração registrada neste navegador.</p>";
}

function prepararNovaRegraCatalogo(nome, especie, porte, pelagem, tipoTosa) {
    const painel = document.querySelector(".catalog-create-panel");
    if (painel) painel.open = true;
    document.getElementById("nomeServico").value = nome;
    document.getElementById("especieServico").value = especie;
    document.getElementById("porteServico").value = porte;
    document.getElementById("pelagemServico").value = pelagem;
    document.getElementById("tipoTosaServico").value = tipoTosa;
    document.getElementById("precoServico").focus();
    painel?.scrollIntoView({ behavior: "smooth", block: "center" });
}

async function salvarServico() {
    const nome = document.getElementById("nomeServico").value.trim();
    const preco = Number(document.getElementById("precoServico").value);
    const especie = document.getElementById("especieServico").value;
    const porte = document.getElementById("porteServico").value;
    const pelagem = document.getElementById("pelagemServico").value;
    const tipoTosa = document.getElementById("tipoTosaServico").value;

    if (!nome || preco <= 0) {
        await mostrarAvisoAdmin({ titulo: "Regra incompleta", mensagem: "Preencha o nome do serviço e um preço maior que zero.", icone: "⚠️" });
        return;
    }

    await db.collection("servicos").add({ nome, preco, especie, porte, pelagem, tipoTosa, ativo: true, criadoEm: firebase.firestore.FieldValue.serverTimestamp() });
    document.getElementById("nomeServico").value = "";
    document.getElementById("precoServico").value = "";
    document.getElementById("especieServico").value = "Cão";
    document.getElementById("porteServico").value = "";
    document.getElementById("pelagemServico").value = "";
    document.getElementById("tipoTosaServico").value = "";
    await carregarServicosAdmin();
    renderizarServicosAdmin();
}

async function atualizarServico(id) {
    const alteracoes = catalogoAlteracoes.get(id);
    if (!alteracoes) return;
    await db.collection("servicos").doc(id).update({ ...alteracoes, ativo: true, atualizadoEm: firebase.firestore.FieldValue.serverTimestamp() });
    catalogoAlteracoes.delete(id);
    await carregarServicosAdmin();
    renderizarServicosAdmin();
}

async function excluirServico(id) {
    const servico = servicosAdmin.find(item => item.id === id);
    const confirmar = await mostrarConfirmacaoAdmin({
        titulo: "Excluir regra",
        mensagem: `Deseja excluir “${servico?.nome || "esta regra"}”? Ela deixará de aparecer imediatamente no agendamento online.`,
        icone: "🗑️",
        textoConfirmar: "Excluir",
        textoCancelar: "Voltar"
    });
    if (!confirmar) return;
    await db.collection("servicos").doc(id).delete();
    catalogoAlteracoes.delete(id);
    await carregarServicosAdmin();
    renderizarServicosAdmin();
}


/* =========================================================
   CRM GROWTH - ATENDIMENTOS AVULSOS LYNE
   ========================================================= */

const CRM_CONFIG = {
    avaliacaoAteDias: 8,
    proximoBanhoInicio: 15,
    proximoBanhoFim: 20,
    atrasoInicio: 21,
    atrasoFim: 30,
    recuperacaoInicio: 31,
    repeticaoDias: 7,
    linkAgendamento: "https://petlyne-agendamento-two.vercel.app/",
    linkAvaliacao: "https://share.google/grSyRShIkMMpW9VLH"
};

const CRM_CATEGORIAS = {
    avaliacao: { titulo: "Avaliação Google", descricao: "Último atendimento LYNE concluído há até 8 dias e avaliação ainda não solicitada.", icone: "⭐" },
    proximo: { titulo: "Hora do próximo banho", descricao: "Clientes entre 15 e 20 dias desde o último banho avulso.", icone: "🛁" },
    atraso: { titulo: "Banho em atraso", descricao: "Clientes entre 21 e 30 dias desde o último banho avulso.", icone: "⚠️" },
    recuperacao: { titulo: "Recuperar cliente", descricao: "Clientes há mais de 30 dias sem banho avulso.", icone: "❤️" },
    conhecer: { titulo: "Conhecer agendamento online", descricao: "Cadastros manuais sem histórico PACK e que ainda não fizeram agendamento LYNE.", icone: "📱" }
};

async function carregarHistoricoCRM(forcar = false) {
    try {
        const snapshot = await consultaAdminV917("crmHistorico", db.collection("crmHistorico").orderBy("criadoEm", "desc"));
        crmHistorico = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
        console.warn("Histórico do CRM ainda não disponível:", error);
        crmHistorico = [];
    }
}

function protocoloEhPack(protocolo) { return String(protocolo || "").trim().toUpperCase().startsWith("PACK-"); }
function protocoloEhLyne(protocolo) { return String(protocolo || "").trim().toUpperCase().startsWith("LYNE-"); }
function agendamentoConcluidoCRM(item) { return normalizarTextoCliente(item.status) === normalizarTextoCliente("Concluído"); }
function agendamentoAtivoFuturoCRM(item) {
    if (!protocoloEhLyne(item.protocolo) || !dataISOValidaCRM(item.data)) return false;
    const status = normalizarTextoCliente(item.status);
    if (["cancelado", "concluido"].includes(status)) return false;
    const hoje = new Date(); hoje.setHours(0, 0, 0, 0);
    return new Date(`${item.data}T00:00:00`) >= hoje;
}
function dataISOValidaCRM(valor) { return /^\d{4}-\d{2}-\d{2}$/.test(String(valor || "")); }
function calcularDiasDesdeCRM(dataISO) {
    if (!dataISOValidaCRM(dataISO)) return null;
    const hoje = new Date(); hoje.setHours(0, 0, 0, 0);
    const diferenca = Math.floor((hoje - new Date(`${dataISO}T00:00:00`)) / 86400000);
    return diferenca < 0 ? 0 : diferenca;
}
function dataFirestoreParaDateCRM(valor) {
    if (!valor) return null;
    if (typeof valor.toDate === "function") return valor.toDate();
    if (valor.seconds) return new Date(valor.seconds * 1000);
    const data = new Date(valor);
    return Number.isNaN(data.getTime()) ? null : data;
}
function formatarDataCRM(dataISO) { return dataISOValidaCRM(dataISO) ? new Date(`${dataISO}T00:00:00`).toLocaleDateString("pt-BR") : "Sem atendimento"; }
function escaparHTMLCRM(valor) { return String(valor ?? "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"); }

function chaveDonoCRM(cliente, telefone) {
    const nome = normalizarTextoCliente(cliente).replace(/[^a-z0-9]+/g, "-");
    const tel = Array.from(variantesTelefoneCliente(telefone))[0] || "semtelefone";
    return `dono:${nome || tel}`;
}
function registroPertenceAoPetCRM(agendamento, cliente) {
    const mesmoPet = normalizarTextoCliente(agendamento.pet) === normalizarTextoCliente(cliente.pet);
    if (!mesmoPet) return false;
    const mesmoDono = normalizarTextoCliente(agendamento.cliente) === normalizarTextoCliente(cliente.cliente);
    return mesmoDono || telefonesEquivalentesCliente(agendamento.telefone, cliente.telefone);
}
function obterHistoricoClienteCRM(chaves) {
    const lista = Array.isArray(chaves) ? chaves : [chaves];
    return crmHistorico.filter(item => lista.includes(item.clienteChave));
}
function acaoCRMJaRegistrada(chaves, tipo, permanente = false) {
    const registros = obterHistoricoClienteCRM(chaves).filter(item => item.tipoAcao === tipo);
    if (!registros.length) return false;
    if (permanente) return true;
    const recente = registros.map(item => dataFirestoreParaDateCRM(item.criadoEm || item.dataEnvio)).filter(Boolean).sort((a,b)=>b-a)[0];
    return !recente || ((Date.now() - recente.getTime()) / 86400000) < CRM_CONFIG.repeticaoDias;
}
function categoriaPorDiasCRM(dias) {
    if (dias === null) return null;
    if (dias >= 0 && dias <= CRM_CONFIG.avaliacaoAteDias) return "avaliacao";
    if (dias >= CRM_CONFIG.proximoBanhoInicio && dias <= CRM_CONFIG.proximoBanhoFim) return "proximo";
    if (dias >= CRM_CONFIG.atrasoInicio && dias <= CRM_CONFIG.atrasoFim) return "atraso";
    if (dias >= CRM_CONFIG.recuperacaoInicio) return "recuperacao";
    return null;
}
function prioridadeCategoriaCRM(categoria) {
    return ({ avaliacao: 1, recuperacao: 2, atraso: 3, proximo: 4, conhecer: 5 })[categoria] || 99;
}

function calcularCRM() {
    const agendamentos=todosPetsAgendadosV9();
    const donos = new Map();
    clientesAdmin.forEach(cliente => {
        const chaveDono = chaveDonoCRM(cliente.cliente, cliente.telefone);
        if (!donos.has(chaveDono)) donos.set(chaveDono, { chave: chaveDono, cliente: cliente.cliente || "Cliente", telefone: cliente.telefone || "", pets: [] });
        const dono = donos.get(chaveDono);
        if (!dono.telefone && cliente.telefone) dono.telefone = cliente.telefone;
        if (!dono.pets.some(p => normalizarTextoCliente(p.pet) === normalizarTextoCliente(cliente.pet))) dono.pets.push(cliente);
    });

    const registros = [];
    donos.forEach(dono => {
        const candidatos = [];
        let temPackDono = false;
        const chavesHistoricas = [dono.chave];

        dono.pets.forEach(petCadastro => {
            const historico = agendamentos.filter(a => registroPertenceAoPetCRM(a, petCadastro));
            chavesHistoricas.push(chaveClientePet(petCadastro));
            if (historico.some(a => protocoloEhPack(a.protocolo))) temPackDono = true;
            if (historico.some(agendamentoAtivoFuturoCRM)) return;

            const concluidos = historico.filter(a => protocoloEhLyne(a.protocolo) && agendamentoConcluidoCRM(a) && dataISOValidaCRM(a.data)).sort((a,b)=>String(b.data).localeCompare(String(a.data)));
            let categoria = null, ultimo = null, dias = null;
            if (concluidos.length) {
                ultimo = concluidos[0]; dias = calcularDiasDesdeCRM(ultimo.data); categoria = categoriaPorDiasCRM(dias);
            } else if (petCadastro.origemCadastro === "clientes" || petCadastro.criadoEm) categoria = "conhecer";
            if (categoria) candidatos.push({ categoria, petCadastro, ultimo, dias, totalLyne: concluidos.length });
        });

        // O MVP PACK continua separado: se qualquer pet do dono tem PACK, o dono fica fora deste CRM.
        if (temPackDono || !candidatos.length) return;
        candidatos.sort((a,b) => prioridadeCategoriaCRM(a.categoria) - prioridadeCategoriaCRM(b.categoria) || (b.dias || 0) - (a.dias || 0));
        const principal = candidatos[0];
        const permanente = principal.categoria === "avaliacao" || principal.categoria === "conhecer";
        if (acaoCRMJaRegistrada(chavesHistoricas, principal.categoria, permanente)) return;

        const pets = dono.pets.map(p => ({ pet: p.pet || "Pet", sexo: p.sexo || "", especie: p.especie || "" }));
        registros.push({
            chave: dono.chave,
            chavesHistoricas,
            categoria: principal.categoria,
            cliente: dono.cliente,
            telefone: dono.telefone || principal.ultimo?.telefone || "",
            pets,
            pet: pets.map(p => p.pet).join(", "),
            ultimoAtendimento: principal.ultimo?.data || null,
            diasSemBanho: principal.dias,
            totalLyne: candidatos.reduce((s,c)=>s+c.totalLyne,0)
        });
    });

    crmRegistrosCalculados = registros.sort((a,b) => prioridadeCategoriaCRM(a.categoria)-prioridadeCategoriaCRM(b.categoria) || (b.diasSemBanho||0)-(a.diasSemBanho||0));
    crmRegistrosPorChave = new Map(crmRegistrosCalculados.map(item => [item.chave, item]));
}

function renderizarCRM() { renderizarCRMResumo(); renderizarCRMLista(); renderizarCRMInteligencia(); }
function renderizarCRMResumo() {
    const container=document.getElementById("crmResumo"); if(!container)return;
    container.innerHTML=Object.entries(CRM_CATEGORIAS).map(([chave,config])=>{const quantidade=crmRegistrosCalculados.filter(i=>i.categoria===chave).length;return `<button type="button" class="crm-summary-card crm-card-${chave} ${crmCategoriaSelecionada===chave?"active":""}" onclick="selecionarCategoriaCRM('${chave}')"><span class="crm-summary-icon">${config.icone}</span><span class="crm-summary-content"><strong>${config.titulo}</strong><small>${config.descricao}</small></span><span class="crm-summary-number">${quantidade}</span></button>`;}).join("");
}
function selecionarCategoriaCRM(categoria){crmCategoriaSelecionada=categoria;renderizarCRM();}
function renderizarCRMLista(){
    const lista=document.getElementById("crmLista"),titulo=document.getElementById("crmListaTitulo"),descricao=document.getElementById("crmListaDescricao");if(!lista)return;
    const busca=normalizarTextoCliente(document.getElementById("crmBusca")?.value||"");let dados=crmRegistrosCalculados;
    if(crmCategoriaSelecionada!=="todas")dados=dados.filter(i=>i.categoria===crmCategoriaSelecionada);
    if(busca)dados=dados.filter(i=>[i.cliente,i.pet,i.telefone].some(v=>normalizarTextoCliente(v).includes(busca)));
    if(crmCategoriaSelecionada==="todas"){if(titulo)titulo.textContent="Todas as ações pendentes";if(descricao)descricao.textContent="Cada cliente aparece uma única vez, mesmo quando possui vários pets.";}else{const c=CRM_CATEGORIAS[crmCategoriaSelecionada];if(titulo)titulo.textContent=`${c.icone} ${c.titulo}`;if(descricao)descricao.textContent=c.descricao;}
    if(!dados.length){lista.innerHTML=`<p class="empty-state">Nenhum cliente pendente para este filtro.</p>`;return;}
    lista.innerHTML=dados.map(item=>{const c=CRM_CATEGORIAS[item.categoria],chave=encodeURIComponent(item.chave),detalhe=item.ultimoAtendimento?`${formatarDataCRM(item.ultimoAtendimento)} • ${item.diasSemBanho} dia(s)`:"Ainda não usou o agendamento online";return `<article class="crm-client-card"><div class="crm-client-main"><span class="crm-client-badge crm-badge-${item.categoria}">${c.icone} ${c.titulo}</span><h4>${escaparHTMLCRM(item.cliente)}</h4><p><strong>Pets:</strong> ${escaparHTMLCRM(item.pet)}</p><p><strong>Telefone:</strong> ${escaparHTMLCRM(item.telefone)}</p><p><strong>Último atendimento de referência:</strong> ${detalhe}</p>${item.totalLyne?`<p><strong>Banhos LYNE concluídos:</strong> ${item.totalLyne}</p>`:""}</div><div class="crm-client-actions"><button type="button" onclick="abrirWhatsAppCRM('${chave}')"><i class="fa-brands fa-whatsapp"></i> Abrir WhatsApp</button><button type="button" class="secondary-button" onclick="marcarAcaoCRMEnviada('${chave}')">Marcar como enviado</button></div></article>`;}).join("");
}

function artigoPetCRM(pet) {
    const sexo=normalizarTextoCliente(pet.sexo);
    if(sexo.includes("femea")) return `a ${pet.pet}`;
    if(sexo.includes("macho")) return `o ${pet.pet}`;
    return pet.pet;
}
function juntarNomesCRM(lista) {
    if(lista.length<=1)return lista[0]||"seu pet";
    return `${lista.slice(0,-1).join(", ")} e ${lista[lista.length-1]}`;
}
function montarMensagemCRM(item){
    const cliente=item.cliente||"";
    const nomes=(item.pets||[]).map(artigoPetCRM);
    const varios=nomes.length>1;
    const pets=juntarNomesCRM(nomes);
    const emoji={coracao:"\u2764\uFE0F",patas:"\uD83D\uDC3E",cachorro:"\uD83D\uDC36",banho:"\uD83D\uDEC1",calendario:"\uD83D\uDCC5",estrela:"\u2B50"};
    const mensagens={
      avaliacao: varios?`Oi, ${cliente}! ${emoji.coracao}\n\nEsperamos que seus pets tenham aproveitado bastante a experiência na PetLyne!\n\nSe você gostou do nosso trabalho, poderia dedicar menos de 1 minuto para deixar sua avaliação? Ela ajuda outras famílias a nos conhecer e faz muita diferença para nós.\n\n${emoji.estrela} Avalie aqui:\n${CRM_CONFIG.linkAvaliacao}\n\nMuito obrigado! ${emoji.patas}`:`Oi, ${cliente}! ${emoji.coracao}\n\nEsperamos que ${pets} tenha aproveitado bastante o banho!\n\nSe você gostou da experiência na PetLyne, poderia dedicar menos de 1 minuto para deixar sua avaliação? Ela ajuda outras famílias a conhecerem nosso trabalho e faz muita diferença para nós.\n\n${emoji.estrela} Avalie aqui:\n${CRM_CONFIG.linkAvaliacao}\n\nMuito obrigado! ${emoji.patas}`,
      proximo: varios?`Oi, ${cliente}! ${emoji.cachorro}${emoji.banho}\n\nJá está chegando o momento de cuidar novamente dos seus pets. Que tal garantir o melhor dia e horário?\n\n${emoji.calendario} Agende aqui:\n${CRM_CONFIG.linkAgendamento}\n\nVai ser um prazer receber vocês novamente! ${emoji.coracao}`:`Oi, ${cliente}! ${emoji.cachorro}${emoji.banho}\n\nJá está chegando o momento do próximo banho d${normalizarTextoCliente(item.pets[0]?.sexo).includes("femea")?"a":"o"} ${item.pets[0]?.pet||"seu pet"}. Que tal garantir o melhor dia e horário?\n\n${emoji.calendario} Agende aqui:\n${CRM_CONFIG.linkAgendamento}\n\nVai ser um prazer receber vocês novamente! ${emoji.coracao}`,
      atraso: varios?`Oi, ${cliente}! ${emoji.patas}\n\nPercebemos que já passou um pouquinho do período ideal para os próximos cuidados dos seus pets. Que tal garantir um horário para deixá-los limpinhos e cheirosos novamente?\n\n${emoji.calendario} Agende aqui:\n${CRM_CONFIG.linkAgendamento}`:`Oi, ${cliente}! ${emoji.patas}\n\nPercebemos que já passou um pouquinho do período ideal para o próximo banho d${normalizarTextoCliente(item.pets[0]?.sexo).includes("femea")?"a":"o"} ${item.pets[0]?.pet||"seu pet"}. Que tal garantir um horário para os próximos cuidados?\n\n${emoji.calendario} Agende aqui:\n${CRM_CONFIG.linkAgendamento}`,
      recuperacao: varios?`Oi, ${cliente}! ${emoji.coracao}\n\nEstamos com saudades dos seus pets por aqui! Já faz um tempinho desde a última visita. Temos horários disponíveis e será um prazer receber vocês novamente.\n\n${emoji.calendario} Agende aqui:\n${CRM_CONFIG.linkAgendamento}`:`Oi, ${cliente}! ${emoji.coracao}\n\nEstamos com saudades d${normalizarTextoCliente(item.pets[0]?.sexo).includes("femea")?"a":"o"} ${item.pets[0]?.pet||"seu pet"} por aqui! Já faz um tempinho desde a última visita. Temos horários disponíveis e será um prazer receber vocês novamente.\n\n${emoji.calendario} Agende aqui:\n${CRM_CONFIG.linkAgendamento}`,
      conhecer: varios?`Oi, ${cliente}! ${emoji.patas}\n\nTemos uma novidade para facilitar os próximos agendamentos dos seus pets na PetLyne! Agora você pode escolher o dia, o horário e o serviço diretamente pelo celular.\n\nQuando precisar, é só acessar:\n${CRM_CONFIG.linkAgendamento}\n\nEsperamos vocês! ${emoji.coracao}`:`Oi, ${cliente}! ${emoji.patas}\n\nTemos uma novidade para facilitar os próximos agendamentos na PetLyne! Agora você pode escolher o dia, o horário e o serviço diretamente pelo celular.\n\nQuando ${pets} precisar do próximo banho, é só acessar:\n${CRM_CONFIG.linkAgendamento}\n\nEsperamos vocês! ${emoji.coracao}`
    };
    return mensagens[item.categoria]||"";
}
function codificarMensagemWhatsApp(texto){return encodeURIComponent(String(texto||"").normalize("NFC"));}
function abrirWhatsAppCRM(chaveCodificada){
    const chave=decodeURIComponent(chaveCodificada),item=crmRegistrosPorChave.get(chave);if(!item)return;
    let telefone=normalizarTelefoneCliente(item.telefone);if(telefone.length===10||telefone.length===11)telefone=`55${telefone}`;
    if(!telefone){mostrarAvisoAdmin({titulo:"Telefone não encontrado",mensagem:"Este cliente não possui um telefone válido para abrir o WhatsApp.",icone:"⚠️"});return;}
    const texto=codificarMensagemWhatsApp(montarMensagemCRM(item)),movel=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent),base=movel?"https://api.whatsapp.com/send":"https://web.whatsapp.com/send";
    window.open(`${base}?phone=${telefone}&text=${texto}`,"_blank","noopener,noreferrer");
}
async function marcarAcaoCRMEnviada(chaveCodificada){
    const chave=decodeURIComponent(chaveCodificada),item=crmRegistrosPorChave.get(chave);if(!item)return;
    const confirmar=await mostrarConfirmacaoAdmin({titulo:"Confirmar envio",mensagem:`Confirma que a mensagem de ${CRM_CATEGORIAS[item.categoria].titulo.toLowerCase()} foi enviada para ${item.cliente}?`,icone:"📲",textoConfirmar:"Sim, foi enviada"});if(!confirmar)return;
    await db.collection("crmHistorico").add({clienteChave:item.chave,cliente:item.cliente,pets:item.pets,pet:item.pet,telefone:item.telefone,tipoAcao:item.categoria,protocoloEscopo:"LYNE",status:"Enviado",ultimoAtendimento:item.ultimoAtendimento||null,criadoEm:firebase.firestore.FieldValue.serverTimestamp()});
    invalidarCacheModulo("crmHistorico"); await executarCargaUnica("crmHistorico", () => carregarHistoricoCRM(true), true);calcularCRM();renderizarCRM();await mostrarAvisoAdmin({titulo:"Ação registrada",mensagem:"O envio foi salvo no histórico do CRM.",icone:"✅"});
}

async function atualizarCRM() {
    invalidarDadosAdminV917(["agendamentos","clientes","clientesExcluidos","crmHistorico"]);
    try {
        invalidarCacheModulo("agendamentos", "clientes", "crmHistorico");
        await Promise.all([executarCargaUnica("agendamentos", () => carregarAgendamentos(true), true), executarCargaUnica("clientes", () => carregarClientesAdmin(true), true), executarCargaUnica("crmHistorico", () => carregarHistoricoCRM(true), true)]);
        calcularCRM();
        renderizarCRM();
    } catch (error) {
        console.error("Erro ao atualizar CRM:", error);
        await mostrarAvisoAdmin({
            titulo: "Erro ao atualizar CRM",
            mensagem: "Não foi possível carregar os dados agora. Tente novamente.",
            icone: "⚠️"
        });
    }
}


/* =========================================================
   CRM GROWTH - INTELIGÊNCIA, HISTÓRICO E FIDELIDADE (V3.32)
   ========================================================= */
const CLUBE_CONFIG = { metaBanhos: 10, marcoHidratacao: 5 };

function crmNumero(valor) {
    const numero = Number(valor);
    return Number.isFinite(numero) ? numero : 0;
}
function crmMoeda(valor) {
    return crmNumero(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
function crmDataAgendamento(item) {
    if (dataISOValidaCRM(item?.data)) return new Date(`${item.data}T12:00:00`);
    return null;
}
function crmChaveAgendamento(item) {
    return chaveDonoCRM(item?.cliente, item?.telefone);
}
function crmHistoricoOrdenado() {
    const agendamentos=todosPetsAgendadosV9();
    return [...crmHistorico].sort((a,b) => {
        const da = dataFirestoreParaDateCRM(a.criadoEm || a.dataEnvio)?.getTime() || 0;
        const dbb = dataFirestoreParaDateCRM(b.criadoEm || b.dataEnvio)?.getTime() || 0;
        return dbb - da;
    });
}
function crmAcoesComRetorno() {
    const agendamentos=todosPetsAgendadosV9();
    const concluidos = agendamentos.filter(a => protocoloEhLyne(a.protocolo) && agendamentoConcluidoCRM(a) && crmDataAgendamento(a));
    return crmHistoricoOrdenado().map(acao => {
        const dataAcao = dataFirestoreParaDateCRM(acao.criadoEm || acao.dataEnvio);
        const chaves = new Set([acao.clienteChave, chaveDonoCRM(acao.cliente, acao.telefone)]);
        const retorno = concluidos.find(a => {
            const data = crmDataAgendamento(a);
            return dataAcao && data > dataAcao && chaves.has(crmChaveAgendamento(a));
        });
        return { ...acao, dataAcao, retorno };
    });
}
function calcularMetricasCRMAvancadas() {
    const agendamentos=todosPetsAgendadosV9();
    const concluidosLyne = agendamentos.filter(a => protocoloEhLyne(a.protocolo) && agendamentoConcluidoCRM(a) && dataISOValidaCRM(a.data));
    const clientesUnicos = new Set(clientesAdmin.map(c => chaveDonoCRM(c.cliente, c.telefone))).size;
    const acoes = crmAcoesComRetorno();
    const retornos = acoes.filter(a => a.retorno).length;
    const recuperacoes = acoes.filter(a => a.tipoAcao === 'recuperacao');
    const recuperados = recuperacoes.filter(a => a.retorno).length;
    const solicitacoesAvaliacao = acoes.filter(a => a.tipoAcao === 'avaliacao').length;
    const receita = concluidosLyne.reduce((s,a) => s + crmNumero(a.valorTotal), 0);
    const ticket = concluidosLyne.length ? receita / concluidosLyne.length : 0;
    const donosAtendidos = new Set(concluidosLyne.map(crmChaveAgendamento)).size;
    const recorrentes = [...new Set(concluidosLyne.map(crmChaveAgendamento))].filter(chave => concluidosLyne.filter(a => crmChaveAgendamento(a) === chave).length >= 2).length;
    const taxaRetorno = acoes.length ? retornos / acoes.length * 100 : 0;
    const taxaRecuperacao = recuperacoes.length ? recuperados / recuperacoes.length * 100 : 0;
    const taxaRecorrencia = donosAtendidos ? recorrentes / donosAtendidos * 100 : 0;
    return { clientesUnicos, concluidosLyne, acoes, retornos, recuperados, solicitacoesAvaliacao, ticket, receita, taxaRetorno, taxaRecuperacao, taxaRecorrencia };
}
function calcularProximoFollowCRM() {
    const agendamentos=todosPetsAgendadosV9();
    const hoje = new Date(); hoje.setHours(0,0,0,0);
    let melhor = null;
    const donos = new Map();
    clientesAdmin.forEach(c => {
        const chave = chaveDonoCRM(c.cliente,c.telefone);
        if (!donos.has(chave)) donos.set(chave, []);
        donos.get(chave).push(c);
    });
    donos.forEach((pets,chave) => {
        if (crmRegistrosPorChave.has(chave)) return;
        const historico = agendamentos.filter(a => pets.some(p => registroPertenceAoPetCRM(a,p)));
        if (historico.some(a => protocoloEhPack(a.protocolo)) || historico.some(agendamentoAtivoFuturoCRM)) return;
        const ultimo = historico.filter(a => protocoloEhLyne(a.protocolo) && agendamentoConcluidoCRM(a) && dataISOValidaCRM(a.data)).sort((a,b)=>String(b.data).localeCompare(String(a.data)))[0];
        if (!ultimo) return;
        const dias = calcularDiasDesdeCRM(ultimo.data);
        let faltam = null, categoria = null;
        if (dias < 0) return;
        if (dias <= CRM_CONFIG.avaliacaoAteDias) { faltam = 0; categoria='avaliacao'; }
        else if (dias < CRM_CONFIG.proximoBanhoInicio) { faltam = CRM_CONFIG.proximoBanhoInicio-dias; categoria='proximo'; }
        else if (dias < CRM_CONFIG.atrasoInicio) { faltam = CRM_CONFIG.atrasoInicio-dias; categoria='atraso'; }
        else if (dias < CRM_CONFIG.recuperacaoInicio) { faltam = CRM_CONFIG.recuperacaoInicio-dias; categoria='recuperacao'; }
        if (faltam !== null && (!melhor || faltam < melhor.faltam)) melhor={faltam,categoria,cliente:pets[0]?.cliente||'Cliente'};
    });
    return melhor;
}
function calcularRankingCRM(campo) {
    const agendamentos=todosPetsAgendadosV9();
    const mapa = new Map();
    const concluidos = agendamentos.filter(a => protocoloEhLyne(a.protocolo) && agendamentoConcluidoCRM(a));
    concluidos.forEach(a => {
        let valor = a[campo];
        if (!valor) {
            const cadastro = clientesAdmin.find(c => registroPertenceAoPetCRM(a,c));
            valor = cadastro?.[campo];
        }
        valor = String(valor || 'Não informado').trim();
        mapa.set(valor, (mapa.get(valor)||0)+1);
    });
    return [...mapa.entries()].sort((a,b)=>b[1]-a[1]).slice(0,5);
}

function setCRMVisao(visao) {
    crmVisaoAtual=visao;
    document.querySelectorAll('.crm-view-button').forEach(b=>b.classList.toggle('active',b.dataset.visao===visao));
    ['pendentes','historico','metricas'].forEach(v=>document.getElementById(`crmPainel-${v}`)?.classList.toggle('active',v===visao));
    if(visao==='historico') renderizarHistoricoCRM();
    if(visao==='metricas') renderizarMetricasCRM();
}
function renderizarCRMInteligencia() {
    const m=calcularMetricasCRMAvancadas();
    const proximo=calcularProximoFollowCRM();
    const atualizado=document.getElementById('crmUltimaAtualizacao');
    if(atualizado) atualizado.textContent=crmUltimaAtualizacao ? `Última atualização: ${crmUltimaAtualizacao.toLocaleString('pt-BR')}` : 'Aguardando atualização';
    const resumo=document.getElementById('crmIndicadoresGerais');
    if(resumo) resumo.innerHTML=`
      <article><span>👥</span><div><strong>${m.clientesUnicos}</strong><small>clientes monitorados</small></div></article>
      <article><span>📨</span><div><strong>${m.acoes.length}</strong><small>ações registradas</small></div></article>
      <article><span>🔁</span><div><strong>${m.taxaRetorno.toFixed(1)}%</strong><small>retorno após CRM</small></div></article>
      <article><span>⏳</span><div><strong>${proximo ? (proximo.faltam===0?'Hoje':`${proximo.faltam} dia(s)`) : 'Sem previsão'}</strong><small>${proximo ? `próximo follow-up: ${CRM_CATEGORIAS[proximo.categoria].titulo}` : 'nenhum ciclo próximo'}</small></div></article>`;
    renderizarHistoricoCRM(); renderizarMetricasCRM();
}
function renderizarHistoricoCRM() {
    const alvo=document.getElementById('crmHistoricoLista'); if(!alvo)return;
    const busca=normalizarTextoCliente(document.getElementById('crmHistoricoBusca')?.value||'');
    let dados=crmHistoricoOrdenado();
    if(busca) dados=dados.filter(i=>normalizarTextoCliente(`${i.cliente} ${i.pet} ${i.telefone} ${i.tipoAcao}`).includes(busca));
    if(!dados.length){alvo.innerHTML='<div class="crm-empty-state">Nenhuma ação encontrada no histórico.</div>';return;}
    alvo.innerHTML=dados.map(i=>{const data=dataFirestoreParaDateCRM(i.criadoEm||i.dataEnvio);const cfg=CRM_CATEGORIAS[i.tipoAcao]||{icone:'📌',titulo:i.tipoAcao||'Ação'};return `<article class="crm-history-row"><div><strong>${cfg.icone} ${escaparHTMLCRM(cfg.titulo)}</strong><h4>${escaparHTMLCRM(i.cliente||'Cliente')}</h4><p>${escaparHTMLCRM(i.pet||'')} ${i.telefone?`• ${escaparHTMLCRM(i.telefone)}`:''}</p></div><time>${data?data.toLocaleString('pt-BR'):'Data indisponível'}</time></article>`}).join('');
}
function barrasRankingCRM(lista) {
    const max=Math.max(1,...lista.map(x=>x[1]));
    return lista.length?lista.map(([nome,qtd])=>`<div class="crm-ranking-row"><span>${escaparHTMLCRM(nome)}</span><div><i style="width:${Math.max(8,qtd/max*100)}%"></i></div><strong>${qtd}</strong></div>`).join(''):'<p class="crm-muted">Sem dados suficientes.</p>';
}
function renderizarMetricasCRM() {
    const alvo=document.getElementById('crmMetricasConteudo'); if(!alvo)return;
    const m=calcularMetricasCRMAvancadas();
    const inativos=new Set(m.concluidosLyne.filter(a=>(calcularDiasDesdeCRM(a.data)||0)>30).map(crmChaveAgendamento)).size;
    alvo.innerHTML=`
      <div class="crm-kpi-grid">
       <article><small>Mensagens enviadas</small><strong>${m.acoes.length}</strong></article>
       <article><small>Avaliações solicitadas</small><strong>${m.solicitacoesAvaliacao}</strong></article>
       <article><small>Clientes recuperados</small><strong>${m.recuperados}</strong></article>
       <article><small>Taxa de recuperação</small><strong>${m.taxaRecuperacao.toFixed(1)}%</strong></article>
       <article><small>Taxa de recorrência</small><strong>${m.taxaRecorrencia.toFixed(1)}%</strong></article>
       <article><small>Ticket médio LYNE</small><strong>${crmMoeda(m.ticket)}</strong></article>
       <article><small>Receita LYNE concluída</small><strong>${crmMoeda(m.receita)}</strong></article>
       <article><small>Clientes há +30 dias</small><strong>${inativos}</strong></article>
      </div>
      <div class="crm-analysis-grid">
       <section><h4>Raças com mais atendimentos</h4>${barrasRankingCRM(calcularRankingCRM('raca'))}</section>
       <section><h4>Portes com mais atendimentos</h4>${barrasRankingCRM(calcularRankingCRM('porte'))}</section>
      </div>`;
}



// ============================================================
// CLUBE PETLYNE V4.1 - fidelidade premium, prioridade e inteligência
// ============================================================
function clubeNormalizarNome(valor) { return normalizarTextoCliente(String(valor || '').trim()); }
function clubeChaveCliente(nome, telefone = "") {
    const telefoneNormalizado = normalizarTelefoneCliente(telefone);
    if (telefoneNormalizado) return `telefone:${telefoneNormalizado}`;
    // Fallback apenas para registros legados sem telefone.
    return `dono:${clubeNormalizarNome(nome)}`;
}
function clubeDataParaDate(valor) { return dataFirestoreParaDateCRM(valor); }
function clubeDiasDesde(data) {
    if (!data) return null;
    const hoje = new Date(); hoje.setHours(0,0,0,0);
    const ref = new Date(data); ref.setHours(0,0,0,0);
    return Math.max(0, Math.floor((hoje-ref)/86400000));
}
function clubeFormatarData(data) { return data ? data.toLocaleDateString('pt-BR', {day:'2-digit',month:'short',year:'numeric'}).replace('.','') : 'Sem data'; }

async function carregarClubePetlyneResgates(forcar = false) {
    try {
        const snapshot = await consultaAdminV917('clubePetlyneResgates', db.collection('clubePetlyneResgates').orderBy('criadoEm', 'desc'));
        clubePetlyneResgates = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (erro) {
        console.warn('Não foi possível ordenar os resgates do Clube. Tentando consulta simples.', erro);
        try {
            const snapshot = await obterDadosAdminV916('clubePetlyneResgates');
            clubePetlyneResgates = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        } catch (erroSimples) { console.error('Erro ao carregar resgates do Clube PetLyne:', erroSimples); clubePetlyneResgates = []; }
    }
}


async function carregarClubePetlyneResumos() {
    try {
        const snapshot = await obterDadosAdminV916("clubePetlyneResumo");
        clubePetlyneResumos = snapshot.docs.map(doc => ({ id:doc.id, ...doc.data() }));
    } catch (erro) {
        console.warn("Não foi possível carregar os resumos públicos do Clube.", erro);
        clubePetlyneResumos = [];
    }
}

function resumoClubePorTelefone(telefone) {
    const base = normalizarTelefoneCliente(telefone);
    return clubePetlyneResumos.find(r => normalizarTelefoneCliente(r.telefoneNormalizado) === base);
}

function construirResumoClubeTelefone(item, resumoAtual = null) {
    const telefoneNormalizado = normalizarTelefoneCliente(item.telefone);
    if (!telefoneNormalizado) return null;

    const existente = resumoAtual || resumoClubePorTelefone(telefoneNormalizado) || {};
    const utilizados = item.resgates || [];
    const pendH = item.beneficiosPendentes.find(b => b.tipo === "hidratacao");
    const pendB = item.beneficiosPendentes.find(b => b.tipo === "banhoGratis");

    const usadoH = [...utilizados].filter(r=>r.tipoBeneficio==="hidratacao"&&r.status==="Utilizado").sort((a,b)=>(b.ciclo||0)-(a.ciclo||0))[0];
    const usadoB = [...utilizados].filter(r=>r.tipoBeneficio==="banhoGratis"&&r.status==="Utilizado").sort((a,b)=>(b.ciclo||0)-(a.ciclo||0))[0];

    const manterReserva = (tipo, pendente) =>
        existente[`${tipo}Status`] === "Reservado" &&
        pendente &&
        Number(existente[`${tipo}Ciclo`]) === Number(pendente.ciclo);

    const hidratacaoStatus = manterReserva("hidratacao", pendH) ? "Reservado" : pendH ? "Disponivel" : usadoH ? "Resgatado" : "Bloqueado";
    const banhoGratisStatus = manterReserva("banhoGratis", pendB) ? "Reservado" : pendB ? "Disponivel" : usadoB ? "Resgatado" : "Bloqueado";

    return {
        telefoneNormalizado,
        cliente: item.cliente || "",
        banhosTotal: item.banhos || 0,
        progresso: item.progresso || 0,
        cicloAtual: item.cicloAtual || 1,

        hidratacaoStatus,
        hidratacaoCiclo: pendH?.ciclo || usadoH?.ciclo || item.cicloAtual || 1,
        hidratacaoProtocolo: hidratacaoStatus === "Reservado" ? (existente.hidratacaoProtocolo || "") : "",
        hidratacaoPet: hidratacaoStatus === "Reservado" ? (existente.hidratacaoPet || "") : "",

        banhoGratisStatus,
        banhoGratisCiclo: pendB?.ciclo || usadoB?.ciclo || item.cicloAtual || 1,
        banhoGratisProtocolo: banhoGratisStatus === "Reservado" ? (existente.banhoGratisProtocolo || "") : "",
        banhoGratisPet: banhoGratisStatus === "Reservado" ? (existente.banhoGratisPet || "") : "",

        atualizadoEm: firebase.firestore.FieldValue.serverTimestamp()
    };
}

function resumoClubeMudouV919(atual,novo){
 return !atual||Object.entries(novo).some(([campo,valor])=>campo!=='atualizadoEm'&&atual[campo]!==valor);
}
async function salvarResumoClubeSeguroV919(item){
 const r=construirResumoClubeTelefone(item);if(!r)return;
 const ref=db.collection('clubePetlyneResumo').doc(r.telefoneNormalizado);
 await db.runTransaction(async tx=>{
  const doc=await tx.get(ref);
  const atual=doc.exists?doc.data():{};
  const novo=construirResumoClubeTelefone(item,atual);
  if(resumoClubeMudouV919(atual,novo))tx.set(ref,novo,{merge:true});
 });
}
async function sincronizarResumosClubePetlyne(){
 const dados=calcularClientesClubePetlyne();let mudou=false;
 for(const item of dados){
  const resumo=construirResumoClubeTelefone(item);if(!resumo)continue;
  if(resumoClubeMudouV919(resumoClubePorTelefone(resumo.telefoneNormalizado),resumo)){
   await salvarResumoClubeSeguroV919(item);mudou=true;
  }
 }
 if(mudou)await carregarClubePetlyneResumos();
}
async function atualizarResumoClubeAposMudanca(telefone){
 if(!telefone)return;
 await Promise.all([carregarClubePetlyneResgates(),carregarClubePetlyneResumos()]);
 const cliente=calcularClientesClubePetlyne().find(i=>telefonesEquivalentesCliente(i.telefone,telefone));
 if(!cliente)return;
 await salvarResumoClubeSeguroV919(cliente);
 await carregarClubePetlyneResumos();
}

function calcularClientesClubePetlyne() {
    const agendamentos=todosPetsAgendadosV9();
    const mapa = new Map();
    const concluidos = agendamentos.filter(a => protocoloEhLyne(a.protocolo) && agendamentoConcluidoCRM(a));
    concluidos.forEach(a => {
        const nome = String(a.cliente || 'Cliente').trim();
        const telefone = normalizarTelefoneCliente(a.telefone);
        const chave = clubeChaveCliente(nome, telefone);
        if (!mapa.has(chave)) mapa.set(chave, { chave, cliente:nome, telefone:a.telefone||'', banhos:0, pets:new Set(), atendimentos:[] });
        const item=mapa.get(chave);
        item.banhos++;
        item.atendimentos.push(a);
        if(a.pet)item.pets.add(a.pet);
        if(a.telefone)item.telefone=a.telefone;
        // Mantém o nome mais recente do mesmo telefone sem misturar homônimos.
        if(a.cliente)item.cliente=String(a.cliente).trim();
    });
    clientesAdmin.forEach(c=>{
        const chave = clubeChaveCliente(c.cliente, c.telefone);
        const item=mapa.get(chave);
        if(!item)return;
        if(c.telefone)item.telefone=c.telefone;
        if(c.pet)item.pets.add(c.pet);
        if(c.cliente)item.cliente=String(c.cliente).trim();
    });

    return [...mapa.values()].map(item=>{
        const ciclosCompletos=Math.floor(item.banhos/CLUBE_CONFIG.metaBanhos), cicloAtual=ciclosCompletos+1, progressoBruto=item.banhos%CLUBE_CONFIG.metaBanhos;
        const resgates=clubePetlyneResgates.filter(r=>
            r.status==='Utilizado' &&
            (r.clienteChave===item.chave || telefonesEquivalentesCliente(r.telefone, item.telefone))
        );
        const resumoPublico = resumoClubePorTelefone(item.telefone);
        const beneficios=[];
        for(let ciclo=1;ciclo<=cicloAtual;ciclo++){
            const inicio=(ciclo-1)*CLUBE_CONFIG.metaBanhos;
            const hLib=item.banhos>=inicio+CLUBE_CONFIG.marcoHidratacao, gLib=item.banhos>=inicio+CLUBE_CONFIG.metaBanhos;
            const hUse=resgates.some(r=>r.ciclo===ciclo&&r.tipoBeneficio==='hidratacao') ||
                (resumoPublico?.hidratacaoStatus==='Resgatado' && Number(resumoPublico?.hidratacaoCiclo)===ciclo);
            const gUse=resgates.some(r=>r.ciclo===ciclo&&r.tipoBeneficio==='banhoGratis') ||
                (resumoPublico?.banhoGratisStatus==='Resgatado' && Number(resumoPublico?.banhoGratisCiclo)===ciclo);
            const hReservado=resumoPublico?.hidratacaoStatus==='Reservado' && Number(resumoPublico?.hidratacaoCiclo)===ciclo;
            const gReservado=resumoPublico?.banhoGratisStatus==='Reservado' && Number(resumoPublico?.banhoGratisCiclo)===ciclo;
            if(hLib)beneficios.push({tipo:'hidratacao',ciclo,liberado:true,utilizado:hUse,reservado:hReservado,protocolo:resumoPublico?.hidratacaoProtocolo,pet:resumoPublico?.hidratacaoPet});
            if(gLib)beneficios.push({tipo:'banhoGratis',ciclo,liberado:true,utilizado:gUse,reservado:gReservado,protocolo:resumoPublico?.banhoGratisProtocolo,pet:resumoPublico?.banhoGratisPet});
        }
        const pendentes=beneficios.filter(b=>!b.utilizado&&!b.reservado);
        let progresso=progressoBruto;
        if(progressoBruto===0&&item.banhos>0&&pendentes.some(b=>b.tipo==='banhoGratis'&&b.ciclo===ciclosCompletos))progresso=CLUBE_CONFIG.metaBanhos;
        const datas=item.atendimentos.map(a=>dataISOValidaCRM(a.data)?new Date(`${a.data}T12:00:00`):null).filter(Boolean).sort((a,b)=>b-a);
        const ultimaVisita=datas[0]||null, primeiraVisita=datas[datas.length-1]||null, diasSemRetorno=clubeDiasDesde(ultimaVisita);
        const faltamHidratacao=progresso<CLUBE_CONFIG.marcoHidratacao?CLUBE_CONFIG.marcoHidratacao-progresso:0;
        const faltamBanhoGratis=Math.max(0,CLUBE_CONFIG.metaBanhos-progresso);
        let proximaConquista='Banho grátis', faltamProxima=faltamBanhoGratis, iconeConquista='🎁';
        if(progresso<CLUBE_CONFIG.marcoHidratacao){proximaConquista='Hidratação';faltamProxima=faltamHidratacao;iconeConquista='💧';}
        if(pendentes.length){proximaConquista=nomeBeneficioClube(pendentes[0].tipo);faltamProxima=0;iconeConquista=pendentes[0].tipo==='hidratacao'?'💧':'🎁';}
        let prioridade=0;
        if(pendentes.length)prioridade=100+pendentes.length;
        else if(faltamProxima===1)prioridade=90;
        else if(faltamProxima===2)prioridade=80;
        else if(diasSemRetorno!==null&&diasSemRetorno>=45)prioridade=70;
        else prioridade=Math.max(1,50-faltamProxima);
        return {...item,pets:[...item.pets],ciclosCompletos,cicloAtual:progresso===CLUBE_CONFIG.metaBanhos?ciclosCompletos:cicloAtual,progresso,beneficios,beneficiosPendentes:pendentes,beneficiosReservados:beneficios.filter(b=>b.reservado&&!b.utilizado),resgates,faltamHidratacao,faltamBanhoGratis,proximaConquista,faltamProxima,iconeConquista,ultimaVisita,primeiraVisita,diasSemRetorno,prioridade};
    }).sort((a,b)=>b.prioridade-a.prioridade||b.banhos-a.banhos||a.cliente.localeCompare(b.cliente,'pt-BR'));
}

function nomeBeneficioClube(tipo) { return tipo==='hidratacao'?'Hidratação':'Banho grátis'; }
function definirFiltroClube(filtro){
    clubeFiltroAtivo=filtro||'todos';
    const select=document.getElementById('clubeFiltro'); if(select)select.value=clubeFiltroAtivo;
    document.querySelectorAll('[data-clube-filtro]').forEach(b=>b.classList.toggle('active',b.dataset.clubeFiltro===clubeFiltroAtivo));
    renderizarClubePetlyne();
}

function renderizarIndicadoresClube(dados) {
    const alvo=document.getElementById('clubeIndicadores'); if(!alvo)return;
    const pendentes=dados.reduce((s,i)=>s+i.beneficiosPendentes.length,0);
    const perto=dados.filter(i=>!i.beneficiosPendentes.length&&i.faltamProxima<=2).length;
    const totalBanhos=dados.reduce((s,i)=>s+i.banhos,0);
    const recorrentes=dados.filter(i=>i.banhos>=2).length;
    const fidelizacao=dados.length?Math.round(recorrentes/dados.length*100):0;
    const resgatados=clubePetlyneResgates.filter(r=>r.status==='Utilizado').length;
    alvo.innerHTML=`
      <article class="clube-kpi-main"><span class="clube-kpi-icon">👥</span><div><small>Participantes</small><strong>${dados.length}</strong><em>${recorrentes} recorrentes</em></div></article>
      <article><span class="clube-kpi-icon">🔥</span><div><small>Próximos do prêmio</small><strong>${perto}</strong><em>faltam até 2 banhos</em></div></article>
      <article class="${pendentes?'clube-kpi-alert':''}"><span class="clube-kpi-icon">🏆</span><div><small>Benefícios liberados</small><strong>${pendentes}</strong><em>aguardando utilização</em></div></article>
      <article><span class="clube-kpi-icon">❤️</span><div><small>Banhos no Clube</small><strong>${totalBanhos}</strong><em>atendimentos LYNE</em></div></article>
      <article><span class="clube-kpi-icon">⭐</span><div><small>Índice de fidelidade</small><strong>${fidelizacao}%</strong><em>${resgatados} resgates registrados</em></div></article>`;
}

function renderizarInteligenciaClube(dados){
    const alvo=document.getElementById('clubeInteligencia'); if(!alvo)return;
    const prioridade=dados.filter(i=>i.beneficiosPendentes.length||i.faltamProxima<=2).slice(0,4);
    const ranking=[...dados].sort((a,b)=>b.banhos-a.banhos).slice(0,4);
    const inativos=dados.filter(i=>i.diasSemRetorno!==null&&i.diasSemRetorno>=45).length;
    const top=ranking[0];
    alvo.innerHTML=`<section class="clube-priority-panel"><div class="clube-panel-title"><div><span>PRIORIDADE INTELIGENTE</span><h3>Quem merece atenção agora</h3></div><button type="button" onclick="definirFiltroClube('prioridade')">Ver todos</button></div>
      <div class="clube-priority-list">${prioridade.length?prioridade.map((i,idx)=>`<div><b>${i.beneficiosPendentes.length?'🏆':i.iconeConquista}</b><span><strong>${escaparHTMLCRM(i.cliente)}</strong><small>${i.beneficiosPendentes.length?'Benefício disponível':`Falta${i.faltamProxima===1?'':'m'} ${i.faltamProxima} banho${i.faltamProxima===1?'':'s'} para ${i.proximaConquista.toLowerCase()}`}</small></span><em>#${idx+1}</em></div>`).join(''):'<p class="clube-panel-empty">Nenhuma ação prioritária neste momento.</p>'}</div></section>
      <section class="clube-ranking-panel"><div class="clube-panel-title"><div><span>DESTAQUES DO CLUBE</span><h3>Clientes mais fiéis</h3></div></div><div class="clube-ranking-list">${ranking.map((i,idx)=>`<div><span class="clube-rank-medal">${['🥇','🥈','🥉','⭐'][idx]}</span><span><strong>${escaparHTMLCRM(i.cliente)}</strong><small>${escaparHTMLCRM(i.pets.join(', '))}</small></span><b>${i.banhos}</b></div>`).join('')}</div><p class="clube-insight-note">${top?`${escaparHTMLCRM(top.cliente)} lidera com ${top.banhos} banhos.`:'Ainda não há dados.'} ${inativos?`${inativos} cliente(s) estão há 45+ dias sem retorno.`:'A carteira está ativa.'}</p></section>`;
}

function clubeEtapasHTML(progresso){
    return `<div class="clube-milestone-track">${Array.from({length:10},(_,idx)=>{const n=idx+1,done=progresso>=n,cls=done?'done':'';const icon=n===5?'💧':n===10?'🎁':n;return `<span class="${cls} ${n===5||n===10?'milestone':''}" title="${n===5?'Hidratação':n===10?'Banho grátis':`Banho ${n}`}">${icon}</span>`;}).join('')}</div>`;
}

function renderizarClubePetlyne() {
    const alvo=document.getElementById('clubeLista'); if(!alvo)return;
    const todos=calcularClientesClubePetlyne(); renderizarIndicadoresClube(todos); renderizarInteligenciaClube(todos);
    const busca=normalizarTextoCliente(document.getElementById('clubeBusca')?.value||'');
    const filtro=clubeFiltroAtivo||document.getElementById('clubeFiltro')?.value||'todos';
    let dados=todos;
    if(busca)dados=dados.filter(i=>normalizarTextoCliente(`${i.cliente} ${i.telefone} ${i.pets.join(' ')}`).includes(busca));
    if(filtro==='beneficios')dados=dados.filter(i=>i.beneficiosPendentes.length>0);
    if(filtro==='prioridade')dados=dados.filter(i=>i.beneficiosPendentes.length||i.faltamProxima<=2||i.diasSemRetorno>=45);
    if(filtro==='hidratacao')dados=dados.filter(i=>!i.beneficiosPendentes.length&&i.progresso<5&&i.faltamHidratacao<=3);
    if(filtro==='banhoGratis')dados=dados.filter(i=>!i.beneficiosPendentes.length&&i.progresso>=5&&i.faltamBanhoGratis<=3);
    if(filtro==='inativos')dados=dados.filter(i=>i.diasSemRetorno!==null&&i.diasSemRetorno>=45);
    if(filtro==='resgatados')dados=dados.filter(i=>i.resgates.length>0);
    const titulos={todos:['Jornada dos clientes','Ordenados automaticamente por prioridade.'],prioridade:['Clientes prioritários','Benefícios, conquistas próximas e ausência prolongada.'],hidratacao:['Próximos da hidratação','Clientes a até 3 banhos da primeira conquista.'],banhoGratis:['Próximos do banho grátis','Clientes a até 3 banhos da principal recompensa.'],beneficios:['Benefícios liberados','Prontos para registrar a utilização.'],inativos:['Clientes sem retorno','Participantes há 45 dias ou mais sem novo banho.'],resgatados:['Histórico de conquistas','Clientes que já utilizaram benefícios.']};
    const [titulo,sub]=titulos[filtro]||titulos.todos;
    const t=document.getElementById('clubeListaTitulo'),st=document.getElementById('clubeListaSubtitulo'),ct=document.getElementById('clubeContagemLista'); if(t)t.textContent=titulo;if(st)st.textContent=sub;if(ct)ct.textContent=`${dados.length} cliente${dados.length===1?'':'s'}`;
    if(!dados.length){alvo.innerHTML='<div class="crm-empty-state clube-empty-premium"><strong>Nenhum cliente neste estágio.</strong><span>Quando houver movimentação, ela aparecerá automaticamente aqui.</span></div>';return;}
    alvo.innerHTML=dados.map(i=>{
        const pct=Math.min(100,(i.progresso/CLUBE_CONFIG.metaBanhos)*100);
        const pendentes=i.beneficiosPendentes.map(b=>`<div class="clube-beneficio-disponivel clube-reward-card"><div class="clube-reward-icon">${b.tipo==='hidratacao'?'💧':'🎁'}</div><div><span>BENEFÍCIO LIBERADO • CICLO ${b.ciclo}</span><strong>${nomeBeneficioClube(b.tipo)}</strong><small>Pronto para utilização</small></div><button type="button" onclick="registrarResgateClube('${i.chave.replace(/'/g,"\\'")}', '${b.tipo}', ${b.ciclo})">Registrar uso</button></div>`).join('');

        const reservados=(i.beneficiosReservados||[]).map(b=>`<div class="clube-beneficio-disponivel clube-reward-card clube-reward-reserved"><div class="clube-reward-icon">🔒</div><div><span>BENEFÍCIO RESERVADO • CICLO ${b.ciclo}</span><strong>${nomeBeneficioClube(b.tipo)}</strong><small>${b.pet?`Pet: ${escaparHTMLCRM(b.pet)} • `:""}Protocolo ${escaparHTMLCRM(b.protocolo||"")}</small></div><span class="clube-reserva-badge">Reservado</span></div>`).join('');
        const historico=i.resgates.slice(0,6).map(r=>{const d=clubeDataParaDate(r.criadoEm);return `<li><span>${r.tipoBeneficio==='hidratacao'?'💧':'🎁'}</span><div><strong>${nomeBeneficioClube(r.tipoBeneficio)}</strong><small>Ciclo ${r.ciclo} • ${d?d.toLocaleDateString('pt-BR'):'data indisponível'}</small></div></li>`;}).join('');
        const alertaInativo=i.diasSemRetorno!==null&&i.diasSemRetorno>=45;
        const classe=i.beneficiosPendentes.length?'reward-ready':i.faltamProxima<=2?'near-reward':alertaInativo?'inactive-member':'';
        return `<article class="clube-card clube-loyalty-card ${classe}">
          <header class="clube-card-head"><div class="clube-member-avatar">${i.pets.length>1?'🐾':'🐶'}</div><div class="clube-member-main"><span class="clube-member-tier">CICLO ${i.cicloAtual}</span><h3>${escaparHTMLCRM(i.cliente)}</h3><p>${escaparHTMLCRM(i.pets.join(' • ')||'Pet não informado')}</p><small>${i.telefone?escaparHTMLCRM(i.telefone):'Telefone não informado'}</small></div><div class="clube-total"><strong>${i.banhos}</strong><span>banhos</span></div></header>
          <div class="clube-progress-summary"><div><span>Progresso da jornada</span><strong>${i.progresso} / ${CLUBE_CONFIG.metaBanhos}</strong></div><div class="clube-progress"><i style="width:${pct}%"></i></div></div>
          ${clubeEtapasHTML(i.progresso)}
          <div class="clube-next-achievement"><span>${i.iconeConquista}</span><div><small>${i.beneficiosPendentes.length?'CONQUISTA DISPONÍVEL':'PRÓXIMA CONQUISTA'}</small><strong>${escaparHTMLCRM(i.proximaConquista)}</strong><p>${i.beneficiosPendentes.length?'Registre o uso para manter o ciclo atualizado.':`Falta${i.faltamProxima===1?'':'m'} ${i.faltamProxima} banho${i.faltamProxima===1?'':'s'}.`}</p></div></div>
          <div class="clube-member-meta"><div><small>Última visita</small><strong>${clubeFormatarData(i.ultimaVisita)}</strong></div><div><small>Cliente desde</small><strong>${i.primeiraVisita?i.primeiraVisita.toLocaleDateString('pt-BR',{month:'short',year:'numeric'}).replace('.',''):'—'}</strong></div><div><small>Resgates</small><strong>${i.resgates.length}</strong></div></div>
          ${alertaInativo?`<div class="clube-inactive-alert">⚠️ Há ${i.diasSemRetorno} dias sem novo atendimento LYNE.</div>`:''}
          ${pendentes?`<div class="clube-beneficios">${reservados}${pendentes}</div>`:''}
          ${historico?`<details class="clube-historico clube-history-premium"><summary>Ver histórico de benefícios <span>＋</span></summary><ul>${historico}</ul></details>`:''}
        </article>`;
    }).join('');
}

async function registrarResgateClube(clienteChave, tipoBeneficio, ciclo) {
    const cliente = calcularClientesClubePetlyne().find(i => i.chave === clienteChave);
    if (!cliente) {
        alert('Não foi possível localizar o cliente no Clube PetLyne. Atualize a página e tente novamente.');
        return;
    }
    const jaUtilizado = clubePetlyneResgates.some(r => r.clienteChave === clienteChave && r.tipoBeneficio === tipoBeneficio && r.ciclo === ciclo && r.status === 'Utilizado');
    if (jaUtilizado) {
        alert('Este benefício já possui utilização registrada.');
        return;
    }
    const beneficio = nomeBeneficioClube(tipoBeneficio);
    if (!confirm(`Confirmar a utilização de ${beneficio.toLowerCase()} para ${cliente.cliente}, referente ao ciclo ${ciclo}?`)) return;
    try {
        await db.collection('clubePetlyneResgates').add({
            clienteChave,
            cliente: cliente.cliente,
            telefone: cliente.telefone || '',
            pets: cliente.pets,
            tipoBeneficio,
            ciclo,
            status: 'Utilizado',
            criadoEm: firebase.firestore.FieldValue.serverTimestamp()
        });
        await carregarClubePetlyneResgates();
        await atualizarResumoClubeAposMudanca(cliente.telefone);
        renderizarClubePetlyne();
        alert(`${beneficio} registrada como utilizada com sucesso.`);
    } catch (erro) {
        console.error('Erro ao registrar utilização do benefício:', erro);
        alert('Não foi possível registrar a utilização. Verifique as permissões do Firebase e tente novamente.');
    }
}

async function atualizarClubePetlyne() {
    invalidarDadosAdminV917(["agendamentos","clientes","clientesExcluidos","clubePetlyneResumo","clubePetlyneResgates"]);
    const botao = document.querySelector('#secao-clube .secondary-button');
    if (botao) { botao.disabled = true; botao.textContent = 'Atualizando...'; }
    try {
        invalidarCacheModulo("agendamentos", "clientes", "clubeResgates"); await Promise.all([executarCargaUnica("agendamentos", () => carregarAgendamentos(true), true), executarCargaUnica("clientes", () => carregarClientesAdmin(true), true), executarCargaUnica("clubeResgates", () => carregarClubePetlyneResgates(true), true), carregarClubePetlyneResumos()]);
        await sincronizarResumosClubePetlyne();
        renderizarClubePetlyne();
    } finally {
        if (botao) { botao.disabled = false; botao.textContent = 'Atualizar Clube'; }
    }
}


function escaparHtmlLogs(valor) {
    return String(valor ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

function dataLogComoDate(valor) {
    if (!valor) return null;
    const data = valor.toDate ? valor.toDate() : new Date(valor);
    return Number.isNaN(data.getTime()) ? null : data;
}

function atualizarPainelSaudeSistema() {
    const limite24h = Date.now() - (24 * 60 * 60 * 1000);
    const recentes = logsSistemaAdmin.filter(item => {
        const data = dataLogComoDate(item.criadoEm);
        return data && data.getTime() >= limite24h;
    });
    const erros = recentes.filter(item => (item.nivel || "erro") === "erro" && !item.resolvido);
    const avisos = recentes.filter(item => item.nivel === "aviso" && !item.resolvido);
    const retentativas = recentes.filter(item => Number(item.tentativa || 0) > 1 || /tentativa [2-9]/i.test(String(item.detalhes || "")));

    const contagemModulo = {};
    [...erros, ...avisos].forEach(item => {
        const nome = item.modulo || "Sistema";
        contagemModulo[nome] = (contagemModulo[nome] || 0) + 1;
    });
    const moduloCritico = Object.entries(contagemModulo).sort((a, b) => b[1] - a[1])[0];
    const ultimo = recentes.find(item => !item.resolvido);

    const statusEl = document.getElementById("saudeStatusAtual");
    const descEl = document.getElementById("saudeStatusDescricao");
    const card = statusEl?.closest(".status-card");
    let status = "Saudável";
    let descricao = "Nenhum erro pendente nas últimas 24 horas";
    let classe = "healthy";
    if (erros.length >= 5) { status = "Crítico"; descricao = `${erros.length} erros pendentes nas últimas 24 horas`; classe = "critical"; }
    else if (erros.length > 0) { status = "Atenção"; descricao = `${erros.length} erro(s) pendente(s) nas últimas 24 horas`; classe = "attention"; }
    else if (avisos.length > 0) { status = "Estável"; descricao = `${avisos.length} aviso(s) sem falha crítica`; classe = "stable"; }
    if (statusEl) statusEl.textContent = status;
    if (descEl) descEl.textContent = descricao;
    if (card) card.className = `system-health-card status-card ${classe}`;

    const setText = (id, valor) => { const el = document.getElementById(id); if (el) el.textContent = valor; };
    setText("saudeErros24h", erros.length);
    setText("saudeAvisos24h", avisos.length);
    setText("saudeRetentativas24h", retentativas.length);
    setText("saudeModuloCritico", moduloCritico?.[0] || "Nenhum");
    setText("saudeModuloCriticoQtd", moduloCritico ? `${moduloCritico[1]} ocorrência(s) recente(s)` : "Sem ocorrências recentes");
    setText("saudeUltimoIncidente", ultimo?.codigo || ultimo?.funcao || "Nenhum");
    setText("saudeUltimoIncidenteData", ultimo ? dataLogParaTexto(ultimo.criadoEm) : "Sistema sem falhas recentes");

    const limite48h = Date.now() - (48 * 60 * 60 * 1000);
    const anteriores = logsSistemaAdmin.filter(item => { const data = dataLogComoDate(item.criadoEm); return data && data.getTime() >= limite48h && data.getTime() < limite24h && (item.nivel || "erro") === "erro"; });
    const variacao = anteriores.length ? Math.round(((erros.length - anteriores.length) / anteriores.length) * 100) : (erros.length ? 100 : 0);
    setText("saudeErrosTendencia", `${variacao > 0 ? "↑" : variacao < 0 ? "↓" : "→"} ${Math.abs(variacao)}% versus as 24h anteriores`);
    const score = Math.max(0, Math.min(100, 100 - (erros.length * 12) - (avisos.length * 4) - (retentativas.length * 2)));
    setText("healthScoreValue", `${score}%`); setText("healthScoreLabel", score >= 95 ? "Excelente" : score >= 80 ? "Estável" : score >= 60 ? "Atenção" : "Crítico");
    setText("healthScoreHeadline", score >= 95 ? "Sistema operando normalmente" : score >= 80 ? "Sistema estável com pontos de atenção" : score >= 60 ? "Incidentes exigem acompanhamento" : "Intervenção recomendada");
    const ring = document.getElementById("healthScoreRing"); if (ring) ring.style.setProperty("--score", `${score * 3.6}deg`);
    renderizarMetricasMonitoramento();
}

async function alternarResolucaoLog(id, resolvidoAtual) {
    try {
        await db.collection("logsSistema").doc(id).update({
            resolvido: !resolvidoAtual,
            resolvidoEm: !resolvidoAtual ? firebase.firestore.FieldValue.serverTimestamp() : null
        });
        const log = logsSistemaAdmin.find(item => item.id === id);
        if (log) log.resolvido = !resolvidoAtual;
        renderizarLogsSistema();
    } catch (error) {
        console.error("Erro ao atualizar status do log:", error);
        alert("Não foi possível atualizar o status deste log.");
    }
}

async function carregarLogsSistema(forcar = false) {
    if (!forcar && cacheModuloValido("logs")) {
        renderizarLogsSistema();
        return;
    }

    const snapshot = await consultaAdminV917("logsSistema", db.collection("logsSistema").orderBy("criadoEm", "desc").limit(100));

    logsSistemaAdmin = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    atualizarPainelSaudeSistema();
    estadoCargaModulos.logs.carregado = true;
    estadoCargaModulos.logs.atualizadoEm = Date.now();
    renderizarLogsSistema();
}

function dataLogParaTexto(valor) {
    if (!valor) return "Agora";
    const data = valor.toDate ? valor.toDate() : new Date(valor);
    return Number.isNaN(data.getTime()) ? "Data indisponível" : data.toLocaleString("pt-BR");
}

function renderizarLogsSistema() {
    const lista = document.getElementById("listaLogsSistema");
    if (!lista) return;

    const filtroModulo = document.getElementById("filtroModuloLogs")?.value || "";
    const filtroNivel = document.getElementById("filtroNivelLogs")?.value || "";
    const filtroStatus = document.getElementById("filtroStatusLogs")?.value || "";
    const busca = (document.getElementById("buscaLogsSistema")?.value || "").toLowerCase().trim();

    let dados = logsSistemaAdmin.filter(item => {
        if (filtroModulo && item.modulo !== filtroModulo) return false;
        if (filtroNivel && item.nivel !== filtroNivel) return false;
        if (filtroStatus === "pendente" && item.resolvido) return false;
        if (filtroStatus === "resolvido" && !item.resolvido) return false;
        if (!busca) return true;
        return [item.modulo, item.funcao, item.codigo, item.mensagem, item.origem]
            .some(valor => String(valor || "").toLowerCase().includes(busca));
    });
    const totalOriginal = dados.length;
    if (document.getElementById("agruparEventosIguais")?.checked) {
        const grupos = new Map();
        dados.forEach(item => { const chave = [item.modulo,item.codigo,item.funcao,item.mensagem,item.resolvido].join("|"); const grupo=grupos.get(chave); if(grupo){grupo.ocorrencias=(grupo.ocorrencias||1)+1; grupo.ids.push(item.id); grupo.primeiraOcorrencia=item.criadoEm;} else grupos.set(chave,{...item,ocorrencias:1,ids:[item.id]}); });
        dados = [...grupos.values()];
    }
    const resumo = document.getElementById("eventosQuantidadeResumo"); if(resumo) resumo.textContent = `${totalOriginal} evento(s) · ${dados.length} grupo(s)`;

    if (!dados.length) {
        lista.innerHTML = `<div class="logs-empty">Nenhum log encontrado para os filtros selecionados.</div>`;
        return;
    }

    lista.innerHTML = dados.map(item => `
        <article class="system-log-card ${escaparHtmlLogs(item.nivel || "erro")} ${item.resolvido ? "resolved" : ""}">
            <div class="system-log-head">
                <div><strong>${escaparHtmlLogs(item.modulo || "Sistema")}</strong><span>${escaparHtmlLogs(item.origem || "Aplicação")}</span></div>
                <time>${escaparHtmlLogs(dataLogParaTexto(item.criadoEm))}</time>
            </div>
            <div class="system-log-body">
                <div class="system-log-tags">
                    <span class="system-log-level">${escaparHtmlLogs(item.nivel || "erro")}</span>
                    <span class="system-log-status">${item.resolvido ? "Resolvido" : "Pendente"}</span>
                    ${item.ocorrencias > 1 ? `<span class="system-log-count">${item.ocorrencias} ocorrências</span>` : ""}
                </div>
                <strong>${escaparHtmlLogs(item.codigo || item.funcao || "Erro não classificado")}</strong>
                <p>${escaparHtmlLogs(item.mensagem || "Sem mensagem técnica.")}</p>
                ${item.detalhes ? `<details><summary>Detalhes técnicos</summary><pre>${escaparHtmlLogs(item.detalhes)}</pre></details>` : ""}
                <button type="button" class="system-log-resolve-button" onclick="alternarResolucaoLog('${item.id}', ${Boolean(item.resolvido)})">
                    ${item.resolvido ? "Reabrir ocorrência" : "Marcar como resolvido"}
                </button>
            </div>
        </article>
    `).join("");
    atualizarPainelSaudeSistema();
}

async function atualizarLogsSistema() {
    invalidarDadosAdminV917(["logsSistema"]);
    invalidarCacheModulo("logs");
    await carregarLogsSistema(true);
}



// V6.8 - Observabilidade detalhada do Firestore, sem leituras adicionais
const MONITORAMENTO_STORAGE_KEY = 'petlyne_monitoramento_v68';
const MONITORAMENTO_JANELA_REPETICAO_MS = 120000;
const monitoramentoSessao = { leituras:0, gravacoes:0, exclusoes:0, operacoes:0, duracaoTotal:0 };
let monitoramentoAutoRefresh = null;
let monitoramentoInstrumentado = false;

function dataChaveMonitoramento(){ return new Date().toISOString().slice(0,10); }
function estruturaMetricasVazia(){ return { versao:68, data:dataChaveMonitoramento(), leituras:0, gravacoes:0, exclusoes:0, operacoes:0, duracaoTotal:0, colecoes:{}, operacoesDetalhadas:{}, lentas:[], desperdicios:[], eventosRecentes:[] }; }
function carregarMetricasMonitoramento(){
    try {
        const d=JSON.parse(localStorage.getItem(MONITORAMENTO_STORAGE_KEY)||'null');
        return d && d.data===dataChaveMonitoramento() ? d : estruturaMetricasVazia();
    } catch(_){ return estruturaMetricasVazia(); }
}
function salvarMetricasMonitoramento(d){ try{ localStorage.setItem(MONITORAMENTO_STORAGE_KEY,JSON.stringify(d)); }catch(_){} }
function textoCaminhoFirestore(valor){
    if(!valor) return '';
    if(typeof valor==='string') return valor;
    if(Array.isArray(valor.segments)) return valor.segments.join('/');
    if(Array.isArray(valor._parts)) return valor._parts.join('/');
    try{ if(typeof valor.canonicalString==='function') return valor.canonicalString(); }catch(_){}
    try{ const t=String(valor); return t==='[object Object]'?'':t; }catch(_){ return ''; }
}
function caminhoRefFirestore(ref){
    const candidatos=[ref?.path,ref?._delegate?.path,ref?._query?.path,ref?._delegate?._query?.path,ref?._key?.path,ref?._delegate?._key?.path,ref?.parent?.path,ref?._delegate?.parent?.path];
    for(const c of candidatos){ const p=textoCaminhoFirestore(c); if(p && !/^\[object/.test(p)) return p.replace(/^projects\/[^/]+\/databases\/[^/]+\/documents\//,''); }
    return '';
}
function nomeColecaoRef(ref){
    const p=caminhoRefFirestore(ref);
    if(p){ const partes=p.split('/').filter(Boolean); if(partes.length) return partes[0]; }
    try{ const id=ref?.id||ref?._delegate?.id; const pai=ref?.parent?.id||ref?._delegate?.parent?.id; return pai||id||'desconhecida'; }catch(_){ return 'desconhecida'; }
}
function origemChamadaMonitorada(){
    try{
        const linhas=String(new Error().stack||'').split('\n').slice(2);
        for(const linha of linhas){
            if(/registrarOperacaoMonitorada|origemChamadaMonitorada|envolvida|firebase-firestore|gstatic|Promise/.test(linha)) continue;
            const m=linha.match(/at\s+([^\s(]+).*?(dashboard\.js|app\.js):(\d+):(\d+)/) || linha.match(/(dashboard\.js|app\.js):(\d+):(\d+)/);
            if(m){
                if(m.length===5) return { funcao:m[1]||'função anônima', arquivo:m[2], linha:Number(m[3]||0) };
                return { funcao:'função anônima', arquivo:m[1], linha:Number(m[2]||0) };
            }
        }
    }catch(_){}
    return { funcao:'não identificada', arquivo:'', linha:0 };
}
function assinaturaResultado(snapshot){
    try{
        if(snapshot?.docs){ const ids=snapshot.docs.slice(0,8).map(d=>d.id).join(','); return `${snapshot.size}|${ids}`; }
        if(snapshot?.id) return `doc:${snapshot.id}:${snapshot.exists}`;
    }catch(_){}
    return '';
}
function assinaturaOperacao(tipo,colecao,origem,ref){
    const caminho=caminhoRefFirestore(ref);
    let query='';
    try{ query=String(ref?._delegate?._query || ref?._query || '').slice(0,500); }catch(_){}
    return `${tipo}|${colecao}|${origem.arquivo}:${origem.linha}|${origem.funcao}|${caminho}|${query}`;
}
function recalcularDesperdicios(d){
    const itens=Object.values(d.operacoesDetalhadas||{}).map(x=>{
        const evitaveis=Math.max(0,(x.repeticoes||0));
        const leiturasEvitaveis=x.tipo==='leitura' ? Math.max(0,(x.documentosRepetidos||0)) : 0;
        return {...x,evitaveis,leiturasEvitaveis};
    }).filter(x=>x.evitaveis>0 || x.execucoes>=5).sort((a,b)=>(b.leiturasEvitaveis-a.leiturasEvitaveis)||(b.execucoes-a.execucoes)).slice(0,12);
    d.desperdicios=itens;
}
function registrarOperacaoMonitorada({tipo,ref,quantidade=1,duracao=0,sucesso=true,resultado=null,origem=null,operacaoManual=''}){
    const d=carregarMetricasMonitoramento();
    const qtd=Math.max(0,Number(quantidade||0)); const ms=Math.max(0,Math.round(Number(duracao||0)));
    const colecao=nomeColecaoRef(ref); const org=origem||origemChamadaMonitorada();
    const assinatura=assinaturaOperacao(tipo,colecao,org,ref); const agora=Date.now(); const fingerprint=assinaturaResultado(resultado);
    if(tipo==='leitura'){ d.leituras+=qtd; monitoramentoSessao.leituras+=qtd; }
    if(tipo==='gravacao'){ d.gravacoes+=qtd||1; monitoramentoSessao.gravacoes+=qtd||1; }
    if(tipo==='exclusao'){ d.exclusoes+=qtd||1; monitoramentoSessao.exclusoes+=qtd||1; }
    d.operacoes++; d.duracaoTotal+=ms; monitoramentoSessao.operacoes++; monitoramentoSessao.duracaoTotal+=ms;
    const c=d.colecoes[colecao]=d.colecoes[colecao]||{leituras:0,gravacoes:0,exclusoes:0,operacoes:0,duracaoTotal:0};
    c.operacoes++; c.duracaoTotal+=ms; if(tipo==='leitura')c.leituras+=qtd; if(tipo==='gravacao')c.gravacoes+=qtd||1; if(tipo==='exclusao')c.exclusoes+=qtd||1;
    const op=d.operacoesDetalhadas[assinatura]=d.operacoesDetalhadas[assinatura]||{assinatura,tipo,colecao,funcao:operacaoManual||org.funcao,arquivo:org.arquivo,linha:org.linha,execucoes:0,documentos:0,duracaoTotal:0,repeticoes:0,documentosRepetidos:0,ultimoFingerprint:'',ultimaExecucao:0,erros:0};
    op.execucoes++; op.documentos+=qtd; op.duracaoTotal+=ms; if(!sucesso)op.erros++;
    if(op.ultimaExecucao && agora-op.ultimaExecucao<=MONITORAMENTO_JANELA_REPETICAO_MS){ op.repeticoes++; if(fingerprint && fingerprint===op.ultimoFingerprint) op.documentosRepetidos+=qtd; }
    op.ultimaExecucao=agora; if(fingerprint)op.ultimoFingerprint=fingerprint;
    const evento={tipo,colecao,funcao:op.funcao,arquivo:op.arquivo,linha:op.linha,quantidade:qtd,duracao:ms,sucesso,horario:new Date().toISOString(),assinatura};
    d.eventosRecentes.unshift(evento); d.eventosRecentes=d.eventosRecentes.slice(0,80);
    d.lentas.push(evento); d.lentas=d.lentas.sort((a,b)=>b.duracao-a.duracao).slice(0,30);
    recalcularDesperdicios(d); salvarMetricasMonitoramento(d);
    if(document.getElementById('monitoramento-firestore')?.classList.contains('active')) renderizarMetricasMonitoramento();
}
function instalarMonitorFirestore(){
    if(monitoramentoInstrumentado || !window.firebase?.firestore) return; monitoramentoInstrumentado=true;
    const fs=firebase.firestore;
    const medir=(proto,metodo,tipo,qtdFn)=>{
        if(!proto||typeof proto[metodo]!=='function'||proto[metodo].__petlyneMonitorado)return;
        const original=proto[metodo];
        const envolvida=function(...args){
            const inicio=performance.now(), ref=this, origem=origemChamadaMonitorada(); let retorno;
            try{ retorno=original.apply(this,args); }catch(e){ if(!(tipo==='leitura'&&args[0]?.source==='cache'))registrarOperacaoMonitorada({tipo,ref,quantidade:1,duracao:performance.now()-inicio,sucesso:false,origem}); throw e; }
            if(!retorno || typeof retorno.then!=='function'){registrarOperacaoMonitorada({tipo,ref,quantidade:1,duracao:performance.now()-inicio,sucesso:true,origem});return retorno;}
            return Promise.resolve(retorno).then(r=>{ if(tipo==='leitura' && r?.metadata?.fromCache)return r; let q=1; try{q=qtdFn?qtdFn(r):1}catch(_){} registrarOperacaoMonitorada({tipo,ref,quantidade:q,duracao:performance.now()-inicio,sucesso:true,resultado:r,origem}); return r; },e=>{ if(!(tipo==='leitura'&&args[0]?.source==='cache'))registrarOperacaoMonitorada({tipo,ref,quantidade:1,duracao:performance.now()-inicio,sucesso:false,origem}); throw e; });
        };
        envolvida.__petlyneMonitorado=true; proto[metodo]=envolvida;
    };
    medir(fs.Query?.prototype,'get','leitura',s=>Math.max(1,Number(s?.size||0)));
    medir(fs.DocumentReference?.prototype,'get','leitura',()=>1);
    medir(fs.DocumentReference?.prototype,'set','gravacao'); medir(fs.DocumentReference?.prototype,'update','gravacao'); medir(fs.DocumentReference?.prototype,'delete','exclusao'); medir(fs.CollectionReference?.prototype,'add','gravacao');
    // Lotes: registra cada item somente no commit, sem consultas adicionais.
    const bp=fs.WriteBatch?.prototype;
    if(bp && !bp.__petlyneMonitorado){
        ['set','update','delete'].forEach(m=>{ if(typeof bp[m]!=='function')return; const o=bp[m]; bp[m]=function(ref,...args){ this.__petlyneItens=this.__petlyneItens||[]; this.__petlyneItens.push({tipo:m==='delete'?'exclusao':'gravacao',ref,origem:origemChamadaMonitorada()}); return o.call(this,ref,...args); }; });
        if(typeof bp.commit==='function'){ const oc=bp.commit; bp.commit=function(...args){ const inicio=performance.now(), itens=[...(this.__petlyneItens||[])]; return Promise.resolve(oc.apply(this,args)).then(r=>{ const dur=(performance.now()-inicio)/Math.max(1,itens.length); itens.forEach(i=>registrarOperacaoMonitorada({...i,quantidade:1,duracao:dur,sucesso:true})); return r; },e=>{ itens.forEach(i=>registrarOperacaoMonitorada({...i,quantidade:1,duracao:performance.now()-inicio,sucesso:false})); throw e; }); }; }
        bp.__petlyneMonitorado=true;
    }
    const tp=fs.Transaction?.prototype;
    medir(tp,'get','leitura',r=>r?.docs?Math.max(1,r.size):1); medir(tp,'set','gravacao'); medir(tp,'update','gravacao'); medir(tp,'delete','exclusao');
}
setTimeout(instalarMonitorFirestore,0);

function abrirAbaMonitoramento(aba){ document.querySelectorAll('.monitoring-panel').forEach(x=>x.classList.remove('active')); document.querySelectorAll('.monitoring-tab').forEach(x=>x.classList.toggle('active',x.dataset.monitoringTab===aba)); document.getElementById(`monitoramento-${aba}`)?.classList.add('active'); if(aba==='firestore')renderizarMetricasMonitoramento(); if(aba==='diagnostico')prepararDiagnosticoMonitoramento(); if(aba==='eventos')renderizarLogsSistema(); }
function renderizarMetricasMonitoramento(){
    const d=carregarMetricasMonitoramento(), media=d.operacoes?Math.round(d.duracaoTotal/d.operacoes):0, s=monitoramentoSessao;
    const txt=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v};
    txt('metricasLeituras',d.leituras.toLocaleString('pt-BR')); txt('metricasGravacoes',d.gravacoes.toLocaleString('pt-BR')); txt('metricasExclusoes',d.exclusoes.toLocaleString('pt-BR')); txt('metricasTempoMedio',`${media} ms`); txt('metricasOperacoes',`${d.operacoes} operações medidas`);
    txt('metricasLeiturasSessao',`${s.leituras} nesta sessão`); txt('metricasGravacoesSessao',`${s.gravacoes} nesta sessão`); txt('metricasExclusoesSessao',`${s.exclusoes} nesta sessão`);
    txt('resumoLeiturasHoje',d.leituras.toLocaleString('pt-BR')); txt('resumoGravacoesHoje',d.gravacoes.toLocaleString('pt-BR')); txt('resumoExclusoesHoje',d.exclusoes.toLocaleString('pt-BR')); txt('resumoTempoMedio',`${media} ms`);
    const ranking=Object.entries(d.colecoes).map(([nome,v])=>({nome,...v,total:(v.leituras||0)+(v.gravacoes||0)+(v.exclusoes||0)})).sort((a,b)=>b.total-a.total).slice(0,10), max=Math.max(1,...ranking.map(x=>x.total));
    const rc=document.getElementById('rankingColecoesFirestore'); if(rc)rc.innerHTML=ranking.length?ranking.map(x=>`<div class="monitoring-ranking-row"><div><strong>${escaparHtmlLogs(x.nome)}</strong><span>${x.leituras} leituras · ${x.gravacoes} gravações · ${x.exclusoes} exclusões</span></div><div class="monitoring-bar"><i style="width:${Math.max(4,(x.total/max)*100)}%"></i></div><b>${x.total}</b></div>`).join(''):'<p class="logs-empty">Nenhuma operação observada ainda.</p>';
    const rl=document.getElementById('rankingOperacoesLentas'); if(rl)rl.innerHTML=d.lentas.slice(0,10).map(x=>`<div class="slow-operation"><div><strong>${escaparHtmlLogs(x.funcao||x.colecao)}</strong><span>${escaparHtmlLogs(x.colecao)} · ${escaparHtmlLogs(x.tipo)} · ${escaparHtmlLogs(x.arquivo||'')} ${x.linha?`linha ${x.linha}`:''}</span></div><b>${x.duracao} ms</b></div>`).join('')||'<p class="logs-empty">Nenhuma operação medida ainda.</p>';
    const ro=document.getElementById('rankingFuncoesFirestore'); if(ro){ const ops=Object.values(d.operacoesDetalhadas||{}).sort((a,b)=>b.documentos-a.documentos).slice(0,12); ro.innerHTML=ops.map(x=>`<div class="monitoring-ranking-row"><div><strong>${escaparHtmlLogs(x.funcao)}</strong><span>${escaparHtmlLogs(x.colecao)} · ${x.execucoes} execuções · ${x.documentos} documentos · média ${Math.round(x.duracaoTotal/Math.max(1,x.execucoes))} ms</span></div><b>${x.documentos}</b></div>`).join('')||'<p class="logs-empty">Nenhuma função medida ainda.</p>'; }
    const rd=document.getElementById('diagnosticoDesperdiciosFirestore'); if(rd){ rd.innerHTML=(d.desperdicios||[]).length?d.desperdicios.map(x=>`<article class="monitoring-waste-card"><div><span>Possível desperdício</span><strong>${escaparHtmlLogs(x.funcao)}</strong><small>${escaparHtmlLogs(x.colecao)} · ${x.execucoes} execuções</small></div><p>${x.repeticoes} repetição(ões) em até 2 minutos${x.documentosRepetidos?` com aproximadamente <b>${x.documentosRepetidos}</b> documentos iguais relidos`:''}.</p><em>Sugestão: ${x.documentosRepetidos?'usar cache curto ou impedir recarga duplicada':'revisar se todas as execuções são necessárias'}.</em></article>`).join(''):'<p class="logs-empty">Nenhum desperdício evidente detectado nesta sessão.</p>'; }
}
function exportarMetricasMonitoramento(){ const blob=new Blob([JSON.stringify({geradoEm:new Date().toISOString(),metricas:carregarMetricasMonitoramento(),logs:logsSistemaAdmin},null,2)],{type:'application/json'}); const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`petlyne-diagnostico-${dataChaveMonitoramento()}.json`;a.click();URL.revokeObjectURL(a.href); }
function limparMetricasMonitoramento(){ if(!confirm('Zerar as métricas locais observadas hoje neste navegador?'))return; salvarMetricasMonitoramento(estruturaMetricasVazia());Object.assign(monitoramentoSessao,{leituras:0,gravacoes:0,exclusoes:0,operacoes:0,duracaoTotal:0});renderizarMetricasMonitoramento(); }
function classificarEtapaDiagnostico(log){const t=`${log?.funcao||''} ${log?.codigo||''} ${log?.mensagem||''}`.toLowerCase();if(/cliente|telefone/.test(t))return 0;if(/hor[aá]rio|disponibilidade|bloqueio/.test(t))return 1;if(/salvar|gravar|transaction|permission|agendamento/.test(t))return 2;if(/whatsapp/.test(t))return 3;return 4;}
function prepararDiagnosticoMonitoramento(){const sel=document.getElementById('diagnosticoEventoSelecionado');if(!sel)return;const atual=sel.value;sel.innerHTML='<option value="">Ocorrência mais recente</option>'+logsSistemaAdmin.filter(x=>!x.resolvido).slice(0,50).map(x=>`<option value="${x.id}">${escaparHtmlLogs(dataLogParaTexto(x.criadoEm))} — ${escaparHtmlLogs(x.codigo||x.funcao||x.modulo)}</option>`).join('');sel.value=atual;renderizarDiagnosticoSelecionado();}
function renderizarDiagnosticoSelecionado(){const id=document.getElementById('diagnosticoEventoSelecionado')?.value;const log=(id?logsSistemaAdmin.find(x=>x.id===id):logsSistemaAdmin.find(x=>!x.resolvido))||null;const etapas=['Buscar cadastro','Validar horário','Salvar agendamento','Preparar WhatsApp','Finalizar'];const falha=log?classificarEtapaDiagnostico(log):-1;const fluxo=document.getElementById('diagnosticoFluxo');if(fluxo)fluxo.innerHTML=etapas.map((nome,i)=>`<div class="diagnostic-step ${!log?'neutral':i<falha?'success':i===falha?'failure':'waiting'}"><span>${!log?'—':i<falha?'✓':i===falha?'!':'·'}</span><strong>${nome}</strong><small>${!log?'Sem ocorrência selecionada':i<falha?'Etapa anterior concluída':i===falha?'Possível ponto da falha':'Não confirmado'}</small></div>`).join('<i class="diagnostic-connector"></i>');const rec=document.getElementById('diagnosticoRecomendacao');if(!rec)return;if(!log){rec.innerHTML='<strong>Nenhuma falha pendente</strong><p>O sistema não possui uma ocorrência aberta para diagnosticar.</p>';return;}const msg=String(log.mensagem||'');let acao='Abra os detalhes técnicos e reproduza a operação apenas se necessário.';if(/permission|insufficient/i.test(msg))acao='Verifique as regras do Firestore e confirme se a operação possui permissão.';else if(/unavailable|network|offline|timeout/i.test(msg))acao='Falha provavelmente temporária. Verifique conexão e retentativas antes de alterar o código.';else if(/showPicker/i.test(msg))acao='Ocorrência antiga e benigna do navegador. Marque como resolvida.';rec.innerHTML=`<div><span class="system-log-level">${escaparHtmlLogs(log.nivel||'erro')}</span><strong>${escaparHtmlLogs(log.codigo||log.funcao||'Ocorrência')}</strong></div><p>${escaparHtmlLogs(msg)}</p><h4>Ação recomendada</h4><p>${escaparHtmlLogs(acao)}</p>`;}
async function atualizarCentroMonitoramento(){await atualizarLogsSistema();renderizarMetricasMonitoramento();prepararDiagnosticoMonitoramento();const e=document.getElementById('monitoramentoUltimaAtualizacao');if(e)e.textContent=`Atualizado às ${new Date().toLocaleTimeString('pt-BR')}`;}
function iniciarAtualizacaoAutomaticaMonitoramento(){/* V9.0.17: atualização manual. */}
// Atualização do monitoramento somente mediante ação do usuário.


// ============================================================
// PROSPECT CALLBACK V7.2
// ============================================================
let prospectCallbacks = [];
const PROSPECT_CALLBACK_ESPERA_MS = 5 * 60 * 1000;

function prospectDataMs(valor) {
    if (!valor) return 0;
    if (typeof valor.toDate === "function") return valor.toDate().getTime();
    if (valor.seconds) return valor.seconds * 1000;
    const n = new Date(valor).getTime();
    return Number.isFinite(n) ? n : 0;
}

function prospectEscapar(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function prospectTempoDecorrido(ms) {
    const min = Math.max(0, Math.floor((Date.now() - ms) / 60000));
    if (min < 60) return `${min} min`;
    const h = Math.floor(min / 60), resto = min % 60;
    if (h < 24) return `${h}h ${resto}min`;
    return `${Math.floor(h / 24)}d ${h % 24}h`;
}

function prospectPrioridade(ms) {
    const min = Math.floor((Date.now() - ms) / 60000);
    if (min <= 15) return { classe:"quente", texto:"🔥 Quente" };
    if (min <= 30) return { classe:"atencao", texto:"⚠️ Atenção" };
    return { classe:"atrasado", texto:"⏰ Atrasado" };
}

async function carregarProspectCallbacks() {
    const snapshot = await consultaAdminV917("prospectCallbacks", db.collection("prospectCallbacks").orderBy("criadoEm", "desc").limit(200));
    prospectCallbacks = snapshot.docs.map(doc => ({ id:doc.id, ...doc.data() }));
}

function prospectEhElegivel(item) {
    if (item.status === "Convertido") return true;
    const criado = prospectDataMs(item.criadoEm);
    return criado > 0 && (Date.now() - criado) >= PROSPECT_CALLBACK_ESPERA_MS;
}

function renderizarProspectCallbacks() {
    const lista = document.getElementById("prospectCallbackLista");
    if (!lista) return;

    const elegiveis = prospectCallbacks.filter(prospectEhElegivel);
    const pendentes = elegiveis.filter(x => x.status === "Pendente").length;
    const contatados = elegiveis.filter(x => x.status === "Contatado").length;
    const convertidos = elegiveis.filter(x => x.status === "Convertido").length;
    const base = pendentes + contatados + convertidos;

    document.getElementById("prospectTotalPendente").textContent = pendentes;
    document.getElementById("prospectTotalContatado").textContent = contatados;
    document.getElementById("prospectTotalConvertido").textContent = convertidos;
    document.getElementById("prospectTaxaConversao").textContent = base ? `${Math.round(convertidos/base*100)}%` : "0%";

    const pesquisa = (document.getElementById("prospectPesquisa")?.value || "").replace(/\D/g,"");
    const filtro = document.getElementById("prospectFiltroStatus")?.value || "ativos";

    const dados = elegiveis.filter(item => {
        const tel = normalizarTelefoneCliente(item.telefone || item.telefoneNormalizado || "");
        if (pesquisa && !tel.includes(pesquisa)) return false;
        if (filtro === "ativos") return item.status === "Pendente" || item.status === "Contatado";
        if (filtro !== "todos" && item.status !== filtro) return false;
        return true;
    });

    if (!dados.length) {
        lista.innerHTML = '<div class="prospect-empty"><i class="fa-solid fa-check-circle"></i><strong>Nenhum prospect nesta fila.</strong><span>Quando um novo cliente abandonar o agendamento por mais de 5 minutos, ele aparecerá aqui.</span></div>';
        return;
    }

    lista.innerHTML = dados.map(item => {
        const criado = prospectDataMs(item.criadoEm);
        const prioridade = prospectPrioridade(criado);
        const telefone = item.telefone || item.telefoneNormalizado || "";
        const status = item.status || "Pendente";
        const reservas = agendamentos.filter(a => telefonesEquivalentesCliente(a.telefone, telefone) && normalizarTextoCliente(a.status) !== "cancelado");
        return `
            <article class="prospect-card ${prioridade.classe}">
                <div class="prospect-card-main">
                    <div class="prospect-card-title">
                        <strong>${prospectEscapar(telefone)}</strong>
                        <span class="prospect-badge ${prioridade.classe}">${prioridade.texto}</span>
                        <span class="prospect-status">${prospectEscapar(status)}</span><span class="prospect-status">${reservas.length ? "Agendou: " + reservas.map(a=>prospectEscapar(a.protocolo)).join(", ") : "Sem agendamento"}</span>
                    </div>
                    <div class="prospect-meta">
                        <span><i class="fa-regular fa-clock"></i> Há ${prospectTempoDecorrido(criado)}</span>
                        <span><i class="fa-regular fa-calendar"></i> ${criado ? new Date(criado).toLocaleString("pt-BR") : "-"}</span>
                    </div>
                </div>
                <div class="prospect-actions">
                    <button type="button" class="secondary-button" onclick="editarTelefoneProspectV98('${item.id}')">Editar telefone</button>
                    <button type="button" class="prospect-whatsapp" onclick="abrirWhatsAppProspect('${item.id}')"><i class="fa-brands fa-whatsapp"></i> Chamar no WhatsApp</button>
                    ${status === "Pendente" ? `<button class="secondary-button" onclick="marcarProspectContatado('${item.id}')">Marcar contatado</button>` : ""}
                    <button class="secondary-button" onclick="descartarProspectCallback('${item.id}')">Descartar</button>
                </div>
            </article>`;
    }).join("");
}


function montarMensagemProspectCallback() {
    return [
        "Oi! \u2764\uFE0F",
        "",
        "Vimos que voc\u00EA iniciou um agendamento online com a PetLyne, mas n\u00E3o chegou a finalizar.",
        "",
        "Queremos te ajudar a concluir seu agendamento e, se voc\u00EA agendar agora, seu pet ganha uma hidrata\u00E7\u00E3o gratuita neste atendimento. \uD83D\uDC3E\u2728",
        "",
        "\uD83D\uDCC5 Agende aqui:",
        "https://petlyne-agendamento-two.vercel.app/",
        "",
        "Se preferir, tamb\u00E9m podemos te ajudar por aqui. \uD83D\uDC97"
    ].join("\n");
}

function abrirWhatsAppProspect(id) {
    const item = prospectCallbacks.find(x => x.id === id);
    if (!item) return;

    const telefone = normalizarTelefoneCliente(item.telefone || item.telefoneNormalizado || "");
    if (!telefoneBrasileiroValidoCliente(telefone)) {
        mostrarAvisoAdmin?.({
            titulo: "Telefone n\u00E3o encontrado",
            mensagem: "Este prospect n\u00E3o possui um telefone v\u00E1lido para abrir o WhatsApp.",
            icone: "\u26A0\uFE0F"
        });
        return;
    }

    const numeroBR = `55${telefone}`;
    // Mesma função usada pelo CRM: normaliza NFC e faz encodeURIComponent.
    const texto = codificarMensagemWhatsApp(montarMensagemProspectCallback());
    const movel = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    const baseWhatsApp = movel ? "https://api.whatsapp.com/send" : "https://web.whatsapp.com/send";

    // Marca como contatado sem bloquear a abertura do WhatsApp.
    marcarProspectContatado(id).catch(() => {});
    window.open(`${baseWhatsApp}?phone=${numeroBR}&text=${texto}`, "_blank", "noopener,noreferrer");
}

async function marcarProspectContatado(id) {
    try {
        await db.collection("prospectCallbacks").doc(id).update({
            status:"Contatado",
            contatadoEm:firebase.firestore.FieldValue.serverTimestamp()
        });
        const item = prospectCallbacks.find(x => x.id === id);
        if (item) item.status = "Contatado";
        renderizarProspectCallbacks();
    } catch (e) {
        console.error("Erro ao marcar prospect como contatado:", e);
    }
}

async function descartarProspectCallback(id) {
    if (!confirm("Deseja remover este prospect da fila de callback?")) return;
    try {
        await db.collection("prospectCallbacks").doc(id).delete();
        prospectCallbacks = prospectCallbacks.filter(x => x.id !== id);
        renderizarProspectCallbacks();
    } catch (e) {
        console.error("Erro ao descartar prospect:", e);
    }
}

/* V9 — manutenção administrativa; nenhum histórico é reprecificado. */
carregarServicosAdmin=async function(){if(!servicosAdmin.length)await lerCatalogoV9();servicosAdmin=catalogoV9;};
const gruposCatalogoV9=[{nome:'Banho',filtro:r=>r.nome==='Banho'},{nome:'Tosa',filtro:r=>r.nome==='Tosa'},{nome:'Banho a Seco — Gatos',filtro:r=>r.nome==='Banho a Seco'},{nome:'Trimming',filtro:r=>r.nome.startsWith('Trimming')},{nome:'Serviços avulsos',filtro:r=>!['Banho','Tosa','Banho a Seco'].includes(r.nome)&&!r.nome.startsWith('Trimming')}];
function atualizarStatusGruposV9(){gruposCatalogoV9.forEach((g,i)=>{const ids=catalogoV9.map((r,j)=>g.filtro(r)?j:-1).filter(j=>j>=0);document.getElementById('v9-grupo-status-'+i).textContent=ids.filter(j=>document.getElementById('v9-ativo-'+j).checked).length+' de '+ids.length+' ativos';});}
function alternarGrupoCatalogoV9(i,ativo){catalogoV9.forEach((r,j)=>{if(gruposCatalogoV9[i].filtro(r))document.getElementById('v9-ativo-'+j).checked=ativo;});atualizarStatusGruposV9();}
renderizarServicosAdmin=function(){
 const sec=document.getElementById('secao-servicos');
 sec.innerHTML=`<h2>Produtos e Serviços</h2><p>Preços por porte, sem pelagem. Os protocolos existentes mantêm os valores gravados.</p><div class="v9-panel"><h3>Banhos, tosas e serviços avulsos</h3><div style="display:flex;flex-wrap:wrap;gap:12px;margin:12px 0">${gruposCatalogoV9.map((g,i)=>`<div style="border:1px solid #ead4dc;border-radius:10px;padding:12px;flex:1 1 220px"><strong>${escaparV9(g.nome)}</strong><p id="v9-grupo-status-${i}" role="status"></p><button type="button" onclick="alternarGrupoCatalogoV9(${i},true)">Ativar grupo</button> <button type="button" onclick="alternarGrupoCatalogoV9(${i},false)">Inativar grupo</button></div>`).join('')}</div><p>As alterações entram em vigor após salvar o catálogo.</p><div class="v9-table-wrap"><table class="v9-table"><thead><tr><th>Serviço</th><th>Espécie</th><th>Porte</th><th>Tipo de tosa</th><th>Preço</th><th>Ativo</th></tr></thead><tbody>${catalogoV9.map((r,i)=>`<tr><td>${escaparV9(r.nome)}</td><td>${escaparV9(r.especie)}</td><td>${escaparV9(r.porte||'Todos')}</td><td>${escaparV9(r.tipoTosa||'—')}</td><td><input aria-label="Preço ${escaparV9(r.nome+' '+r.porte+' '+r.tipoTosa)}" type="number" min="0.01" step="0.01" id="v9-preco-${i}" value="${r.preco}"></td><td><input aria-label="Ativo ${escaparV9(r.nome)}" type="checkbox" onchange="atualizarStatusGruposV9()" id="v9-ativo-${i}" ${r.ativo!==false?'checked':''}></td></tr>`).join('')}</tbody></table></div><button onclick="salvarCatalogoV9(this)">Salvar catálogo V9</button><span id="v9CatalogoMensagem" role="status"></span></div>`;
 atualizarStatusGruposV9();
};
async function salvarCatalogoV9(btn){
 const regras=catalogoV9.map((r,i)=>({...r,preco:Number(document.getElementById('v9-preco-'+i).value),ativo:document.getElementById('v9-ativo-'+i).checked}));
 if(regras.some(r=>!Number.isFinite(r.preco)||r.preco<=0)){await mostrarAvisoAdmin({titulo:'Preço inválido',mensagem:'Informe valores maiores que zero.'});return;}
 btn.disabled=true;
 try{await db.collection('servicos').doc('v9_catalogo').set({nome:'Catálogo V9',versao:'9.0.0',vigencia:'2026-10-01',regras,atualizadoEm:firebase.firestore.FieldValue.serverTimestamp()});catalogoV9=regras;servicosAdmin=regras;ultimoCatalogoV916=Date.now();persistirCatalogoV919();document.getElementById('v9CatalogoMensagem').textContent=' Catálogo salvo. Histórico preservado.';}
 catch(e){await mostrarAvisoAdmin({titulo:'Falha ao salvar',mensagem:e.message});}finally{btn.disabled=false;}
}
function atualizarPrecoPacoteV9(){
 const p=document.getElementById('pacotePorte').value,t=document.getElementById('pacoteTipo').value;
 document.getElementById('pacoteValor').value=PETLYNE_V9.pacotes[t]?.[p]||'';
 atualizarPreviaPacote();
}
function atualizarPortePacoteV9(){
 const pet=obterNomePetPacoteSelecionado();
 const cadastro=obterClientesPacotePorTelefone(document.getElementById('pacoteTelefone').value).find(c=>c.pet===pet);
 document.getElementById('pacotePorte').value=cadastro?(obterPortePorRacaAdmin(cadastro.raca,cadastro.especie)||cadastro.porte):'';
 atualizarPrecoPacoteV9();
}
['pacotePetSelect','pacoteNomePet'].forEach(id=>document.getElementById(id).addEventListener('change',atualizarPortePacoteV9));

function abrirDialogoV9(titulo,conteudo){
 let d=document.getElementById('dialogoV9');if(!d){d=document.createElement('dialog');d.id='dialogoV9';d.className='v9-dialog';document.body.appendChild(d);}
 d.className='v9-dialog';
 d.innerHTML=`<header><h2>${escaparV9(titulo)}</h2><button type="button" onclick="document.getElementById('dialogoV9').close()" aria-label="Fechar">×</button></header>${conteudo}`;d.showModal();return d;
}
let edicaoReservaV9=null;
async function editarAgendamentoV9(id){
 const a=agendamentos.find(x=>x.id===id);if(!a)return;
 await lerCatalogoV9();
 edicaoReservaV9={id,original:a,pets:petsAgendamentoV9(a).map(p=>({...p,servicos:(p.servicos||[]).map(s=>({...s}))}))};
 const html=`<p>Protocolo <strong>${escaparV9(a.protocolo)}</strong> • ${escaparV9(a.cliente)}. Valores existentes são preservados; novos serviços usam o catálogo V9. Escolher banho ou tosa substitui o serviço principal; os adicionais são mantidos.</p><form id="formEdicaoV9"><div class="v9-grid"><label>Data<input type="date" id="edicaoDataV9" required value="${escaparV9(a.data)}"></label><label>Horário<input type="time" id="edicaoHoraV9" required step="1800" value="${escaparV9(a.horario)}"></label></div><div id="edicaoPetsV9"></div><p id="edicaoTotalV9"></p><button type="submit">Salvar alterações</button><p id="edicaoErroV9" role="alert"></p></form>`;
 abrirDialogoV9('Editar agendamento',html);renderizarEdicaoPetsV9();
 document.getElementById('formEdicaoV9').addEventListener('submit',salvarEdicaoAgendamentoV9);
}
function renderizarEdicaoPetsV9(){
 document.getElementById('edicaoPetsV9').innerHTML=edicaoReservaV9.pets.map((p,i)=>{
 const regras=catalogoV9.filter(r=>r.ativo!==false&&(r.especie===p.especie||r.especie==='Ambos')&&(!r.porte||r.porte===p.porte)&&(!/Trimming/.test(r.nome)||normalizarTextoCliente(p.raca).includes('golden')));
 return `<section class="v9-panel"><h3>${escaparV9(p.pet)} • ${escaparV9(p.porte||'Porte não informado')}</h3><p>${escaparV9(p.raca||'')}</p><div>${p.servicos.map((s,j)=>`<div class="v9-service"><span>${escaparV9(s.nome)}</span><label>R$ <input aria-label="Valor ${escaparV9(s.nome)}" type="number" min="0" step="0.01" value="${Number(s.valor||0)}" oninput="alterarValorServicoV9(${i},${j},this.value)"></label><button type="button" onclick="removerServicoEdicaoV9(${i},${j})">Remover</button></div>`).join('')}</div><div class="v9-grid"><label>Trocar principal / adicionar serviço<select id="edicaoServicoV9-${i}"><option value="">Selecione</option>${regras.map(r=>`<option value="${escaparV9(r.id)}">${escaparV9(r.nome+' '+(r.tipoTosa||''))} — ${formatarMoeda(r.preco)}</option>`).join('')}</select></label><button type="button" onclick="adicionarServicoEdicaoV9(${i})">Adicionar</button></div></section>`;
 }).join('');atualizarTotalEdicaoV9();
}
function alterarValorServicoV9(i,j,v){edicaoReservaV9.pets[i].servicos[j].valor=Number(v);atualizarTotalEdicaoV9();}
function removerServicoEdicaoV9(i,j){edicaoReservaV9.pets[i].servicos.splice(j,1);renderizarEdicaoPetsV9();}
function principalEdicaoV97(nome){return /^(Banho(?:\s|$)|Tosa(?:\s+(Bebê|Geral|Tesoura|Verão)|$)|Trimming)/i.test(nome||'');}
function aplicarServicoEdicaoV97(i,regraId){
 const r=catalogoV9.find(r=>r.id===regraId);if(!r)return false;
 const p=edicaoReservaV9.pets[i];
 const novo={nome:r.nome+(r.tipoTosa?' '+r.tipoTosa:'')+(r.porte?' ('+r.porte+')':''),valor:Number(r.preco),regraId:r.id};
 if(principalEdicaoV97(r.nome)){
  p.servicos=p.servicos.filter(s=>!principalEdicaoV97(s.nome));p.servicos.unshift(novo);
  p.servicoPrincipal=r.nome;p.tipoTosa=r.tipoTosa||'';
 }else if(!p.servicos.some(s=>s.regraId===r.id||s.nome===novo.nome))p.servicos.push(novo);
 return true;
}
function adicionarServicoEdicaoV9(i){
 if(aplicarServicoEdicaoV97(i,document.getElementById('edicaoServicoV9-'+i).value))renderizarEdicaoPetsV9();
}
function assinaturaEdicaoV97(v){
 if(Array.isArray(v))return '['+v.map(assinaturaEdicaoV97).join(',')+']';
 if(v&&typeof v==='object')return '{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+assinaturaEdicaoV97(v[k])).join(',')+'}';
 return JSON.stringify(v);
}
function atualizarTotalEdicaoV9(){document.getElementById('edicaoTotalV9').textContent='Total: '+formatarMoeda(edicaoReservaV9.pets.reduce((t,p)=>t+p.servicos.reduce((v,s)=>v+Number(s.valor||0),0),0));}
// Excecao temporaria: segundas-feiras de dezembro de 2026.
function diaFechadoAgendaEdicaoV9(data) {
    return [0, 1].includes(data.getDay()) &&
        !(data.getDay() === 1 && data.getFullYear() === 2026 && data.getMonth() === 11);
}
async function salvarEdicaoAgendamentoV9(e){
 e.preventDefault();const btn=e.target.querySelector('[type=submit]');btn.disabled=true;
 const erro=document.getElementById('edicaoErroV9');erro.textContent='';
 try{
  edicaoReservaV9.pets.forEach((p,i)=>{const escolha=document.getElementById('edicaoServicoV9-'+i)?.value;if(escolha)aplicarServicoEdicaoV97(i,escolha);});
  const {id,original,pets}=edicaoReservaV9;
  if(pets.some(p=>!p.servicos.length||p.servicos.some(s=>!Number.isFinite(s.valor)||s.valor<0)))throw Error('Cada pet precisa ter um serviço e valores válidos.');
  const data=document.getElementById('edicaoDataV9').value,horario=document.getElementById('edicaoHoraV9').value;
  const duracao=Number(original.duracaoMinutos||30);const inicio=horarioParaMinutos(horario),fim=inicio+duracao;
  const mudou=data!==original.data||horario!==original.horario;
  if(mudou){
   if(diaFechadoAgendaEdicaoV9(new Date(data+'T12:00:00'))||inicio<540||fim>1020||inicio<780&&fim>720||inicio%30!==0||new Date(data+'T'+horario)<new Date())throw Error('Escolha um horário válido: 09h–17h, sem almoço e em dia de funcionamento.');
   const [s,b]=await Promise.all([db.collection('agendamentos').where('data','==',data).get({source:'server'}),db.collection('bloqueiosAgenda').where('data','==',data).get({source:'server'})]);
   if(s.docs.some(d=>d.id!==id&&d.data().status!=='Cancelado'&&horariosSobrepostos(horario,duracao,d.data().horario,Number(d.data().duracaoMinutos||30))))throw Error('Já existe uma reserva neste horário.');
   if(b.docs.some(d=>d.data().status==='Ativo'&&horariosSobrepostos(horario,duracao,d.data().inicio,horarioParaMinutos(d.data().fim)-horarioParaMinutos(d.data().inicio))))throw Error('Este horário está bloqueado.');
  }
  const novos=pets.map(p=>({...p,valorTotal:p.servicos.reduce((t,s)=>t+Number(s.valor),0)}));
  if(original.beneficioClube && !novos.some(p=>p.pet===original.beneficioClube.pet && p.servicos.some(s=>s.beneficioClube===original.beneficioClube.tipo || /Prêmio Clube/.test(s.nome))))throw Error('Preserve o serviço do prêmio Clube neste agendamento.');
  const campos={data,horario,dataFormatada:formatarDataCurta(data),pets:novos,pet:novos.map(p=>p.pet).join(', '),servicos:novos.flatMap(p=>p.servicos.map(s=>({...s,nome:novos.length>1?p.pet+' — '+s.nome:s.nome}))),valorTotal:novos.reduce((t,p)=>t+p.valorTotal,0),atualizadoEm:firebase.firestore.FieldValue.serverTimestamp()};
  await db.runTransaction(async tx=>{
   const ref=db.collection('agendamentos').doc(id);const atual=await tx.get(ref);
   if(!atual.exists)throw Error('O agendamento foi removido.');
   const anterior=atual.data();
   if(anterior.data!==original.data||anterior.horario!==original.horario||Number(anterior.valorTotal)!==Number(original.valorTotal)||assinaturaEdicaoV97(anterior.servicos)!==assinaturaEdicaoV97(original.servicos)||assinaturaEdicaoV97(anterior.pets)!==assinaturaEdicaoV97(original.pets))throw Error('O agendamento foi alterado por outra sessão. Reabra a edição.');
   let packRef,packDoc;
   if(original.pacoteId){packRef=db.collection('pacotes').doc(original.pacoteId);packDoc=await tx.get(packRef);}
   tx.update(ref,campos);
   if(packDoc?.exists){const visitas=packDoc.data().visitas.map(v=>v.agendamentoId===id?{...v,data,horario}:v);tx.update(packRef,{visitas,atualizadoEm:firebase.firestore.FieldValue.serverTimestamp()});}
   tx.set(db.collection('historicoEdicoesAgendamento').doc(),{protocolo:original.protocolo,agendamentoId:id,antes:{data:anterior.data,horario:anterior.horario,servicos:anterior.servicos,valorTotal:anterior.valorTotal},depois:{data,horario,servicos:campos.servicos,valorTotal:campos.valorTotal},criadoEm:firebase.firestore.FieldValue.serverTimestamp()});
  });
  document.getElementById('dialogoV9').close();await carregarAgendamentos(true);renderizarAgenda();atualizarFaturamento();
 }catch(ex){erro.textContent=ex.message;erro.scrollIntoView({block:'nearest',behavior:'smooth'});}finally{btn.disabled=false;}
}

// Contas a pagar: valores de compra e saída de caixa são acompanhados separadamente.
let contasV9=[];
const categoriasContasV9=['Produtos e insumos','Equipamentos','Aluguel','Água','Energia','Telefone e internet','Impostos','Manutenção','Outros'];
function hojeISOv9(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
const contasSecV9=document.createElement('section');contasSecV9.id='secao-contas-pagar';contasSecV9.className='admin-section';
contasSecV9.innerHTML=`<h2>Contas a pagar</h2><p>Acompanhe compras, vencimentos e o dinheiro pago por categoria.</p><div class="v9-panel v9-grid"><label>Período<select id="contasPeriodoV94" onchange="renderizarContasV9()"><option value="mes">Mês selecionado</option><option value="todos">Todos os meses</option></select></label><label>Mês<input type="month" id="contasMesV9" value="${hojeISOv9().slice(0,7)}" onchange="renderizarContasV9()"></label><label>Buscar<input id="contasBuscaV94" placeholder="Compra ou fornecedor" oninput="renderizarContasV9()"></label><label>Categoria<select id="contasCategoriaV9" onchange="renderizarContasV9()"><option value="">Todas</option>${categoriasContasV9.map(c=>`<option>${c}</option>`).join('')}</select></label><label>Status<select id="contasStatusV9" onchange="renderizarContasV9()"><option value="">Todos</option><option>Pendente</option><option>Pago</option><option>Vencido</option></select></label><button onclick="editarContaV9()">Lançar compra / conta</button><button class="secondary-button" onclick="carregarContasV9()">Atualizar</button></div><div id="contasIndicadoresV9" class="v9-grid"></div><div class="v9-grid"><div class="v9-panel"><h3>Dinheiro pago por categoria</h3><div id="contasAnaliseV9"></div></div><div class="v9-panel"><h3>Próximos vencimentos</h3><div id="contasProximasV9"></div></div></div><div class="v9-panel v9-table-wrap"><table class="v9-table"><thead><tr><th>Vencimento</th><th>Compra / fornecedor</th><th>Categoria</th><th>Valor</th><th>Status / pagamento</th><th>Ações</th></tr></thead><tbody id="contasListaV9"></tbody></table></div>`;
document.querySelector('main').appendChild(contasSecV9);
async function carregarContasV9(){try{const s=await obterDadosAdminV916('contasPagar');contasV9=s.docs.map(d=>({...d.data(),id:d.id})).sort((a,b)=>(a.vencimento||'').localeCompare(b.vencimento||''));renderizarContasV9();}catch(e){await mostrarAvisoAdmin({titulo:'Não foi possível carregar as contas',mensagem:e.message});}}
function statusContaV9(c){return c.status==='Pago'?'Pago':c.vencimento<hojeISOv9()?'Vencido':'Pendente';}
function renderizarContasV9(){
 const mes=document.getElementById('contasMesV9').value,cat=document.getElementById('contasCategoriaV9').value,status=document.getElementById('contasStatusV9').value;
 const busca=document.getElementById('contasBuscaV94').value.trim().toLocaleLowerCase();
 const categoria=contasV9.filter(c=>(!cat||c.categoria===cat)&&(!busca||[c.descricao,c.fornecedor,c.observacao].join(' ').toLocaleLowerCase().includes(busca)));
 document.getElementById('contasMesV9').disabled=document.getElementById('contasPeriodoV94').value==='todos';
 const vencimentos=categoria.filter(c=>c.vencimento?.startsWith(mes));
 const pagos=categoria.filter(c=>c.status==='Pago'&&c.dataPagamento?.startsWith(mes));
 const sum=cs=>cs.reduce((t,c)=>t+Number(c.valor||0),0);
 const abertos=vencimentos.filter(c=>c.status!=='Pago');const vencidos=abertos.filter(c=>statusContaV9(c)==='Vencido');
 const compras=categoria.filter(c=>c.dataCompra?.startsWith(mes));
 document.getElementById('contasIndicadoresV9').innerHTML=[['Compras no mês',sum(compras)],['Pago no mês',sum(pagos)],['A pagar (vencimento no mês)',sum(abertos)],['Vencido no mês',sum(vencidos)]].map(([t,v])=>`<article class="v9-panel"><span>${t}</span><h3>${formatarMoeda(v)}</h3></article>`).join('');
 const total=sum(pagos);const grupos=categoriasContasV9.map(c=>[c,sum(pagos.filter(p=>p.categoria===c))]).filter(([,v])=>v>0).sort((a,b)=>b[1]-a[1]);
 document.getElementById('contasAnaliseV9').innerHTML=grupos.map(([c,v])=>`<p>${escaparV9(c)} <strong>${formatarMoeda(v)} • ${(v/total*100).toFixed(1).replace('.',',')}%</strong></p><div class="v9-bar"><span style="width:${v/total*100}%"></span></div>`).join('')||'<p>Nenhum pagamento registrado neste mês.</p>';
 document.getElementById('contasProximasV9').innerHTML=categoria.filter(c=>c.status!=='Pago').slice(0,8).map(c=>`<p>${formatarDataCurta(c.vencimento)} • ${escaparV9(c.descricao)} — <strong>${formatarMoeda(c.valor)}</strong> (${statusContaV9(c)}) <button onclick="editarContaV9('${c.id}')">Editar</button><button class="secondary-button" onclick="excluirContaV9('${c.id}')">Excluir</button></p>`).join('')||'<p>Nenhuma conta pendente.</p>';
 const lista=(document.getElementById('contasPeriodoV94').value==='todos'?categoria:vencimentos).filter(c=>!status||statusContaV9(c)===status);
 document.getElementById('contasListaV9').innerHTML=lista.map(c=>`<tr data-conta-id="${escaparV9(c.id)}"><td>${formatarDataCurta(c.vencimento)}</td><td><strong>${escaparV9(c.descricao)}</strong><br>${escaparV9(c.fornecedor||'')}<br><small>Compra: ${formatarDataCurta(c.dataCompra)}${c.parcelas>1?' • Parcela '+c.parcela+'/'+c.parcelas:''}</small></td><td>${escaparV9(c.categoria)}</td><td>${formatarMoeda(c.valor)}</td><td><span class="conta-status-v94 ${statusContaV9(c).toLowerCase()}">${statusContaV9(c)}</span>${c.dataPagamento?'<br>'+formatarDataCurta(c.dataPagamento):''}</td><td><button onclick="editarContaV9('${c.id}')">Editar</button>${c.status!=='Pago'?`<button onclick="pagarContaV9('${c.id}')">Pagar</button>`:`<button class="secondary-button" onclick="reabrirContaV9('${c.id}')">Reabrir</button>`}<button class="secondary-button" onclick="excluirContaV9('${c.id}')">Excluir</button></td></tr>`).join('')||'<tr><td colspan="6">Nenhuma conta neste filtro.</td></tr>';
}
function editarContaV9(id){
 const c=contasV9.find(c=>c.id===id)||{};
 abrirDialogoV9(id?'Editar conta':'Lançar compra / conta',`<form id="formContaV9"><div class="v9-grid"><label>Descrição<input id="contaDescricaoV9" required maxlength="250" value="${escaparV9(c.descricao||'')}"></label><label>Fornecedor<input id="contaFornecedorV9" maxlength="250" value="${escaparV9(c.fornecedor||'')}"></label><label>Categoria<select id="contaCategoriaV9">${categoriasContasV9.map(x=>`<option ${c.categoria===x?'selected':''}>${x}</option>`).join('')}</select></label><label>Data da compra<input type="date" id="contaCompraV9" required value="${c.dataCompra||hojeISOv9()}"></label><label>${id?'Valor da parcela':'Valor total da compra'}<input type="number" step="0.01" min="0.01" id="contaValorV9" required value="${c.valor||''}"></label><label>${id?'Vencimento':'Primeiro vencimento'}<input type="date" id="contaVencimentoV9" required value="${c.vencimento||hojeISOv9()}"></label>${id&&c.parcelas>1?`<label>Aplicar alterações<select id="contaEscopoV94"><option value="uma">Somente esta parcela</option><option value="pendentes">Todas as parcelas pendentes desta compra</option></select><small>O valor informado será o valor de cada parcela. Vencimentos mantêm a sequência mensal; pagamentos já registrados são preservados.</small></label>`:''}${id?'':`<label class="conta-check-v94"><input type="checkbox" id="contaParceladaV94" onchange="alternarParcelamentoV94()"> Compra parcelada</label><label id="contaParcelasAreaV94" hidden>Parcelas mensais<input type="number" id="contaParcelasV9" min="2" max="60" value="2" disabled></label>`}<label>Observação<textarea id="contaObsV9" maxlength="3000">${escaparV9(c.observacao||'')}</textarea></label></div><button type="submit">Salvar</button><p id="contaErroV9" role="alert"></p></form>`);
 document.getElementById('formContaV9').addEventListener('submit',async e=>{
  e.preventDefault();const btn=e.target.querySelector('button[type=submit]');btn.disabled=true;
  try{
   const v=id=>document.getElementById(id).value;
   const valor=Number(v('contaValorV9')),n=id?1:(document.getElementById('contaParceladaV94').checked?Number(v('contaParcelasV9')):1);
   if(!Number.isFinite(valor)||valor<=0||!Number.isInteger(n)||n<1||n>60||Math.round(valor*100)<n)throw Error('Informe um valor e número de parcelas válidos.');
   const dados={descricao:v('contaDescricaoV9').trim(),fornecedor:v('contaFornecedorV9').trim(),categoria:v('contaCategoriaV9'),dataCompra:v('contaCompraV9'),vencimento:v('contaVencimentoV9'),observacao:v('contaObsV9'),atualizadoEm:firebase.firestore.FieldValue.serverTimestamp()};
   if(!dados.descricao)throw Error('Informe a descrição.');
   if(!/^\d{4}-\d{2}-\d{2}$/.test(dados.dataCompra)||!/^\d{4}-\d{2}-\d{2}$/.test(dados.vencimento))throw Error('Informe as datas da compra e do vencimento.');
   if(id){
    const escopo=document.getElementById('contaEscopoV94')?.value;
    const alvos=escopo==='pendentes'&&c.compraId?contasV9.filter(x=>x.compraId===c.compraId&&x.status!=='Pago'):[c];
    if(!alvos.length)throw Error('Esta compra não tem parcelas pendentes.');
    const batch=db.batch();
    for(const alvo of alvos){
     const vencimento=escopo==='pendentes'?vencimentoParcelaV94(dados.vencimento,Number(alvo.parcela)-Number(c.parcela)):dados.vencimento;
     batch.update(db.collection('contasPagar').doc(alvo.id),{...dados,vencimento,valor});
    }await batch.commit();
   }
   else{
    const compraId=db.collection('contasPagar').doc().id;const batch=db.batch();const cents=Math.round(valor*100);const base=Math.floor(cents/n);const resto=cents%n;
    const [ano,mes,dia]=dados.vencimento.split('-').map(Number);
    for(let i=0;i<n;i++){
     const dt=new Date(ano,mes-1+i,1,12);const max=new Date(dt.getFullYear(),dt.getMonth()+1,0).getDate();dt.setDate(Math.min(dia,max));
     const venc=`${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}-${String(dt.getDate()).padStart(2,'0')}`;
     batch.set(db.collection('contasPagar').doc(),{...dados,vencimento:venc,compraId,parcela:i+1,parcelas:n,valor:(base+(i<resto?1:0))/100,status:'Pendente',criadoEm:firebase.firestore.FieldValue.serverTimestamp()});
    }await batch.commit();
   }
   document.getElementById('dialogoV9').close();await carregarContasV9();
  }catch(ex){document.getElementById('contaErroV9').textContent=ex.message;}finally{btn.disabled=false;}
 });
}
function pagarContaV9(id){
 abrirDialogoV9('Registrar pagamento',`<form id="formPagamentoV9"><label>Data do pagamento<input type="date" id="pagamentoDataV9" required value="${hojeISOv9()}"></label><label>Forma de pagamento<select id="pagamentoFormaV9"><option>PIX</option><option>Dinheiro</option><option>Cartão</option><option>Boleto</option><option>Transferência</option></select></label><button type="submit">Confirmar pagamento</button><p id="pagamentoErroV9" role="alert"></p></form>`);
 document.getElementById('formPagamentoV9').addEventListener('submit',async e=>{e.preventDefault();const btn=e.target.querySelector('button');btn.disabled=true;try{const data=document.getElementById('pagamentoDataV9').value;if(data>hojeISOv9())throw Error('A data de pagamento não pode ser futura.');await db.collection('contasPagar').doc(id).update({status:'Pago',dataPagamento:data,formaPagamento:document.getElementById('pagamentoFormaV9').value,atualizadoEm:firebase.firestore.FieldValue.serverTimestamp()});document.getElementById('dialogoV9').close();await carregarContasV9();}catch(ex){document.getElementById('pagamentoErroV9').textContent=ex.message;}finally{btn.disabled=false;}});
}
async function reabrirContaV9(id){if(!await mostrarConfirmacaoAdmin({titulo:'Reabrir conta',mensagem:'Remover a baixa e tornar esta parcela pendente?',textoConfirmar:'Reabrir'}))return;try{await db.collection('contasPagar').doc(id).update({status:'Pendente',dataPagamento:'',formaPagamento:'',atualizadoEm:firebase.firestore.FieldValue.serverTimestamp()});await carregarContasV9();}catch(e){await mostrarAvisoAdmin({titulo:'Falha',mensagem:e.message});}}


function todosPetsAgendadosV9(){return agendamentos.flatMap(expandirPetsV9);}

function alternarParcelamentoV94(){
 const ativo=document.getElementById('contaParceladaV94').checked;
 document.getElementById('contaParcelasAreaV94').hidden=!ativo;
 const campo=document.getElementById('contaParcelasV9');campo.disabled=!ativo;campo.required=ativo;
}
async function excluirContaV9(id){
 const c=contasV9.find(x=>x.id===id);if(!c)return;
 const grupo=c.compraId?contasV9.filter(x=>x.compraId===c.compraId):[c];
 const dialog=abrirDialogoV9('Excluir conta',`<div class="exclusao-intro-v95"><span class="exclusao-legenda-v95">COMPRA SELECIONADA</span><strong>${escaparV9(c.descricao)}</strong><span>${escaparV9(c.fornecedor||'')}${c.fornecedor?' • ':''}${formatarMoeda(c.valor)}${c.parcelas>1?' • Parcela '+c.parcela+'/'+c.parcelas:''}</span></div><p class="exclusao-instrucao-v95">Escolha quais registros deseja excluir.</p><div class="exclusao-opcoes-v95"><article><h3>Somente esta parcela</h3><p>Remove apenas a parcela selecionada. As demais permanecem na compra.</p><button type="button" class="exclusao-parcela-v95" onclick="confirmarExclusaoContaV94('${id}',false)">Excluir parcela</button></article>${grupo.length>1?`<article class="exclusao-compra-v95"><h3>Compra inteira</h3><p>Remove as ${grupo.length} parcelas restantes desta compra, incluindo as pagas.</p><button type="button" onclick="confirmarExclusaoContaV94('${id}',true)">Excluir ${grupo.length} parcelas</button></article>`:''}</div><p class="exclusao-aviso-v95">Esta ação é definitiva e remove também os pagamentos dos registros excluídos.</p><p id="exclusaoContaErroV94" role="alert"></p><footer class="exclusao-rodape-v95"><button type="button" onclick="document.getElementById('dialogoV9').close()">Cancelar</button></footer>`);
 dialog.classList.add('exclusao-dialog-v95');
}
async function confirmarExclusaoContaV94(id,todas){
 const c=contasV9.find(x=>x.id===id);if(!c)return;
 const grupo=todas&&c.compraId?contasV9.filter(x=>x.compraId===c.compraId):[c];
 const dialog=document.getElementById('dialogoV9');const botoes=dialog.querySelectorAll('button');botoes.forEach(b=>b.disabled=true);
 try{const batch=db.batch();grupo.forEach(x=>batch.delete(db.collection('contasPagar').doc(x.id)));await batch.commit();dialog.close();await carregarContasV9();}
 catch(e){document.getElementById('exclusaoContaErroV94').textContent=e.message;}finally{botoes.forEach(b=>b.disabled=false);}
}

function vencimentoParcelaV94(data,offset){
 const [ano,mes,dia]=data.split('-').map(Number);const dt=new Date(ano,mes-1+offset,1,12);
 dt.setDate(Math.min(dia,new Date(dt.getFullYear(),dt.getMonth()+1,0).getDate()));
 return `${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}-${String(dt.getDate()).padStart(2,'0')}`;
}

function editarTelefoneProspectV98(id){
 const item=prospectCallbacks.find(x=>x.id===id);if(!item)return;
 abrirDialogoV9('Editar telefone',`<form id="formTelefoneProspectV98"><label>Telefone com DDD<input id="telefoneProspectV98" type="tel" inputmode="tel" maxlength="20" required autocomplete="tel" value="${escaparV9(formatarTelefonePacote(normalizarTelefoneCliente(item.telefone||item.telefoneNormalizado||'')))}"></label><p>O WhatsApp usará o telefone salvo neste registro.</p><div class="prospect-edicao-acoes-v98"><button type="button" class="secondary-button" onclick="document.getElementById('dialogoV9').close()">Cancelar</button><button type="submit">Salvar telefone</button></div><p id="telefoneProspectErroV98" role="alert"></p></form>`);
 document.getElementById('formTelefoneProspectV98').addEventListener('submit',e=>salvarTelefoneProspectV98(e,id));
}
async function salvarTelefoneProspectV98(e,id){
 e.preventDefault();const btn=e.target.querySelector('[type=submit]');const erro=document.getElementById('telefoneProspectErroV98');erro.textContent='';btn.disabled=true;
 try{
  const numero=normalizarTelefoneCliente(document.getElementById('telefoneProspectV98').value);
  if(!telefoneBrasileiroValidoCliente(numero))throw Error('Informe o DDD e o telefone com 10 ou 11 dígitos.');
  const dados={telefone:formatarTelefonePacote(numero),telefoneNormalizado:numero,atualizadoEm:firebase.firestore.FieldValue.serverTimestamp()};
  await db.collection('prospectCallbacks').doc(id).update(dados);
  const item=prospectCallbacks.find(x=>x.id===id);if(item)Object.assign(item,dados);
  document.getElementById('dialogoV9').close();renderizarProspectCallbacks();
 }catch(ex){erro.textContent=ex.message;}finally{btn.disabled=false;}
}

function renderizarPetsCardAgendaV99(a){
 return `<div class="agenda-pets-v99">${petsAgendamentoV9(a).map(p=>{
  const servicos=(p.servicos||[]).map(s=>{const prefixo=p.pet+' — ';return String(s.nome||'Serviço').startsWith(prefixo)?String(s.nome).slice(prefixo.length):String(s.nome||'Serviço');});
  const principais=servicos.filter(principalEdicaoV97),adicionais=servicos.filter(n=>!principalEdicaoV97(n));
  const especie=normalizarTextoCliente(p.especie).includes('gato')?'🐱':'🐶';
  return `<section class="agenda-pet-v99"><div class="agenda-pet-titulo-v99"><strong>${especie} ${escaparV9(p.pet||'Pet')}</strong><span>${escaparV9([p.raca,p.porte].filter(Boolean).join(' • '))}</span></div>${principais.length?`<div class="agenda-pet-servico-v99"><b>Serviço</b><span>${principais.map(escaparV9).join('<br>')}</span></div>`:''}${adicionais.length?`<div class="agenda-pet-servico-v99"><b>${principais.length?'Adicionais':'Serviços'}</b><ul>${adicionais.map(n=>`<li>${escaparV9(n)}</li>`).join('')}</ul></div>`:''}${!servicos.length?'<span>Serviço não informado</span>':''}<div class="agenda-pet-observacao-v99"><b>Observação</b><span>${escaparV9(p.observacaoPet||'Sem observação')}</span></div></section>`;
 }).join('')}</div>`;
}


async function atualizarDadosPainelV917(botao) {
 if(botao?.disabled)return;
 if(botao){botao.disabled=true;botao.textContent='Atualizando…';}
 try {
  const secao=document.querySelector('.admin-section.active')?.id.replace('secao-','')||'agendamentos';
  const colecoesPorSecao={
   agendamentos:['agendamentos','bloqueiosAgenda'],
   faturamento:['agendamentos','pacotes'],
   'dias-horarios':['bloqueiosAgenda'],
   clientes:['clientes','clientesExcluidos','agendamentos'],
   crm:['agendamentos','clientes','clientesExcluidos','crmHistorico'],
   clube:['agendamentos','clientes','clientesExcluidos','clubePetlyneResgates','clubePetlyneResumo'],
   pacotes:['pacotes','agendamentos','clientes','clientesExcluidos'],
   servicos:['servicos'],
   'prospect-callback':['prospectCallbacks','agendamentos'],
   logs:['logsSistema'],
   'contas-pagar':['contasPagar']
  };
  if(secao==='agendamentos'&&['hoje','ultimos7','ultimos15'].includes(filtroAgendaPeriodo)){
   const fim=hojeISO(),dias=filtroAgendaPeriodo==='hoje'?1:filtroAgendaPeriodo==='ultimos7'?7:15;
   const inicio=adicionarDias(fim,-dias+1);
   await Promise.all([
    atualizarIntervaloAdminV919('agendamentos','data',inicio,fim),
    atualizarIntervaloAdminV919('bloqueiosAgenda','data',inicio,fim)
   ]);
  }else invalidarDadosAdminV917(colecoesPorSecao[secao]||[]);
  if(secao==='servicos'){invalidarDadosAdminV917(['catalogoV920']);await acompanharCatalogoV920();}
  await abrirSecao(secao);
 } finally {if(botao){botao.disabled=false;botao.textContent='Atualizar dados';}}
}

// Verificação final de conflitos: somente as datas envolvidas, sem reler o histórico.
const consultasDiasAdminV919=new Map();
async function consultarDiasAgendaAdminV919(datas){
 const dias=[...new Set(datas)].sort();if(!dias.length)return {agendamentos:[],bloqueios:[]};
 const chave=dias.join('|');if(consultasDiasAdminV919.has(chave))return consultasDiasAdminV919.get(chave);
 const leitura=(async()=>{
  const resultados={agendamentos:[],bloqueios:[]};
  for(let i=0;i<dias.length;i+=30){
   const grupo=dias.slice(i,i+30);
   const [agenda,bloqueios]=await Promise.all([
    db.collection('agendamentos').where('data','in',grupo).get({source:'server'}),
    db.collection('bloqueiosAgenda').where('data','in',grupo).get({source:'server'})
   ]);
   resultados.agendamentos.push(...agenda.docs.map(d=>({...d.data(),id:d.id})));
   resultados.bloqueios.push(...bloqueios.docs.map(d=>({...d.data(),id:d.id})));
  }
  return resultados;
 })();
 consultasDiasAdminV919.set(chave,leitura);
 try{return await leitura;}finally{consultasDiasAdminV919.delete(chave);}
}

// V9.0.20: redesenha somente a seção visível, preservando filtros e formulários.
const dependenciasTelasV920={
 agendamentos:['agendamentos','bloqueiosAgenda'],faturamento:['agendamentos','pacotes'],
 'dias-horarios':['bloqueiosAgenda'],clientes:['agendamentos','clientes','clientesExcluidos'],
 crm:['agendamentos','clientes','clientesExcluidos','crmHistorico'],
 clube:['agendamentos','clientes','clientesExcluidos','clubePetlyneResgates','clubePetlyneResumo'],
 pacotes:['agendamentos','pacotes','clientes','clientesExcluidos'],servicos:['catalogoV920'],
 'prospect-callback':['agendamentos','prospectCallbacks'],logs:['logsSistema'],'contas-pagar':['contasPagar']
};
let timerRenderV920=null,renderEmCursoV920=false;
const mudancasRenderV920=new Set();
function mostrarStatusSincronizacaoV920(texto){const el=document.getElementById('statusSincronizacaoV920');if(el)el.textContent=texto;}
function agendarRenderAutomaticoV920(chave){
 if(chave==='catalogoV920'){const r=fontesAdminV916.get(chave)?.snapshot?.docs[0]?.data()?.regras;catalogoV9=Array.isArray(r)?r:regrasPadraoV9();servicosAdmin=catalogoV9;ultimoCatalogoV916=Date.now();persistirCatalogoV919();}
 mudancasRenderV920.add(chave);
 if(timerRenderV920||renderEmCursoV920||document.visibilityState==='hidden')return;
 timerRenderV920=setTimeout(async()=>{
  timerRenderV920=null;renderEmCursoV920=true;
  const mudancas=new Set(mudancasRenderV920);mudancasRenderV920.clear();
  try{
   if(!auth.currentUser)return;
   const secao=document.querySelector('.admin-section.active')?.id.replace('secao-','');
   if(!(dependenciasTelasV920[secao]||[]).some(c=>mudancas.has(c)))return;
   if(dependenciasTelasV920[secao].includes('agendamentos'))await carregarAgendamentos();
   if(dependenciasTelasV920[secao].includes('pacotes'))await carregarPacotesAdmin();
   if(dependenciasTelasV920[secao].includes('bloqueiosAgenda'))await carregarBloqueiosAgenda();
   if(dependenciasTelasV920[secao].includes('clientes'))await carregarClientesAdmin();
   if(secao==='agendamentos')renderizarAgenda();
   if(secao==='faturamento')atualizarFaturamento();
   if(secao==='dias-horarios'){renderizarCalendarioBloqueios();renderizarBloqueiosAgenda();}
   if(secao==='clientes')renderizarClientesAdmin();
   if(secao==='crm'){await carregarHistoricoCRM();calcularCRM();renderizarCRM();}
   if(secao==='clube'){await Promise.all([carregarClubePetlyneResgates(),carregarClubePetlyneResumos()]);renderizarClubePetlyne();}
   if(secao==='pacotes')renderizarPacotes();
   if(secao==='servicos'){servicosAdmin=catalogoV9;renderizarServicosAdmin();}
   if(secao==='prospect-callback'){await carregarProspectCallbacks();renderizarProspectCallbacks();}
   if(secao==='logs'){await carregarLogsSistema();renderizarMetricasMonitoramento();}
   if(secao==='contas-pagar')await carregarContasV9();
  }catch(e){console.warn('Atualização da tela:',e);mostrarStatusSincronizacaoV920('Não foi possível atualizar a tela. Clique em Atualizar dados.');}
  finally{renderEmCursoV920=false;if(mudancasRenderV920.size)agendarRenderAutomaticoV920([...mudancasRenderV920][0]);}
 },180);
}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState!=='hidden'&&mudancasRenderV920.size)agendarRenderAutomaticoV920([...mudancasRenderV920][0]);});
// O catálogo tem um único documento compartilhado por todas as telas do Admin.
async function acompanharCatalogoV920(){
 const snapshot=await consultaAdminV917('catalogoV920',db.collection('servicos').where(firebase.firestore.FieldPath.documentId(),'==','v9_catalogo'));
 const regras=snapshot.docs[0]?.data()?.regras;
 catalogoV9=Array.isArray(regras)?regras:regrasPadraoV9();servicosAdmin=catalogoV9;ultimoCatalogoV916=Date.now();persistirCatalogoV919();
 return catalogoV9;
}
const iniciarDashboardOriginalV920=iniciarDashboard;
iniciarDashboard=async function(){await acompanharCatalogoV920();return iniciarDashboardOriginalV920();};

setInterval(()=>{
 if(!auth.currentUser||document.visibilityState==='hidden')return;
 const secao=document.querySelector('.admin-section.active')?.id.replace('secao-','');
 const chave=dependenciasTelasV920[secao]?.[0];
 if(chave&&fontesAdminV916.get(chave)?.snapshot)agendarRenderAutomaticoV920(chave);
},60000); // Apenas redesenho com os dados compartilhados: não faz consulta periódica.
