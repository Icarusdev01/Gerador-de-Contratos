// ===========================================
// CONSTANTES E CONFIGURAÇÕES GLOBAIS
// ===========================================

/**
 * Objeto que contém todos os templates de contratos disponíveis
 * Cada template tem um título e o texto base com placeholders {{CHAVE}}
 * que serão substituídos pelos valores do formulário
 */
const TEMPLATES = {
  // Template para contrato de locação residencial
  locacao: {
    title: 'Contrato de Locação Residencial',
    text: `CONTRATO DE LOCAÇÃO RESIDENCIAL

LOCADOR: {{LOCADOR_NOME}}, CPF/CNPJ: {{LOCADOR_CPFCNPJ}}, residente em {{LOCADOR_ENDERECO}}.

LOCATÁRIO: {{LOCATARIO_NOME}}, CPF/CNPJ: {{LOCATARIO_CPFCNPJ}}, residente em {{LOCATARIO_ENDERECO}}.

1. OBJETO: O LOCADOR dá em locação ao LOCATÁRIO o imóvel localizado em {{ENDERECO_IMOVEL}}, contendo {{DESCRICAO_IMOVEL}}.

2. PRAZO: O prazo da locação é de {{PRAZO_MES}} meses, iniciando em {{DATA_INICIO}} e terminando em {{DATA_TERMINO}}.

3. ALUGUEL: O aluguel mensal será de R$ {{VALOR_ALUGUEL}} ({{VALOR_ALUGUEL_EXTENSO}}), a ser pago até o dia {{DIA_PAGAMENTO}} de cada mês.

4. GARANTIA: A garantia será {{TIPO_GARANTIA}} ({{GARANTIA_DETALHE}}).

5. DESPESAS: Ficam a cargo do LOCATÁRIO as despesas de consumo (água, luz, gás) e condomínio, salvo disposição em contrário.

6. RESCISÃO: Em caso de rescisão antecipada, aplica-se multa de {{PERCENTUAL_MULTA}}% sobre o valor do contrato, proporcional ao período.

7. FORO: Foro da comarca de {{FORO}}.

Assinaturas:

______________________________           ______________________________
{{LOCADOR_NOME}} (LOCADOR)               {{LOCATARIO_NOME}} (LOCATÁRIO)
`
  },

  // Template para contrato de prestação de serviços
  prestacao: {
    title: 'Contrato de Prestação de Serviços',
    text: `CONTRATO DE PRESTAÇÃO DE SERVIÇOS

CONTRATANTE: {{CONTRATANTE_NOME}}, CPF/CNPJ: {{CONTRATANTE_CPFCNPJ}}, com endereço em {{CONTRATANTE_ENDERECO}}.

CONTRATADO: {{CONTRATADO_NOME}}, CPF/CNPJ: {{CONTRATADO_CPFCNPJ}}, com endereço em {{CONTRATADO_ENDERECO}}.

1. OBJETO: O CONTRATADO prestará os serviços de {{DESCRICAO_SERVICO}}.

2. PRAZO: Início: {{DATA_INICIO}} - Término: {{DATA_TERMINO}}.

3. PREÇO: R$ {{VALOR_SERVICO}} - Condições: {{CONDICOES_PAGAMENTO}}.

4. OBRIGAÇÕES: O CONTRATADO executará com diligência e qualidade.

5. CONFIDENCIALIDADE: As partes manterão sigilo.

6. RESCISÃO: Aviso prévio de {{DIAS_AVISO}} dias.

7. FORO: Foro da comarca de {{FORO}}.

Assinaturas:

______________________________           ______________________________
{{CONTRATANTE_NOME}} (CONTRATANTE)       {{CONTRATADO_NOME}} (CONTRATADO)
`
  },

  // Templates genéricos baseados em designs do Canva (placeholders)
  modelo1: {
    title: 'Modelo 1 (Canva)',
    text: `MODELO 1 - CONTRATO PERSONALIZADO

Este é um modelo placeholder baseado no design do Canva.
Substitua este texto pelo conteúdo real do contrato do Canva.

PARTES ENVOLVIDAS:
- Parte 1: {{PARTE1_NOME}}, CPF/CNPJ: {{PARTE1_CPFCNPJ}}
- Parte 2: {{PARTE2_NOME}}, CPF/CNPJ: {{PARTE2_CPFCNPJ}}

OBJETO: {{OBJETO_CONTRATO}}

PRAZO: {{PRAZO_CONTRATO}}

VALOR: {{VALOR_CONTRATO}}

FORO: {{FORO}}

Assinaturas:

______________________________           ______________________________
{{PARTE1_NOME}}                           {{PARTE2_NOME}}
`
  },

  modelo2: {
    title: 'Modelo 2 (Canva)',
    text: `MODELO 2 - CONTRATO PERSONALIZADO

Este é um modelo placeholder baseado no design do Canva.
Substitua este texto pelo conteúdo real do contrato do Canva.

PARTES ENVOLVIDAS:
- Parte 1: {{PARTE1_NOME}}, CPF/CNPJ: {{PARTE1_CPFCNPJ}}
- Parte 2: {{PARTE2_NOME}}, CPF/CNPJ: {{PARTE2_CPFCNPJ}}

OBJETO: {{OBJETO_CONTRATO}}

PRAZO: {{PRAZO_CONTRATO}}

VALOR: {{VALOR_CONTRATO}}

FORO: {{FORO}}

Assinaturas:

______________________________           ______________________________
{{PARTE1_NOME}}                           {{PARTE2_NOME}}
`
  },

  modelo3: {
    title: 'Modelo 3 (Canva)',
    text: `MODELO 3 - CONTRATO PERSONALIZADO

Este é um modelo placeholder baseado no design do Canva.
Substitua este texto pelo conteúdo real do contrato do Canva.

PARTES ENVOLVIDAS:
- Parte 1: {{PARTE1_NOME}}, CPF/CNPJ: {{PARTE1_CPFCNPJ}}
- Parte 2: {{PARTE2_NOME}}, CPF/CNPJ: {{PARTE2_CPFCNPJ}}

OBJETO: {{OBJETO_CONTRATO}}

PRAZO: {{PRAZO_CONTRATO}}

VALOR: {{VALOR_CONTRATO}}

FORO: {{FORO}}

Assinaturas:

______________________________           ______________________________
{{PARTE1_NOME}}                           {{PARTE2_NOME}}
`
  },

  modelo4: {
    title: 'Modelo 4 (Canva)',
    text: `MODELO 4 - CONTRATO PERSONALIZADO

Este é um modelo placeholder baseado no design do Canva.
Substitua este texto pelo conteúdo real do contrato do Canva.

PARTES ENVOLVIDAS:
- Parte 1: {{PARTE1_NOME}}, CPF/CNPJ: {{PARTE1_CPFCNPJ}}
- Parte 2: {{PARTE2_NOME}}, CPF/CNPJ: {{PARTE2_CPFCNPJ}}

OBJETO: {{OBJETO_CONTRATO}}

PRAZO: {{PRAZO_CONTRATO}}

VALOR: {{VALOR_CONTRATO}}

FORO: {{FORO}}

Assinaturas:

______________________________           ______________________________
{{PARTE1_NOME}}                           {{PARTE2_NOME}}
`
  },

  modelo5: {
    title: 'Modelo 5 (Canva)',
    text: `MODELO 5 - CONTRATO PERSONALIZADO

Este é um modelo placeholder baseado no design do Canva.
Substitua este texto pelo conteúdo real do contrato do Canva.

PARTES ENVOLVIDAS:
- Parte 1: {{PARTE1_NOME}}, CPF/CNPJ: {{PARTE1_CPFCNPJ}}
- Parte 2: {{PARTE2_NOME}}, CPF/CNPJ: {{PARTE2_CPFCNPJ}}

OBJETO: {{OBJETO_CONTRATO}}

PRAZO: {{PRAZO_CONTRATO}}

VALOR: {{VALOR_CONTRATO}}

FORO: {{FORO}}

Assinaturas:

______________________________           ______________________________
{{PARTE1_NOME}}                           {{PARTE2_NOME}}
`
  }
};

