/* BANK — lógica de interpretação, categorias, ciclos salariais e limites.
   Funciona no navegador (window.BankLogic) e no Node (module.exports). */
(function (root) {
  'use strict';

  var CATEGORIAS = [
    { nome: 'Moradia', tipo: 'gasto', icone: '🏠' },
    { nome: 'Mercado', tipo: 'gasto', icone: '🛒' },
    { nome: 'Alimentação fora', tipo: 'gasto', icone: '🍽️' },
    { nome: 'Transporte', tipo: 'gasto', icone: '🚗' },
    { nome: 'Saúde', tipo: 'gasto', icone: '💊' },
    { nome: 'Cuidados pessoais', tipo: 'gasto', icone: '💈' },
    { nome: 'Assinaturas', tipo: 'gasto', icone: '📱' },
    { nome: 'Lazer', tipo: 'gasto', icone: '🎟️' },
    { nome: 'Compras', tipo: 'gasto', icone: '🛍️' },
    { nome: 'Escritório', tipo: 'gasto', icone: '⚖️' },
    { nome: 'Educação', tipo: 'gasto', icone: '📚' },
    { nome: 'Família e presentes', tipo: 'gasto', icone: '🎁' },
    { nome: 'Impostos e taxas', tipo: 'gasto', icone: '🧾' },
    { nome: 'Outros', tipo: 'gasto', icone: '📦' },
    { nome: 'Reserva de emergência', tipo: 'investimento', icone: '🛟' },
    { nome: 'Investimentos', tipo: 'investimento', icone: '📈' },
    { nome: 'Salário e honorários', tipo: 'entrada', icone: '💼' },
    { nome: 'Outras entradas', tipo: 'entrada', icone: '💵' }
  ];

  // palavras/expressões (sem acento, minúsculas) -> categoria
  var PALAVRAS = {
    'Moradia': ['aluguel', 'condominio', 'luz', 'energia', 'neoenergia', 'conta de luz', 'agua', 'caesb', 'conta de agua', 'gas', 'botijao', 'internet', 'wifi', 'iptu', 'reforma', 'encanador', 'eletricista', 'diarista', 'faxina', 'faxineira', 'manutencao da casa', 'pintor'],
    'Mercado': ['mercado', 'supermercado', 'feira', 'padaria', 'hortifruti', 'sacolao', 'atacadao', 'assai', 'carrefour', 'pao de acucar', 'big box', 'acougue', 'compras do mes', 'oba', 'dona de casa', 'super adega', 'pao'],
    'Alimentação fora': ['restaurante', 'almoco', 'almocei', 'jantar', 'jantei', 'lanche', 'lanchei', 'ifood', 'delivery', 'pizza', 'pizzaria', 'hamburguer', 'hamburgueria', 'burger', 'cafe', 'cafeteria', 'sorvete', 'acai', 'mcdonalds', 'mc donalds', 'bk', 'burger king', 'outback', 'sushi', 'japones', 'marmita', 'pastel', 'salgado', 'coxinha', 'churrascaria', 'self service', 'quentinha', 'rappi'],
    'Transporte': ['gasolina', 'combustivel', 'etanol', 'diesel', 'posto', 'abasteci', 'abastecer', 'uber', 'taxi', 'estacionamento', 'zona azul', 'pedagio', 'oficina', 'mecanico', 'revisao', 'pneu', 'troca de oleo', 'oleo', 'lavagem', 'lava jato', 'ipva', 'licenciamento', 'seguro do carro', 'seguro carro', 'metro', 'onibus', 'brt', 'multa', 'detran', 'carro', 'moto', '99pop', '99 pop'],
    'Saúde': ['farmacia', 'drogaria', 'remedio', 'remedios', 'medicamento', 'consulta', 'medico', 'medica', 'dentista', 'exame', 'exames', 'plano de saude', 'unimed', 'amil', 'bradesco saude', 'hospital', 'psicologo', 'psicologa', 'terapia', 'fisioterapia', 'fisio', 'laboratorio', 'oculos', 'drogasil', 'pague menos'],
    'Cuidados pessoais': ['academia', 'smartfit', 'smart fit', 'cabelo', 'cabeleireiro', 'cabeleireira', 'barbearia', 'barbeiro', 'manicure', 'unha', 'cosmetico', 'cosmeticos', 'perfume', 'maquiagem', 'depilacao', 'estetica', 'skincare', 'suplemento', 'whey', 'creatina', 'personal', 'salao'],
    'Assinaturas': ['netflix', 'spotify', 'prime video', 'amazon prime', 'disney', 'hbo', 'globoplay', 'youtube premium', 'icloud', 'google one', 'chatgpt', 'claude', 'plano de celular', 'conta do celular', 'vivo', 'tim', 'claro', 'apple music', 'deezer', 'assinatura', 'paramount', 'apple tv', 'crunchyroll'],
    'Lazer': ['cinema', 'show', 'ingresso', 'ingressos', 'viagem', 'passagem', 'passagens', 'hotel', 'airbnb', 'pousada', 'bar', 'cerveja', 'chopp', 'chope', 'balada', 'festa', 'passeio', 'parque', 'teatro', 'jogo', 'steam', 'playstation', 'xbox', 'futebol', 'boliche', 'role'],
    'Compras': ['roupa', 'roupas', 'camisa', 'camiseta', 'calca', 'bermuda', 'vestido', 'tenis', 'sapato', 'chinelo', 'shopping', 'amazon', 'shopee', 'shein', 'mercado livre', 'magalu', 'magazine luiza', 'eletronico', 'fone', 'notebook', 'computador', 'monitor', 'movel', 'moveis', 'decoracao', 'utensilio', 'eletrodomestico', 'renner', 'riachuelo', 'c&a', 'zara', 'aliexpress', 'presente pra mim'],
    'Escritório': ['oab', 'anuidade da oab', 'anuidade oab', 'certificado digital', 'jusbrasil', 'software juridico', 'papelaria', 'impressao', 'impressora', 'xerox', 'copias', 'cartorio', 'custas', 'audiencia', 'contador', 'contabilidade', 'coworking', 'sala comercial', 'escritorio', 'correios', 'cartao de visita', 'trafego pago', 'anuncio', 'google ads', 'meta ads', 'cliente', 'processo', 'pericia'],
    'Educação': ['curso', 'cursos', 'livro', 'livros', 'faculdade', 'pos graduacao', 'pos-graduacao', 'pos', 'mensalidade da faculdade', 'apostila', 'udemy', 'alura', 'escola', 'material escolar', 'congresso', 'seminario', 'ebook', 'kindle', 'mentoria'],
    'Família e presentes': ['presente', 'presentes', 'aniversario', 'mae', 'pai', 'avo', 'irmao', 'irma', 'sogra', 'sogro', 'ajuda', 'mesada', 'dia das maes', 'dia dos pais', 'natal', 'casamento', 'cha de bebe', 'cha de panela', 'doacao', 'familia'],
    'Impostos e taxas': ['imposto', 'impostos', 'irpf', 'imposto de renda', 'das', 'simples nacional', 'inss', 'tarifa', 'tarifa bancaria', 'taxa', 'anuidade do cartao', 'anuidade cartao', 'iof', 'juros', 'darf', 'gru', 'cesta de servicos'],
    'Reserva de emergência': ['reserva', 'reserva de emergencia', 'emergencia', 'poupanca', 'caixinha'],
    'Investimentos': ['investi', 'investimento', 'investimentos', 'aporte', 'apliquei', 'aplicacao', 'tesouro', 'tesouro direto', 'cdb', 'lci', 'lca', 'acao', 'acoes', 'fii', 'fiis', 'fundo imobiliario', 'fundo', 'cripto', 'bitcoin', 'previdencia', 'previdencia privada', 'etf'],
    'Salário e honorários': ['salario', 'honorarios', 'honorario', 'pro labore', 'prolabore', 'sucumbencia', 'alvara', 'exito', 'contratuais'],
    'Outras entradas': ['reembolso', 'devolucao', 'estorno', 'venda', 'vendi', 'recebi', 'recebido', 'pix recebido', 'cashback', 'restituicao', 'rendimento', 'rendimentos', 'dividendos', 'premio', 'freela', 'freelance']
  };

  var PAGAMENTOS = [
    { nome: 'Pix', chaves: ['pix'] },
    { nome: 'Débito', chaves: ['debito', 'no debito', 'cartao de debito'] },
    { nome: 'Crédito', chaves: ['credito', 'no credito', 'cartao de credito', 'cartao', 'parcelado'] },
    { nome: 'Dinheiro', chaves: ['dinheiro', 'especie', 'em especie', 'cash'] },
    { nome: 'Boleto', chaves: ['boleto'] },
    { nome: 'Transferência', chaves: ['transferencia', 'ted', 'doc'] },
    { nome: 'Débito automático', chaves: ['debito automatico'] }
  ];

  var STOP = ['de', 'da', 'do', 'das', 'dos', 'no', 'na', 'nos', 'nas', 'em', 'com', 'pra', 'para', 'pro', 'o', 'a', 'os', 'as', 'um', 'uma', 'e', 'que', 'por', 'reais', 'real', 'rs', 'r$', 'gastei', 'paguei', 'comprei', 'gasto', 'pagamento', 'foi', 'hoje', 'ontem', 'anteontem', 'meu', 'minha', 'mais', 'valor'];
  var VERBOS_INICIO = ['gastei', 'paguei', 'comprei', 'recebi', 'coloquei', 'botei', 'fiz', 'tive'];

  function semAcento(s) {
    return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  }

  function categoriaInfo(nome) {
    for (var i = 0; i < CATEGORIAS.length; i++) if (CATEGORIAS[i].nome === nome) return CATEGORIAS[i];
    return null;
  }

  // "8.450" -> 8450 ; "38,50" -> 38.5 ; "1.234,56" -> 1234.56 ; "38.5" -> 38.5 ; "2k"/"2mil" -> 2000
  function lerNumero(tok) {
    var t = semAcento(tok).replace(/^r\$/, '').replace(/reais$/, '').trim();
    var mult = 1;
    var m = t.match(/^(.*?)(k|mil)$/);
    if (m && m[1]) { t = m[1]; mult = 1000; }
    if (!/^\d[\d.,]*$/.test(t)) return null;
    var v;
    if (/^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(t)) v = parseFloat(t.replace(/\./g, '').replace(',', '.'));
    else if (/^\d+,\d{1,2}$/.test(t)) v = parseFloat(t.replace(',', '.'));
    else if (/^\d+\.\d{1,2}$/.test(t)) v = parseFloat(t);
    else if (/^\d{1,3}(,\d{3})+$/.test(t)) v = parseFloat(t.replace(/,/g, ''));
    else if (/^\d+$/.test(t)) v = parseFloat(t);
    else return null;
    return isFinite(v) ? Math.round(v * mult * 100) / 100 : null;
  }

  function ymd(d) {
    var m = d.getMonth() + 1, dd = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (dd < 10 ? '0' : '') + dd;
  }

  function contemExpr(texto, expr) {
    // texto e expr sem acento; procura como palavra(s) inteira(s)
    var esc = expr.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp('(^|[^a-z0-9])' + esc + '($|[^a-z0-9])').test(texto);
  }

  function palavrasChave(descricao) {
    return semAcento(descricao).split(/[^a-z0-9&]+/).filter(function (w) {
      return w.length >= 3 && STOP.indexOf(w) < 0 && !/^\d+$/.test(w);
    });
  }

  // aprendido: { palavra: categoria }
  function categorizar(texto, aprendido) {
    var t = semAcento(texto);
    aprendido = aprendido || {};
    // 1) aprendido (frases inteiras primeiro, depois palavras)
    var chavesAp = Object.keys(aprendido).sort(function (a, b) { return b.length - a.length; });
    for (var i = 0; i < chavesAp.length; i++) {
      if (categoriaInfo(aprendido[chavesAp[i]]) && contemExpr(t, chavesAp[i])) return { categoria: aprendido[chavesAp[i]], certeza: 'aprendida' };
    }
    // 2) dicionário embutido — expressão mais longa vence
    var melhor = null, tam = 0;
    Object.keys(PALAVRAS).forEach(function (cat) {
      PALAVRAS[cat].forEach(function (p) {
        if (p.length > tam && contemExpr(t, p)) { melhor = cat; tam = p.length; }
      });
    });
    if (melhor) return { categoria: melhor, certeza: 'palavra' };
    return { categoria: 'Outros', certeza: 'nenhuma' };
  }

  function interpretar(texto, opcoes) {
    opcoes = opcoes || {};
    var hoje = opcoes.hoje ? new Date(opcoes.hoje + 'T12:00:00') : new Date();
    var original = String(texto || '').trim();
    var tokens = original.split(/\s+/).filter(Boolean);
    var data = new Date(hoje.getTime());
    var numeros = [];
    var resto = [];

    tokens.forEach(function (tok, idx) {
      var s = semAcento(tok).replace(/[!?;]+$/, '');
      if (s === 'ontem') { data = new Date(hoje.getTime() - 864e5); return; }
      if (s === 'anteontem') { data = new Date(hoje.getTime() - 2 * 864e5); return; }
      var dm = s.match(/^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?$/);
      if (dm) {
        var ano = dm[3] ? (dm[3].length === 2 ? 2000 + +dm[3] : +dm[3]) : hoje.getFullYear();
        var d = new Date(ano, +dm[2] - 1, +dm[1], 12);
        if (!dm[3] && d > hoje) d.setFullYear(ano - 1);
        if (!isNaN(d)) { data = d; return; }
      }
      // "r$" separado do número
      if (s === 'r$') return;
      var semPont = tok.replace(/[,.]$/, '');
      var v = lerNumero(semPont);
      var prox = tokens[idx + 1] ? semAcento(tokens[idx + 1]) : '';
      if (v !== null && !/x$/i.test(tok)) {
        var ant = idx > 0 ? semAcento(tokens[idx - 1]) : '';
        if (prox === 'mil') v = v * 1000;
        numeros.push({ v: v, idx: idx, rs: /^r\$/i.test(tok) || ant === 'r$' || prox === 'reais', decimal: /,\d{1,2}$/.test(semPont) });
        return;
      }
      if (s === 'mil' && numeros.length && numeros[numeros.length - 1].idx === idx - 1) return;
      resto.push({ tok: tok, idx: idx });
    });

    var escolhido = null;
    numeros.forEach(function (n) { if (n.rs && !escolhido) escolhido = n; });
    if (!escolhido) numeros.forEach(function (n) { if (n.decimal && !escolhido) escolhido = n; });
    if (!escolhido && numeros.length) escolhido = numeros[numeros.length - 1];
    // números não escolhidos voltam para a descrição (ex.: "uber 99 23,50")
    numeros.forEach(function (n) { if (n !== escolhido) resto.push({ tok: tokens[n.idx], idx: n.idx }); });
    resto.sort(function (a, b) { return a.idx - b.idx; });

    var semValor = resto.map(function (r) { return r.tok; }).join(' ');
    var tSem = semAcento(semValor);

    // forma de pagamento (expressão mais longa vence)
    var pagamento = '', pagExpr = '', ptam = 0;
    PAGAMENTOS.forEach(function (p) {
      p.chaves.forEach(function (c) { if (c.length > ptam && contemExpr(tSem, c)) { pagamento = p.nome; pagExpr = c; ptam = c.length; } });
    });

    // descrição limpa: tira forma de pagamento e verbos/preposições soltos do começo e do fim
    var palavras = semValor.split(/\s+/).filter(Boolean);
    if (pagExpr) {
      var n = pagExpr.split(' ').length;
      for (var i = 0; i + n <= palavras.length; i++) {
        if (semAcento(palavras.slice(i, i + n).join(' ')).replace(/[^a-z ]/g, '') === pagExpr) { palavras.splice(i, n); break; }
      }
      // remove "no"/"com"/"via" que sobrou no lugar
    }
    var lixoPontas = ['no', 'na', 'de', 'do', 'da', 'com', 'via', 'pelo', 'pela', 'em', 'pra', 'para', 'o', 'a', 'e', 'r$', 'reais', 'hoje', '-', '—'];
    while (palavras.length && (VERBOS_INICIO.indexOf(semAcento(palavras[0])) >= 0 || lixoPontas.indexOf(semAcento(palavras[0])) >= 0)) palavras.shift();
    while (palavras.length && lixoPontas.indexOf(semAcento(palavras[palavras.length - 1])) >= 0) palavras.pop();
    var descricao = palavras.join(' ').replace(/\s+/g, ' ').trim();
    if (descricao) descricao = descricao.charAt(0).toUpperCase() + descricao.slice(1);

    var cat = categorizar(semValor || original, opcoes.aprendido);
    // verbo "recebi" sem categoria de entrada -> outras entradas
    if (cat.certeza === 'nenhuma' && /(^|\s)(recebi|recebido|entrou)(\s|$)/.test(semAcento(original))) cat = { categoria: 'Outras entradas', certeza: 'palavra' };
    var info = categoriaInfo(cat.categoria);

    return {
      descricao: descricao || (info ? info.nome : 'Lançamento'),
      valor: escolhido ? escolhido.v : null,
      data: ymd(data),
      pagamento: pagamento,
      categoria: cat.categoria,
      tipo: info ? info.tipo : 'gasto',
      certeza: cat.certeza,
      abreMes: cat.categoria === 'Salário e honorários' && /(^|[^a-z])salario/.test(semAcento(original))
    };
  }

  // ---------- ciclos salariais ----------
  // lancamentos: [{id, data:'YYYY-MM-DD', valor, tipo, categoria, abreMes}]
  var MESES = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

  function rotuloCiclo(inicio) {
    if (!inicio) return 'Antes do 1º salário';
    var p = inicio.split('-');
    return MESES[+p[1] - 1] + '/' + p[0].slice(2) + ' (desde ' + p[2] + '/' + p[1] + ')';
  }

  function ciclos(lancamentos) {
    var inicios = lancamentos.filter(function (l) { return l.abreMes === true || l.abreMes === 'Sim'; })
      .map(function (l) { return l.data; })
      .sort();
    // remove datas repetidas
    inicios = inicios.filter(function (d, i) { return i === 0 || d !== inicios[i - 1]; });
    var lista = [];
    var temAntes = lancamentos.some(function (l) { return !inicios.length || l.data < inicios[0]; });
    if (temAntes) lista.push({ inicio: null, fim: inicios[0] || null, rotulo: rotuloCiclo(null) });
    inicios.forEach(function (d, i) {
      lista.push({ inicio: d, fim: inicios[i + 1] || null, rotulo: rotuloCiclo(d) });
    });
    return lista; // cronológico; fim é exclusivo
  }

  function cicloDe(dataStr, listaCiclos) {
    for (var i = listaCiclos.length - 1; i >= 0; i--) {
      var c = listaCiclos[i];
      if ((c.inicio === null || dataStr >= c.inicio) && (c.fim === null || dataStr < c.fim)) return c;
    }
    return listaCiclos[0] || null;
  }

  function lancamentosDoCiclo(lancamentos, ciclo) {
    if (!ciclo) return [];
    return lancamentos.filter(function (l) {
      return (ciclo.inicio === null || l.data >= ciclo.inicio) && (ciclo.fim === null || l.data < ciclo.fim);
    });
  }

  // limites: { categoria: { modo:'R$'|'%', valor:number } }
  function resumo(lancs, limites) {
    limites = limites || {};
    var r = { entradas: 0, gastos: 0, investido: 0, porCategoria: {} };
    CATEGORIAS.forEach(function (c) { r.porCategoria[c.nome] = 0; });
    lancs.forEach(function (l) {
      var v = Number(l.valor) || 0;
      var info = categoriaInfo(l.categoria);
      var tipo = info ? info.tipo : l.tipo;
      if (tipo === 'entrada') r.entradas += v;
      else if (tipo === 'investimento') r.investido += v;
      else r.gastos += v;
      r.porCategoria[l.categoria] = (r.porCategoria[l.categoria] || 0) + v;
    });
    r.sobrou = r.entradas - r.gastos - r.investido;
    r.limites = {};
    CATEGORIAS.forEach(function (c) {
      if (c.tipo !== 'gasto') return;
      var lim = limites[c.nome];
      if (!lim || !(Number(lim.valor) > 0)) return;
      var teto = lim.modo === '%' ? r.entradas * Number(lim.valor) / 100 : Number(lim.valor);
      var gasto = r.porCategoria[c.nome] || 0;
      r.limites[c.nome] = { teto: teto, gasto: gasto, restante: teto - gasto, pct: teto > 0 ? gasto / teto : (gasto > 0 ? Infinity : 0) };
    });
    return r;
  }

  function statusLimite(l) {
    if (!l) return 'sem';
    if (l.pct > 1) return 'estourou';
    if (l.pct >= 0.8) return 'alerta';
    return 'ok';
  }

  function moeda(v) {
    var n = Number(v) || 0;
    return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  var api = {
    CATEGORIAS: CATEGORIAS, PALAVRAS: PALAVRAS, PAGAMENTOS: PAGAMENTOS,
    semAcento: semAcento, lerNumero: lerNumero, interpretar: interpretar, categorizar: categorizar,
    categoriaInfo: categoriaInfo, palavrasChave: palavrasChave, ciclos: ciclos, cicloDe: cicloDe,
    lancamentosDoCiclo: lancamentosDoCiclo, resumo: resumo, statusLimite: statusLimite, moeda: moeda,
    rotuloCiclo: rotuloCiclo, ymd: ymd
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.BankLogic = api;
})(typeof window !== 'undefined' ? window : this);
