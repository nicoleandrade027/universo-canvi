/* Universo de produtos Canvi — comportamento */
{
/* ====== PRODUTOS ======
   "principais" = produtos maiores (círculos um pouco maiores, contorno mais forte)
   "complementares" = produtos menores */
const U=[
 {nome:'Soluções',
  principais:['Embedded Finance','Cobrança recorrente','Gestão Financeira','Gestão para BPO','Split de Pagamento'],
  complementares:['Pix','Boleto','Cartão','Link de Pagamento','Antecipação de recebíveis','Nota Fiscal','Integração bancária para ERP','Gestão Multicontas','Contas e Subcontas','Régua de cobrança','Gateway de Pagamento','White Label (tipo alfasu)']},
 {nome:'Soluções de venda',
  principais:['Shopay','Gestão de eventos'],
  complementares:['Checkout de pagamento','Checkout transparente','Venda de ingressos','Catálogo de produtos','QR Commerce','Social Commerce','Comissão','Multilojas','Gestão de pedidos','Gestão de frete','Controle de estoque','CRM','Pixel e Rastreamento','Gerador de UTM','Agente de vendas']}
];

/* ====== GRUPOS DE AFINIDADE ======
   Produtos do mesmo grupo ficam próximos e usam o mesmo gradiente do design system (duas cores, sem os verdes). */
const G=[
 {nome:'Meios de pagamento',grad:'branding/twilight',g:'linear-gradient(135deg,#FA3296,#323396)',itens:['Embedded Finance','Pix','Boleto','Cartão','Link de Pagamento','Gateway de Pagamento','White Label (tipo alfasu)']},
 {nome:'Cobrança e recebíveis',grad:'onyx/200 → navy/400',g:'linear-gradient(135deg,#7D8ED8,#323396)',itens:['Cobrança recorrente','Split de Pagamento','Régua de cobrança','Antecipação de recebíveis','Nota Fiscal']},
 {nome:'Gestão financeira',grad:'branding/dreamscape-curved',g:'linear-gradient(135deg,#FECCE5,#7D8ED8)',itens:['Gestão Financeira','Gestão para BPO','Integração bancária para ERP','Gestão Multicontas','Contas e Subcontas']},
 {nome:'Shopay',pos:[.7,.5],forte:1,grad:'fucsia/200 → fucsia/500',g:'linear-gradient(135deg,#FC70B6,#D52B80)',itens:['Shopay','Checkout de pagamento','Catálogo de produtos','Multilojas','Social Commerce','QR Commerce','Pixel e Rastreamento','Gerador de UTM','Comissão','Agente de vendas','CRM','Controle de estoque','Gestão de pedidos','Gestão de frete']},
 {nome:'Gestão de eventos',pos:[.95,.5],forte:1,grad:'grape/300 → grape/600',g:'linear-gradient(135deg,#B98CC3,#773885)',itens:['Gestão de eventos','Venda de ingressos','Checkout transparente']}
];

/* ====== PACOTES (conteúdo de "Prévia do site · Soluções Canvi") ====== */
const I={
 conta:{n:'Conta digital',d:'A conta da empresa na Canvi, onde o dinheiro cai.'},
 api:{n:'Gateway de Pagamento',d:'Recebimento integrado ao seu site ou sistema por API.'},
 subcontas:{n:'Contas e Subcontas',d:'Uma conta principal com contas filhas para unidades, clientes ou parceiros.'},
 multi:{n:'Gestão Multicontas',d:'Saldo e extrato de várias contas num painel só.'},
 split:{n:'Split de Pagamento',d:'O valor é dividido entre as contas na hora em que o pagamento cai.'},
 pix:{n:'Pix',d:'Cobrança por QR Code com valor certo e confirmação na hora.'},
 boleto:{n:'Boleto',d:'Vencimento, multa e juros, com baixa automática quando é pago.'},
 cartao:{n:'Cartão',d:'Crédito e débito, à vista ou parcelado.'},
 link:{n:'Link de Pagamento',d:'Um link para o cliente pagar, enviado por WhatsApp ou e-mail.'},
 wl:{n:'White Label',d:'A plataforma de pagamentos com a sua marca.'},
 wlEsc:{n:'Marca do escritório',d:'Seus clientes veem o painel com o nome do seu escritório.'},
 seg:{n:'Segurança e acessos',d:'Quem pode ver, pagar e aprovar em cada conta.'},
 segEsc:{n:'Acesso a cada cliente',d:'O escritório entra na conta de cada cliente, com permissões definidas.'},
 recorrente:{n:'Cobrança mensal',d:'A cobrança é gerada e enviada sozinha todo mês.'},
 pixauto:{n:'Pix automático mensal',d:'O cliente autoriza uma vez e o Pix é debitado todo mês.'},
 erp:{n:'Integração bancária para ERP',d:'Extratos e pagamentos ligados ao seu sistema de gestão.'},
 central:{n:'Central de recebimentos',d:'Tudo o que entra, de todos os bancos, num lugar só.'},
 cpagar:{n:'Contas a pagar',d:'Contas da empresa agendadas e pagas no vencimento.'},
 pag:{n:'Pagamento a fornecedores',d:'Fornecedores pagos por Pix, boleto ou transferência.'},
 transf:{n:'Transferências em lote',d:'Vários pagamentos aprovados de uma vez.'},
 bi:{n:'Painel de caixa',d:'Quanto dinheiro há hoje e quanto ainda vai entrar.'},
 conc:{n:'Conciliação de extrato e cartão',d:'Extrato e vendas no cartão conferidos sem trabalho manual.'},
 regua:{n:'Régua de cobrança',d:'Lembretes automáticos antes e depois do vencimento, e renegociação.'},
 nf:{n:'Nota Fiscal',d:'Nota de serviço emitida junto com a cobrança.'},
 score:{n:'Consulta de risco',d:'Saber se o cliente costuma pagar em dia antes de vender.'},
 antecipar:{n:'Antecipação de recebíveis',d:'Receber hoje o que só entraria daqui a semanas.'},
 escrow:{n:'Conta escrow',d:'O valor fica retido até a entrega ser confirmada.'},
 escrowEv:{n:'Conta escrow',d:'O valor fica retido até o evento acontecer.'}
};
const V={
 catalogo:{n:'Catálogo de produtos',d:'Vitrine online com os seus produtos e preços.'},
 checkout:{n:'Checkout de pagamento',d:'Página de pagamento pronta para o cliente finalizar a compra.'},
 transp:{n:'Checkout transparente',d:'O cliente paga sem sair do seu site.'},
 qr:{n:'QR Commerce',d:'Compra feita a partir de um QR Code, na loja ou no material impresso.'},
 social:{n:'Social Commerce',d:'Venda direto pelas redes sociais e pelo WhatsApp.'},
 multilojas:{n:'Multilojas',d:'Várias lojas administradas no mesmo painel.'},
 pedidos:{n:'Gestão de pedidos',d:'Do pedido à separação e ao envio.'},
 frete:{n:'Gestão de frete',d:'Cálculo do frete e controle das entregas.'},
 estoque:{n:'Controle de estoque',d:'Quanto há de cada produto e em qual unidade.'},
 comissao:{n:'Comissão',d:'Cálculo e pagamento da comissão de vendedores e afiliados.'},
 crm:{n:'CRM',d:'Clientes, conversas e próximos contatos organizados.'},
 pixel:{n:'Pixel e Rastreamento',d:'Saber de onde vieram as vendas dos seus anúncios.'},
 utm:{n:'Gerador de UTM',d:'Links marcados para medir cada campanha.'},
 agente:{n:'Agente de vendas',d:'Atendimento automático que ajuda o cliente a comprar.'},
 ingressos:{n:'Venda de ingressos',d:'Ingressos vendidos e pagos online.'},
 painelEv:{n:'Painel por organizador',d:'Cada organizador vê quanto vendeu e quanto recebeu.'},
 wlEv:{n:'Painel white label',d:'Venda de eventos com a marca, o domínio e as cores da sua empresa.'},
 validador:{n:'Validador de ingresso',d:'Leitura do ingresso na entrada, que confirma se ele é válido e impede que seja usado duas vezes.'}
};
/* chave = nome do produto principal no universo */
const PAC={
 'Embedded Finance':{n:'Embedded Finance',say:'Seu sistema passa a receber pagamentos dos seus clientes em poucos dias, com a Canvi ajudando a implantar, e você ganha uma taxa em cada cobrança paga.',who:'Empresas de software e plataformas.',
  inc:[I.conta,I.api,I.subcontas,I.split,I.pix,I.boleto,I.cartao,I.wl,I.seg],add:[I.escrow,I.conc,I.regua,I.score,I.antecipar],
  res:['Receber pagamentos dentro do próprio sistema','Esperar meses para um banco liberar o Pix','Não ter certeza se o cliente pagou']},
 'Cobrança recorrente':{n:'Cobrança recorrente',say:'A mensalidade é cobrada sozinha todo mês, por Pix ou boleto.',who:'Quem cobra todo mês, como escolas, imobiliárias, academias e escritórios de contabilidade.',
  inc:[I.conta,I.recorrente,I.pix,I.boleto,I.link],add:[I.pixauto,I.regua,I.nf,I.antecipar],
  res:['Cobrar mensalidade em planilha','Gerar e enviar boleto um por um todo mês','Não saber quem já pagou']},
 'Gestão Financeira':{n:'Gestão Financeira',say:'Todas as contas da empresa num só lugar, com as vendas no cartão e as contas a pagar, já lançadas no seu sistema de gestão.',who:'Empresas médias com vários bancos, lojas ou unidades e um sistema de gestão.',
  inc:[I.multi,I.central,I.erp,I.subcontas,I.cpagar,I.pag,I.bi,I.pix,I.boleto,I.cartao],add:[I.conc,I.score,I.nf,I.antecipar],
  res:['Não saber quanto dinheiro a empresa tem agora','Entrar em cada banco para ver o saldo','Conferir extrato e lançar tudo à mão','Não saber quais clientes pagam em dia']},
 'Gestão para BPO':{n:'Gestão para BPO',say:'Uma conta para cada cliente do escritório: paga em lote, cobra e confere tudo no mesmo painel.',who:'Escritórios de contabilidade e de financeiro terceirizado.',
  inc:[I.multi,I.subcontas,I.wlEsc,I.segEsc,I.cpagar,I.transf,I.recorrente,I.bi],add:[I.conc,I.regua,I.nf],
  res:['Baixar o extrato de cada banco, de cada cliente','Conferir extrato e pagar contas à mão','Mostrar ao cliente quanto dinheiro ele tem','Cobrar os clientes dos seus clientes']},
 'Split de Pagamento':{n:'Split de Pagamento',say:'O pagamento é dividido na hora em que cai, e cada parte vai direto para a conta de quem deve receber.',who:'Franquias, marketplaces e empresas que repassam valores.',
  inc:[I.split,I.subcontas,I.multi,I.pix,I.boleto,I.cartao],add:[I.escrow,I.antecipar],
  res:['Repassar à mão o valor de cada parceiro','Conferir quanto cada um tem a receber','Entregar antes de ter certeza de que o pagamento caiu']},
 'Shopay':{n:'Shopay',say:'Catálogo, checkout, pedidos, entregas e atendimento pelo WhatsApp numa plataforma só, com o dinheiro caindo na sua conta Canvi.',who:'Lojistas, distribuidoras e indústrias.',
  inc:[{...V.catalogo,t:'Vender'},{...V.checkout,t:'Vender'},{...V.qr,t:'Vender'},{...V.social,t:'Vender'},{...V.pedidos,t:'Operar'},{...V.estoque,t:'Operar'}],
  add:[V.multilojas,V.frete,V.comissao,V.crm,V.pixel,V.utm,V.agente],
  res:['Pedidos espalhados entre WhatsApp, planilha e loja online','Não saber de qual anúncio veio cada venda','Calcular comissão de vendedor à mão']},
 'Gestão de eventos':{n:'Gestão de eventos',say:'Um painel white label de venda de eventos: a plataforma de ingressos com a sua marca, e o pagamento confirmado antes da entrada.',who:'Organizadores e operadoras de eventos.',
  inc:[{...V.wlEv,t:'Vender'},{...V.ingressos,t:'Vender'},{...V.checkout,t:'Vender'},{...V.transp,t:'Vender'},{...V.validador,t:'Controlar'},{...V.painelEv,t:'Controlar'}],
  add:[I.antecipar],
  res:['Liberar a entrada antes de o pagamento cair']}
};
/* ====== DETALHAMENTO (de "Árvore de Produtos Canvi") — só os produtos que existem lá como caixa ====== */
const F=(n,o={})=>({n,...o});
const ARV={
 'Pix':{galho:'Receber',sol:'QR Code por cobrança, com valor certo, confirmação em tempo real e devolução quando precisa.',dor:'Conferir comprovante na mão e dinheiro que cai sem saber de quem é.',quem:'Todos: 72% operadores, 28% construtores.',
  fn:[F('Pix dinâmico',{d:'Um código por cobrança',inc:['Gera QR Code e copia e cola','Consulta de status','Webhook de confirmação']}),F('Pix estático',{d:'QR Code fixo',inc:['Chave permanente','Lista de recebimentos']}),F('Pix no ponto de venda',{inc:['Cobrança no caixa ou balcão','Confirmação na hora']}),F('Link de pagamento',{inc:['Envio por WhatsApp ou e-mail']}),F('Devolução Pix',{inc:['Total','Parcial','Acompanhamento']})]},
 'Boleto':{galho:'Receber',sol:'Emissão com vencimento, multa e juros, e baixa automática quando o pagamento cai.',dor:'Parte dos clientes só paga por boleto, e dar baixa na mão gera erro.',quem:'Construtores com cobrança recorrente: imobiliárias, distribuidoras (R2 Soft, RDL, Apollo).',
  fn:[F('Emissão',{inc:['Vencimento, multa e juros','Validade de até 180 dias']}),F('BolePix',{d:'Boleto com QR Code Pix no mesmo documento'}),F('Baixa automática',{d:'Registra o pagamento quando cai'}),F('Consulta de status',{d:'Pago, vencido ou em aberto'}),F('Cancelamento'),F('Emissão pela tela ou pela API')]},
 'Cartão':{galho:'Receber',sol:'Crédito e débito com parcelamento e estorno, pela tela ou integrado ao sistema do cliente.',dor:'Perder venda por não aceitar cartão ou não conseguir parcelar.',quem:'A definir: construtores via API ou operadores via maquininha e Zire.',
  fn:[F('Crédito',{inc:['À vista','Parcelado']}),F('Débito'),F('Cobrança via gateway',{inc:['Aprovação ou recusa em tempo real']}),F('Estorno'),F('Antecipação de recebíveis',{b:'só em proposta'})]},
 'Antecipação de recebíveis':{galho:'Crédito',sol:'Adianta o que o cliente tem a receber, com uma financiadora parceira colocando o dinheiro.',dor:'Precisar hoje do que só entra daqui a semanas.',quem:'Lojistas do Shopay e distribuidoras.',
  fn:[F('Recebíveis visíveis',{inc:['Pix','Boleto','Pedidos do Shopay','Títulos a receber']}),F('Antecipação',{b:'a construir'}),F('Crédito-ponte',{b:'a construir'}),F('Financiadora parceira',{d:'Coloca o dinheiro; a Canvi origina'}),F('Enquadramento regulatório',{b:'a confirmar com Aarin e jurídico'})]},
 'Nota Fiscal':{galho:'Controlar',sol:'NFS-e emitida pelo painel, pela API ou sozinha no fechamento, com cancelamento, reemissão e regra fiscal por cliente.',dor:'Emitir nota uma a uma no site da prefeitura e errar alíquota ou retenção.',quem:'Quem fatura serviço todo mês.',
  fn:[F('NFS-e',{inc:['Emissão pela tela','Emissão automática no fechamento','Cancelamento e reemissão','Notas emitidas']}),F('Outras notas (Canvi Fiscal)',{b:'confirmar se entra no pacote',inc:['NF-e','NFC-e','CT-e','MDF-e']}),F('Regra fiscal por cliente',{d:'Alíquota e retenção próprias'}),F('API de emissão de notas')]},
 'Gestão Multicontas':{galho:'Distribuir',sol:'Um hub na conta master com todas as contas da operação: saldo e extrato consolidados e cada unidade com seu painel.',dor:'Quem tem filiais, franquias ou parceiros entra conta por conta e não vê o todo.',quem:'Filiais, franquias, unidades e plataformas.',
  fn:[F('Visão consolidada',{inc:['Saldo de todas as contas','Extrato consolidado','Relatório de contas']}),F('Abertura de contas',{inc:['Fila de aprovação','Aprova ou reprova','Documentos pendentes','KYC de cada subconta']}),F('Gestor de subcontas',{inc:['Criar','Editar cadastro','Lista por status']}),F('Painel da subconta',{d:'Mesmos relatórios e cobranças, só com os dados dela'}),F('Conta de liquidação',{d:'Junta o saldo da operação'})]},
 'Controle de estoque':{galho:'Controlar',sol:'Cada entrada, saída e transferência vira um registro que não pode ser apagado, com saldo por item e por unidade.',dor:'Não saber quanto tem de cada produto nem onde ele está.',quem:'Distribuidoras e indústrias.',
  fn:[F('Movimentação',{d:'Registro que não se apaga',inc:['Entrada','Saída','Lançamento manual']}),F('Transferência entre unidades'),F('Saldo',{inc:['Por item','Por unidade']}),F('Relatório de movimentação')]},
 'CRM':{galho:'Controlar',sol:'Clientes e leads, histórico de conversas e agenda de follow-up no mesmo painel da conta.',dor:'Contatos e próximos passos espalhados em WhatsApp e planilha.',quem:'A definir.',
  fn:[F('Cadastro de clientes e leads'),F('Funil e tickets'),F('Histórico de interações'),F('Follow-up',{d:'Agenda do próximo contato'}),F('Campanhas',{inc:['E-mail','SMS']})]}
};
/* círculo de função (hover mostra o que tem dentro) */
const fnAttr=(f,prod)=>`data-n="${esc(f.n)}" data-d="${esc([f.d?f.d+'.':'',f.inc?'Inclui: '+f.inc.join(', ')+'.':''].join(' ').trim())}" data-t="${esc('Função de '+prod+(f.b?' · '+f.b:''))}"`;
const fnHtml=f=>`<span>${f.b?`<small>${esc(f.b)}</small>`:''}${esc(f.n)}</span>`;
const arvInfo=A=>A?`<div><h3>Que dor resolve</h3><p class="zsay" style="font-size:16px">${esc(A.dor)}</p></div><div><h3>Para quem é</h3><p class="zsay" style="font-size:16px">${esc(A.quem)}</p></div>`:'';

/* descrição de cada produto complementar */
const DESC={};[...Object.values(I),...Object.values(V)].forEach(x=>{DESC[x.n]=DESC[x.n]||x.d});
DESC['Antecipação de recebíveis']=I.antecipar.d;

/* nome dentro dos círculos: quebra de linha onde precisa */
const lab=n=>'<span>'+esc(n).replace('Gestão para BPO','Gestão<br>para BPO')+'</span>';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);
const stage=$('stage'),field=$('field');