/**
 * Objeto que define os campos de formulário para cada template
 * Cada entrada é um array de arrays [chave, label]
 * onde 'chave' é o placeholder no template e 'label' é o texto exibido no formulário
 */
const FIELDS = {
  // Campos para contrato de locação residencial
  locacao: [
    ['LOCADOR_NOME','Nome do Locador'],
    ['LOCADOR_CPFCNPJ','CPF/CNPJ do Locador'],
    ['LOCADOR_ENDERECO','Endereço do Locador'],
    ['LOCATARIO_NOME','Nome do Locatário'],
    ['LOCATARIO_CPFCNPJ','CPF/CNPJ do Locatário'],
    ['LOCATARIO_ENDERECO','Endereço do Locatário'],
    ['ENDERECO_IMOVEL','Endereço do Imóvel'],
    ['DESCRICAO_IMOVEL','Descrição do Imóvel'],
    ['PRAZO_MES','Prazo (meses)'],
    ['DATA_INICIO','Data de Início'],
    ['DATA_TERMINO','Data de Término'],
    ['VALOR_ALUGUEL','Valor do Aluguel'],
    ['VALOR_ALUGUEL_EXTENSO','Valor por extenso'],
    ['DIA_PAGAMENTO','Dia do pagamento'],
    ['TIPO_GARANTIA','Tipo de Garantia'],
    ['GARANTIA_DETALHE','Detalhes da garantia'],
    ['PERCENTUAL_MULTA','Percentual de multa'],
    ['FORO','Foro']
  ],

  // Campos para contrato de prestação de serviços
  prestacao: [
    ['CONTRATANTE_NOME','Nome do Contratante'],
    ['CONTRATANTE_CPFCNPJ','CPF/CNPJ do Contratante'],
    ['CONTRATANTE_ENDERECO','Endereço do Contratante'],
    ['CONTRATADO_NOME','Nome do Contratado'],
    ['CONTRATADO_CPFCNPJ','CPF/CNPJ do Contratado'],
    ['CONTRATADO_ENDERECO','Endereço do Contratado'],
    ['DESCRICAO_SERVICO','Descrição do Serviço'],
    ['DATA_INICIO','Data de Início'],
    ['DATA_TERMINO','Data de Término'],
    ['VALOR_SERVICO','Valor do Serviço'],
    ['CONDICOES_PAGAMENTO','Condições de Pagamento'],
    ['DIAS_AVISO','Dias de aviso prévio'],
    ['FORO','Foro']
  ],

  // Campos genéricos para modelos do Canva
  modelo1: [
    ['PARTE1_NOME','Nome da Parte 1'],
    ['PARTE1_CPFCNPJ','CPF/CNPJ da Parte 1'],
    ['PARTE2_NOME','Nome da Parte 2'],
    ['PARTE2_CPFCNPJ','CPF/CNPJ da Parte 2'],
    ['OBJETO_CONTRATO','Objeto do Contrato'],
    ['PRAZO_CONTRATO','Prazo do Contrato'],
    ['VALOR_CONTRATO','Valor do Contrato'],
    ['FORO','Foro']
  ],

  modelo2: [
    ['PARTE1_NOME','Nome da Parte 1'],
    ['PARTE1_CPFCNPJ','CPF/CNPJ da Parte 1'],
    ['PARTE2_NOME','Nome da Parte 2'],
    ['PARTE2_CPFCNPJ','CPF/CNPJ da Parte 2'],
    ['OBJETO_CONTRATO','Objeto do Contrato'],
    ['PRAZO_CONTRATO','Prazo do Contrato'],
    ['VALOR_CONTRATO','Valor do Contrato'],
    ['FORO','Foro']
  ],

  modelo3: [
    ['PARTE1_NOME','Nome da Parte 1'],
    ['PARTE1_CPFCNPJ','CPF/CNPJ da Parte 1'],
    ['PARTE2_NOME','Nome da Parte 2'],
    ['PARTE2_CPFCNPJ','CPF/CNPJ da Parte 2'],
    ['OBJETO_CONTRATO','Objeto do Contrato'],
    ['PRAZO_CONTRATO','Prazo do Contrato'],
    ['VALOR_CONTRATO','Valor do Contrato'],
    ['FORO','Foro']
  ],

  modelo4: [
    ['PARTE1_NOME','Nome da Parte 1'],
    ['PARTE1_CPFCNPJ','CPF/CNPJ da Parte 1'],
    ['PARTE2_NOME','Nome da Parte 2'],
    ['PARTE2_CPFCNPJ','CPF/CNPJ da Parte 2'],
    ['OBJETO_CONTRATO','Objeto do Contrato'],
    ['PRAZO_CONTRATO','Prazo do Contrato'],
    ['VALOR_CONTRATO','Valor do Contrato'],
    ['FORO','Foro']
  ],

  modelo5: [
    ['PARTE1_NOME','Nome da Parte 1'],
    ['PARTE1_CPFCNPJ','CPF/CNPJ da Parte 1'],
    ['PARTE2_NOME','Nome da Parte 2'],
    ['PARTE2_CPFCNPJ','CPF/CNPJ da Parte 2'],
    ['OBJETO_CONTRATO','Objeto do Contrato'],
    ['PRAZO_CONTRATO','Prazo do Contrato'],
    ['VALOR_CONTRATO','Valor do Contrato'],
    ['FORO','Foro']
  ]
};

