const SUPABASE_URL='https://hcelkzenncuqaqqsbqbs.supabase.co';
const SUPABASE_KEY='sb_publishable_p53AbjGl-Kb26rubzpCU8g_xqMUWMcz';
const {createClient}=supabase;
const dbSupabase=createClient(SUPABASE_URL,SUPABASE_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
const INTERVALO_24H_MS=24*60*60*1000;

const CATALOGO_ATIVOS_FAMOSOS={
acoes_br:[
{ticker:'PETR4',nome:'Petrobras PN',preco:36.50,div:0.45},{ticker:'VALE3',nome:'Vale ON',preco:58.20,div:0.42},{ticker:'ITUB4',nome:'Itaú Unibanco PN',preco:34.80,div:0.25},{ticker:'BBAS3',nome:'Banco do Brasil ON',preco:27.90,div:0.26},{ticker:'WEGE3',nome:'WEG ON',preco:52.40,div:0.12},{ticker:'BBDC4',nome:'Bradesco PN',preco:14.60,div:0.14},{ticker:'TAEE11',nome:'Taesa Unit',preco:34.90,div:0.33},{ticker:'EGIE3',nome:'Engie Brasil ON',preco:42.10,div:0.35},{ticker:'VIVT3',nome:'Telefônica Vivo ON',preco:51.30,div:0.38},{ticker:'SANB11',nome:'Santander Unit',preco:28.70,div:0.22},{ticker:'CPLE6',nome:'Copel PNB',preco:9.85,div:0.08},{ticker:'CMIG4',nome:'Cemig PN',preco:11.20,div:0.10},{ticker:'ISAE4',nome:'ISA Energia PN',preco:25.40,div:0.24},{ticker:'BBSE3',nome:'BB Seguridade ON',preco:35.60,div:0.32},{ticker:'CXSE3',nome:'Caixa Seguridade ON',preco:14.90,div:0.13},{ticker:'KLBN11',nome:'Klabin Unit',preco:21.50,div:0.16},{ticker:'SUZB3',nome:'Suzano ON',preco:56.80,div:0.25},{ticker:'PRIO3',nome:'PRIO ON',preco:41.90,div:0.10},{ticker:'GGBR4',nome:'Gerdau PN',preco:18.40,div:0.15},{ticker:'B3SA3',nome:'B3 ON',preco:10.90,div:0.09}
],
fiis:[
{ticker:'MXRF11',nome:'Maxi Renda FII',preco:9.95,div:0.10},{ticker:'HGLG11',nome:'CSHG Logística',preco:156.50,div:1.10},{ticker:'KNRI11',nome:'Kinea Renda Imob.',preco:142.00,div:1.00},{ticker:'XPML11',nome:'XP Malls',preco:104.20,div:0.92},{ticker:'BTLG11',nome:'BTG Logística',preco:98.50,div:0.78},{ticker:'VISC11',nome:'Vinci Shopping Centers',preco:106.80,div:0.85},{ticker:'KNCR11',nome:'Kinea Rendimentos',preco:103.90,div:1.05},{ticker:'KNIP11',nome:'Kinea Índices de Preços',preco:91.40,div:0.90},{ticker:'XPLG11',nome:'XP Log',preco:96.30,div:0.78},{ticker:'HGRU11',nome:'CSHG Renda Urbana',preco:121.50,div:0.85},{ticker:'IRDM11',nome:'Iridium Recebíveis',preco:68.90,div:0.75},{ticker:'CPTS11',nome:'Capitânia Securities',preco:7.35,div:0.08},{ticker:'VGHF11',nome:'Valora Hedge Fund',preco:7.80,div:0.09},{ticker:'BCFF11',nome:'BTG Fundo de Fundos',preco:7.90,div:0.07},{ticker:'TGAR11',nome:'TG Ativo Real',preco:98.20,div:1.15},{ticker:'RECR11',nome:'REC Recebíveis Imob.',preco:79.40,div:0.88},{ticker:'BRCO11',nome:'Bresco Logística',preco:112.00,div:0.87},{ticker:'HGBS11',nome:'Hedge Brasil Shopping',preco:19.60,div:0.17},{ticker:'ALZR11',nome:'Alianza Trust Renda',preco:10.45,div:0.08},{ticker:'PVBI11',nome:'VBI Prime Properties',preco:84.50,div:0.65}
],
acoes_ext:[
{ticker:'AAPL',nome:'Apple Inc.',preco:1280.00,div:1.25},{ticker:'NVDA',nome:'NVIDIA Corp.',preco:790.00,div:0.15},{ticker:'MSFT',nome:'Microsoft Corp.',preco:2420.00,div:3.60},{ticker:'AMZN',nome:'Amazon.com Inc.',preco:1180.00,div:0.50},{ticker:'GOOGL',nome:'Alphabet (Google)',preco:1020.00,div:0.95},{ticker:'META',nome:'Meta Platforms',preco:3350.00,div:2.40},{ticker:'TSLA',nome:'Tesla Inc.',preco:1450.00,div:0.50},{ticker:'BRK.B',nome:'Berkshire Hathaway',preco:2610.00,div:1.50},{ticker:'KO',nome:'Coca-Cola Company',preco:365.00,div:0.95},{ticker:'JNJ',nome:'Johnson & Johnson',preco:890.00,div:2.10},{ticker:'PG',nome:'Procter & Gamble',preco:960.00,div:1.95},{ticker:'JPM',nome:'JPMorgan Chase',preco:1340.00,div:2.30},{ticker:'V',nome:'Visa Inc.',preco:1710.00,div:1.10},{ticker:'MA',nome:'Mastercard Inc.',preco:2890.00,div:1.30},{ticker:'O',nome:'Realty Income REIT',preco:320.00,div:1.48},{ticker:'PEP',nome:'PepsiCo Inc.',preco:920.00,div:2.20},{ticker:'WMT',nome:'Walmart Inc.',preco:490.00,div:0.42},{ticker:'DIS',nome:'Walt Disney Co.',preco:580.00,div:0.45},{ticker:'MCD',nome:'McDonald’s Corp.',preco:1680.00,div:2.85},{ticker:'NFLX',nome:'Netflix Inc.',preco:4350.00,div:1.00}
]
};

const nomesBancos={bb:'Banco do Brasil',mp:'Mercado Pago',inter:'Inter',nubank:'Nubank'};
const nomesModalidadesFundo={acoes_br:'Ações Brasileiras',fiis:'Fundos Imobiliários',acoes_ext:'Ações Estrangeiras'};
const mesesNomes={'01':'Janeiro','02':'Fevereiro','03':'Março','04':'Abril','05':'Maio','06':'Junho','07':'Julho','08':'Agosto','09':'Setembro','10':'Outubro','11':'Novembro','12':'Dezembro'};
const anos12=['01','02','03','04','05','06','07','08','09','10','11','12'];

function dataHoraAtualFormatada(){const d=new Date();return `${d.toLocaleDateString('pt-BR')} às ${d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}`;}
function clone(obj){return JSON.parse(JSON.stringify(obj));}

const dadosPadrao={globalDate:new Date().toISOString().slice(0,7),tema:"dark",modoPrivado:false,metaEconomia:0,metaInvestimento:0,cotacaoDolar:5.80,targetAlocacao:{cdi:40,fiis:25,acoes_br:20,acoes_ext:15},historicoSaldo:[],retirado:0,taxaCdi:13.65,pctCdi:100,aliquotaIrCaixinha:0,ultimaAtualizacaoCd:new Date().toISOString().slice(0,10),ultimoSyncCotacoesTs:0,catalogoCotacoesCache:null,historicoInvestimentos:[],projecaoMeses:{},rendas:[],topicos:[],conquistasManuais:[],carteiraAtivos:[],cortesSimuladosAnalise:{},filtroTabela360:"todos",caixinhaAtiva:"nubank",caixinhasBancos:{bb:{aportado:0,divBruto:0,divDiario:0,pctCdi:100,taxaCdi:13.65},mp:{aportado:0,divBruto:0,divDiario:0,pctCdi:100,taxaCdi:13.65},inter:{aportado:0,divBruto:0,divDiario:0,pctCdi:100,taxaCdi:13.65},nubank:{aportado:0,divBruto:0,divDiario:0,pctCdi:100,taxaCdi:13.65}},fundoConfig:{modalidade:"fiis",ticker:"MXRF11",precoCota:9.95,precoMedio:9.95,ultimoDiv:0.10,dataAtualizacao:dataHoraAtualFormatada(),aporteMensal:500,cotasAtuais:0},fundosPorModalidade:{acoes_br:{ticker:"PETR4",precoCota:36.50,precoMedio:36.50,ultimoDiv:0.45,dataAtualizacao:dataHoraAtualFormatada(),aporteMensal:500,cotasAtuais:0},fiis:{ticker:"MXRF11",precoCota:9.95,precoMedio:9.95,ultimoDiv:0.10,dataAtualizacao:dataHoraAtualFormatada(),aporteMensal:500,cotasAtuais:0},acoes_ext:{ticker:"AAPL",precoCota:1280.00,precoMedio:1280.00,ultimoDiv:1.25,dataAtualizacao:dataHoraAtualFormatada(),aporteMensal:500,cotasAtuais:0}}};

let appData=clone(dadosPadrao),usuarioAtual=null,modoCadastro=false,autenticadoEmAndamento=false,carregandoInicial=false,timerSalvarNuvem=null,timerAutoSync24h=null,timerDebounceFundo=null,timerToast=null,snapshotUndo=null;
let itemEditandoPrazo=null,chartPizza=null,chartBar=null,chartLinha=null,chartCaixinhaComparativo=null,chartProjecaoAportes=null,chartRadarSaude=null,chartAlocacaoCarteira=null,lucrosPassivosSimulador=Array(12).fill(0),comandosFiltradosPalette=[];

function lerNumero(val){if(typeof val==='number')return val;if(!val)return 0;let s=String(val).trim();if(s.includes(',')&&s.includes('.'))s=s.replace(/\./g,'').replace(',','.');else if(s.includes(','))s=s.replace(',','.');const n=parseFloat(s);return isNaN(n)?0:n;}
function moeda(v){return(Number(v)||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});}
function toast(m,comUndo=false){const t=document.getElementById('toast');if(!t)return;if(timerToast)clearTimeout(timerToast);t.innerHTML=`<span>${m}</span>${comUndo?`<button type="button" onclick="desfazerUltimaAcao()" class="px-2.5 py-1 rounded-full bg-emerald-500 text-black font-extrabold text-xs hover:bg-emerald-400 cursor-pointer">↩ Desfazer</button>`:''}`;t.classList.remove('opacity-0','pointer-events-none');t.classList.add('opacity-100','pointer-events-auto');timerToast=setTimeout(()=>{t.classList.add('opacity-0','pointer-events-none');t.classList.remove('opacity-100','pointer-events-auto');},comUndo?5500:2200);}

function criarRipple(e){if(!e||!e.currentTarget)return;const btn=e.currentTarget,circle=document.createElement('span'),d=Math.max(btn.clientWidth,btn.clientHeight),r=d/2,rect=btn.getBoundingClientRect();circle.style.width=circle.style.height=`${d}px`;circle.style.left=`${e.clientX-rect.left-r}px`;circle.style.top=`${e.clientY-rect.top-r}px`;circle.classList.add('ripple');btn.querySelector('.ripple')?.remove();btn.appendChild(circle);}

function toggleModoPrivacidade(){appData.modoPrivado=!appData.modoPrivado;aplicarModoPrivacidade();salvar();}
function aplicarModoPrivacidade(){document.body.classList.toggle('modo-privado',!!appData.modoPrivado);const icone=appData.modoPrivado?'<i class="fa-solid fa-eye-slash text-amber-400 text-xs"></i>':'<i class="fa-solid fa-eye text-xs"></i>';['btnPrivacidadeDesktop','btnPrivacidadeMobile'].forEach(id=>{const b=document.getElementById(id);if(b)b.innerHTML=icone;});}

function atualizarBadgeNuvem(estado){const el=document.getElementById('badgeSyncNuvem');if(!el)return;const map={salvando:['text-amber-400','fa-rotate fa-spin','Salvando...'],erro:['text-rose-400','fa-triangle-exclamation','Salvo local'],salvo:['text-emerald-400','fa-cloud-check','Salvo na nuvem']};const[cls,ic,txt]=map[estado]||map.salvo;el.className=`text-[9px] ${cls} font-semibold flex items-center gap-1`;el.innerHTML=`<i class="fa-solid ${ic}"></i> ${txt}`;}

function toggleMenuConfig(ev){if(ev)ev.stopPropagation();document.getElementById('menuConfigHeader')?.classList.toggle('hidden');}
function fecharMenuConfig(){document.getElementById('menuConfigHeader')?.classList.add('hidden');}

const pluginLucroVerdeSimulador={id:'lucroVerdeSimulador',afterDatasetsDraw(chart){const{ctx}=chart,meta=chart.getDatasetMeta(0);if(!meta||meta.hidden)return;const corTxt=document.body.classList.contains('theme-pink')?'#be185d':document.body.classList.contains('light')?'#047857':'#10b981';meta.data.forEach((bar,i)=>{const lucro=lucrosPassivosSimulador[i]||0,aporte=chart.data.datasets[0].data[i]||0;if(lucro>0||aporte>0){ctx.save();ctx.fillStyle=corTxt;ctx.font='extrabold 10px "JetBrains Mono", monospace';ctx.textAlign='center';ctx.fillText('+R$ '+lucro.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}),bar.x,bar.y-8);ctx.restore();}});}};

document.addEventListener('DOMContentLoaded',async()=>{
initCharts();
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();abrirCommandPalette();}else if(e.key==='Escape')fecharCommandPalette();});
document.addEventListener('click',e=>{const dd=document.getElementById('dropdownAtivosFamosos'),inp=document.getElementById('buscaAtivoFamoso');if(dd&&!dd.contains(e.target)&&e.target!==inp)dd.classList.add('hidden');const menuCfg=document.getElementById('menuConfigHeader');if(menuCfg&&!menuCfg.contains(e.target))menuCfg.classList.add('hidden');});
window.addEventListener('focus',async()=>{if(usuarioAtual&&!carregandoInicial&&!autenticadoEmAndamento&&!timerSalvarNuvem){carregandoInicial=true;try{await carregarDoSupabase();preencherCamposInterface();renderizarTudo(true);}finally{carregandoInicial=false;}}});
carregandoInicial=true;
try{
const{data:{session}}=await dbSupabase.auth.getSession();
if(session?.user){usuarioAtual=session.user;await entrarNoApp();}
else{document.getElementById('telaAuth').classList.remove('hidden');document.getElementById('appPrincipal').classList.add('hidden');}
}catch(err){
document.getElementById('telaAuth').classList.remove('hidden');document.getElementById('appPrincipal').classList.add('hidden');
toast('Erro ao verificar sessão: '+(err.message||err));
}finally{carregandoInicial=false;}
});
window.addEventListener('beforeunload',()=>{if(usuarioAtual&&!carregandoInicial&&!autenticadoEmAndamento)localStorage.setItem('cashflow_'+usuarioAtual.id,JSON.stringify(appData));});

function alternarModoAuth(){modoCadastro=!modoCadastro;document.getElementById('authSubtitulo').textContent=modoCadastro?"Crie a sua conta informando um nome e palavra-passe":"Digite o seu nome de login e palavra-passe";document.getElementById('btnAuthAcao').textContent=modoCadastro?"Cadastrar Conta":"Entrar na Conta";document.getElementById('btnAuthAlternar').innerHTML=modoCadastro?"Já tem uma conta? <b>Fazer Login</b>":"Não tem conta? <b>Criar Conta com Nome</b>";}

async function executarAutenticacao(){
if(autenticadoEmAndamento)return;
const nomeUsuario=document.getElementById('authUsuario').value.trim().toLowerCase().replace(/[^a-z0-9_]/g,'');
const password=document.getElementById('authPassword').value;
if(!nomeUsuario||!password){toast('Preencha o nome de usuário e a senha.');return;}
if(modoCadastro&&password.length<6){toast('A senha deve ter pelo menos 6 caracteres.');return;}

autenticadoEmAndamento=true;carregandoInicial=true;
const btn=document.getElementById('btnAuthAcao'),textoOriginal=btn.textContent;
btn.textContent=modoCadastro?"Cadastrando...":"Entrando...";btn.disabled=true;
const emailFicticio=`${nomeUsuario}@cashflow.local`;

try{
if(modoCadastro){
const{data,error}=await dbSupabase.auth.signUp({email:emailFicticio,password});
if(error){toast('Erro ao cadastrar: '+error.message);return;}
if(!data.session){toast('Conta criada! Desative "Confirm email" no Supabase para login direto.');return;}
usuarioAtual=data.user;toast('Conta criada com sucesso!');
await entrarNoApp();
}else{
const{data,error}=await dbSupabase.auth.signInWithPassword({email:emailFicticio,password});
if(error){toast('Erro no login: '+error.message);return;}
if(!data.user){toast('Usuário não encontrado na sessão.');return;}
usuarioAtual=data.user;
await entrarNoApp();
}
}catch(err){toast('Falha inesperada na conexão: '+(err.message||err));}
finally{autenticadoEmAndamento=false;carregandoInicial=false;btn.textContent=textoOriginal;btn.disabled=false;}
}

async function fazerLogout(){if(timerSalvarNuvem){clearTimeout(timerSalvarNuvem);timerSalvarNuvem=null;}if(timerAutoSync24h){clearInterval(timerAutoSync24h);timerAutoSync24h=null;}if(usuarioAtual&&!carregandoInicial)await salvarNaNuvemAgora(usuarioAtual.id,clone(appData));usuarioAtual=null;appData=clone(dadosPadrao);document.getElementById('authPassword').value='';document.getElementById('btnAdminPainel').classList.add('hidden');document.getElementById('appPrincipal').classList.add('hidden');document.getElementById('telaAuth').classList.remove('hidden');toast('Sessão terminada!');dbSupabase.auth.signOut().catch(()=>{});}