/* escala o quadro 16:9 para caber inteiro na janela */
function fit(){stage.style.setProperty('--k',Math.min(innerWidth/1600,innerHeight/900))}
addEventListener('resize',fit);fit();

/* lista única com todos os produtos */
const ALL=[];
U.forEach((u,ui)=>{u.principais.forEach(n=>ALL.push({n,big:true,ui}));u.complementares.forEach(n=>ALL.push({n,big:false,ui}))});
ALL.forEach(x=>{let gi=G.findIndex(g=>g.itens.includes(x.n));if(gi<0){gi=G.length;G.push({nome:'Outros',grad:'midnight',g:'linear-gradient(135deg,#47475F,#303049)',itens:[x.n]})}x.gi=gi});


/* flutuação leve (valores pseudoaleatórios estáveis) */
const rnd=i=>{const x=Math.sin(i*99.13+7.7)*43758.5453;return x-Math.floor(x)};
const fl=i=>`--fx:${((rnd(i)-.5)*12).toFixed(1)}px;--fy:${((rnd(i+50)-.5)*16).toFixed(1)}px;--t:${(4.5+rnd(i+90)*3).toFixed(2)}s;--dl:-${(rnd(i+130)*6).toFixed(2)}s`;
/* gerador com semente: a disposição aleatória é sempre a mesma */
const seeded=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