function renderFields(templateKey) {
  const container = document.getElementById('fieldsArea');
  container.innerHTML = '';
  (FIELDS[templateKey] || []).forEach(([key,label]) => {
    const div = document.createElement('div');
    div.innerHTML = `
      <label class="block text-sm">
        <span class="text-gray-700">${label}</span>
        <input data-key="${key}" class="mt-2 block w-full border rounded p-2"/>
      </label>
    `;
    container.appendChild(div);
  });
}

function collectValues(templateKey){
  const inputs = document.querySelectorAll('#fieldsArea [data-key]');
  const data = {};
  inputs.forEach(i => data[i.getAttribute('data-key')] = i.value || '________');
  return data;
}

function applyTemplate(templateText, data) {
  return templateText.replace(/{{(.*?)}}/g, (_, k) => data[k.trim()] || `________`);
}

function generate(){
  const key = document.getElementById('templateSelect').value;
  const tpl = TEMPLATES[key];
  const values = collectValues(key);
  const out = applyTemplate(tpl.text, values);
  document.getElementById('preview').textContent = out;
}

// small utilities
function copyToClipboard(){
  const text = document.getElementById('preview').innerText || '';
  navigator.clipboard.writeText(text).then(()=> alert('Texto copiado!')).catch(()=> alert('Falha ao copiar.'));
}