function guardarSnapshotUndo(msg){snapshotUndo=clone(appData);toast(msg,true);}
function desfazerUltimaAcao(){if(!snapshotUndo)return;appData=clone(snapshotUndo);snapshotUndo=null;salvar();preencherCamposInterface();renderizarTudo(true);toast('Ação desfeita com sucesso!');}

function obterValorNoMes(obj,mesRef=appData.globalDate){return(obj?.valoresPorMes&&mesRef in obj.valoresPorMes)?Number(obj.valoresPorMes[mesRef])||0:Number(obj?.valor)||0;}
function definirValorNoMes(obj,val,mesRef=appData.globalDate){if(!obj)return;if(!obj.valoresPorMes||typeof obj.valoresPorMes!=='object')obj.valoresPorMes={};obj.valoresPorMes[mesRef]=val;obj.valor=val;}
function flagPorMes(obj,chave,mesRef=appData.globalDate){return(obj?.[chave]&&mesRef in obj[chave])?!!obj[chave][mesRef]:!!obj?.[chave.replace('PorMes','')];}
function setFlagPorMes(obj,chave,val,mesRef=appData.globalDate){if(!obj)return;if(!obj[chave]||typeof obj[chave]!=='object')obj[chave]={};obj[chave][mesRef]=!!val;obj[chave.replace('PorMes','')]=!!val;}
const isRecebidoNoMes=(r,m)=>flagPorMes(r,'recebidosPorMes',m);
const setRecebidoNoMes=(r,v,m)=>setFlagPorMes(r,'recebidosPorMes',v,m);
const isPagoNoMes=(i,m)=>flagPorMes(i,'pagosPorMes',m);
const setPagoNoMes=(i,v,m)=>setFlagPorMes(i,'pagosPorMes',v,m);
function itemVisivelNoMes(obj,mesRef=appData.globalDate){if(!obj)return false;if(obj.tipoPrazo==='unico'&&obj.mesUnico)return obj.mesUnico===mesRef;if(obj.tipoPrazo==='data'&&obj.dataInicio&&mesRef<obj.dataInicio)return false;return true;}
function verificarSeFinalizado(tipo,dataFim){return tipo==='data'&&!!dataFim&&appData.globalDate>dataFim;}

function calcularResumoMes(){
let totalR=0,rendaRecebida=0,totalD=0,totalPago=0,totalPendente=0,encerr=0,qtdItens=0,qtdPagos=0,qtdPendentes=0;
const resumoTopicos=[],todasDespesasIndividuais=[];
(appData.rendas||[]).forEach(r=>{if(itemVisivelNoMes(r)&&!verificarSeFinalizado(r.tipoPrazo,r.dataFim)){const v=obterValorNoMes(r);totalR+=v;if(isRecebidoNoMes(r))rendaRecebida+=v;}});
(appData.topicos||[]).forEach(t=>{
let somaTop=0;
(t.itens||[]).forEach(i=>{
if(!itemVisivelNoMes(i))return;
if(verificarSeFinalizado(i.tipoPrazo,i.dataFim)){encerr++;return;}
const v=obterValorNoMes(i),pago=isPagoNoMes(i);
somaTop+=v;qtdItens++;
if(pago){totalPago+=v;qtdPagos++;}else{totalPendente+=v;qtdPendentes++;}
if(v>0)todasDespesasIndividuais.push({nome:i.nome,valor:v});
});
if(somaTop>0)resumoTopicos.push({id:t.id,titulo:t.titulo,valor:somaTop,pct:totalR>0?Math.round((somaTop/totalR)*100):0});
totalD+=somaTop;
});
const saldo=totalR-totalD;
return{totalR,rendaRecebida,totalD,totalPago,totalPendente,saldo,encerr,qtdItens,qtdPagos,qtdPendentes,resumoTopicos,todasDespesasIndividuais};
}

function garantirEstruturaInvestimentos(){
if(!appData.caixinhasBancos)appData.caixinhasBancos=clone(dadosPadrao.caixinhasBancos);
['bb','mp','inter','nubank'].forEach(b=>{if(!appData.caixinhasBancos[b])appData.caixinhasBancos[b]={aportado:0,divBruto:0,divDiario:0,pctCdi:100,taxaCdi:appData.taxaCdi||13.65};});
if(!appData.caixinhaAtiva)appData.caixinhaAtiva='nubank';
if(appData.aliquotaIrCaixinha===undefined)appData.aliquotaIrCaixinha=0;
if(!appData.cotacaoDolar)appData.cotacaoDolar=5.80;
if(!appData.targetAlocacao)appData.targetAlocacao={cdi:40,fiis:25,acoes_br:20,acoes_ext:15};
if(!appData.cortesSimuladosAnalise)appData.cortesSimuladosAnalise={};
if(!appData.filtroTabela360)appData.filtroTabela360='todos';
if(!appData.fundoConfig)appData.fundoConfig=clone(dadosPadrao.fundoConfig);
if(appData.fundoConfig.modalidade==='acoes')appData.fundoConfig.modalidade='acoes_br';
if(appData.fundoConfig.modalidade==='imobiliarios')appData.fundoConfig.modalidade='acoes_ext';
if(!appData.fundosPorModalidade)appData.fundosPorModalidade=clone(dadosPadrao.fundosPorModalidade);
['acoes_br','fiis','acoes_ext'].forEach(m=>{if(!appData.fundosPorModalidade[m])appData.fundosPorModalidade[m]=clone(dadosPadrao.fundosPorModalidade[m]);});
if(!Array.isArray(appData.carteiraAtivos)){
appData.carteiraAtivos=[];
['acoes_br','fiis','acoes_ext'].forEach(m=>{const item=appData.fundosPorModalidade[m];if(item&&Number(item.cotasAtuais)>0&&item.ticker)appData.carteiraAtivos.push({ticker:item.ticker.toUpperCase(),modalidade:m,cotas:Number(item.cotasAtuais),precoCota:Number(item.precoCota)||10,precoMedio:Number(item.precoMedio||item.precoCota)||10,ultimoDiv:Number(item.ultimoDiv)||0.1});});
}
if(appData.catalogoCotacoesCache){
['acoes_br','fiis','acoes_ext'].forEach(g=>{if(Array.isArray(appData.catalogoCotacoesCache[g]))appData.catalogoCotacoesCache[g].forEach(c=>{const item=CATALOGO_ATIVOS_FAMOSOS[g]?.find(x=>x.ticker===c.ticker);if(item&&c.preco>0){item.preco=c.preco;item.div=c.div;}});});
}
}

async function verificarEAtualizarCotacoes24h(forcar=false){
garantirEstruturaInvestimentos();
const agora=Date.now(),ultimo=Number(appData.ultimoSyncCotacoesTs)||0,elUsd=document.getElementById('lblCotacaoDolarTopo');
if(elUsd)elUsd.textContent=moeda(appData.cotacaoDolar||5.80);
if(!forcar&&ultimo>0&&(agora-ultimo)<INTERVALO_24H_MS){const elDt=document.getElementById('fnDataAtualizacao');if(elDt)elDt.value=appData.fundoConfig.dataAtualizacao||dataHoraAtualFormatada();return;}
const lblSync=document.getElementById('lblStatusSync24h');if(lblSync)lblSync.textContent='🔄 Sincronizando B3 & PTAX...';
let atualizadosApi=0;
try{const rUsd=await fetch('https://economia.awesomeapi.com.br/json/last/USD-BRL');if(rUsd.ok){const bid=parseFloat((await rUsd.json())?.USDBRL?.bid);if(bid>0){appData.cotacaoDolar=Number(bid.toFixed(2));if(elUsd)elUsd.textContent=moeda(appData.cotacaoDolar);}}}catch(e){}
for(const grupo of ['acoes_br','fiis']){
const lista=CATALOGO_ATIVOS_FAMOSOS[grupo];
for(const lote of [lista.slice(0,10),lista.slice(10,20)]){
try{const resp=await fetch(`https://brapi.dev/api/quote/${lote.map(x=>x.ticker).join(',')}`);if(resp.ok){const json=await resp.json();(json?.results||[]).forEach(r=>{const alvo=lista.find(x=>x.ticker===r.symbol);if(alvo&&r.regularMarketPrice>0){const dy=alvo.preco>0?(alvo.div/alvo.preco):0.008;alvo.preco=Number(r.regularMarketPrice.toFixed(2));alvo.div=Number(Math.max(0.01,alvo.preco*dy).toFixed(2));atualizadosApi++;}});}}catch(e){}
}
}
const carimbo=dataHoraAtualFormatada();
appData.ultimoSyncCotacoesTs=agora;appData.catalogoCotacoesCache=clone(CATALOGO_ATIVOS_FAMOSOS);
['acoes_br','fiis','acoes_ext'].forEach(g=>{const cfg=appData.fundosPorModalidade[g];if(cfg){const ref=CATALOGO_ATIVOS_FAMOSOS[g].find(x=>x.ticker===(cfg.ticker||'').toUpperCase());if(ref){cfg.precoCota=ref.preco;cfg.ultimoDiv=ref.div;}cfg.dataAtualizacao=carimbo;}});
(appData.carteiraAtivos||[]).forEach(item=>{const ref=(CATALOGO_ATIVOS_FAMOSOS[item.modalidade]||[]).find(x=>x.ticker===item.ticker);if(ref){item.precoCota=ref.preco;item.ultimoDiv=ref.div;}});
const modAtual=appData.fundoConfig.modalidade||'fiis';
if(appData.fundosPorModalidade[modAtual])appData.fundoConfig=Object.assign({modalidade:modAtual},appData.fundosPorModalidade[modAtual]);
appData.fundoConfig.dataAtualizacao=carimbo;
preencherInputsFundo(appData.fundoConfig);renderizarAtalhosAtivosFamosos(modAtual);renderizarCarteiraMultiAtivos();
const tot=calcularTotaisInvestimento();renderizarMetaInvestimento(tot);renderizarAlocacaoERebalanceamento(tot);renderizarSimulacaoFundo();
if(lblSync)lblSync.textContent=atualizadosApi>0?`⚡ B3 & USD (${carimbo})`:`⚡ Catálogo Ativo (${carimbo})`;
salvar();
}

function iniciarMonitoramento24h(){if(timerAutoSync24h)clearInterval(timerAutoSync24h);verificarEAtualizarCotacoes24h(false);timerAutoSync24h=setInterval(()=>verificarEAtualizarCotacoes24h(false),60*60*1000);}

function preencherCamposInterface(){
garantirEstruturaInvestimentos();
const dt=appData.globalDate||new Date().toISOString().slice(0,7);
document.getElementById('globalDate').value=dt;
const mobDt=document.getElementById('globalDateMobile');if(mobDt)mobDt.value=dt;
document.getElementById('metaEconomia').value=appData.metaEconomia>0?appData.metaEconomia:'';
document.getElementById('metaInvestimento').value=appData.metaInvestimento>0?appData.metaInvestimento:'';
document.getElementById('seletorTema').value=appData.tema||'dark';
const selIr=document.getElementById('selectAliquotaIrCaixinha');if(selIr)selIr.value=String(appData.aliquotaIrCaixinha||0);
const elUsd=document.getElementById('lblCotacaoDolarTopo');if(elUsd)elUsd.textContent=moeda(appData.cotacaoDolar||5.80);
aplicarTemaBancario(appData.tema||'dark');aplicarModoPrivacidade();carregarCamposCaixinhaAtiva();
selecionarModalidadeFundo(appData.fundoConfig.modalidade||'fiis',null,false);
renderizarCarteiraMultiAtivos();
}

async function entrarNoApp(){
carregandoInicial=true;
try{
document.getElementById('telaAuth').classList.add('hidden');document.getElementById('appPrincipal').classList.remove('hidden');
document.getElementById('buscaGlobal').value='';document.getElementById('filtroPago').value='todos';
const cacheLocal=localStorage.getItem('cashflow_'+usuarioAtual.id);
if(cacheLocal){try{appData=Object.assign(clone(dadosPadrao),JSON.parse(cacheLocal));preencherCamposInterface();renderizarTudo(true);}catch(e){}}
await Promise.all([verificarAdmin(),carregarDoSupabase()]);
preencherCamposInterface();renderizarTudo(true);iniciarMonitoramento24h();
}finally{carregandoInicial=false;}
}

async function verificarAdmin(){if(!usuarioAtual)return;try{const{data}=await dbSupabase.from('perfis').select('is_admin').eq('id',usuarioAtual.id).maybeSingle();document.getElementById('btnAdminPainel').classList.toggle('hidden',!(data&&data.is_admin===true));}catch(e){document.getElementById('btnAdminPainel').classList.add('hidden');}}
function abrirModalAdmin(){document.getElementById('modalAdmin').classList.remove('hidden');}
function fecharModalAdmin(){document.getElementById('modalAdmin').classList.add('hidden');}

async function carregarDoSupabase(){if(!usuarioAtual)return;const uid=usuarioAtual.id;try{const{data,error}=await dbSupabase.from('transacoes').select('payload').eq('user_id',uid).limit(1).maybeSingle();if(error)throw error;const cacheLocal=localStorage.getItem('cashflow_'+uid),cacheObj=cacheLocal?JSON.parse(cacheLocal):null;if(data?.payload){appData=Object.assign(clone(dadosPadrao),data.payload);localStorage.setItem('cashflow_'+uid,JSON.stringify(appData));atualizarBadgeNuvem('salvo');}else if(cacheObj){appData=Object.assign(clone(dadosPadrao),cacheObj);await salvarNaNuvemAgora(uid,appData);}}catch(err){atualizarBadgeNuvem('erro');}}

async function salvarNaNuvemAgora(uid,dados){if(!uid)return;try{atualizarBadgeNuvem('salvando');const{error}=await dbSupabase.from('transacoes').upsert({user_id:uid,payload:dados,Titulo:'Painel Principal'},{onConflict:'user_id'});if(error)throw error;atualizarBadgeNuvem('salvo');}catch(err){atualizarBadgeNuvem('erro');}}
function salvar(){if(!usuarioAtual||carregandoInicial)return;const uid=usuarioAtual.id,copia=clone(appData);localStorage.setItem('cashflow_'+uid,JSON.stringify(copia));atualizarBadgeNuvem('salvando');if(timerSalvarNuvem)clearTimeout(timerSalvarNuvem);timerSalvarNuvem=setTimeout(()=>salvarNaNuvemAgora(uid,copia),450);}
function resetarPadrao(){if(confirm('Tem certeza que deseja limpar todos os dados da conta?')){guardarSnapshotUndo('Dados resetados');appData=clone(dadosPadrao);document.getElementById('buscaGlobal').value='';document.getElementById('filtroPago').value='todos';preencherCamposInterface();salvar();renderizarTudo(true);}}

function mudarAba(abaId){
document.querySelectorAll('.tab-pane').forEach(el=>el.classList.add('hidden'));
document.querySelectorAll('.tab-btn').forEach(btn=>{btn.classList.remove('bg-emerald-500','text-black','shadow-lg','shadow-emerald-500/25');btn.classList.add('bg-white/5','text-slate-300','border','border-white/5');});
document.querySelectorAll('.mob-nav-btn').forEach(btn=>{btn.classList.remove('text-emerald-400','font-bold');btn.classList.add('text-slate-400','font-semibold');});
document.getElementById('aba-'+abaId)?.classList.remove('hidden');
const activeBtn=document.getElementById('btnTab-'+abaId);if(activeBtn){activeBtn.classList.remove('bg-white/5','text-slate-300','border','border-white/5');activeBtn.classList.add('bg-emerald-500','text-black','shadow-lg','shadow-emerald-500/25');}
const activeMob=document.getElementById('btnMob-'+abaId);if(activeMob){activeMob.classList.remove('text-slate-400','font-semibold');activeMob.classList.add('text-emerald-400','font-bold');}
if(abaId==='investimentos'){
carregarCamposCaixinhaAtiva();selecionarModalidadeFundo(appData.fundoConfig?.modalidade||'fiis',null,false);renderizarCarteiraMultiAtivos();
const tot=calcularTotaisInvestimento();renderizarMetaInvestimento(tot);renderizarAlocacaoERebalanceamento(tot);renderizarSimulacaoFundo();renderizarProjecaoMeses();calcularProjecaoMeses();
setTimeout(()=>{atualizarGraficoCaixinha();[chartCaixinhaComparativo,chartProjecaoAportes,chartAlocacaoCarteira].forEach(c=>c?.resize());},60);
}else if(abaId==='analise'){
gerarAnaliseInteligente();
setTimeout(()=>chartRadarSaude?.resize(),60);
}else{renderizarTudo(true);}
}

function toggleAccordionInv(idWrapper,idIcone,idTxt,isCaixinha){
const wrap=document.getElementById(idWrapper),ic=document.getElementById(idIcone),txt=document.getElementById(idTxt);
if(!wrap)return;
const estaRetraido=wrap.classList.toggle('retraido');
if(ic)ic.classList.toggle('rotacionado-180',!estaRetraido);
if(txt)txt.textContent=estaRetraido?'Expandir':'Retrair';
if(!estaRetraido)setTimeout(()=>{if(isCaixinha){atualizarGraficoCaixinha();calcularProjecaoMeses();chartCaixinhaComparativo?.resize();chartProjecaoAportes?.resize();}chartAlocacaoCarteira?.resize();},80);
}

/* ALOCAÇÃO & REBALANCEAMENTO */
function editarTargetAlocacao(chave,val){garantirEstruturaInvestimentos();appData.targetAlocacao[chave]=Math.max(0,Math.min(100,lerNumero(val)));salvar();renderizarAlocacaoERebalanceamento();}