/* tamanhos (diâmetro em px) conforme o grupo em destaque */
const SZ={p:{p:164,c:90},c:{p:84,c:124}};
let estado='p';

function layout(){
 /* espaçamento uniforme dentro de uma forma orgânica; grupos juntos; Soluções à esquerda, Soluções de venda à direita */
 const W=1520,H=700,pad=6;
 const cx=W/2,cy=H/2,A=W/2-8,B=H/2-2,P=2.6;
 const wob=t=>.93+.07*(.5*Math.sin(3*t+1.3)+.3*Math.sin(5*t+.4)+.2*Math.sin(7*t+2.1));
 const dentro=(x,y,m)=>{const dx=x-cx,dy=y-cy,t=Math.atan2(dy/B,dx/A),w=wob(t);return (Math.abs(dx)/(A*w-m))**P+(Math.abs(dy)/(B*w-m))**P};
 const za=[0,0];for(let x=4;x<W;x+=8)for(let y=4;y<H;y+=8)if(dentro(x,y,0)<=1)za[x<cx?0:1]+=64;
 const ZONA=[[0,.535],[.465,1]];/* lados se sobrepõem um pouco para não abrir um corredor vazio no meio */
 const r=seeded(2024);

 function prep(nodes,st){
  nodes.forEach(n=>{n.R=SZ[st][ALL[n.k].big?'p':'c']/2;const z=ZONA[n.ui];n.x0=z[0]*W+pad+n.R;n.x1=z[1]*W-pad-n.R});
  /* folga entre círculos de cada lado, para preencher a área por igual */
  [0,1].forEach(ui=>{const ns=nodes.filter(n=>n.ui===ui);let lo=0,hi=400;
   for(let i=0;i<40;i++){const m=(lo+hi)/2,a=ns.reduce((s,n)=>s+(2*n.R+m)**2*.866,0);a>za[ui]*.9?hi=m:lo=m}
   ns.forEach(n=>n.g=lo)});
 }
 const clamp=n=>{
  const f=dentro(n.x,n.y,n.R+pad);
  if(f>1){const k=f**(-1/P);n.x=cx+(n.x-cx)*k;n.y=cy+(n.y-cy)*k}
  n.x=Math.min(n.x1,Math.max(n.x0,n.x));n.y=Math.min(H-pad-n.R,Math.max(pad+n.R,n.y))};
 function relax(nodes,iters,c0,c1){
  nodes.forEach(clamp);
  for(let it=0;it<iters;it++){
   const coh=it<iters*.75?c0:c1;
   for(const n of nodes){n.x+=(cx-n.x)*.001;n.y+=(cy-n.y)*.001}/* leve gravidade para o centro */
   const c={};for(const n of nodes){const o=c[n.gi]||(c[n.gi]={x:0,y:0,m:0});o.x+=n.x;o.y+=n.y;o.m++}
   for(const n of nodes){const o=c[n.gi];n.x+=(o.x/o.m-n.x)*coh;n.y+=(o.y/o.m-n.y)*coh}
   for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){
    const a=nodes[i],b=nodes[j];let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||.01;
    const want=a.R+b.R+(a.g+b.g)/2*(a.gi===b.gi?.85:1.15);
    if(d<want){const f=(want-d)/d*.25;a.x-=dx*f;a.y-=dy*f;b.x+=dx*f;b.y+=dy*f}
   }
   nodes.forEach(clamp);
  }
  /* passada final: garante uma folga mínima entre vizinhos */
  for(let it=0;it<300;it++){
   for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){
    const a=nodes[i],b=nodes[j];let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||.01;const want=a.R+b.R+16;
    if(d<want){const f=(want-d)/d*.5;a.x-=dx*f;a.y-=dy*f;b.x+=dx*f;b.y+=dy*f}
   }
   nodes.forEach(clamp);
  }
 }

 /* estado 1: principais em destaque */
 const nodes=ALL.map((x,k)=>({k,gi:x.gi,ui:x.ui}));
 prep(nodes,'p');
 const anc={};
 for(const gi of [...new Set(nodes.map(n=>n.gi))].sort((a,b)=>nodes.filter(n=>n.gi===b).length-nodes.filter(n=>n.gi===a).length)){
  const n0=nodes.find(n=>n.gi===gi);let best=null,bs=-1;
  for(let t=0;t<300;t++){const x=n0.x0+r()*(n0.x1-n0.x0),y=pad+r()*(H-2*pad);if(dentro(x,y,90)>1)continue;
   const d=Math.min(1e4,...Object.values(anc).map(a=>Math.hypot(a.x-x,a.y-y)));
   if(d>bs){bs=d;best={x,y}}}
  anc[gi]=G[gi].pos?{x:G[gi].pos[0]*W,y:G[gi].pos[1]*H}:best;
 }
 nodes.forEach(n=>{n.x=anc[n.gi].x+(r()-.5)*80;n.y=anc[n.gi].y+(r()-.5)*80});
 relax(nodes,1200,.02,.004);
 const out={p:center(nodes.map(n=>({x:n.x,y:n.y,R:n.R,k:n.k})),W,H)};
 /* estado 2: complementares em destaque, partindo das posições do estado 1 (transição suave) */
 prep(nodes,'c');
 relax(nodes,900,.01,.004);
 out.c=center(nodes.map(n=>({x:n.x,y:n.y,R:n.R,k:n.k})),W,H);
 return out;
}
function center(pts,W,H){
 const x0=Math.min(...pts.map(p=>p.x-p.R)),x1=Math.max(...pts.map(p=>p.x+p.R)),y0=Math.min(...pts.map(p=>p.y-p.R)),y1=Math.max(...pts.map(p=>p.y+p.R));
 const dx=(W-(x1-x0))/2-x0,dy=(H-(y1-y0))/2-y0;
 return pts.map(p=>({...p,x:p.x+dx,y:p.y+dy}));
}