function downloadPDF(){
  // usa window.print como saída rápida (pode trocar por html2pdf se preferir)
  const content = document.getElementById('preview').innerText;
  const w = window.open('', '_blank');
  w.document.write('<pre style="font-family: serif; white-space: pre-wrap; font-size: 14px;">' + content + '</pre>');
  w.document.close();
  w.print();
}

// inicializa
document.getElementById('templateSelect').addEventListener('change', (e)=>{
  renderFields(e.target.value);
  document.getElementById('preview').textContent = '';
});
renderFields(document.getElementById('templateSelect').value);

// sidebar buttons (troca de abas)
document.querySelectorAll('.sidebar-btn').forEach(btn=>{
  btn.addEventListener('click', ()=> {
    const tab = btn.getAttribute('data-tab');
    // remove active class from all buttons
    document.querySelectorAll('.sidebar-btn').forEach(b=>b.classList.remove('bg-[#556B2F]'));
    btn.classList.add('bg-[#556B2F]');
    // hide all tabs
    document.querySelectorAll('.tab-content').forEach(t=>t.classList.add('hidden'));
    // show selected tab
    document.getElementById('tab-' + tab).classList.remove('hidden');
  })
});

// function to select model from modelos tab
function selectModel(modelKey) {
  // switch to gerar tab
  document.querySelectorAll('.sidebar-btn').forEach(b=>b.classList.remove('bg-[#556B2F]'));
  document.querySelector('[data-tab="gerar"]').classList.add('bg-[#556B2F]');
  document.querySelectorAll('.tab-content').forEach(t=>t.classList.add('hidden'));
  document.getElementById('tab-gerar').classList.remove('hidden');
  // set the template select
  document.getElementById('templateSelect').value = modelKey;
  // render fields
  renderFields(modelKey);
  document.getElementById('preview').textContent = '';
}

// share contract function
function shareContract() {
  const text = document.getElementById('preview').innerText || '';
  if (text.trim() === '') {
    alert('Gere um contrato primeiro!');
    return;
  }
  if (navigator.share) {
    navigator.share({
      title: 'Contrato Gerado',
      text: text,
    }).catch(console.error);
  } else {
    // fallback to copy
    navigator.clipboard.writeText(text).then(() => alert('Contrato copiado para compartilhamento!')).catch(() => alert('Falha ao copiar.'));
  }
}

// account creation
let isLoggedIn = false;

function toggleLogin() {
  isLoggedIn = !isLoggedIn;
  const loginBtn = document.getElementById('loginBtn');
  const userInfo = document.querySelector('.mt-6.text-sm.text-gray-300 p');
  if (isLoggedIn) {
    loginBtn.textContent = 'Logout';
    userInfo.innerHTML = 'Usuário: <strong>Ícaro</strong>';
  } else {
    loginBtn.textContent = 'Login';
    userInfo.innerHTML = 'Usuário: <strong>Não logado</strong>';
  }
}

document.getElementById('loginBtn').addEventListener('click', toggleLogin);

document.getElementById('createAccountForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('accountName').value;
  const email = document.getElementById('accountEmail').value;
  const password = document.getElementById('accountPassword').value;
  if (name && email && password) {
    alert('Conta criada com sucesso! Faça login.');
    // reset form
    this.reset();
  } else {
    alert('Preencha todos os campos.');
  }
});

// restrict generation if not logged in
function generate() {
  if (!isLoggedIn) {
    alert('Você precisa estar logado para gerar contratos.');
    return;
  }
  const key = document.getElementById('templateSelect').value;
  const tpl = TEMPLATES[key];
  const values = collectValues(key);
  const out = applyTemplate(tpl.text, values);
  document.getElementById('preview').textContent = out;
}