function renderizarAlocacaoERebalanceamento(totExistente){
garantirEstruturaInvestimentos();
const{totalCaixinhasLiquido,patrimonioLiquido}=totExistente||calcularTotaisInvestimento();
const somaPorMod={acoes_br:0,fiis:0,acoes_ext:0};
if(Array.isArray(appData.carteiraAtivos)&&appData.carteiraAtivos.length>0){
appData.carteiraAtivos.forEach(a=>{const v=(Number(a.cotas)||0)*((Number(a.precoCota)||0)+(Number(a.ultimoDiv)||0));somaPorMod[a.modalidade||'fiis']=(somaPorMod[a.modalidade||'fiis']||0)+v;});
}else{
['acoes_br','fiis','acoes_ext'].forEach(m=>{const item=appData.fundosPorModalidade[m];if(item)somaPorMod[m]=(Number(item.cotasAtuais)||0)*((Number(item.precoCota)||0)+(Number(item.ultimoDiv)||0));});
}
const classes=[
{id:'cdi',nome:'Caixinhas CDI',atual:totalCaixinhasLiquido,meta:Number(appData.targetAlocacao.cdi)||40,cor:'#f59e0b'},
{id:'fiis',nome:'Fundos Imob.',atual:somaPorMod.fiis||0,meta:Number(appData.targetAlocacao.fiis)||25,cor:'#6366f1'},
{id:'acoes_br',nome:'Ações Brasil',atual:somaPorMod.acoes_br||0,meta:Number(appData.targetAlocacao.acoes_br)||20,cor:'#10b981'},
{id:'acoes_ext',nome:'Exterior (USD)',atual:somaPorMod.acoes_ext||0,meta:Number(appData.targetAlocacao.acoes_ext)||15,cor:'#06b6d4'}
];
const contInputs=document.getElementById('inputsTargetAllocation');
if(contInputs)contInputs.innerHTML=classes.map(c=>{const pctAtual=patrimonioLiquido>0?Math.round((c.atual/patrimonioLiquido)*100):0;return `<div class="bg-black/30 p-3 rounded-xl border border-white/5"><div class="flex justify-between items-center text-[10px] mb-1"><span class="font-bold text-slate-300 truncate">${c.nome}</span><span class="valor-mono text-emerald-400 font-bold">Atual: ${pctAtual}%</span></div><div class="flex items-center gap-1.5"><span class="text-[10px] text-slate-400">Meta %:</span><input type="number" min="0" max="100" value="${c.meta}" onchange="editarTargetAlocacao('${c.id}',this.value)" class="input-dark valor-mono w-full bg-[#0a0f1e] border border-white/10 rounded-lg px-2 py-1 text-xs font-bold text-center"></div><div class="text-[10px] valor-mono text-slate-400 mt-1">${moeda(c.atual)}</div></div>`;}).join('');
const canvasAloc=document.getElementById('chartAlocacaoCarteira');
if(canvasAloc){
const vals=classes.map(c=>c.atual);
if(!chartAlocacaoCarteira)chartAlocacaoCarteira=new Chart(canvasAloc,{type:'doughnut',data:{labels:classes.map(c=>c.nome),datasets:[{data:vals,backgroundColor:classes.map(c=>c.cor),borderWidth:0}]},options:{responsive:true,maintainAspectRatio:false,cutout:'65%',plugins:{legend:{position:'right',labels:{boxWidth:10,font:{size:10}}}}}});
else{chartAlocacaoCarteira.data.datasets[0].data=vals;chartAlocacaoCarteira.update();}
}
const cardRec=document.getElementById('cardRecomendacaoRebalanceamento');
if(cardRec){
let maiorDeficit=null,maiorGap=-999;
classes.forEach(c=>{const pctAtual=patrimonioLiquido>0?((c.atual/patrimonioLiquido)*100):0,gap=c.meta-pctAtual;if(gap>maiorGap){maiorGap=gap;maiorDeficit=c;}});
const faltaValor=patrimonioLiquido>0&&maiorDeficit?Math.max(0,((maiorDeficit.meta/100)*patrimonioLiquido)-maiorDeficit.atual):0;
cardRec.innerHTML=`<div class="flex items-start gap-2.5"><i class="fa-solid fa-compass-drafting text-cyan-400 text-base mt-0.5"></i><div><span class="font-extrabold uppercase tracking-wider text-[10px] text-cyan-300 block">Recomendação de Rebalanceamento (Próximo Aporte)</span><p class="mt-0.5">${patrimonioLiquido<=0?'Adicione valores nas Caixinhas ou na Carteira para calcular o rebalanceamento ideal.':`Sua classe mais descontada frente à meta é <b>${maiorDeficit.nome}</b> (${maiorGap.toFixed(1)}% abaixo do alvo). Priorize aportar aproximadamente <b class="valor-mono text-emerald-300">${moeda(faltaValor)}</b> nesta modalidade para equilibrar o risco sem vender ativos.`}</p></div></div>`;
}
}

/* CAIXINHAS */
function calcularTaxasCaixinha(b){
const aliqIr=(Number(appData.aliquotaIrCaixinha)||0)/100;
const taxaEfetivaAnual=((Number(b.taxaCdi)||13.65)/100)*((Number(b.pctCdi)||100)/100);
const taxaDiaria=taxaEfetivaAnual>0?(Math.pow(1+taxaEfetivaAnual,1/252)-1)*(1-aliqIr):0;
const taxaMensal=taxaEfetivaAnual>0?(Math.pow(1+taxaEfetivaAnual,1/12)-1)*(1-aliqIr):0;
return{taxaEfetivaAnual,taxaDiaria,taxaMensal};
}

function selecionarBancoCaixinha(banco,ev){
if(ev){ev.stopPropagation();criarRipple(ev);}
garantirEstruturaInvestimentos();appData.caixinhaAtiva=banco;
carregarCamposCaixinhaAtiva();const tot=calcularTotaisInvestimento();renderizarMetaInvestimento(tot);renderizarAlocacaoERebalanceamento(tot);atualizarGraficoCaixinha();calcularProjecaoMeses();salvar();
}

function carregarCamposCaixinhaAtiva(){
garantirEstruturaInvestimentos();const banco=appData.caixinhaAtiva||'nubank',b=appData.caixinhasBancos[banco];if(!b)return;
const{taxaDiaria}=calcularTaxasCaixinha(b);
b.divDiario=(Number(b.aportado)||0)*taxaDiaria;
document.getElementById('cxValorAportado').value=b.aportado>0?b.aportado:'';
document.getElementById('inputTaxaCdi').value=b.taxaCdi>0?b.taxaCdi:(appData.taxaCdi||13.65);
document.getElementById('inputPctCdi').value=b.pctCdi>0?b.pctCdi:(appData.pctCdi||100);
document.getElementById('cxDividendoDiario').value=b.divDiario>0?Number(b.divDiario).toFixed(2):'0,00';
document.getElementById('cxDividendoBruto').value=b.divBruto>0?Number(b.divBruto).toFixed(2):'';
const lblNome=document.getElementById('lblNomeBancoForm');if(lblNome)lblNome.textContent=nomesBancos[banco]||banco;
document.querySelectorAll('.btn-banco').forEach(btn=>{btn.classList.remove('border-amber-500/50','bg-amber-500/20','text-amber-300');btn.classList.add('border-white/10','bg-white/5','text-slate-300');});
const btnAtivo=document.getElementById('btnBanco-'+banco);if(btnAtivo){btnAtivo.classList.remove('border-white/10','bg-white/5','text-slate-300');btnAtivo.classList.add('border-amber-500/50','bg-amber-500/20','text-amber-300');}
const badge=document.getElementById('badgeBancoAtivo');if(badge)badge.textContent=nomesBancos[banco]||banco;
}

function salvarDadosCaixinha(manualBruto=false){
garantirEstruturaInvestimentos();const b=appData.caixinhasBancos[appData.caixinhaAtiva];
b.aportado=lerNumero(document.getElementById('cxValorAportado').value);
b.taxaCdi=lerNumero(document.getElementById('inputTaxaCdi').value)||13.65;
b.pctCdi=lerNumero(document.getElementById('inputPctCdi').value)||100;
const selIr=document.getElementById('selectAliquotaIrCaixinha');
appData.aliquotaIrCaixinha=selIr?lerNumero(selIr.value):0;
appData.taxaCdi=b.taxaCdi;appData.pctCdi=b.pctCdi;
const{taxaDiaria,taxaMensal}=calcularTaxasCaixinha(b);
b.divDiario=b.aportado*taxaDiaria;
document.getElementById('cxDividendoDiario').value=b.divDiario>0?b.divDiario.toFixed(2):'0,00';
if(!manualBruto){b.divBruto=b.aportado*taxaMensal;document.getElementById('cxDividendoBruto').value=b.divBruto>0?b.divBruto.toFixed(2):'';}
else{b.divBruto=lerNumero(document.getElementById('cxDividendoBruto').value);}
const tot=calcularTotaisInvestimento();renderizarMetaInvestimento(tot);renderizarAlocacaoERebalanceamento(tot);atualizarGraficoCaixinha();calcularProjecaoMeses();gerarAnaliseInteligente();salvar();
}

function atualizarGraficoCaixinha(){
const canvas=document.getElementById('chartCaixinhaComparativo');if(!canvas)return;
garantirEstruturaInvestimentos();const b=appData.caixinhasBancos[appData.caixinhaAtiva],aportado=Number(b.aportado)||0;
const{taxaDiaria}=calcularTaxasCaixinha(b);
const divDiario=aportado*taxaDiaria,divMensal=Number(b.divBruto)>0?Number(b.divBruto):(divDiario*21);
const lbl=document.getElementById('lblResumoCaixinha'),lblMes=document.getElementById('lblResumoCaixinhaMes');
if(lbl)lbl.textContent=`+${moeda(divDiario)} / dia`;if(lblMes)lblMes.textContent=`+${moeda(divMensal)} / mês`;
const diasLabels=Array.from({length:15},(_,i)=>`${(i+1)*2}º Dia`);
const serieAporte=diasLabels.map((_,i)=>Number((aportado+(divDiario*(i+1)*2)).toFixed(2)));
const serieDividendoAcum=diasLabels.map((_,i)=>Number((divDiario*(i+1)*2).toFixed(2)));
if(!chartCaixinhaComparativo){
chartCaixinhaComparativo=new Chart(canvas,{type:'line',data:{labels:diasLabels,datasets:[{label:'Patrimônio c/ Aporte (R$)',data:serieAporte,borderColor:'#10b981',backgroundColor:'rgba(16,185,129,0.08)',borderWidth:2.5,tension:0.25,fill:false,yAxisID:'y'},{label:'Dividendo Diário Acumulado (R$)',data:serieDividendoAcum,borderColor:'#06b6d4',backgroundColor:'rgba(6,182,212,0.18)',borderWidth:3,tension:0.35,fill:true,yAxisID:'y1'}]},options:{responsive:true,maintainAspectRatio:false,interaction:{mode:'index',intersect:false},plugins:{legend:{position:'top'}},scales:{y:{type:'linear',display:true,position:'left',grid:{color:'rgba(148,163,184,0.12)'},ticks:{callback:v=>'R$ '+Number(v).toLocaleString('pt-BR',{maximumFractionDigits:0})}},y1:{type:'linear',display:true,position:'right',beginAtZero:true,grid:{drawOnChartArea:false},ticks:{callback:v=>'+R$ '+Number(v).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})}},x:{grid:{display:false}}}}});
}else{chartCaixinhaComparativo.data.datasets[0].data=serieAporte;chartCaixinhaComparativo.data.datasets[1].data=serieDividendoAcum;chartCaixinhaComparativo.update();}
}

/* FUNDOS, AÇÕES & CARTEIRA */
function selecionarModalidadeFundo(mod,ev,deveSalvar=true){
if(ev){ev.stopPropagation();criarRipple(ev);}
garantirEstruturaInvestimentos();
if(!CATALOGO_ATIVOS_FAMOSOS[mod])mod='fiis';
appData.fundoConfig=Object.assign({modalidade:mod},appData.fundosPorModalidade[mod]||dadosPadrao.fundosPorModalidade[mod]);
document.querySelectorAll('.btn-mod-fundo').forEach(b=>{b.classList.remove('border-indigo-500/50','bg-indigo-500/20','text-indigo-300');b.classList.add('border-white/10','bg-white/5','text-slate-300');});
const btn=document.getElementById('btnModFundo-'+mod);if(btn){btn.classList.remove('border-white/10','bg-white/5','text-slate-300');btn.classList.add('border-indigo-500/50','bg-indigo-500/20','text-indigo-300');}
const nomeMod=nomesModalidadesFundo[mod]||mod;
['badgeTipoFundo','lblCategoriaFundoDados','lblBuscaModalidade'].forEach(id=>{const el=document.getElementById(id);if(el)el.textContent=nomeMod;});
const inpBusca=document.getElementById('buscaAtivoFamoso');if(inpBusca)inpBusca.value='';
preencherInputsFundo(appData.fundoConfig);renderizarAtalhosAtivosFamosos(mod);filtrarAtivosFamosos('');
if(deveSalvar){const tot=calcularTotaisInvestimento();renderizarMetaInvestimento(tot);renderizarAlocacaoERebalanceamento(tot);renderizarSimulacaoFundo();salvar();}
}

function renderizarAtalhosAtivosFamosos(mod){
const container=document.getElementById('atalhosAtivosFamosos');if(!container)return;
const tickerAtual=(appData.fundoConfig.ticker||'').toUpperCase();
container.innerHTML=(CATALOGO_ATIVOS_FAMOSOS[mod]||[]).map(item=>{const ativo=item.ticker===tickerAtual;return `<button type="button" onclick="escolherAtivoFamoso('${mod}','${item.ticker}',event)" class="px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 border transition-all cursor-pointer ${ativo?'bg-emerald-500 text-black border-emerald-400 shadow-md':'bg-[#0a0f1e] text-slate-300 border-white/10 hover:border-emerald-500/50 hover:text-emerald-300'}">${item.ticker} <span class="opacity-70 font-normal">R$${item.preco.toFixed(2)}</span></button>`;});
}

function atualizarCarteiraEVisoes(){
renderizarCarteiraMultiAtivos();
const tot=calcularTotaisInvestimento();
renderizarMetaInvestimento(tot);renderizarAlocacaoERebalanceamento(tot);gerarAnaliseInteligente();salvar();
}

function salvarAtivoNaCarteira(){
garantirEstruturaInvestimentos();
const ticker=(document.getElementById('fnTickerAtivo').value||'').trim().toUpperCase();
const preco=lerNumero(document.getElementById('fnSimPrecoCota').value);
const pm=lerNumero(document.getElementById('fnPrecoMedioCompra')?.value)||preco;
const div=lerNumero(document.getElementById('fnSimDivCota').value);
const cotas=lerNumero(document.getElementById('fnSimCotasAtuais').value);
if(!ticker||preco<=0){toast('Informe um Ticker e Preço válidos');return;}
const idx=appData.carteiraAtivos.findIndex(x=>x.ticker===ticker);
if(cotas<=0){if(idx>=0){guardarSnapshotUndo(`${ticker} removido da carteira`);appData.carteiraAtivos.splice(idx,1);}else{toast('Informe Qtd. Cotas Atuais (> 0)');return;}}
else{const obj={ticker,modalidade:appData.fundoConfig.modalidade||'fiis',cotas,precoCota:preco,precoMedio:pm,ultimoDiv:div};if(idx>=0)appData.carteiraAtivos[idx]=obj;else appData.carteiraAtivos.push(obj);toast(`${ticker} (${cotas} cotas | PM ${moeda(pm)}) salvo!`);}
atualizarCarteiraEVisoes();
}

function removerAtivoDaCarteira(ticker,ev){if(ev)ev.stopPropagation();guardarSnapshotUndo(`Ativo ${ticker} removido`);appData.carteiraAtivos=(appData.carteiraAtivos||[]).filter(x=>x.ticker!==ticker);atualizarCarteiraEVisoes();}
function carregarAtivoDaCarteira(ticker,ev){if(ev)ev.stopPropagation();const item=(appData.carteiraAtivos||[]).find(x=>x.ticker===ticker);if(!item)return;appData.fundosPorModalidade[item.modalidade]=Object.assign({},appData.fundosPorModalidade[item.modalidade],{ticker:item.ticker,precoCota:item.precoCota,precoMedio:item.precoMedio||item.precoCota,ultimoDiv:item.ultimoDiv,cotasAtuais:item.cotas});selecionarModalidadeFundo(item.modalidade,null,true);}

function renderizarCarteiraMultiAtivos(){
const c=document.getElementById('listaCarteiraMultiAtivos');if(!c)return;
garantirEstruturaInvestimentos();
const lista=appData.carteiraAtivos||[];
if(!lista.length){c.innerHTML=`<div class="col-span-full text-xs text-slate-400 py-2 text-center bg-black/20 rounded-xl border border-white/5">Nenhum ativo fixado ainda. Preencha "Qtd. Cotas Atuais" e "Seu Preço Médio" abaixo e clique em "+ Salvar/Atualizar Ativo na Carteira".</div>`;return;}
c.innerHTML=lista.map(a=>{
const pat=a.cotas*a.precoCota,renda=a.cotas*a.ultimoDiv,pm=Number(a.precoMedio)||a.precoCota;
const varPct=pm>0?(((a.precoCota-pm)/pm)*100):0,yocMes=pm>0?((a.ultimoDiv/pm)*100):0;
return `<div onclick="carregarAtivoDaCarteira('${a.ticker}',event)" class="bg-[#0a0f1e] p-3 rounded-xl border border-white/10 hover:border-indigo-400/50 cursor-pointer flex justify-between items-start transition-all"><div><div class="flex items-center gap-1.5 flex-wrap"><span class="font-extrabold text-xs text-emerald-300 valor-mono">${a.ticker}</span><span class="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-slate-300">${a.cotas} cotas</span><span class="text-[10px] font-bold valor-mono ${varPct>=0?'text-emerald-400':'text-rose-400'}">${varPct>=0?'+':''}${varPct.toFixed(1)}%</span></div><div class="text-[11px] valor-mono text-slate-300 mt-1">Total: <b class="text-cyan-300">${moeda(pat)}</b> <span class="text-emerald-400">(+${moeda(renda)}/m)</span></div><div class="text-[10px] text-slate-400 valor-mono mt-0.5">PM: ${moeda(pm)} • YoC: <b class="text-indigo-300">${yocMes.toFixed(2)}% a.m.</b></div></div><button type="button" onclick="removerAtivoDaCarteira('${a.ticker}',event)" class="w-6 h-6 rounded-full bg-rose-500/15 text-rose-300 hover:bg-rose-500/30 flex items-center justify-center shrink-0"><i class="fa-solid fa-xmark text-[10px]"></i></button></div>`;
}).join('');
}