let POS,els=[];
function buildField(){
 POS=layout();
 field.innerHTML=ALL.map((it,k)=>`<button class="p ${it.big?'big':''}${G[it.gi].forte?' forte':''}" data-k="${k}" style="--g:${G[it.gi].g}"><span class="fl" style="${fl(k)}"><span class="b">${lab(it.n)}</span></span></button>`).join('');
 els=[...field.querySelectorAll('.p')];
 tx(field);
 aplicar();
}
function aplicar(){
 for(const p of POS[estado]){const el=els[p.k];el.style.left=p.x.toFixed(1)+'px';el.style.top=p.y.toFixed(1)+'px';el.style.setProperty('--d',(2*p.R).toFixed(1)+'px');
  el.classList.toggle('off',ALL[p.k].big!==(estado==='p'))}
 $('s-p').setAttribute('aria-pressed',estado==='p');$('s-c').setAttribute('aria-pressed',estado==='c');
}
$('s-p').onclick=()=>{estado='p';aplicar()};
$('s-c').onclick=()=>{estado='c';aplicar()};

/* ====== ZOOM ====== */
const zoom=$('zoom'),zc=$('zc'),hdr=document.querySelector('header');
let atual=null;
const base=n=>n.replace(/\s*\(.*\)\s*/,'').trim().toLowerCase();
function emPacotes(nome){
 const b=base(nome),out=[];
 for(const [k,p] of Object.entries(PAC)){
  if(p.inc.some(x=>base(x.n)===b))out.push({k,tipo:'Incluso'});
  else if(p.add.some(x=>base(x.n)===b))out.push({k,tipo:'Adicional'});
 }
 return out;
}
const gOf=nome=>{const it=ALL.find(x=>x.n===nome);return it?G[it.gi]:G[0]};
const catOf=nome=>{const it=ALL.find(x=>x.n===nome);return it?U[it.ui].nome:''};
/* posições em elipse com leve variação, para ficar orgânico */
function anel(n,rx,ry,off,seed){
 return Array.from({length:n},(_,i)=>{const t=off+i/n*2*Math.PI,j=1+(rnd(seed+i)-.5)*.08,ja=(rnd(seed+i+40)-.5)*.12;
  return {x:550+rx*j*Math.cos(t+ja),y:420+ry*j*Math.sin(t+ja)}});
}
/* afasta círculos que encostam, mantendo o central fixo e tudo dentro da área */
function arrumar(ps,coreR){
 for(let it=0;it<120;it++){
  for(let i=0;i<ps.length;i++){
   const a=ps[i];
   let dx=a.x-550,dy=a.y-420,d=Math.hypot(dx,dy)||1,w=coreR+a.R+26;
   if(d<w){a.x=550+dx/d*w;a.y=420+dy/d*w}
   for(let j=i+1;j<ps.length;j++){const b=ps[j];dx=b.x-a.x;dy=b.y-a.y;d=Math.hypot(dx,dy)||1;w=a.R+b.R+18;
    if(d<w){const f=(w-d)/d*.5;a.x-=dx*f;a.y-=dy*f;b.x+=dx*f;b.y+=dy*f}}
  }
  for(const a of ps){a.x=Math.min(1100-a.R-6,Math.max(a.R+6,a.x));a.y=Math.min(830-a.R-6,Math.max(a.R+6,a.y))}
 }
 return ps;
}
/* tamanho do nome no círculo central, para a palavra mais longa caber */
const fs=(n,d)=>Math.min(30,Math.floor(d*1.22/Math.max(...n.split(/\s+/).map(w=>w.length))));
function circ(cls,x,y,d,g,html,i,extra=''){
 if(G.some(z=>z.forte&&z.g===g))cls+=' forte';
 return `<button class="q ${cls}" style="left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;--d:${d}px;--g:${g}" ${extra}><span class="qi" style="--qd:${(.45+i*.04).toFixed(2)}s"><span class="fl" style="${fl(i+200)}"><span class="b">${html}</span></span></span></button>`;
}
function desc0(t){return `<div class="zdesc vazio" id="zdesc"><b>${t}</b><span>Passe o mouse ou clique num círculo para ver o que ele faz.</span></div>`}