function abrirListaAtivosFamosos(){filtrarAtivosFamosos(document.getElementById('buscaAtivoFamoso')?.value||'');document.getElementById('dropdownAtivosFamosos')?.classList.remove('hidden');}
function toggleListaAtivosFamosos(ev){if(ev)ev.stopPropagation();const dd=document.getElementById('dropdownAtivosFamosos');if(!dd)return;if(dd.classList.contains('hidden'))abrirListaAtivosFamosos();else dd.classList.add('hidden');}

function filtrarAtivosFamosos(termo){
const dd=document.getElementById('dropdownAtivosFamosos');if(!dd)return;
const q=(termo||'').trim().toLowerCase(),modAtual=appData.fundoConfig.modalidade||'fiis',resultados=[];
(q?['acoes_br','fiis','acoes_ext']:[modAtual]).forEach(g=>{
(CATALOGO_ATIVOS_FAMOSOS[g]||[]).forEach(a=>{if(!q||a.ticker.toLowerCase().includes(q)||a.nome.toLowerCase().includes(q))resultados.push(Object.assign({grupo:g,grupoNome:nomesModalidadesFundo[g]},a));});
});
if(!resultados.length){dd.innerHTML=`<div class="p-3 text-xs text-slate-400 text-center">Nenhum ativo encontrado</div>`;return;}
dd.innerHTML=resultados.map(r=>`<div onclick="escolherAtivoFamoso('${r.grupo}','${r.ticker}',event)" class="px-3.5 py-2.5 hover:bg-indigo-500/20 cursor-pointer flex justify-between items-center gap-2 transition-colors"><div><span class="font-extrabold text-xs text-emerald-300 valor-mono">${r.ticker}</span> <span class="text-xs text-slate-200 font-semibold ml-1">${r.nome}</span> <span class="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-slate-400 ml-1">${r.grupoNome}</span></div><div class="text-right text-[11px] valor-mono"><span class="text-cyan-300 font-bold">Cota: ${moeda(r.preco)}</span> <span class="text-emerald-400 ml-2">Div: ${moeda(r.div)}</span></div></div>`).join('');
}

function escolherAtivoFamoso(grupo,ticker,ev){
if(ev)ev.stopPropagation();
garantirEstruturaInvestimentos();
const item=(CATALOGO_ATIVOS_FAMOSOS[grupo]||[]).find(x=>x.ticker===ticker);if(!item)return;
const naCarteira=(appData.carteiraAtivos||[]).find(x=>x.ticker===item.ticker);
const novoObj={modalidade:grupo,ticker:item.ticker,precoCota:item.preco,precoMedio:naCarteira?naCarteira.precoMedio:item.preco,ultimoDiv:item.div,dataAtualizacao:appData.fundoConfig.dataAtualizacao||dataHoraAtualFormatada(),aporteMensal:Number(appData.fundosPorModalidade[grupo]?.aporteMensal)||500,cotasAtuais:naCarteira?naCarteira.cotas:(Number(appData.fundosPorModalidade[grupo]?.cotasAtuais)||0)};
appData.fundosPorModalidade[grupo]=Object.assign({},novoObj);
appData.fundoConfig=Object.assign({},novoObj);
selecionarModalidadeFundo(grupo,null,true);
const inpBusca=document.getElementById('buscaAtivoFamoso');if(inpBusca)inpBusca.value=`${item.ticker} - ${item.nome}`;
document.getElementById('dropdownAtivosFamosos')?.classList.add('hidden');
toast(`${item.ticker} carregado!`);
}

function preencherInputsFundo(f){
document.getElementById('fnTickerAtivo').value=f.ticker||'';
document.getElementById('fnPrecoCotaDados').value=f.precoCota>0?f.precoCota:'';
document.getElementById('fnSimPrecoCota').value=f.precoCota>0?f.precoCota:'';
const elPm=document.getElementById('fnPrecoMedioCompra');if(elPm)elPm.value=(f.precoMedio||f.precoCota)>0?(f.precoMedio||f.precoCota):'';
document.getElementById('fnUltimoDivDados').value=f.ultimoDiv>0?f.ultimoDiv:'';
document.getElementById('fnSimDivCota').value=f.ultimoDiv>0?f.ultimoDiv:'';
document.getElementById('fnDataAtualizacao').value=f.dataAtualizacao||dataHoraAtualFormatada();
document.getElementById('fnSimAporteMensal').value=f.aporteMensal>0?f.aporteMensal:'';
document.getElementById('fnSimCotasAtuais').value=f.cotasAtuais>0?f.cotasAtuais:'';
}

function sincronizarCotaFundo(val){document.getElementById('fnPrecoCotaDados').value=val;document.getElementById('fnSimPrecoCota').value=val;agendarSalvarDadosFundo();}
function sincronizarDivFundo(val){document.getElementById('fnUltimoDivDados').value=val;document.getElementById('fnSimDivCota').value=val;agendarSalvarDadosFundo();}
function agendarSalvarDadosFundo(){if(timerDebounceFundo)clearTimeout(timerDebounceFundo);timerDebounceFundo=setTimeout(()=>salvarDadosFundo(),180);}

function salvarDadosFundo(){
garantirEstruturaInvestimentos();const f=appData.fundoConfig,mod=f.modalidade||'fiis';
f.ticker=document.getElementById('fnTickerAtivo').value.trim().toUpperCase();
f.precoCota=lerNumero(document.getElementById('fnSimPrecoCota').value);
f.precoMedio=lerNumero(document.getElementById('fnPrecoMedioCompra')?.value)||f.precoCota;
f.ultimoDiv=lerNumero(document.getElementById('fnSimDivCota').value);
f.aporteMensal=lerNumero(document.getElementById('fnSimAporteMensal').value);
f.cotasAtuais=lerNumero(document.getElementById('fnSimCotasAtuais').value);
appData.fundosPorModalidade[mod]=Object.assign({},f);
const itemCarteira=(appData.carteiraAtivos||[]).find(x=>x.ticker===f.ticker);
if(itemCarteira&&f.cotasAtuais>0){itemCarteira.cotas=f.cotasAtuais;itemCarteira.precoCota=f.precoCota;itemCarteira.precoMedio=f.precoMedio;itemCarteira.ultimoDiv=f.ultimoDiv;renderizarCarteiraMultiAtivos();}
renderizarAtalhosAtivosFamosos(mod);
const tot=calcularTotaisInvestimento();renderizarMetaInvestimento(tot);renderizarAlocacaoERebalanceamento(tot);renderizarSimulacaoFundo();gerarAnaliseInteligente();salvar();
}

function mudarFiltroTabela360(modo){
appData.filtroTabela360=modo;
['todos','anual','marcos'].forEach(k=>{const b=document.getElementById('btnFiltro360-'+k);if(b)b.className=k===modo?'px-2.5 py-1 rounded-full text-[10px] font-bold bg-indigo-500 text-white cursor-pointer':'px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/5 text-slate-300 hover:bg-white/10 cursor-pointer';});
renderizarSimulacaoFundo();
}

function renderizarSimulacaoFundo(){
garantirEstruturaInvestimentos();const f=appData.fundoConfig;
const precoCotaBase=Math.max(0.01,Number(f.precoCota)||0),divCotaBase=Math.max(0,Number(f.ultimoDiv)||0),aporteBase=Math.max(0,Number(f.aporteMensal)||0),cotasIniciais=Math.max(0,Number(f.cotasAtuais)||0);
const corrigirIpca=!!document.getElementById('chkCorrigirIpcaFundo')?.checked;
const elDivTotal=document.getElementById('fnSimDivTotal'),elMagic=document.getElementById('fnSimCotasPorDiv');
if(elDivTotal)elDivTotal.value=moeda(cotasIniciais*divCotaBase);
if(elMagic)elMagic.value=divCotaBase>0?`${Math.ceil(precoCotaBase/divCotaBase)} cotas`:'0 cotas';
const tbody=document.getElementById('tabela360MesesFundo');if(!tbody)return;
const filtro=appData.filtroTabela360||'todos';
let qtdCotas=cotasIniciais,caixaSobras=0,htmlLinhas=[],patFinal=0;
for(let m=1;m<=360;m++){
const anoIdx=Math.ceil(m/12),fatorIpca=corrigirIpca?Math.pow(1.045,anoIdx-1):1;
const precoCota=precoCotaBase*fatorIpca,divCota=divCotaBase*fatorIpca,aporteMensal=aporteBase*fatorIpca;
const disp=aporteMensal+(qtdCotas*divCota)+caixaSobras,novas=precoCota>0?Math.floor(disp/precoCota):0;
qtdCotas+=novas;caixaSobras=precoCota>0?disp-(novas*precoCota):0;
patFinal=qtdCotas*precoCota;
if(filtro==='todos'||(filtro==='anual'&&m%12===0)||(filtro==='marcos'&&[12,60,120,240,360].includes(m))){
htmlLinhas.push(`<tr class="hover:bg-white/[0.03] ${m%12===0?'bg-indigo-500/[0.06]':''}"><td class="py-2 px-3 text-slate-400">Ano ${anoIdx}</td><td class="py-2 px-3 font-bold text-slate-200">${m}º Mês</td><td class="py-2 px-3 text-indigo-300">${moeda(aporteMensal)}</td><td class="py-2 px-3 text-amber-300 font-bold">${qtdCotas.toLocaleString('pt-BR')}</td><td class="py-2 px-3 text-cyan-300 font-bold">${moeda(patFinal)}</td><td class="py-2 px-3 text-right text-emerald-400 font-bold">+ ${moeda(qtdCotas*divCota)}</td></tr>`);
}
}
tbody.innerHTML=htmlLinhas.join('');
const elPat360=document.getElementById('lblPatrimonio360Meses');if(elPat360)elPat360.textContent=moeda(patFinal);
}

/* TEMAS & GRÁFICOS */
function atualizarCoresGraficosTema(tema){
const corTexto=tema==='pink'?'#831843':tema==='light'?'#0f172a':'#94a3b8';
const corGrid=tema==='pink'?'rgba(236,72,153,0.15)':tema==='light'?'rgba(15,23,42,0.08)':'rgba(255,255,255,0.06)';
Chart.defaults.color=corTexto;Chart.defaults.borderColor=corGrid;
[chartPizza,chartBar,chartLinha,chartCaixinhaComparativo,chartProjecaoAportes,chartRadarSaude,chartAlocacaoCarteira].forEach(ch=>{
if(!ch)return;
if(ch.options?.scales)Object.values(ch.options.scales).forEach(sc=>{if(sc.ticks)sc.ticks.color=corTexto;if(sc.grid)sc.grid.color=corGrid;if(sc.pointLabels)sc.pointLabels.color=corTexto;if(sc.angleLines)sc.angleLines.color=corGrid;});
ch.update();
});
}
function mudarTemaBancario(tema){appData.tema=tema;salvar();aplicarTemaBancario(tema);}
function aplicarTemaBancario(tema){document.body.classList.remove('light','theme-nubank','theme-apple','theme-pink');if(['light','theme-nubank','theme-apple','theme-pink'].includes(tema))document.body.classList.add(tema);else if(tema==='pink')document.body.classList.add('theme-pink');atualizarCoresGraficosTema(tema);}

function formatarPrazoLabel(tipo,dataFim,diaVenc,dataInicio){
const badgeDia=diaVenc?`<span class="text-amber-300 mr-1">Dia ${diaVenc} •</span>`:'';
if(tipo==='unico')return `<span class="text-[10px] px-2 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 cursor-pointer">${badgeDia}Só neste mês</span>`;
if(tipo==='fixo'||!dataFim)return `<span class="text-[10px] px-2 py-1 rounded-full bg-white/5 border border-white/10 cursor-pointer">${badgeDia}∞ Fixo</span>`;
if(verificarSeFinalizado(tipo,dataFim))return `<span class="text-[10px] px-2 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">✓ ${dataFim.split('-').reverse().join('/')}</span>`;
let[a1,m1]=appData.globalDate.split('-').map(Number),[a2,m2]=dataFim.split('-').map(Number);
if(dataInicio){let[ai,mi]=dataInicio.split('-').map(Number);const tot=Math.max(1,(a2-ai)*12+(m2-mi)+1),cur=Math.max(1,Math.min(tot,(a1-ai)*12+(m1-mi)+1));return `<span class="text-[10px] px-2 py-1 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 cursor-pointer font-mono font-bold">${badgeDia}Parc. ${String(cur).padStart(2,'0')}/${String(tot).padStart(2,'0')}</span>`;}
return `<span class="text-[10px] px-2 py-1 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 cursor-pointer">${badgeDia}Restam ${(a2-a1)*12+(m2-m1)+1}m</span>`;
}

function mudarMesGlobal(d){let[a,m]=appData.globalDate.split('-').map(Number);m+=d;if(m>12){m=1;a++;}if(m<1){m=12;a--;}sincronizarDataGlobal(`${a}-${String(m).padStart(2,'0')}`);}
function sincronizarDataGlobal(novaData){if(!novaData)return;appData.globalDate=novaData;['globalDate','globalDateMobile'].forEach(id=>{const el=document.getElementById(id);if(el)el.value=novaData;});salvar();renderizarTudo(false);}
function atualizarDataGlobal(){sincronizarDataGlobal(document.getElementById('globalDate').value);}
function salvarMeta(){appData.metaEconomia=lerNumero(document.getElementById('metaEconomia').value);salvar();const res=calcularResumoMes();renderizarResumo(res,calcularTotaisInvestimento());atualizarGastoDiarioRecomendado(res);gerarAnaliseInteligente(res);}
function salvarMetaInvestimento(){appData.metaInvestimento=lerNumero(document.getElementById('metaInvestimento').value);salvar();const tot=calcularTotaisInvestimento();renderizarMetaInvestimento(tot);gerarAnaliseInteligente(null,tot);}

function calcularTotaisInvestimento(){
garantirEstruturaInvestimentos();
let somaCaixinhas=0,lucroCaixinhas=0;
['bb','mp','inter','nubank'].forEach(k=>{const b=appData.caixinhasBancos[k];if(b){const ap=Number(b.aportado)||0,luc=Number(b.divBruto)||0;somaCaixinhas+=ap;lucroCaixinhas+=luc;const mini=document.getElementById('miniSaldo-'+k);if(mini)mini.textContent=moeda(ap+luc);}});
let patrimonioFundos=0,lucroFundos=0;
const fonteFundos=(Array.isArray(appData.carteiraAtivos)&&appData.carteiraAtivos.length>0)?appData.carteiraAtivos.map(i=>({cotas:i.cotas,preco:i.precoCota,div:i.ultimoDiv})):['acoes_br','fiis','acoes_ext'].map(m=>{const i=appData.fundosPorModalidade[m];return i?{cotas:i.cotasAtuais,preco:i.precoCota,div:i.ultimoDiv}:null;}).filter(Boolean);
fonteFundos.forEach(i=>{patrimonioFundos+=(Number(i.cotas)||0)*(Number(i.preco)||0);lucroFundos+=(Number(i.cotas)||0)*(Number(i.div)||0);});
const somaInvestido=somaCaixinhas+patrimonioFundos,lucroCalculado=lucroCaixinhas+lucroFundos;
const elInv=document.getElementById('inputValorInvestido'),elLuc=document.getElementById('inputValorLucrado');
if(elInv)elInv.value=somaInvestido>0?somaInvestido.toFixed(2):'0,00';
if(elLuc)elLuc.value=lucroCalculado>0?lucroCalculado.toFixed(2):'0,00';
const totalCaixinhasLiquido=somaCaixinhas+lucroCaixinhas,totalFundosLiquido=patrimonioFundos+lucroFundos,patrimonioLiquido=Math.max(0,totalCaixinhasLiquido+totalFundosLiquido);
const mapLabels={lblPatrimonioTotal:patrimonioLiquido,lblSubtotalCaixinhas:totalCaixinhasLiquido,lblSubtotalFundos:totalFundosLiquido,lblHeaderTotalCaixinha:totalCaixinhasLiquido,lblHeaderTotalFundos:totalFundosLiquido};
Object.entries(mapLabels).forEach(([id,val])=>{const el=document.getElementById(id);if(el)el.textContent=moeda(val);});
return{somaInvestido,lucroCalculado,patrimonioLiquido,totalCaixinhasLiquido,totalFundosLiquido,lucroCaixinhas,lucroFundos};
}

function renderizarMetaInvestimento(totExistente){
const{patrimonioLiquido,totalCaixinhasLiquido,totalFundosLiquido}=totExistente||calcularTotaisInvestimento(),meta=appData.metaInvestimento||0,barra=document.getElementById('barraMetaInvestida'),lblStatus=document.getElementById('lblMetaInvestidaStatus'),lblPct=document.getElementById('lblPctMetaInvestida');
if(!barra||!lblStatus||!lblPct)return;
if(meta>0){const pct=Math.min(100,Math.round((patrimonioLiquido/meta)*100));barra.style.width=pct+'%';lblPct.textContent=pct+'%';lblStatus.innerHTML=patrimonioLiquido>=meta?`<span class="text-emerald-400 font-bold">✅ Meta batida! Superou em ${moeda(patrimonioLiquido-meta)} (Bancos: ${moeda(totalCaixinhasLiquido)} | Carteira: ${moeda(totalFundosLiquido)}).</span>`:`Faltam <b class="text-amber-300 valor-mono">${moeda(meta-patrimonioLiquido)}</b> para atingir a meta (Acumulado: <b class="text-emerald-300 valor-mono">${moeda(patrimonioLiquido)}</b>).`;}
else{barra.style.width='0%';lblPct.textContent='0%';lblStatus.textContent='Defina uma meta para acompanhar o progresso somado de Caixinhas e Carteira.';}
}

function renderizarTudo(apenasVisual=false){
const res=calcularResumoMes(),tot=calcularTotaisInvestimento();
renderizarResumo(res,tot);renderizarMetaInvestimento(tot);renderizarAlocacaoERebalanceamento(tot);
renderizarRenda();renderizarTopicos(res.totalR);renderizarVencimentos();salvarHistorico(apenasVisual,res);
atualizarGrafico(res,tot);atualizarGastoDiarioRecomendado(res);atualizarGraficoCaixinha();
renderizarSimulacaoFundo();renderizarProjecaoMeses();calcularProjecaoMeses();gerarAnaliseInteligente(res,tot);
}

function renderizarResumo(resExistente,totExistente){
const{totalR,rendaRecebida,totalD,totalPago,totalPendente,saldo,encerr,qtdPagos,qtdPendentes}=resExistente||calcularResumoMes();
const{lucroCalculado,patrimonioLiquido}=totExistente||calcularTotaisInvestimento();
const pct=totalR>0?Math.round((totalD/totalR)*100):0,pctQuitado=totalD>0?Math.round((totalPago/totalD)*100):0,taxaPoupanca=totalR>0?Math.max(0,Math.round((saldo/totalR)*100)):0;
document.getElementById('resumoCards').innerHTML=`
<div class="card-dark bg-gradient-to-br from-[#12233a] to-[#0e1a2e] border ${pct>=80?'pisca border-rose-500/50':'border-white/[0.08]'} rounded-[20px] p-5 card-anim shadow-xl"><div class="flex justify-between items-center"><p class="text-[10px] uppercase tracking-widest text-slate-400">Renda vs Despesas</p><span class="text-[10px] px-2 py-0.5 rounded-full ${pct>=80?'bg-rose-500/20 text-rose-300':'bg-emerald-500/15 text-emerald-300'} font-bold">${pct}% usado</span></div><h3 class="text-xl font-black valor-mono mt-1">${moeda(totalR)} <span class="text-sm text-rose-300">/ ${moeda(totalD)}</span></h3><div class="mt-3 h-2.5 bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/10"><div class="h-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-400 rounded-full transition-all duration-500" style="width:${Math.min(pct,100)}%"></div></div><div class="flex justify-between text-[10px] text-slate-400 mt-2"><span>Recebido: <b class="text-emerald-300 valor-mono">${moeda(rendaRecebida)}</b></span><span>A receber: <b class="text-slate-200 valor-mono">${moeda(Math.max(0,totalR-rendaRecebida))}</b></span></div></div>
<div class="card-dark bg-gradient-to-br from-[#1a2040] to-[#13172e] border border-white/[0.08] rounded-[20px] p-5 card-anim shadow-xl"><div class="flex justify-between items-center"><p class="text-[10px] uppercase tracking-widest text-indigo-300/70">Saldo Livre do Mês</p><span class="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-bold">Execução: ${pctQuitado}%</span></div><h3 class="text-2xl font-black valor-mono mt-1 ${saldo>=0?'text-emerald-300':'text-rose-300'}">${moeda(saldo)}</h3><p class="text-[11px] mt-2 font-bold" id="lblMetaStatus2"></p></div>`;
const painelKpis=document.getElementById('painelKpisGeral');
if(painelKpis)painelKpis.innerHTML=`
<div class="card-dark rounded-2xl p-3.5 border-emerald-500/25 bg-[#101c2c] flex items-center gap-3"><div class="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-300 shrink-0"><i class="fa-solid fa-shield-heart"></i></div><div><span class="text-[10px] uppercase tracking-wider text-slate-400 block">Taxa de Poupança</span><h4 class="text-sm sm:text-base font-black valor-mono text-emerald-400">${taxaPoupanca}% da Renda</h4></div></div>
<div class="card-dark rounded-2xl p-3.5 border-cyan-500/25 bg-[#101c2c] flex items-center gap-3"><div class="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-300 shrink-0"><i class="fa-solid fa-circle-check"></i></div><div><span class="text-[10px] uppercase tracking-wider text-slate-400 block">Contas Quitadas</span><h4 class="text-sm sm:text-base font-black valor-mono text-cyan-300">${moeda(totalPago)} <span class="text-[10px] text-slate-400">(${qtdPagos})</span></h4></div></div>
<div class="card-dark rounded-2xl p-3.5 border-amber-500/25 bg-[#101c2c] flex items-center gap-3"><div class="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-300 shrink-0"><i class="fa-solid fa-hourglass-half"></i></div><div><span class="text-[10px] uppercase tracking-wider text-slate-400 block">Falta Pagar no Mês</span><h4 class="text-sm sm:text-base font-black valor-mono text-amber-300">${moeda(totalPendente)} <span class="text-[10px] text-slate-400">(${qtdPendentes})</span></h4></div></div>
<div class="card-dark rounded-2xl p-3.5 border-indigo-500/25 bg-[#101c2c] flex items-center gap-3"><div class="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-300 shrink-0"><i class="fa-solid fa-vault"></i></div><div><span class="text-[10px] uppercase tracking-wider text-slate-400 block">Patrimônio + Dividendos</span><h4 class="text-sm sm:text-base font-black valor-mono text-indigo-300">${moeda(patrimonioLiquido)} <span class="text-[10px] text-emerald-400">(+${moeda(lucroCalculado)})</span></h4></div></div>`;
const meta=appData.metaEconomia||0,lbl=document.getElementById('lblMetaStatus'),lbl2=document.getElementById('lblMetaStatus2');
if(meta>0){if(saldo>=meta){lbl.textContent='✅ Meta batida!';lbl.className="text-[11px] mt-2 text-emerald-400 font-bold";if(lbl2)lbl2.textContent=`Sobrou ${moeda(saldo-meta)} acima da meta`;}else{lbl.textContent=`⚠️ Faltam ${moeda(meta-saldo)}`;lbl.className="text-[11px] mt-2 text-amber-400 font-bold";if(lbl2)lbl2.textContent=`Faltam ${moeda(meta-saldo)} para a meta`;}}
else{lbl.textContent="Defina sua meta";if(lbl2)lbl2.textContent="";}
document.getElementById('lblContasEncerradas').textContent=encerr+' encerradas';
}

function atualizarGastoDiarioRecomendado(resExistente){
const{totalR,rendaRecebida,totalD,totalPago,saldo:saldoLiquido}=resExistente||calcularResumoMes();
const[ano,mes]=(appData.globalDate||new Date().toISOString().slice(0,7)).split('-').map(Number),hoje=new Date(),ultimoDiaMes=new Date(ano,mes,0).getDate();
const diasRestantes=(ano===hoje.getFullYear()&&mes===hoje.getMonth()+1)?Math.max(1,ultimoDiaMes-hoje.getDate()+1):ultimoDiaMes;
const metaEco=Number(appData.metaEconomia)||0,caixaReal=rendaRecebida-totalPago,gastoDiario=saldoLiquido>0?saldoLiquido/diasRestantes:0,saldoProtegido=Math.max(0,saldoLiquido-metaEco),gastoDiarioComMeta=saldoProtegido>0?saldoProtegido/diasRestantes:0;
const elSaldo=document.getElementById('lblSaldoLiquidoGeral'),elCaixa=document.getElementById('lblCaixaRealHoje'),elMetaRes=document.getElementById('lblMetaReservaGeral'),elDias=document.getElementById('lblDiasRestantes'),elDiario=document.getElementById('lblGastoDiarioRecomendado'),elDiarioMeta=document.getElementById('lblGastoDiarioComMeta');
if(elSaldo){elSaldo.textContent=moeda(saldoLiquido);elSaldo.className=`font-black valor-mono text-sm sm:text-base ${saldoLiquido>=0?'text-cyan-300':'text-rose-400'}`;}
if(elCaixa){elCaixa.textContent=moeda(caixaReal);elCaixa.className=`font-black valor-mono text-sm sm:text-base ${caixaReal>=0?'text-amber-300':'text-rose-400'}`;}
if(elMetaRes)elMetaRes.textContent=moeda(metaEco);if(elDias)elDias.textContent=`${diasRestantes} dias`;
if(elDiario){elDiario.textContent=`${moeda(gastoDiario)} / dia`;elDiario.className=`text-base sm:text-lg font-black valor-mono mt-0.5 ${gastoDiario>0?'text-emerald-400':'text-rose-400'}`;}
if(elDiarioMeta){elDiarioMeta.textContent=`${moeda(gastoDiarioComMeta)} / dia`;elDiarioMeta.className=`text-base sm:text-lg font-black valor-mono mt-0.5 ${gastoDiarioComMeta>0?'text-indigo-300':'text-amber-300'}`;}
}

function abrirModalInvestirSaldo(){const{saldo}=calcularResumoMes();document.getElementById('inputValorTransferirInv').value=saldo>0?saldo.toFixed(2):'';document.getElementById('selectDestinoTransferirInv').value=appData.caixinhaAtiva||'nubank';document.getElementById('modalInvestirSaldo').classList.remove('hidden');}
function fecharModalInvestirSaldo(){document.getElementById('modalInvestirSaldo').classList.add('hidden');}
function confirmarInvestirSaldo(){
const valor=lerNumero(document.getElementById('inputValorTransferirInv').value),banco=document.getElementById('selectDestinoTransferirInv').value||'nubank',lancarDesp=document.getElementById('chkLancarComoDespesaInv').checked;
if(valor<=0){toast('Informe um valor válido');return;}
garantirEstruturaInvestimentos();appData.caixinhasBancos[banco].aportado=(Number(appData.caixinhasBancos[banco].aportado)||0)+valor;appData.caixinhaAtiva=banco;
if(lancarDesp){
if(!Array.isArray(appData.topicos))appData.topicos=[];
let topInv=appData.topicos.find(t=>(t.titulo||'').toLowerCase().includes('invest'));
if(!topInv){topInv={id:'top_'+Date.now(),titulo:'Investimentos',descricao:'Aportes mensais',teto:0,cor:'emerald',colapsado:false,itens:[]};appData.topicos.push(topInv);}
topInv.itens.push({id:'ap_'+Date.now(),nome:`Aporte Caixinha ${nomesBancos[banco]}`,valor,valoresPorMes:{[appData.globalDate]:valor},tipoPrazo:'unico',mesUnico:appData.globalDate,dataFim:appData.globalDate,pago:true,pagosPorMes:{[appData.globalDate]:true}});
}
carregarCamposCaixinhaAtiva();salvarDadosCaixinha(false);fecharModalInvestirSaldo();renderizarTudo();toast(`${moeda(valor)} aplicados no ${nomesBancos[banco]}!`);
}

function renderizarVencimentos(){
const div=document.getElementById('listaVencimentos'),lblPassivo=document.getElementById('lblPassivoParcelasTotal');div.innerHTML='';let alertas=[],passivoFuturoTotal=0;
const diaHoje=new Date().getDate();
(appData.topicos||[]).forEach(t=>(t.itens||[]).forEach(i=>{
if(!itemVisivelNoMes(i)||verificarSeFinalizado(i.tipoPrazo,i.dataFim))return;
const pagoMes=isPagoNoMes(i),valMes=obterValorNoMes(i);
if(!pagoMes&&i.diaVencimento){const diff=Number(i.diaVencimento)-diaHoje;if(diff>=-10&&diff<=7)alertas.push({nome:i.nome,topico:t.titulo,badge:diff<0?`Atrasado (Dia ${i.diaVencimento})`:diff===0?'Vence Hoje!':`Dia ${i.diaVencimento} (${diff}d)`,cor:diff<=0?'bg-rose-500/20 text-rose-300 border-rose-500/40':'bg-amber-500/15 text-amber-300 border-amber-500/30',ordem:diff});}
if(i.tipoPrazo==='data'&&i.dataFim){let[a1,m1]=appData.globalDate.split('-').map(Number),[a2,m2]=i.dataFim.split('-').map(Number),diffMes=(a2-a1)*12+(m2-m1);passivoFuturoTotal+=Math.max(0,diffMes+(pagoMes?0:1))*valMes;if(diffMes<=2)alertas.push({nome:i.nome,topico:t.titulo,badge:`Fim: ${i.dataFim.split('-').reverse().join('/')}`,cor:'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',ordem:10+diffMes});}
}));
if(lblPassivo)lblPassivo.textContent=`Passivo Parc.: ${moeda(passivoFuturoTotal)}`;
if(!alertas.length){div.innerHTML='<p class="text-slate-500 text-center py-2 text-[11px]">Nenhum vencimento pendente próximo</p>';return;}
alertas.sort((a,b)=>a.ordem-b.ordem).slice(0,6).forEach(p=>{div.innerHTML+=`<div class="flex justify-between items-center bg-[#0a0f1e] border border-white/5 rounded-full px-3 py-2"><span class="truncate pr-2">${p.nome} <span class="text-slate-500">(${p.topico})</span></span><span class="px-2 py-0.5 rounded-full text-[10px] border shrink-0 ${p.cor}">${p.badge}</span></div>`;});
}

function renderizarRenda(){
const busca=(document.getElementById('buscaGlobal')?.value||'').trim().toLowerCase(),c=document.getElementById('listaRenda');c.innerHTML='';
const lista=(appData.rendas||[]).filter(r=>itemVisivelNoMes(r)&&(!busca||(r.nome||'').toLowerCase().includes(busca)));
if(!lista.length){c.innerHTML=`<p class="text-xs text-slate-400 text-center py-4 bg-black/20 rounded-xl border border-white/5">Nenhuma renda cadastrada neste mês.</p>`;return;}
lista.forEach(r=>{
const fin=verificarSeFinalizado(r.tipoPrazo,r.dataFim),rec=isRecebidoNoMes(r),valMes=obterValorNoMes(r),div=document.createElement('div');
div.className=`card-dark group bg-[#0a0f1e] border ${fin?'border-amber-500/25 opacity-60':rec?'border-emerald-500/30':'border-white/[0.08]'} rounded-[14px] p-3 card-anim`;
div.innerHTML=`<div class="flex justify-between items-center"><div class="flex items-center gap-2 flex-1"><input type="checkbox" ${rec?'checked':''} onchange="toggleRecebidoRenda(${r.id})" class="w-4 h-4 rounded cursor-pointer accent-emerald-500"><input value="${(r.nome||'').replace(/"/g,'&quot;')}" oninput="editarNomeRenda(${r.id},this.value)" class="input-dark bg-transparent text-[13px] font-semibold w-full outline-none border border-transparent hover:border-white/10 rounded-full px-2 py-1"></div><button type="button" onclick="removerRenda(${r.id});criarRipple(event)" class="w-6 h-6 rounded-full bg-white/5 hover:bg-rose-500/20 hover:text-rose-300 flex items-center justify-center"><i class="fa-solid fa-trash text-[10px]"></i></button></div><div class="flex gap-2 mt-2"><div class="relative flex-1"><span class="absolute left-2.5 top-2 text-[10px] text-emerald-400 font-bold">R$</span><input type="text" inputmode="decimal" value="${valMes||''}" oninput="editarValorRenda(${r.id},this.value)" class="input-dark valor-mono w-full bg-white/[0.03] border border-white/10 rounded-full pl-7 pr-2 py-2 text-xs font-bold text-emerald-300"></div><button type="button" onclick="abrirModalPrazo('renda',null,${r.id});criarRipple(event)">${formatarPrazoLabel(r.tipoPrazo,r.dataFim,r.diaVencimento,r.dataInicio)}</button></div>`;
c.appendChild(div);
});
}

function adicionarRenda(){if(!Array.isArray(appData.rendas))appData.rendas=[];appData.rendas.push({id:Date.now(),nome:"Nova Renda",valor:0,valoresPorMes:{[appData.globalDate]:0},tipoPrazo:"fixo",dataFim:"",recebido:true,recebidosPorMes:{[appData.globalDate]:true}});salvar();renderizarTudo();}
function removerRenda(id){guardarSnapshotUndo('Renda excluída');appData.rendas=appData.rendas.filter(r=>r.id!==id);salvar();renderizarTudo();}
function editarNomeRenda(id,v){const r=appData.rendas.find(x=>x.id===id);if(r){r.nome=v;salvar();}}
function editarValorRenda(id,v){const r=appData.rendas.find(x=>x.id===id);if(r){definirValorNoMes(r,Math.max(0,lerNumero(v)));const res=calcularResumoMes();salvarHistorico(false,res);renderizarResumo(res);atualizarGrafico(res);atualizarGastoDiarioRecomendado(res);gerarAnaliseInteligente(res);}}
function toggleRecebidoRenda(id){const r=appData.rendas.find(x=>x.id===id);if(r){setRecebidoNoMes(r,!isRecebidoNoMes(r));salvar();const res=calcularResumoMes();renderizarResumo(res);atualizarGastoDiarioRecomendado(res);renderizarRenda();}}