function vistaPacote(nome){
 const p=PAC[nome],g=gOf(nome).g;
 const ia=anel(p.inc.length,290,225,-Math.PI/2,nome.length*3).map(q=>({...q,R:62}));
 const aa=anel(p.add.length,460,350,-Math.PI/2+Math.PI/Math.max(p.inc.length,1),nome.length*5).map(q=>({...q,R:54}));
 arrumar([...ia,...aa],130);
 let h=circ('core',550,420,260,g,`<span style="font-size:${fs(p.n,260)}px">${lab(p.n)}</span><em>${p.inc.length} itens inclusos${p.add.length?` · ${p.add.length} ${p.add.length===1?'adicional':'adicionais'}`:''}</em>`,0,'tabindex="-1"');
 p.inc.forEach((x,i)=>h+=circ('it',ia[i].x,ia[i].y,124,g,esc(x.n),i+1,`data-n="${esc(x.n)}" data-d="${esc(x.d)}" data-t="${esc(x.t?x.t+' · incluso':'Incluso no pacote')}"`));
 p.add.forEach((x,i)=>h+=circ('it add',aa[i].x,aa[i].y,108,g,`<span><small>+ adicional</small>${esc(x.n)}</span>`,i+p.inc.length+1,`data-n="${esc(x.n)}" data-d="${esc(x.d)}" data-t="Adicional · contratado à parte"`));
 zc.innerHTML=`<div class="zinfo" style="--g:${g}">
  <div class="zcrumb"><span>${esc(catOf(nome))}</span><span class="ztag">Pacote</span></div>
  <h2>${esc(p.n)}</h2>
  <p class="zsay">${esc(p.say)}</p>
  <div><h3>Para quem é</h3><p class="zsay" style="font-size:16px">${esc(p.who)}</p></div>
  <div><h3>O que deixa de ser problema</h3><ul>${p.res.map(r=>`<li>${esc(r)}</li>`).join('')}</ul></div>
  ${desc0('O que vem dentro')}
 </div><div id="zorb">${h}</div>`;
 zoom.style.setProperty('--g',g);
}
function vistaProduto(nome){
 if(PAC[gOf(nome).nome]&&!PAC[nome])return vistaFilho(nome,gOf(nome).nome);
 const A=ARV[nome],fns=A?A.fn:[];
 const g=gOf(nome).g,ps=emPacotes(nome),d=A?A.sol:(DESC[nome]||DESC[nome.replace(/\s*\(.*\)\s*/,'').trim()]||'');
 const fa=anel(fns.length,255,205,-Math.PI/2,nome.length*9).map(q=>({...q,R:58}));
 const pa=anel(ps.length,fns.length?455:270,fns.length?345:220,fns.length?-Math.PI/2+Math.PI/Math.max(fns.length,1):-Math.PI/2,nome.length*7).map(q=>({...q,R:fns.length?66:75}));
 arrumar([...fa,...pa],120);
 let h=circ('core',550,420,240,g,`<span style="font-size:${fs(nome,240)}px">${esc(nome)}</span><em>em ${ps.length} ${ps.length===1?'pacote':'pacotes'}</em>`,0,'tabindex="-1"');
 fns.forEach((f,i)=>h+=circ('it fn',fa[i].x,fa[i].y,116,g,fnHtml(f),i+1,fnAttr(f,nome)));
 ps.forEach((x,i)=>h+=circ('pk'+(x.tipo==='Adicional'?' add':''),pa[i].x,pa[i].y,fns.length?132:150,gOf(x.k).g,`<span><small>${x.tipo==='Adicional'?'+ adicional':'incluso'}</small>${lab(PAC[x.k].n)}</span>`,i+1,`data-go="${esc(x.k)}" data-n="${esc(PAC[x.k].n)}" data-d="${esc(PAC[x.k].say)}" data-t="${x.tipo==='Adicional'?'Disponível como adicional':'Já vem incluso'} · clique para abrir o pacote"`));
 zc.innerHTML=`<div class="zinfo" style="--g:${g}">
  <div class="zcrumb"><span>${esc(catOf(nome))} · ${esc(gOf(nome).nome)}</span><span class="ztag">Produto</span></div>
  <h2>${esc(nome)}</h2>
  ${d?`<p class="zsay">${esc(d)}</p>`:''}
  ${arvInfo(A)}
  <div><h3>Onde ele aparece</h3><p class="zsay" style="font-size:16px">${ps.length?`Faz parte de ${ps.length} ${ps.length===1?'pacote':'pacotes'}. Clique em um deles para entrar no pacote.`:'Ainda não faz parte de nenhum pacote.'}</p></div>
  ${desc0(fns.length?'Funções e pacotes':'Pacotes')}
 </div><div id="zorb">${h}</div>`;
 zoom.style.setProperty('--g',g);
}
/* produto que vem junto com um pacote (grupos Shopay e Gestão de eventos): o pacote aparece grande e ligado a ele */
function vistaFilho(nome,pai){
 const A=ARV[nome],fns=A?A.fn:[];
 const g=gOf(nome).g,gp=gOf(pai).g,P=PAC[pai],d=A?A.sol:(DESC[nome]||'');
 const outros=emPacotes(nome).filter(x=>x.k!==pai);
 const com={'Shopay':'o Shopay','Gestão de eventos':'a Gestão de eventos'}[pai]||P.n;
 const px=300,py=420,pd=320,cx=800,cy=420,cd=230;
 const x0=px+pd/2,x1=cx-cd/2;
 let h=`<div class="zlink" style="left:${x0}px;top:${py-2}px;width:${x1-x0}px;--g:${gp}"></div><span class="zlabel" style="left:${(x0+x1)/2}px;top:${py-26}px;--g:${gp}">vem com</span>`;
 h+=circ('pk pai',px,py,pd,gp,`<span><small>pacote</small>${lab(P.n)}</span>`,0,`data-go="${esc(pai)}" data-n="${esc(P.n)}" data-d="${esc(P.say)}" data-t="Clique para abrir o pacote"`);
 h+=circ('core',cx,cy,cd,g,`<span style="font-size:${fs(nome,cd)}px">${esc(nome)}</span><em>vem com ${esc(com)}</em>`,1,'tabindex="-1"');
 fns.forEach((f,i)=>{const t=-1.75+(fns.length>1?i/(fns.length-1):.5)*3.5,x=cx+225*Math.cos(t),y=cy+235*Math.sin(t);
  h+=circ('it fn',x,y,112,g,fnHtml(f),i+2,fnAttr(f,nome))});
 const pos=fns.length?[[1030,110],[1030,730]]:[[990,190],[990,650],[800,150],[800,690]];
 outros.forEach((x,i)=>{const [ox,oy]=pos[i%pos.length];
  h+=circ('pk'+(x.tipo==='Adicional'?' add':''),ox,oy,140,gOf(x.k).g,`<span><small>${x.tipo==='Adicional'?'+ adicional':'também em'}</small>${lab(PAC[x.k].n)}</span>`,i+2,`data-go="${esc(x.k)}" data-n="${esc(PAC[x.k].n)}" data-d="${esc(PAC[x.k].say)}" data-t="Também aparece neste pacote · clique para abrir"`)});
 zc.innerHTML=`<div class="zinfo" style="--g:${gp}">
  <div class="zcrumb"><span>${esc(catOf(nome))} · ${esc(gOf(nome).nome)}</span><span class="ztag">Produto</span></div>
  <h2>${esc(nome)}</h2>
  ${d?`<p class="zsay">${esc(d)}</p>`:''}
  ${arvInfo(A)}
  <div><h3>Como contratar</h3><p class="zsay" style="font-size:16px">Vem com ${esc(com)}: ao contratar ${esc(com)}, este produto já fica disponível.${outros.length?` Também aparece em ${outros.map(x=>esc(PAC[x.k].n)).join(', ')}.`:''}</p></div>
  ${desc0(fns.length?'Funções':P.n)}
 </div><div id="zorb">${h}</div>`;
 zoom.style.setProperty('--g',gp);
}
function render(nome){(PAC[nome]?vistaPacote:vistaProduto)(nome);atual=nome;tx(zc)}