function moverTopicoOrdem(id,direcao){if(!Array.isArray(appData.topicos))return;const idx=appData.topicos.findIndex(x=>String(x.id)===String(id)),novoIdx=idx+direcao;if(idx<0||novoIdx<0||novoIdx>=appData.topicos.length)return;[appData.topicos[idx],appData.topicos[novoIdx]]=[appData.topicos[novoIdx],appData.topicos[idx]];salvar();renderizarTopicos();}
function editarTetoTopico(id,val){const t=appData.topicos.find(x=>String(x.id)===String(id));if(t){t.teto=Math.max(0,lerNumero(val));salvar();atualizarCabecalhoTopicoDOM(t);}}

function renderizarTopicos(totalRExistente){
const busca=(document.getElementById('buscaGlobal')?.value||'').trim().toLowerCase(),filtro=document.getElementById('filtroPago')?.value||'todos',c=document.getElementById('containerTopicos');c.innerHTML='';
if(!appData.topicos?.length){c.innerHTML=`<div class="col-span-full text-center py-8 text-slate-400 text-xs bg-black/20 rounded-2xl border border-white/5">Nenhum tópico criado ainda. Clique em "+ Novo Tópico" para começar.</div>`;return;}
const diaHoje=new Date().getDate(),tr=totalRExistente!==undefined?totalRExistente:calcularResumoMes().totalR;
appData.topicos.forEach(top=>{
if(!Array.isArray(top.itens))top.itens=[];let soma=0,somaPago=0,temAtrasado=false;
top.itens.forEach(i=>{if(!itemVisivelNoMes(i)||verificarSeFinalizado(i.tipoPrazo,i.dataFim))return;const v=obterValorNoMes(i),pago=isPagoNoMes(i);soma+=v;if(pago)somaPago+=v;if(!pago&&i.diaVencimento&&Number(i.diaVencimento)<diaHoje)temAtrasado=true;});
const itensFiltrados=top.itens.filter(i=>{if(!itemVisivelNoMes(i))return false;const pago=isPagoNoMes(i);return(!busca||(i.nome||'').toLowerCase().includes(busca)||(top.titulo||'').toLowerCase().includes(busca))&&(filtro==='todos'||(filtro==='pago'&&pago)||(filtro==='naopago'&&!pago));});
if(busca&&!itensFiltrados.length&&!(top.titulo||'').toLowerCase().includes(busca))return;
const teto=Number(top.teto)||0,estourouTeto=teto>0&&soma>teto,pctTeto=teto>0?Math.min(100,Math.round((soma/teto)*100)):0,pctRenda=tr>0?Math.round((soma/tr)*100):0,pctPagoTop=soma>0?Math.round((somaPago/soma)*100):0;
const corPulse=temAtrasado||estourouTeto||pctRenda>40?'bg-rose-500':pctRenda>20?'bg-amber-500':'bg-emerald-500';
const div=document.createElement('div');div.className=`card-dark rounded-[22px] p-5 flex flex-col card-anim shadow-xl relative overflow-hidden ${temAtrasado||estourouTeto?'border-rose-500/40':''}`;
div.innerHTML=`<div class="absolute top-4 right-4 flex items-center gap-1.5">${temAtrasado?'<span class="text-[9px] px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold">⚠️ Vencido</span>':''}<span class="w-2 h-2 rounded-full ${corPulse} status-pulse"></span><span class="text-[9px] uppercase tracking-wider text-slate-400 font-bold" id="pctRendaTop-${top.id}">${pctRenda}% renda</span></div><div class="flex justify-between items-start mb-2.5 pr-24"><div class="flex-1"><input value="${(top.titulo||'').replace(/"/g,'&quot;')}" oninput="atualizarTituloTopico('${top.id}',this.value)" class="font-bold text-[14px] bg-transparent border border-transparent hover:border-white/10 rounded-full px-2 py-1 outline-none w-full" placeholder="Título"><input value="${(top.descricao||'').replace(/"/g,'&quot;')}" oninput="atualizarDescTopico('${top.id}',this.value)" class="text-[11px] text-slate-400 bg-transparent border border-transparent hover:border-white/10 rounded-full px-2 py-1 outline-none w-full mt-0.5" placeholder="Descrição..."></div></div><div class="bg-black/25 rounded-2xl px-4 py-2.5 mb-3 border border-white/5 space-y-1.5"><div class="flex justify-between items-center"><span class="text-[11px] text-slate-400" id="lblPagoTop-${top.id}">Total (${pctPagoTop}% pago)</span><span class="text-sm font-black valor-mono" id="lblSomaTop-${top.id}">${moeda(soma)}</span></div><div class="h-1.5 bg-white/5 rounded-full overflow-hidden"><div id="barraPagoTop-${top.id}" class="h-full bg-emerald-400 rounded-full transition-all" style="width:${pctPagoTop}%"></div></div><div class="flex justify-between items-center pt-1 border-t border-white/5 text-[10px]"><span class="text-slate-400">Teto Mensal (Cap):</span><div class="flex items-center gap-1"><span class="text-slate-400">R$</span><input type="number" value="${teto>0?teto:''}" placeholder="Sem limite" oninput="editarTetoTopico('${top.id}',this.value)" class="bg-transparent border-b border-white/15 w-20 text-right valor-mono font-bold outline-none text-indigo-300"></div></div><div id="wrapTetoBarra-${top.id}" class="${teto>0?'':'hidden'}"><div class="flex justify-between text-[9px] mb-0.5"><span id="lblStatusTeto-${top.id}" class="${estourouTeto?'text-rose-400 font-bold':'text-slate-400'}">${estourouTeto?'⚠️ Teto Excedido!':`Uso do Teto: ${pctTeto}%`}</span><span class="valor-mono text-slate-400">${moeda(soma)} / ${moeda(teto)}</span></div><div class="h-1 bg-white/5 rounded-full overflow-hidden"><div id="barraTetoTop-${top.id}" class="h-full ${estourouTeto?'bg-rose-500':pctTeto>=80?'bg-amber-400':'bg-indigo-400'}" style="width:${pctTeto}%"></div></div></div></div><div class="flex gap-1 mb-2 justify-between items-center flex-wrap no-print"><div class="flex gap-1"><button type="button" onclick="moverTopicoOrdem('${top.id}',-1)" class="w-6 h-6 rounded-full bg-white/5 hover:bg-white/10 text-[10px] flex items-center justify-center">◀</button><button type="button" onclick="moverTopicoOrdem('${top.id}',1)" class="w-6 h-6 rounded-full bg-white/5 hover:bg-white/10 text-[10px] flex items-center justify-center">▶</button></div><div class="flex gap-1 flex-wrap"><button type="button" onclick="quitarTodosTopico('${top.id}');criarRipple(event)" class="text-[10px] px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/25 font-bold cursor-pointer">✓ Quitar Mês</button><button type="button" onclick="toggleColapso('${top.id}');criarRipple(event)" class="text-[10px] px-2 py-1 rounded-full bg-white/5 hover:bg-white/10 cursor-pointer">${top.colapsado?'Expandir':'Colapsar'}</button><button type="button" onclick="removerTopico('${top.id}');criarRipple(event)" class="text-[10px] px-2 py-1 rounded-full bg-rose-500/20 text-rose-300 cursor-pointer">✕</button></div></div><div class="${top.colapsado?'hidden':''} space-y-2 mb-3">${itensFiltrados.map(item=>{const fin=verificarSeFinalizado(item.tipoPrazo,item.dataFim),pago=isPagoNoMes(item),valItem=obterValorNoMes(item);return `<div class="card-dark bg-[#0a0f1e] border ${fin?'border-amber-500/25 opacity-60':pago?'border-emerald-500/25':'border-white/[0.05]'} rounded-[14px] p-3"><div class="flex justify-between items-center gap-2"><div class="flex items-center gap-2 flex-1"><input type="checkbox" ${pago?'checked':''} onchange="togglePagoItem('${top.id}','${item.id}')" class="w-4 h-4 rounded cursor-pointer accent-emerald-500"><input value="${(item.nome||'').replace(/"/g,'&quot;')}" oninput="editarNomeItem('${top.id}','${item.id}',this.value)" class="bg-transparent text-[12px] font-medium w-full outline-none border border-transparent hover:border-white/10 rounded-full px-2 py-1 ${pago?'line-through text-slate-500':''}"></div><button type="button" onclick="removerItem('${top.id}','${item.id}');criarRipple(event)" class="text-slate-500 hover:text-rose-400 w-6 h-6 rounded-full flex items-center justify-center no-print"><i class="fa-solid fa-xmark text-[11px]"></i></button></div><div class="flex gap-2 mt-2"><div class="relative flex-1"><span class="absolute left-2.5 top-2 text-[10px] text-slate-500 font-bold">R$</span><input type="text" inputmode="decimal" value="${valItem||''}" oninput="editarValorItem('${top.id}','${item.id}',this.value)" class="input-dark valor-mono w-full bg-white/[0.03] border border-white/10 rounded-full pl-7 pr-2 py-2 text-xs font-bold"></div><button type="button" onclick="abrirModalPrazo('despesa','${top.id}','${item.id}');criarRipple(event)">${formatarPrazoLabel(item.tipoPrazo,item.dataFim,item.diaVencimento,item.dataInicio)}</button></div></div>`;}).join('')||'<p class="text-xs text-slate-500 text-center py-2">Nenhum gasto neste mês</p>'}</div><button type="button" onclick="adicionarItem('${top.id}');criarRipple(event)" class="${top.colapsado?'hidden':''} no-print mt-auto w-full py-2.5 btn-press rounded-full bg-white/5 border border-white/10 text-xs hover:bg-emerald-500 hover:text-black font-bold cursor-pointer">+ Adicionar Gasto</button>`;
c.appendChild(div);
});
}

function atualizarCabecalhoTopicoDOM(top){
if(!top)return;
let soma=0,somaPago=0;(top.itens||[]).forEach(i=>{if(itemVisivelNoMes(i)&&!verificarSeFinalizado(i.tipoPrazo,i.dataFim)){const v=obterValorNoMes(i);soma+=v;if(isPagoNoMes(i))somaPago+=v;}});
const tr=calcularResumoMes().totalR,pctRenda=tr>0?Math.round((soma/tr)*100):0,pctPagoTop=soma>0?Math.round((somaPago/soma)*100):0;
const elSoma=document.getElementById(`lblSomaTop-${top.id}`),elPago=document.getElementById(`lblPagoTop-${top.id}`),elBarra=document.getElementById(`barraPagoTop-${top.id}`),elPct=document.getElementById(`pctRendaTop-${top.id}`);
if(elSoma)elSoma.textContent=moeda(soma);if(elPago)elPago.textContent=`Total (${pctPagoTop}% pago)`;if(elBarra)elBarra.style.width=`${pctPagoTop}%`;if(elPct)elPct.textContent=`${pctRenda}% renda`;
const teto=Number(top.teto)||0,wrapTeto=document.getElementById(`wrapTetoBarra-${top.id}`);
if(wrapTeto){
wrapTeto.classList.toggle('hidden',teto<=0);
if(teto>0){const pctTeto=Math.min(100,Math.round((soma/teto)*100)),estourou=soma>teto,bTeto=document.getElementById(`barraTetoTop-${top.id}`),lTeto=document.getElementById(`lblStatusTeto-${top.id}`);if(bTeto){bTeto.style.width=`${pctTeto}%`;bTeto.className=`h-full ${estourou?'bg-rose-500':pctTeto>=80?'bg-amber-400':'bg-indigo-400'}`;}if(lTeto){lTeto.textContent=estourou?'⚠️ Teto Excedido!':`Uso do Teto: ${pctTeto}%`;lTeto.className=estourou?'text-rose-400 font-bold':'text-slate-400';}}
}
}

function quitarTodosTopico(id){const t=appData.topicos.find(x=>String(x.id)===String(id));if(!t?.itens)return;const vis=t.itens.filter(i=>itemVisivelNoMes(i)),todosPagos=vis.every(i=>isPagoNoMes(i));vis.forEach(i=>setPagoNoMes(i,!todosPagos));salvar();const res=calcularResumoMes();renderizarResumo(res);atualizarGastoDiarioRecomendado(res);renderizarVencimentos();renderizarTopicos(res.totalR);}
function alternarTodosTopicos(){if(!appData.topicos?.length)return;const algumAberto=appData.topicos.some(t=>!t.colapsado);appData.topicos.forEach(t=>{t.colapsado=algumAberto;});salvar();renderizarTopicos();}
function toggleColapso(id){const t=appData.topicos.find(x=>String(x.id)===String(id));if(t){t.colapsado=!t.colapsado;salvar();renderizarTopicos();}}
function abrirModalTopico(){document.getElementById('inputNovoTopico').value='';document.getElementById('inputTetoNovoTopico').value='';document.getElementById('modalTopico').classList.remove('hidden');setTimeout(()=>document.getElementById('inputNovoTopico').focus(),100);}
function fecharModalTopico(){document.getElementById('modalTopico').classList.add('hidden');}
function confirmarNovoTopico(){const nome=document.getElementById('inputNovoTopico').value.trim(),teto=lerNumero(document.getElementById('inputTetoNovoTopico').value);if(!nome)return;if(!Array.isArray(appData.topicos))appData.topicos=[];appData.topicos.push({id:'top_'+Date.now(),titulo:nome,descricao:"",teto:teto>0?teto:0,cor:"emerald",colapsado:false,itens:[]});fecharModalTopico();salvar();renderizarTudo();}
function removerTopico(id){guardarSnapshotUndo('Tópico excluído');appData.topicos=appData.topicos.filter(t=>String(t.id)!==String(id));salvar();renderizarTudo();}
function atualizarTituloTopico(id,v){const t=appData.topicos.find(x=>String(x.id)===String(id));if(t){t.titulo=v;salvar();atualizarGrafico();}}
function atualizarDescTopico(id,v){const t=appData.topicos.find(x=>String(x.id)===String(id));if(t){t.descricao=v;salvar();}}
function adicionarItem(tid){const t=appData.topicos.find(x=>String(x.id)===String(tid));if(t){if(!Array.isArray(t.itens))t.itens=[];t.itens.push({id:'item_'+Date.now(),nome:"Novo Gasto",valor:0,valoresPorMes:{[appData.globalDate]:0},tipoPrazo:"fixo",dataInicio:appData.globalDate,dataFim:"",diaVencimento:"",pago:false,pagosPorMes:{}});salvar();renderizarTudo();}}
function removerItem(tid,iid){const t=appData.topicos.find(x=>String(x.id)===String(tid));if(t){guardarSnapshotUndo('Gasto removido');t.itens=t.itens.filter(i=>String(i.id)!==String(iid));salvar();renderizarTudo();}}
function editarNomeItem(tid,iid,v){const i=appData.topicos.find(x=>String(x.id)===String(tid))?.itens.find(x=>String(x.id)===String(iid));if(i){i.nome=v;salvar();}}
function editarValorItem(tid,iid,v){const t=appData.topicos.find(x=>String(x.id)===String(tid)),i=t?.itens.find(x=>String(x.id)===String(iid));if(i){definirValorNoMes(i,Math.max(0,lerNumero(v)));atualizarCabecalhoTopicoDOM(t);const res=calcularResumoMes();salvarHistorico(false,res);renderizarResumo(res);renderizarVencimentos();atualizarGrafico(res);atualizarGastoDiarioRecomendado(res);gerarAnaliseInteligente(res);}}
function togglePagoItem(tid,iid){const i=appData.topicos.find(x=>String(x.id)===String(tid))?.itens.find(x=>String(x.id)===String(iid));if(i){setPagoNoMes(i,!isPagoNoMes(i));salvar();const res=calcularResumoMes();renderizarResumo(res);atualizarGastoDiarioRecomendado(res);renderizarVencimentos();renderizarTopicos(res.totalR);}}

function abrirModalQuickExpense(){const select=document.getElementById('qeTopico');select.innerHTML='';if(!appData.topicos?.length){toast('Crie um tópico primeiro');return;}appData.topicos.forEach(t=>select.innerHTML+=`<option value="${t.id}">${t.titulo}</option>`);['qeNome','qeValor'].forEach(id=>document.getElementById(id).value='');document.getElementById('qeTipoPrazo').value='unico';document.getElementById('modalQuickExpense').classList.remove('hidden');}
function fecharModalQuickExpense(){document.getElementById('modalQuickExpense').classList.add('hidden');}
function salvarQuickExpense(){const nome=document.getElementById('qeNome').value.trim()||'Gasto',valor=Math.max(0,lerNumero(document.getElementById('qeValor').value)),tid=document.getElementById('qeTopico').value,tipoP=document.getElementById('qeTipoPrazo').value||'unico';if(valor<=0){toast('Valor inválido');return;}const t=appData.topicos.find(x=>String(x.id)===String(tid));if(t){if(!Array.isArray(t.itens))t.itens=[];t.itens.push({id:'qe_'+Date.now(),nome,valor,valoresPorMes:{[appData.globalDate]:valor},tipoPrazo:tipoP,mesUnico:tipoP==='unico'?appData.globalDate:'',dataInicio:appData.globalDate,dataFim:'',diaVencimento:'',pago:false,pagosPorMes:{}});salvar();fecharModalQuickExpense();renderizarTudo();toast('Adicionado!');}}

function abrirModalPrazo(tipo,topicoId,itemId){
itemEditandoPrazo={tipo,topicoId,itemId};
const divMover=document.getElementById('divMoverTopicoModal'),selMover=document.getElementById('modalMoverTopico');
let obj=null;
if(tipo==='renda'){obj=appData.rendas.find(r=>String(r.id)===String(itemId));if(divMover)divMover.classList.add('hidden');}
else{const t=appData.topicos.find(x=>String(x.id)===String(topicoId));obj=t?.itens.find(x=>String(x.id)===String(itemId));if(divMover&&selMover){divMover.classList.remove('hidden');selMover.innerHTML=(appData.topicos||[]).map(tp=>`<option value="${tp.id}" ${String(tp.id)===String(topicoId)?'selected':''}>${tp.titulo}</option>`).join('');}}
if(obj){document.getElementById('modalTipoPrazo').value=obj.tipoPrazo||'fixo';document.getElementById('modalDataInicio').value=obj.dataInicio||appData.globalDate;document.getElementById('modalDataFim').value=obj.dataFim||appData.globalDate;document.getElementById('modalDiaVencimento').value=obj.diaVencimento||'';alternarTipoPrazoModal();document.getElementById('modalPrazo').classList.remove('hidden');}
}
function fecharModalPrazo(){document.getElementById('modalPrazo').classList.add('hidden');}
function alternarTipoPrazoModal(){document.getElementById('divDataFimModal').classList.toggle('hidden',document.getElementById('modalTipoPrazo').value!=='data');}
function salvarPrazoModal(){
if(!itemEditandoPrazo)return;
const tipo=document.getElementById('modalTipoPrazo').value,dtIni=document.getElementById('modalDataInicio').value||appData.globalDate,data=document.getElementById('modalDataFim').value,diaRaw=parseInt(document.getElementById('modalDiaVencimento').value,10),diaVenc=(!isNaN(diaRaw)&&diaRaw>=1&&diaRaw<=31)?diaRaw:'';
if(itemEditandoPrazo.tipo==='renda'){const r=appData.rendas.find(x=>String(x.id)===String(itemEditandoPrazo.itemId));if(r)Object.assign(r,{tipoPrazo:tipo,mesUnico:tipo==='unico'?appData.globalDate:'',dataInicio:tipo==='data'?dtIni:'',dataFim:tipo==='data'?data:'',diaVencimento:diaVenc});}
else{
const tOrig=appData.topicos.find(x=>String(x.id)===String(itemEditandoPrazo.topicoId)),i=tOrig?.itens.find(x=>String(x.id)===String(itemEditandoPrazo.itemId));
if(i){Object.assign(i,{tipoPrazo:tipo,mesUnico:tipo==='unico'?appData.globalDate:'',dataInicio:tipo==='data'?dtIni:'',dataFim:tipo==='data'?data:'',diaVencimento:diaVenc});const novoTopId=document.getElementById('modalMoverTopico')?.value;if(novoTopId&&String(novoTopId)!==String(itemEditandoPrazo.topicoId)){const tDest=appData.topicos.find(x=>String(x.id)===String(novoTopId));if(tDest){tOrig.itens=tOrig.itens.filter(x=>String(x.id)!==String(i.id));tDest.itens.push(i);}}}
}
salvar();fecharModalPrazo();renderizarTudo();
}

/* COMMAND PALETTE & CONQUISTAS */
function abrirCommandPalette(){const m=document.getElementById('modalCommandPalette'),inp=document.getElementById('inputCommandPalette');if(!m||!inp)return;m.classList.remove('hidden');inp.value='';filtrarCommandPalette('');setTimeout(()=>inp.focus(),50);}
function fecharCommandPalette(){document.getElementById('modalCommandPalette')?.classList.add('hidden');}
function filtrarCommandPalette(q){
const listaEl=document.getElementById('listaCommandPalette');if(!listaEl)return;
const termo=(q||'').trim(),acoesBase=[
{icone:'fa-bolt text-emerald-400',titulo:'Lançar Gasto Rápido',sub:'Abrir modal de despesa rápida',fn:()=>{fecharCommandPalette();abrirModalQuickExpense();}},
{icone:'fa-paper-plane text-cyan-400',titulo:'Investir Saldo Livre na Caixinha',sub:'Transferir sobra do mês para CDI',fn:()=>{fecharCommandPalette();abrirModalInvestirSaldo();}},
{icone:'fa-file-pdf text-rose-400',titulo:'Gerar Relatório Executivo (PDF / Impressão)',sub:'Formatar visão limpa para salvar em PDF',fn:()=>{fecharCommandPalette();gerarRelatorioExecutivo();}},
{icone:'fa-chart-line text-indigo-400',titulo:'Ir para Aba Investimentos & Alocação',sub:'Ver Caixinhas, FIIs, Ações e Rebalanceamento',fn:()=>{fecharCommandPalette();mudarAba('investimentos');}},
{icone:'fa-brain text-amber-400',titulo:'Ir para Aba Análise 360º',sub:'Ver Radar 5 Pilares e Liberdade Financeira',fn:()=>{fecharCommandPalette();mudarAba('analise');}},
{icone:'fa-eye-slash text-purple-400',titulo:'Alternar Modo Privacidade (Ocultar Valores)',sub:'Ativar/Desativar blur nos valores',fn:()=>{fecharCommandPalette();toggleModoPrivacidade();}},
{icone:'fa-palette text-pink-400',titulo:'Ativar Tema Pink Feminino',sub:'Alto contraste rosa vibrante',fn:()=>{fecharCommandPalette();document.getElementById('seletorTema').value='pink';mudarTemaBancario('pink');}},
{icone:'fa-sun text-amber-300',titulo:'Ativar Tema Light Clean',sub:'Alto contraste claro executivo',fn:()=>{fecharCommandPalette();document.getElementById('seletorTema').value='light';mudarTemaBancario('light');}},
{icone:'fa-moon text-slate-300',titulo:'Ativar Tema Dark Hacker',sub:'Visual escuro original',fn:()=>{fecharCommandPalette();document.getElementById('seletorTema').value='dark';mudarTemaBancario('dark');}}
];
comandosFiltradosPalette=[];
const matchValor=termo.match(/^(.+?)\s+([0-9]+[.,]?[0-9]*)$/);
if(matchValor){const nomeG=matchValor[1].trim(),valG=lerNumero(matchValor[2]);if(valG>0)comandosFiltradosPalette.push({icone:'fa-plus-circle text-emerald-400',titulo:`Lançar agora: "${nomeG}" — ${moeda(valG)}`,sub:'Adiciona imediatamente no 1º tópico deste mês',fn:()=>{if(!Array.isArray(appData.topicos)||!appData.topicos.length)appData.topicos=[{id:'top_'+Date.now(),titulo:'Geral',descricao:'',teto:0,cor:'emerald',colapsado:false,itens:[]}];appData.topicos[0].itens.push({id:'cmd_'+Date.now(),nome:nomeG,valor:valG,valoresPorMes:{[appData.globalDate]:valG},tipoPrazo:'unico',mesUnico:appData.globalDate,dataInicio:appData.globalDate,dataFim:'',diaVencimento:'',pago:false,pagosPorMes:{}});fecharCommandPalette();salvar();renderizarTudo();toast(`${nomeG} (${moeda(valG)}) lançado!`);}});}
acoesBase.forEach(a=>{if(!termo||a.titulo.toLowerCase().includes(termo.toLowerCase())||a.sub.toLowerCase().includes(termo.toLowerCase()))comandosFiltradosPalette.push(a);});
listaEl.innerHTML=comandosFiltradosPalette.map((c,idx)=>`<div onclick="executarItemCommandPalette(${idx})" class="px-3.5 py-2.5 rounded-xl hover:bg-emerald-500/15 cursor-pointer flex items-center justify-between gap-3 transition-colors"><div class="flex items-center gap-3"><i class="fa-solid ${c.icone} w-5 text-center"></i><div><p class="text-xs font-bold">${c.titulo}</p><p class="text-[10px] text-slate-400">${c.sub}</p></div></div><span class="text-[10px] text-slate-400 font-mono">↵</span></div>`).join('');
}
function executarItemCommandPalette(idx){if(comandosFiltradosPalette[idx])comandosFiltradosPalette[idx].fn();}
function navegarCommandPalette(e){if(e.key==='Enter'&&comandosFiltradosPalette.length){e.preventDefault();comandosFiltradosPalette[0].fn();}}
function gerarRelatorioExecutivo(){toast('Preparando Relatório Executivo...');setTimeout(()=>window.print(),350);}

function abrirModalConquista(){document.getElementById('inputTextoConquista').value='';document.getElementById('modalConquista').classList.remove('hidden');}
function fecharModalConquista(){document.getElementById('modalConquista').classList.add('hidden');}
function salvarConquistaModal(){const txt=document.getElementById('inputTextoConquista').value.trim();if(!txt){toast('Escreva sua conquista');return;}if(!Array.isArray(appData.conquistasManuais))appData.conquistasManuais=[];appData.conquistasManuais.push(txt);salvar();fecharModalConquista();gerarAnaliseInteligente();toast('Conquista salva!');}
function removerConquistaManual(idx){if(!Array.isArray(appData.conquistasManuais))return;guardarSnapshotUndo('Conquista removida');appData.conquistasManuais.splice(idx,1);salvar();gerarAnaliseInteligente();}

function renderizarConquistasAnalise(patrimonioLiquido,rendaPassivaMensal){
const container=document.getElementById('listaConquistasAnalise'),barraProx=document.getElementById('barraProximaMedalhaAnalise');if(!container)return;
const marcosPat=[1000,5000,10000,25000,50000,100000,250000,500000,1000000],proxMarco=marcosPat.find(m=>m>patrimonioLiquido)||1000000,pctProx=Math.min(100,Math.round((patrimonioLiquido/proxMarco)*100));
if(barraProx)barraProx.innerHTML=`<div class="bg-black/40 p-3 rounded-xl border border-white/5"><div class="flex justify-between text-[11px] mb-1"><span class="text-slate-300 font-bold">Próxima Medalha de Patrimônio: <b class="text-emerald-300 valor-mono">${moeda(proxMarco)}</b></span><span class="valor-mono text-emerald-400 font-bold">${pctProx}% (Faltam ${moeda(Math.max(0,proxMarco-patrimonioLiquido))})</span></div><div class="h-2 bg-white/5 rounded-full overflow-hidden"><div class="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full transition-all duration-500" style="width:${pctProx}%"></div></div></div>`;
const auto=[];
[[1000,"🌱 Primeiros R$ 1.000 investidos!"],[5000,"🛡️ Reserva de R$ 5.000 atingida!"],[10000,"🚀 R$ 10.000 investidos!"],[50000,"🏆 R$ 50.000 investidos!"],[100000,"👑 R$ 100.000 em patrimônio!"]].forEach(([l,m])=>{if(patrimonioLiquido>=l)auto.push(m);});
[[50,"☕ Renda passiva de R$ 50/mês!"],[100,"💡 Renda passiva de R$ 100/mês!"],[500,"🌟 Renda passiva de R$ 500/mês!"],[1000,"🔥 Renda passiva de R$ 1.000/mês!"]].forEach(([l,m])=>{if(rendaPassivaMensal>=l)auto.push(m);});
const manual=appData.conquistasManuais||[];
if(!manual.length&&!auto.length){container.innerHTML=`<p class="col-span-full text-xs text-slate-500 text-center py-4">Nenhuma conquista desbloqueada ainda.</p>`;return;}
container.innerHTML=[...auto.map(c=>`<div class="bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/25 flex items-center gap-2.5"><i class="fa-solid fa-medal text-emerald-400 text-sm shrink-0"></i><span class="text-xs font-semibold text-emerald-200">${c}</span></div>`),...manual.map((c,idx)=>`<div class="bg-black/30 p-3 rounded-xl border border-white/10 flex justify-between items-center gap-2"><div class="flex items-center gap-2"><i class="fa-solid fa-trophy text-amber-400 shrink-0"></i><span class="text-xs text-slate-200">${c}</span></div><button type="button" onclick="removerConquistaManual(${idx})" class="text-slate-500 hover:text-rose-400 w-5 h-5 flex items-center justify-center"><i class="fa-solid fa-xmark text-[10px]"></i></button></div>`)].join('');
}

/* PROJEÇÃO & ANÁLISE 360 */
function renderizarProjecaoMeses(){
const container=document.getElementById('containerProjecaoMeses');if(!container)return;if(!appData.projecaoMeses)appData.projecaoMeses={};
const anoAtual=(appData.globalDate||new Date().toISOString()).slice(0,4);
container.innerHTML=anos12.map(m=>{const chave=`${anoAtual}-${m}`,val=appData.projecaoMeses[chave]!==undefined?appData.projecaoMeses[chave]:0;return `<div class="bg-black/30 p-3 rounded-xl border border-white/5 flex flex-col justify-between"><span class="text-[10px] uppercase font-bold text-emerald-300 mb-1"><i class="fa-solid fa-coins mr-1"></i> ${mesesNomes[m]}/${anoAtual}</span><div class="relative mt-1"><span class="absolute left-2.5 top-2 text-[10px] text-emerald-400 font-bold">R$</span><input type="text" inputmode="decimal" value="${val}" oninput="editarProjecaoMes('${chave}',this.value)" class="input-dark campo-interativo valor-mono w-full bg-[#0a0f1e] border border-white/10 rounded-full pl-7 pr-3 py-1.5 text-xs font-bold text-emerald-300"></div></div>`;}).join('');
}
function editarProjecaoMes(chaveMes,valor){if(!appData.projecaoMeses)appData.projecaoMeses={};appData.projecaoMeses[chaveMes]=lerNumero(valor);salvar();calcularProjecaoMeses();}
function preencherProjecaoComSaldo(){const saldo=Math.max(0,calcularResumoMes().saldo);if(!appData.projecaoMeses)appData.projecaoMeses={};const anoAtual=(appData.globalDate||new Date().toISOString()).slice(0,4);anos12.forEach(m=>{appData.projecaoMeses[`${anoAtual}-${m}`]=saldo;});salvar();renderizarProjecaoMeses();calcularProjecaoMeses();toast('Saldo aplicado aos 12 meses!');}

function calcularProjecaoMeses(){
if(!appData.projecaoMeses)appData.projecaoMeses={};const anoAtual=(appData.globalDate||new Date().toISOString()).slice(0,4);
const aliqIr=(Number(appData.aliquotaIrCaixinha)||0)/100,taxaEfetivaAnual=((appData.taxaCdi||0)/100)*((appData.pctCdi||100)/100)*(1-aliqIr),taxaMensal=taxaEfetivaAnual>0?Math.pow(1+taxaEfetivaAnual,1/12)-1:0;
let totalAportado=0,montanteComJuros=0;const dadosGrafico=[];lucrosPassivosSimulador=[];
anos12.forEach(m=>{const ap=Number(appData.projecaoMeses[`${anoAtual}-${m}`]||0);totalAportado+=ap;dadosGrafico.push(ap);const base=montanteComJuros+ap,lucro=base*taxaMensal;lucrosPassivosSimulador.push(lucro);montanteComJuros=base+lucro;});
document.getElementById('lblProjTaxa').textContent=`${(taxaEfetivaAnual*100).toFixed(2)}%`;
document.getElementById('resProjSemJuros').textContent=moeda(totalAportado);
document.getElementById('resProjComJuros').textContent=moeda(montanteComJuros);
document.getElementById('resProjApenasJuros').textContent='+ '+moeda(Math.max(0,montanteComJuros-totalAportado));
const canvas=document.getElementById('chartProjecaoAportes');if(!canvas)return;
if(!chartProjecaoAportes)chartProjecaoAportes=new Chart(canvas,{type:'bar',plugins:[pluginLucroVerdeSimulador],data:{labels:['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'],datasets:[{label:'Aporte Planejado',data:dadosGrafico,backgroundColor:'#6366f1',borderRadius:6}]},options:{responsive:true,maintainAspectRatio:false,layout:{padding:{top:24}},plugins:{legend:{display:false},tooltip:{callbacks:{afterLabel:ctx=>'Lucro Passivo: + '+moeda(lucrosPassivosSimulador[ctx.dataIndex]||0)}}},scales:{y:{beginAtZero:true,grid:{color:'rgba(148,163,184,0.12)'}},x:{grid:{display:false}}}}});
else{chartProjecaoAportes.data.datasets[0].data=dadosGrafico;chartProjecaoAportes.update();}
}

function atualizarSliderCorteAnalise(topId,pct){if(!appData.cortesSimuladosAnalise)appData.cortesSimuladosAnalise={};appData.cortesSimuladosAnalise[topId]=Number(pct)||0;gerarAnaliseInteligente();}
function resetarSlidersCorte(){appData.cortesSimuladosAnalise={};gerarAnaliseInteligente();}