/* entra com zoom a partir do círculo clicado */
function entrar(k){
 const el=els[k],it=ALL[k];
 const x=parseFloat(el.style.left)+40,y=parseFloat(el.style.top)+140;
 field.style.transformOrigin=`${x-40}px ${y-140}px`;
 zoom.style.transformOrigin=`${x}px ${y}px`;
 render(it.n);
 field.classList.add('zin');hdr.classList.add('hide');$('segw').classList.add('hide');$('stage').classList.add('zoomed');
 zoom.classList.add('on');zoom.setAttribute('aria-hidden','false');
 setTimeout(()=>$('zback').focus({preventScroll:true}),900);
}
function trocar(nome){
 zoom.classList.add('swap');
 setTimeout(()=>{render(nome);zoom.classList.remove('swap')},300);
}
function sair(){
 if(!atual)return;
 const k=ALL.findIndex(x=>x.n===atual);
 if(k>=0){const el=els[k],x=parseFloat(el.style.left)+40,y=parseFloat(el.style.top)+140;
  field.style.transformOrigin=`${x-40}px ${y-140}px`;zoom.style.transformOrigin=`${x}px ${y}px`}
 zoom.classList.remove('on');zoom.setAttribute('aria-hidden','true');
 field.classList.remove('zin');hdr.classList.remove('hide');$('segw').classList.remove('hide');$('stage').classList.remove('zoomed');
 const back=k>=0?els[k]:null;atual=null;
 if(back)setTimeout(()=>back.focus({preventScroll:true}),700);
}