function gerarAnaliseInteligente(resExistente,totExistente){
const elConteudo=document.getElementById('conteudoAnalise');if(!elConteudo)return;
const{totalR,totalD,saldo,qtdItens,qtdPagos,resumoTopicos,todasDespesasIndividuais}=resExistente||calcularResumoMes();
const{lucroCalculado,patrimonioLiquido,totalCaixinhasLiquido,totalFundosLiquido}=totExistente||calcularTotaisInvestimento();
const pctComprometido=totalR>0?Math.round((totalD/totalR)*100):0;
const aliqIr=(Number(appData.aliquotaIrCaixinha)||0)/100,taxaEfetiva=(((appData.taxaCdi||0)*((appData.pctCdi||100)/100))/100)*(1-aliqIr),taxaMensalCdi=taxaEfetiva>0?Math.pow(1+taxaEfetiva,1/12)-1:0.009;
const rendaPassivaMensalEstimada=lucroCalculado>0?lucroCalculado:patrimonioLiquido*taxaMensalCdi;
renderizarConquistasAnalise(patrimonioLiquido,rendaPassivaMensalEstimada);

const taxaPoupanca=totalR>0?Math.max(0,(saldo/totalR)*100):0,pilarPoupanca=Math.min(100,Math.round((taxaPoupanca/30)*100));
const pilarCustos=totalR>0?Math.max(0,Math.min(100,Math.round((1-(totalD/totalR))*125))):50;
const pilarPontualidade=qtdItens>0?Math.round((qtdPagos/qtdItens)*100):100,mesesReserva=totalD>0?(totalCaixinhasLiquido/totalD):(totalCaixinhasLiquido>0?6:0);
const pilarReserva=Math.min(100,Math.round((mesesReserva/6)*100)),pilarDiversificacao=(totalCaixinhasLiquido>0?50:0)+(totalFundosLiquido>0?50:0);
const score=(!totalR&&!totalD&&!patrimonioLiquido)?0:Math.round((pilarPoupanca*0.25)+(pilarCustos*0.25)+(pilarPontualidade*0.15)+(pilarReserva*0.20)+(pilarDiversificacao*0.15));
const lblScore=document.getElementById('lblScoreNota');if(lblScore){lblScore.textContent=`${score} / 100`;lblScore.className=`font-black valor-mono text-base ${score>=75?'text-emerald-400':score>=50?'text-amber-300':'text-rose-400'}`;}

const hist=appData.historicoSaldo||[],lblComp=document.getElementById('lblComparativoHistorico');
if(lblComp&&hist.length>1){const diffHist=saldo-(hist.reduce((a,h)=>a+(Number(h.saldo)||0),0)/hist.length);lblComp.textContent=diffHist>=0?`+${moeda(diffHist)} vs média`:`${moeda(diffHist)} vs média`;lblComp.className=`font-bold valor-mono text-xs ${diffHist>=0?'text-emerald-400':'text-amber-300'}`;}

const dadosPilares=[pilarPoupanca,pilarCustos,pilarPontualidade,pilarReserva,pilarDiversificacao],canvasRadar=document.getElementById('chartRadarSaude');
if(canvasRadar){
if(!chartRadarSaude)chartRadarSaude=new Chart(canvasRadar,{type:'radar',data:{labels:['Poupança','Controle Gastos','Pontualidade','Reserva (6m)','Diversificação'],datasets:[{label:'Saúde Financeira',data:dadosPilares,backgroundColor:'rgba(16,185,129,0.22)',borderColor:'#10b981',pointBackgroundColor:'#22d3ee',borderWidth:2.5}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{r:{min:0,max:100,ticks:{display:false,stepSize:25},grid:{color:'rgba(148,163,184,0.15)'},angleLines:{color:'rgba(148,163,184,0.15)'},pointLabels:{font:{size:10,weight:'bold'}}}}}});
else{chartRadarSaude.data.datasets[0].data=dadosPilares;chartRadarSaude.update();}
}
const legPilares=document.getElementById('legendaPilaresRadar');
if(legPilares){const nomesP=['Poupança','Custos','Pagos','Reserva','Carteira'];legPilares.innerHTML=dadosPilares.map((nota,ix)=>`<div class="bg-black/40 p-1.5 rounded-xl border border-white/5"><span class="text-[9px] text-slate-400 block truncate">${nomesP[ix]}</span><span class="font-black valor-mono text-xs ${nota>=70?'text-emerald-400':nota>=40?'text-amber-300':'text-rose-400'}">${nota}%</span></div>`).join('');}

const painelRunway=document.getElementById('painelRunwayLiberdade');
if(painelRunway){
const mesesInteiros=Math.floor(mesesReserva),diasExtras=Math.round((mesesReserva-mesesInteiros)*30),pctLiberdade=totalD>0?Math.min(100,(rendaPassivaMensalEstimada/totalD)*100):0;
todasDespesasIndividuais.sort((a,b)=>a.valor-b.valor);
let acum=rendaPassivaMensalEstimada,contasPagas=[];todasDespesasIndividuais.forEach(d=>{if(acum>=d.valor){acum-=d.valor;contasPagas.push(d.nome);}});
const txtGratis=contasPagas.length?`Seus dividendos já pagam sozinhos: <b class="text-emerald-300">${contasPagas.slice(0,3).join(', ')}</b>.`:`Aumente seus aportes para que os dividendos comecem a pagar suas contas mensais automaticamente.`;
painelRunway.innerHTML=`
<div class="bg-black/40 p-3.5 rounded-2xl border border-white/5"><div class="flex justify-between items-center mb-1"><span class="text-[10px] uppercase tracking-wider text-amber-300 font-bold"><i class="fa-solid fa-life-ring mr-1"></i> Autonomia da Reserva (Runway)</span><span class="valor-mono font-black text-amber-300 text-xs">${totalD>0?`${mesesInteiros} meses e ${diasExtras} dias`:'Configure suas despesas'}</span></div><div class="h-2 bg-white/5 rounded-full overflow-hidden mb-1.5"><div class="h-full bg-gradient-to-r from-amber-400 to-emerald-400 rounded-full" style="width:${pilarReserva}%"></div></div><p class="text-[11px] text-slate-400">Com seu custo mensal de <b class="text-slate-200 valor-mono">${moeda(totalD)}</b>, seu saldo em Caixinhas (<b class="text-amber-300 valor-mono">${moeda(totalCaixinhasLiquido)}</b>) garante ${pilarReserva}% da reserva ideal de 6 meses.</p></div>
<div class="bg-black/40 p-3.5 rounded-2xl border border-white/5"><div class="flex justify-between items-center mb-1"><span class="text-[10px] uppercase tracking-wider text-emerald-300 font-bold"><i class="fa-solid fa-infinity mr-1"></i> Índice de Liberdade Financeira (Crossover)</span><span class="valor-mono font-black text-emerald-400 text-xs">${pctLiberdade.toFixed(1)}% do custo de vida</span></div><div class="h-2 bg-white/5 rounded-full overflow-hidden mb-1.5"><div class="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full" style="width:${pctLiberdade}%"></div></div><p class="text-[11px] text-slate-400">Sua renda passiva (<b class="text-emerald-300 valor-mono">+${moeda(rendaPassivaMensalEstimada)}/mês</b>) cobre <b>${pctLiberdade.toFixed(1)}%</b> dos seus gastos. ${txtGratis}</p></div>`;
}

const banner=(!totalR&&!totalD)?`<div class="p-4 rounded-2xl bg-white/5 border border-white/10 text-slate-300"><b>📊 Sem dados lançados neste mês</b></div>`:pctComprometido<=55?`<div class="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-200"><b>🟢 Orçamento Saudável (${pctComprometido}% comprometido)</b> — Excelente margem para acelerar investimentos.</div>`:pctComprometido<=79?`<div class="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-200"><b>🔵 Equilibrado (${pctComprometido}% comprometido)</b> — Mantenha atenção aos gastos variáveis.</div>`:`<div class="p-4 rounded-2xl bg-rose-500/15 border border-rose-500/40 text-rose-200"><b>🔴 Alerta de Risco (${pctComprometido}% comprometido)</b> — Use o simulador de cortes abaixo para aliviar o caixa.</div>`;
elConteudo.innerHTML=`<div class="grid grid-cols-2 md:grid-cols-4 gap-3 text-center"><div class="bg-black/30 p-3.5 rounded-2xl border border-white/5"><span class="text-[10px] uppercase text-slate-400 block">Renda Mensal</span><h4 class="text-sm font-black valor-mono text-emerald-400">${moeda(totalR)}</h4></div><div class="bg-black/30 p-3.5 rounded-2xl border border-white/5"><span class="text-[10px] uppercase text-slate-400 block">Custo de Vida</span><h4 class="text-sm font-black valor-mono text-rose-400">${moeda(totalD)}</h4></div><div class="bg-black/30 p-3.5 rounded-2xl border border-white/5"><span class="text-[10px] uppercase text-slate-400 block">Margem Livre</span><h4 class="text-sm font-black valor-mono ${saldo>=0?'text-indigo-300':'text-rose-400'}">${moeda(saldo)}</h4></div><div class="bg-black/30 p-3.5 rounded-2xl border border-white/5"><span class="text-[10px] uppercase text-slate-400 block">Renda Passiva/Mês</span><h4 class="text-sm font-black valor-mono text-cyan-300">+${moeda(rendaPassivaMensalEstimada)}</h4></div></div>${banner}`;

const ganhoRealAnual=Math.max(0,((1+taxaEfetiva)/(1+0.045)-1)*100);
document.getElementById('analiseInvestimentosDetalhada').innerHTML=`<div class="flex items-start gap-2 bg-black/20 p-2.5 rounded-xl border border-white/5"><i class="fa-solid fa-chart-line text-cyan-400 mt-0.5"></i><span><b>CDI Líquido:</b> ${(taxaEfetiva*100).toFixed(2)}% a.a. (Ganho Real acima do IPCA ~<b>+${ganhoRealAnual.toFixed(2)}% a.a.</b>) • Patrimônio: <b class="valor-mono">${moeda(patrimonioLiquido)}</b>.</span></div>`;

resumoTopicos.sort((a,b)=>b.valor-a.valor);
const contSliders=document.getElementById('containerSlidersCorteAnalise'),resCorte=document.getElementById('resultadoSimuladorCorteAnalise');
if(contSliders&&resCorte){
if(!resumoTopicos.length){contSliders.innerHTML=`<p class="text-slate-500 py-4 text-center">Adicione gastos na Aba Geral para simular cortes.</p>`;resCorte.innerHTML=`<span class="text-slate-400">Sem despesas para simular</span>`;}
else{
let economia=0;
contSliders.innerHTML=resumoTopicos.slice(0,4).map(t=>{const pctC=Number(appData.cortesSimuladosAnalise?.[t.id])||0,econ=t.valor*(pctC/100);economia+=econ;return `<div class="bg-black/40 p-3 rounded-xl border border-white/5"><div class="flex justify-between items-center text-xs mb-1.5"><span class="font-bold text-slate-200">${t.titulo} <span class="text-slate-400 font-normal">(${moeda(t.valor)})</span></span><span class="valor-mono font-bold text-emerald-400">Cortar ${pctC}% → Poupa ${moeda(econ)}/mês</span></div><input type="range" min="0" max="50" step="5" value="${pctC}" oninput="atualizarSliderCorteAnalise('${t.id}',this.value)" class="w-full h-1.5 bg-white/10 rounded-lg"></div>`;}).join('');
let montante1Ano=0;for(let m=1;m<=12;m++)montante1Ano=(montante1Ano+economia)*(1+taxaMensalCdi);
resCorte.innerHTML=`<div><span class="text-[10px] uppercase tracking-wider text-indigo-300 font-bold block">Economia Mensal Liberada</span><span class="text-base font-black valor-mono text-emerald-400">+ ${moeda(economia)} / mês</span></div><div class="text-right"><span class="text-[10px] uppercase tracking-wider text-cyan-300 font-bold block">Aplicado no CDI em 12 Meses</span><span class="text-base font-black valor-mono text-cyan-300">+ ${moeda(montante1Ano)}</span></div>`;
}
}

const dicas=[];
if(saldo>0)dicas.push(`<b>Potencial de Aporte:</b> Você tem <b class="valor-mono text-emerald-300">${moeda(saldo)}</b> livres neste mês.`);
else if(saldo<0)dicas.push(`<b>Atenção ao Déficit:</b> Despesas superaram a renda em <b class="valor-mono text-rose-300">${moeda(Math.abs(saldo))}</b>.`);
document.getElementById('dicasEconomia').innerHTML=dicas.map(d=>`<div class="flex items-start gap-2 bg-black/20 p-2.5 rounded-xl border border-white/5"><i class="fa-solid fa-lightbulb text-amber-400 mt-0.5"></i><span>${d}</span></div>`).join('');
const elRanking=document.getElementById('rankingTopicosAnalise');
elRanking.innerHTML=!resumoTopicos.length?`<p class="text-slate-500 py-2">Sem gastos.</p>`:resumoTopicos.map(t=>`<div class="bg-black/20 p-2.5 rounded-xl border border-white/5"><div class="flex justify-between items-center mb-1"><span class="font-bold text-slate-200">${t.titulo}</span><span class="valor-mono font-bold text-amber-300">${moeda(t.valor)} (${t.pct}%)</span></div><div class="h-1.5 bg-white/5 rounded-full overflow-hidden"><div class="h-full ${t.pct>35?'bg-rose-500':t.pct>20?'bg-amber-400':'bg-emerald-400'}" style="width:${Math.min(100,t.pct)}%"></div></div></div>`).join('');
}
window.gerarAnaliseInteligente=gerarAnaliseInteligente;

function initCharts(){
if(chartPizza)return;Chart.defaults.color='#94a3b8';Chart.defaults.borderColor='rgba(255,255,255,0.06)';
chartPizza=new Chart(document.getElementById('chartPizza'),{type:'doughnut',data:{labels:[],datasets:[{data:[],backgroundColor:['#10b981','#6366f1','#f59e0b','#f43f5e','#06b6d4','#8b5cf6'],borderWidth:0}]},options:{responsive:true,maintainAspectRatio:false,cutout:'68%',plugins:{legend:{display:false}}}});
chartBar=new Chart(document.getElementById('chartBar'),{type:'bar',data:{labels:['Renda','Despesas','Lucro','Saldo'],datasets:[{data:[0,0,0,0],backgroundColor:['#10b981','#f43f5e','#06b6d4','#6366f1'],borderRadius:10}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{beginAtZero:true}}}});
chartLinha=new Chart(document.getElementById('chartLinha').getContext('2d'),{type:'line',data:{labels:[],datasets:[{label:'Saldo',data:[],borderColor:'#10b981',backgroundColor:'rgba(16,185,129,0.1)',fill:true,tension:0.3,borderWidth:2.5}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{grid:{color:'rgba(148,163,184,0.12)'}},x:{grid:{display:false}}}}});
}

function atualizarGrafico(resExistente,totExistente){
if(!chartPizza)return;
const{totalR,totalD,saldo,resumoTopicos}=resExistente||calcularResumoMes(),porTopico={};
resumoTopicos.forEach(t=>{porTopico[t.titulo]=t.valor;});
chartPizza.data.labels=Object.keys(porTopico);chartPizza.data.datasets[0].data=Object.values(porTopico);chartPizza.update();
const{lucroCalculado}=totExistente||calcularTotaisInvestimento();chartBar.data.datasets[0].data=[totalR,totalD,lucroCalculado,saldo];chartBar.update();
const leg=document.getElementById('legendaPizza'),lblMaior=document.getElementById('lblMaiorTopicoGeral');leg.innerHTML='';
const entries=Object.entries(porTopico).sort((a,b)=>b[1]-a[1]);
if(!entries.length){leg.innerHTML=`<p class="text-[11px] text-slate-500 text-center py-2">Sem despesas</p>`;if(lblMaior)lblMaior.textContent='Maior: —';}
else{if(lblMaior)lblMaior.textContent=`Maior: ${entries[0][0]} (${moeda(entries[0][1])})`;const cores=['bg-emerald-500','bg-indigo-500','bg-amber-500','bg-rose-500','bg-cyan-500','bg-violet-500'];leg.innerHTML=entries.map(([nome,valor],idx)=>`<div class="flex justify-between items-center bg-[#0a0f1e] border border-white/5 rounded-full px-2.5 py-1"><div class="flex items-center gap-1.5 truncate"><span class="w-2 h-2 rounded-full shrink-0 ${cores[idx%cores.length]}"></span><span class="truncate">${nome}</span> <span class="text-slate-500 text-[10px]">${Math.round((valor/(totalR||1))*100)}%</span></div><span class="font-bold valor-mono text-[10px] ml-1 shrink-0">${moeda(valor)}</span></div>`).join('');}
chartLinha.data.labels=(appData.historicoSaldo||[]).map(h=>h.mes);chartLinha.data.datasets[0].data=(appData.historicoSaldo||[]).map(h=>h.saldo);chartLinha.update();
}

function salvarHistorico(apenasVisual=false,resExistente){
const mes=appData.globalDate,{saldo}=resExistente||calcularResumoMes();
if(!appData.historicoSaldo)appData.historicoSaldo=[];
const existente=appData.historicoSaldo.find(h=>h.mes===mes);
if(existente)existente.saldo=saldo;else appData.historicoSaldo.push({mes,saldo});
if(appData.historicoSaldo.length>12)appData.historicoSaldo=appData.historicoSaldo.slice(-12);
if(!apenasVisual)salvar();
}

function exportarBackup(){const blob=new Blob([JSON.stringify(appData,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`cashflow_backup_${appData.globalDate}.json`;a.click();URL.revokeObjectURL(url);toast('Backup baixado!');}
function importarBackup(e){const file=e.target.files[0];if(!file)return;const r=new FileReader();r.onload=ev=>{try{appData=JSON.parse(ev.target.result);salvar();location.reload();}catch{toast('Arquivo inválido');}};r.readAsText(file);}
function importarExtrato(){
const txt=document.getElementById('extratoInput').value.trim();if(!txt)return;let criados=0;
const pontual=!!document.getElementById('chkExtratoPontual')?.checked;
if(!Array.isArray(appData.topicos))appData.topicos=[];let topDestino=appData.topicos[0]||{id:'top_'+Date.now(),titulo:"Geral",descricao:"",teto:0,cor:"emerald",colapsado:false,itens:[]};
if(!appData.topicos.includes(topDestino))appData.topicos.push(topDestino);
txt.split('\n').forEach(l=>{const match=l.match(/([0-9]+[.,][0-9]{2})/);if(match){const valor=lerNumero(match[1]),nome=l.replace(match[1],'').replace(/[;,]/g,' ').trim()||'Gasto';if(valor>0){topDestino.itens.push({id:'imp_'+Date.now()+criados,nome:nome.slice(0,30),valor,valoresPorMes:{[appData.globalDate]:valor},tipoPrazo:pontual?'unico':'fixo',mesUnico:pontual?appData.globalDate:'',dataInicio:appData.globalDate,dataFim:'',diaVencimento:'',pago:false,pagosPorMes:{}});criados++;}}});
document.getElementById('extratoInput').value='';salvar();renderizarTudo();toast(`${criados} gastos adicionados!`);
}
function pedirNotificacao(){if('Notification' in window)Notification.requestPermission().then(p=>toast(p==='granted'?'Alertas ativados!':'Permissão negada'));}