/* descrição do círculo sob o mouse (ou fixado com clique) */
let pin=null;
function mostrar(b){
 const z=$('zdesc');if(!z)return;
 if(!z.dataset.def)z.dataset.def=z.innerHTML;
 if(!b){if(pin)return mostrar(pin);z.classList.add('vazio');z.innerHTML=z.dataset.def;return}
 z.classList.remove('vazio');
 z.innerHTML=`<b>${esc(b.dataset.n)}</b><span>${esc(b.dataset.d)}</span><span style="display:block;margin-top:6px;font-size:13px;color:var(--mute)">${esc(b.dataset.t||'')}</span>`;
 tx(z);
}
zc.addEventListener('pointerover',e=>{const b=e.target.closest('.q[data-n]');if(b)mostrar(b)});
zc.addEventListener('pointerout',e=>{const b=e.target.closest('.q[data-n]');if(b&&!b.contains(e.relatedTarget))mostrar(null)});
zc.addEventListener('focusin',e=>{const b=e.target.closest('.q[data-n]');if(b)mostrar(b)});
zc.addEventListener('click',e=>{
 const b=e.target.closest('.q');if(!b)return;
 if(b.dataset.go){pin=null;trocar(b.dataset.go);return}
 if(!b.dataset.n)return;
 zc.querySelectorAll('.q.pin').forEach(x=>x!==b&&x.classList.remove('pin'));
 b.classList.toggle('pin');pin=b.classList.contains('pin')?b:null;mostrar(b);
});

field.addEventListener('click',e=>{const b=e.target.closest('.p');if(b){pin=null;entrar(+b.dataset.k)}});
$('zback').onclick=sair;
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('ed').hidden)sair()});

/* ====== EDIÇÃO DE TEXTOS ======
   Cada texto da tela vira um trecho editável. A alteração fica guardada pelo texto original
   (a mesma palavra muda em todos os lugares onde aparece). Texto vazio = excluído. */
const OV={"White Label (tipo alfasu)":"White Label"};/* textos editados no artefato */let modo='local',editando=false,alvo=null;
function tx(root){
 if(!root)return;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{
  const p=n.parentElement;if(!p||!n.nodeValue.trim())return NodeFilter.FILTER_REJECT;
  if(p.closest('script,style,.noed,.tx'))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT}});
 const ns=[];while(w.nextNode())ns.push(w.currentNode);
 for(const n of ns){
  const v=n.nodeValue,o=v.trim(),a=v.slice(0,v.indexOf(o)),z=v.slice(v.indexOf(o)+o.length);
  const sp=document.createElement('span');sp.className='tx';sp.dataset.o=o;
  const f=document.createDocumentFragment();if(a)f.append(a);f.append(sp);if(z)f.append(z);
  n.replaceWith(f);pinta(sp);
 }
}
function pinta(sp){
 const o=sp.dataset.o,tem=Object.prototype.hasOwnProperty.call(OV,o),t=tem?OV[o]:o;
 sp.classList.toggle('del',tem&&t==='');
 sp.textContent=(tem&&t==='')?o:t;
}
const atualiza=()=>document.querySelectorAll('#stage .tx').forEach(pinta);
const hid=o=>{let h=5381;for(const c of o)h=((h<<5)+h+c.codePointAt(0))>>>0;return 't'+h.toString(36)+o.length};

/* armazenamento: compartilhado (db) quando disponível; senão, só neste navegador */
let DB=null;
try{const j=JSON.parse(localStorage.getItem('universo-textos')||'{}');Object.assign(OV,j)}catch(e){}
if(window.claude&&claude.use){claude.use('db').then(d=>{
 if(!d)return;DB=d;modo='compartilhado';
 for(const k in OV)delete OV[k];
 d.collection('textos').onSnapshot(sn=>{
  for(const k in OV)delete OV[k];
  sn.docs.forEach(x=>{const v=x.data();if(v&&typeof v.o==='string'&&typeof v.t==='string')OV[v.o]=v.t});
  atualiza();msgModo();
 },()=>{});
 msgModo();
}).catch(()=>{})}
function msgModo(){$('edst').textContent=modo==='compartilhado'?'As alterações ficam salvas para todos que abrirem o universo.':'As alterações ficam salvas só neste navegador.'}
async function salvar(o,t){
 const antes=Object.prototype.hasOwnProperty.call(OV,o)?OV[o]:undefined;
 if(t===o)delete OV[o];else OV[o]=t;atualiza();
 try{
  if(DB){const ref=DB.doc('textos/'+hid(o));if(t===o)await ref.delete();else await ref.set({o,t})}
  else{localStorage.setItem('universo-textos',JSON.stringify(OV))}
  return true;
 }catch(e){
  if(antes===undefined)delete OV[o];else OV[o]=antes;atualiza();
  $('edm').textContent='Não foi possível salvar. Para editar, você precisa de permissão de edição neste artefato.';
  return false;
 }
}

/* editor */
const stg=$('stage'),ed=$('ed');
function abrir(sp){
 fechar();alvo=sp;sp.classList.add('sel');
 const o=sp.dataset.o,tem=Object.prototype.hasOwnProperty.call(OV,o);
 $('edo').textContent=o;$('edt').value=tem?OV[o]:o;$('edm').textContent='';
 const k=parseFloat(getComputedStyle(stg).getPropertyValue('--k'))||1,R=stg.getBoundingClientRect(),r=sp.getBoundingClientRect();
 let x=(r.left-R.left)/k,y=(r.bottom-R.top)/k+10;
 ed.hidden=false;const h=ed.offsetHeight;
 if(y+h>890)y=Math.max(10,(r.top-R.top)/k-h-10);
 ed.style.left=Math.min(1600-550,Math.max(10,x))+'px';ed.style.top=y+'px';
 $('edt').focus();$('edt').select();
}
function fechar(){ed.hidden=true;if(alvo)alvo.classList.remove('sel');alvo=null}
$('eds').onclick=async()=>{if(alvo&&await salvar(alvo.dataset.o,$('edt').value.trim()))fechar()};
$('edx').onclick=async()=>{if(alvo&&await salvar(alvo.dataset.o,''))fechar()};
$('edr').onclick=async()=>{if(alvo&&await salvar(alvo.dataset.o,alvo.dataset.o))fechar()};
$('edc').onclick=fechar;
$('edt').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('eds').click()}if(e.key==='Escape'){e.stopPropagation();fechar()}});
/* no modo de edição, clicar num texto abre o editor em vez de navegar */
stg.addEventListener('click',e=>{
 if(!editando||e.target.closest('.noed'))return;
 const sp=e.target.closest('.tx');
 if(sp){e.preventDefault();e.stopPropagation();abrir(sp)}else fechar();
},true);
$('edtg').onclick=()=>{
 editando=!editando;stg.classList.toggle('editing',editando);
 $('edtg').setAttribute('aria-pressed',editando);$('edtg').setAttribute('aria-label',editando?'Concluir edição':'Editar textos');$('edtg').title=editando?'Concluir edição':'Editar textos';
 if(!editando)fechar();msgModo();
};

/* ====== MODO CLARO / ESCURO (lembrado neste navegador) ====== */
function tema(claro){
 stg.classList.toggle('light',claro);document.documentElement.classList.toggle('light',claro);
 $('tema').setAttribute('aria-checked',claro);
 try{localStorage.setItem('universo-tema',claro?'claro':'escuro')}catch(e){}
}
$('tema').onclick=()=>tema(!stg.classList.contains('light'));
try{if(localStorage.getItem('universo-tema')==='claro')tema(true)}catch(e){}

buildField();
tx(document.querySelector('header'));tx($('zback'));
}
