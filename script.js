const nav = document.querySelector(".navigation");
const menuToggle = document.querySelector(".menu-toggle");
if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const opened = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(opened));
  });
}

const updateNetworkStatus = () => {
  const dot = document.getElementById("networkDot");
  const text = document.getElementById("networkStatus");
  if (!dot || !text) return;

  if (navigator.onLine) {
    dot.style.backgroundColor = "#10B981";
    text.textContent = "Modo Leve • Conectado";
  } else {
    dot.style.backgroundColor = "#F97316";
    text.textContent = "Offline • Operando em Memória Local";
  }
};
window.addEventListener("online", updateNetworkStatus);
window.addEventListener("offline", updateNetworkStatus);
updateNetworkStatus();

const safeButton = document.getElementById("safeButton");
if (safeButton) {
  safeButton.addEventListener("click", () => {
    const feedback = document.getElementById("statusFeedback");
    const hora = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    localStorage.setItem("sos_ventos_status", `Seguro às ${hora}`);
    feedback.textContent = `Status confirmado às ${hora}: Você registrou que está seguro.`;
    feedback.classList.add("visible");
  });
}

const helpButton = document.getElementById("helpButton");
if (helpButton) {
  helpButton.addEventListener("click", () => {
    window.location.href = "contatos.html";
  });
}

const dadosLocalidadesRS = {
  "Santa Cruz do Sul": {
    bairros: {
      "Centro": [
        "Rua Marechal Floriano, ", "Rua Tenente Coronel Brito, ", "Rua Borges de Medeiros, ",
        "Rua Júlio de Castilhos, ", "Rua Ramiro Barcelos, ", "Rua 28 de Setembro, ",
        "Rua Sete de Setembro, ", "Rua Ernesto Alves, ", "Rua Thomaz Flores, ",
        "Rua Galvão Costa, ", "Rua Tiradentes, ", "Rua Fernando Abott, "
      ],
      "Avenida": [
        "Avenida Paul Harris, ", "Rua Venâncio Aires, ", "Rua São José, ",
        "Rua Gaspar Silveira Martins, ", "Rua Capitão Fernando Tatsch, "
      ],
      "Higienópolis": [
        "Avenida Independência, ", "Rua Coronel Oscar Rafael Jost, ", "Rua Carlos Trein Filho, ",
        "Rua Dona Carlota, ", "Rua Barão do Arroio Grande, ", "Rua Felipe Jacobus Filho, "
      ],
      "Universitário": [
        "Avenida Independência, ", "Rua Gaspar Bartholomay, ", "Rua Professor Leo Winterle, ",
        "Rua da Pedreira, ", "Rua Guilherme Lamberts, "
      ],
      "Arroio Grande": [
        "Avenida Deputado Euclydes Kliemann, ", "Rua Arthur Germano Fett, ",
        "Rua Vereador Benno João Kist, ", "Rua Frederico Guilhermo Schmitt, "
      ],
      "Goiabal": [
        "Rua São José, ", "Rua Irmão Emílio, ", "Rua Conselheiro Gaspar Silveira Martins, "
      ],
      "Senai": [
        "Rua Venâncio Aires, ", "Rua Professor Fritz, ", "Rua Assis Brasil, "
      ],
      "Santo Inácio": [
        "Rua Venâncio Aires, ", "Rua Carlos Swarowsky, ", "Rua Dona Carlota, "
      ],
      "Várzea": [
        "Rua Ernesto Alves, ", "Rua Marechal Deodoro, ", "Rua Assis Brasil, "
      ]
    }
  },
  "Lajeado": {
    bairros: {
      "Centro": [
        "Rua Júlio de Castilhos, ", "Rua Bento Gonçalves, ", "Rua Borges de Medeiros, ",
        "Rua João Batista de Mello, ", "Rua Pinheiro Machado, ", "Avenida Benjamin Constant, "
      ],
      "Americano": [
        "Avenida Senador Alberto Pasqualini, ", "Rua Carlos Spohr Filho, ",
        "Rua Tiradentes, ", "Rua Santos Filho, "
      ],
      "São Cristóvão": [
        "Avenida Piraí, ", "Rua Duque de Caxias, ", "Rua Pedro Petry, ", "Rua Coelho Neto, "
      ],
      "Moinhos": [
        "Rua Fábio Brito de Azambuja, ", "Rua Arnoldo Uhry, ", "Rua Pedro Theobaldo Breitenbach, "
      ],
      "Hidráulica": [
        "Rua Osvaldo Aranha, ", "Rua Marechal Deodoro, ", "Rua Coronel Brito, "
      ]
    }
  },
  "Venâncio Aires": {
    bairros: {
      "Centro": [
        "Rua Osvaldo Aranha, ", "Rua Tiradentes, ", "Rua Júlio de Castilhos, ",
        "Rua Voluntários da Pátria, ", "Rua Sete de Setembro, ", "Rua Jacob Becker, "
      ],
      "Gressler": [
        "Rua Reynaldo Schmaedecke, ", "Rua Barão do Triunfo, ", "Rua Félix da Cunha, "
      ],
      "Bela Vista": [
        "Avenida Ruperti Filho, ", "Rua 15 de Novembro, ", "Rua Conde D'Eu, "
      ],
      "Cruzeiro": [
        "Rua Armando Ruschel, ", "Rua Silveira Martins, ", "Rua Emílio Selbach, "
      ]
    }
  },
  "Estrela": {
    bairros: {
      "Centro": [
        "Rua Coronel Flores, ", "Rua Arnaldo José Diel, ", "Rua Geraldo Pereira, ",
        "Rua Pinheiro Machado, ", "Rua Júlio de Castilhos, ", "Rua Venâncio Aires, "
      ],
      "Oriental": [
        "Avenida Rio Branco, ", "Rua 13 de Maio, ", "Rua Bruno Schwertner, "
      ],
      "Boa União": [
        "Rua Ernesto Alves, ", "Rua Aloysio Schwertner, ", "Rua João Luderitz, "
      ]
    }
  },
  "Encantado": {
    bairros: {
      "Centro": [
        "Rua Padre Anchieta, ", "Rua Júlio de Castilhos, ", "Rua Duque de Caxias, ",
        "Rua Monsenhor Scalabrini, ", "Rua Tiradentes, "
      ],
      "Navegantes": [
        "Avenida João Lucca, ", "Rua General Osório, ", "Rua Sete de Setembro, "
      ]
    }
  },
  "Roca Sales": {
    bairros: {
      "Centro": [
        "Avenida General Daltro Filho, ", "Rua Eliseu Orlandini, ", "Rua Marechal Floriano, "
      ],
      "21 de Abril": [
        "Rua 21 de Abril, ", "Rua Duque de Caxias, "
      ]
    }
  },
  "Muçum": {
    bairros: {
      "Centro": [
        "Avenida Borges de Medeiros, ", "Rua Barão do Rio Branco, ",
        "Rua General Osório, ", "Rua Pinheiro Machado, "
      ]
    }
  },
  "Porto Alegre": {
    bairros: {
      "Centro Histórico": [
        "Rua dos Andradas, ", "Avenida Borges de Medeiros, ", "Rua Duque de Caxias, ", "Avenida Salgado Filho, "
      ],
      "Moinhos de Vento": [
        "Rua Padre Chagas, ", "Rua 24 de Outubro, ", "Avenida Goethe, "
      ],
      "Cidade Baixa": [
        "Rua Lima e Silva, ", "Rua da República, ", "Rua José do Patrocínio, "
      ],
      "Sarandi": [
        "Avenida Assis Brasil, ", "Avenida Sertório, ", "Avenida Baltazar de Oliveira Garcia, "
      ]
    }
  },
  "Canoas": {
    bairros: {
      "Centro": [
        "Avenida Guilherme Schell, ", "Avenida Getúlio Vargas, ", "Rua Tiradentes, "
      ],
      "Mathias Velho": [
        "Avenida Rio Grande do Sul, ", "Rua Florianópolis, ", "Rua São Sepé, "
      ],
      "Niterói": [
        "Rua Venâncio Aires, ", "Rua Lajeado, ", "Rua Júlio de Castilhos, "
      ]
    }
  },
  "Caxias do Sul": {
    bairros: {
      "Centro": [
        "Avenida Júlio de Castilhos, ", "Rua Sinimbu, ", "Rua Pinheiro Machado, ", "Rua Bento Gonçalves, "
      ],
      "São Pelegrino": [
        "Avenida Rio Branco, ", "Rua Feijó Júnior, ", "Rua Coronel Flores, "
      ]
    }
  },
  "Santa Maria": {
    bairros: {
      "Centro": [
        "Avenida Rio Branco, ", "Avenida Presidente Vargas, ", "Rua do Acampamento, ", "Rua Venâncio Aires, "
      ],
      "Camobi": [
        "Faixa Velha de Camobi, ", "Avenida Prefeito Evandro Behr, ", "Rua Roraima, "
      ]
    }
  },
  "Pelotas": {
    bairros: {
      "Centro": [
        "Avenida Bento Gonçalves, ", "Rua General Osório, ", "Rua Quinze de Novembro, "
      ],
      "Areal": [
        "Avenida Domingos de Almeida, ", "Avenida Fernando Osório, "
      ]
    }
  },
  "Passo Fundo": {
    bairros: {
      "Centro": [
        "Avenida Brasil Oeste, ", "Avenida Brasil Leste, ", "Rua Morom, ", "Rua Bento Gonçalves, "
      ],
      "Boqueirão": [
        "Avenida Sete de Setembro, ", "Rua General Canabarro, "
      ]
    }
  }
};

const listaGeralCidadesRS = [
  "Aceguá", "Água Santa", "Agudo", "Ajuricaba", "Alecrim", "Alegrete", "Alegria", "Almirante Tamandaré do Sul",
  "Alpestre", "Alto Alegre", "Alto Feliz", "Alvorada", "Amaral Ferrador", "Ametista do Sul", "André da Rocha",
  "Anta Gorda", "Antônio Prado", "Arambaré", "Araricá", "Aratiba", "Arroio do Meio", "Arroio do Padre",
  "Arroio do Sal", "Arroio do Tigre", "Arroio dos Ratos", "Arroio Grande", "Arvorezinha", "Augusto Pestana",
  "Áurea", "Bagé", "Balneário Pinhal", "Barra do Guarita", "Barra do Quaraí", "Barra do Ribeiro", "Barra Funda",
  "Barração", "Barros Cassal", "Bento Gonçalves", "Boa Vista das Missões", "Boa Vista do Buricá", "Boa Vista do Cadeado",
  "Boa Vista do Sul", "Bom Jesus", "Bom Princípio", "Bom Progresso", "Bom Retiro do Sul", "Boqueirão do Leão",
  "Bossoroca", "Bozano", "Braga", "Brochier", "Cacique Doble", "Caibaté", "Caiçara", "Camaquã", "Camargo",
  "Cambará do Sul", "Campestre da Serra", "Campina das Missões", "Campinas do Sul", "Campo Bom", "Campo Novo",
  "Campos Borges", "Candelária", "Cândido Godói", "Candiota", "Canela", "Canguçu", "Canoas", "Canudos do Vale",
  "Capão Bonito do Sul", "Capão da Canoa", "Capão do Cipó", "Capão do Leão", "Capela de Santana", "Capitão",
  "Capivari do Sul", "Caraá", "Carazinho", "Catuípe", "Caxias do Sul", "Centenário", "Cerrito", "Cerro Branco",
  "Cerro Grande", "Cerro Grande do Sul", "Cerro Largo", "Chapada", "Charqueadas", "Charrua", "Chiapetta",
  "Chuí", "Chuvisca", "Cidreira", "Ciríaco", "Colinas", "Colorado", "Condor", "Constantina", "Coqueiro Baixo",
  "Coqueiros do Sul", "Coronel Barros", "Coronel Bicaco", "Coronel Pilar", "Cotiporã", "Coxilha", "Crissiumal",
  "Cristal", "Cristal do Sul", "Cruz Alta", "Cruzaltense", "Cruzeiro do Sul", "David Canabarro", "Derrubadas",
  "Dezesseis de Novembro", "Dilermando de Aguiar", "Dois Irmãos", "Dois Irmãos das Missões", "Dois Lajeados",
  "Dom Feliciano", "Dom Pedrito", "Dom Pedro de Alcântara", "Doutor Maurício Cardoso", "Doutor Ricardo",
  "Eldorado do Sul", "Encantado", "Encruzilhada do Sul", "Engenho Velho", "Entre Rios do Sul", "Entre-Ijuís",
  "Erebango", "Erechim", "Erval Grande", "Erval Seco", "Esmeralda", "Esperança do Sul", "Espumoso", "Estação",
  "Estância Velha", "Esteio", "Estrela", "Estrela Velha", "Eugênio de Castro", "Fagundes Varela", "Farroupilha",
  "Faxinal do Soturno", "Faxinalzinho", "Fazenda Vilanova", "Feliz", "Flores da Cunha", "Floriano Peixoto",
  "Fontoura Xavier", "Formigueiro", "Forquetinha", "Fortaleza dos Valos", "Frederico Westphalen", "Garibaldi",
  "Garruchos", "Gaurama", "General Câmara", "Gentil", "Getúlio Vargas", "Giruá", "Glorinha", "Gramado",
  "Gramado dos Loureiros", "Gramado Xavier", "Gravataí", "Guabiju", "Guaíba", "Guaporé", "Harmonia", "Herval",
  "Herveiras", "Horizontina", "Hulha Negra", "Humaitá", "Ibarama", "Ibiaçá", "Ibiraiaras", "Ibirapuitã",
  "Ibirubá", "Igrejinha", "Ijuí", "Independência", "Inhacorá", "Ipê", "Itacurubi", "Itapuca", "Itaqui",
  "Itatiba do Sul", "Ivorá", "Ivoti", "Jaboticaba", "Jacuizinho", "Jacutinga", "Jaguari", "Jari", "Jóia",
  "Júlio de Castilhos", "Lagoa Bonita do Sul", "Lagoa Vermelha", "Lagoão", "Lajeado", "Lajeado do Bugre",
  "Lavras do Sul", "Liberato Salzano", "Lindolfo Collor", "Linha Nova", "Maçambará", "Machadinho", "Mampituba",
  "Manoel Viana", "Maquiné", "Maratá", "Marau", "Marcelino Ramos", "Mariana Pimentel", "Mariano Moro",
  "Marques de Souza", "Mata", "Mato Castelhano", "Mato Leitão", "Mato Queimado", "Maximiliano de Almeida",
  "Minas do Leão", "Miraguaí", "Montauri", "Monte Alegre dos Campos", "Monte Belo do Sul", "Montenegro",
  "Mormaço", "Morrinhos do Sul", "Morro Redondo", "Morro Reuter", "Mostardas", "Muçum", "Muitos Capões",
  "Muliterno", "Não-Me-Toque", "Nicolau Vergueiro", "Nonoai", "Nova Alvorada", "Nova Araçá", "Nova Bassano",
  "Nova Boa Vista", "Nova Bréscia", "Nova Candelária", "Nova Esperança do Sul", "Nova Hartz", "Nova Pádua",
  "Nova Palma", "Nova Petrópolis", "Nova Prata", "Nova Ramada", "Nova Roma do Sul", "Nova Santa Rita",
  "Novo Barreiro", "Novo Hamburgo", "Novo Machado", "Novo Tiradentes", "Novo Xingu", "Osório", "Paim Filho",
  "Palmares do Sul", "Palmeira das Missões", "Palmitinho", "Panambi", "Pantano Grande", "Paraí", "Paraíso do Sul",
  "Pareci Novo", "Parobé", "Passa Sete", "Passo do Sobrado", "Passo Fundo", "Paulo Bento", "Paverama",
  "Pedras Altas", "Pedro Osório", "Pejuçara", "Pelotas", "Picada Café", "Pinhal", "Pinhal da Serra",
  "Pinhalzinho", "Pinheiro Machado", "Pinto Bandeira", "Pirapó", "Piratini", "Planalto", "Poço das Antas",
  "Pontão", "Ponte Preta", "Portão", "Porto Alegre", "Porto Lucena", "Porto Mauá", "Porto Vera Cruz",
  "Porto Xavier", "Pouso Novo", "Presidente Lucena", "Progresso", "Protásio Alves", "Putinga", "Quaraí",
  "Quevedos", "Quinze de Novembro", "Redentora", "Relvado", "Restinga Sêca", "Rio dos Índios", "Rio Grande",
  "Rio Pardo", "Roca Sales", "Rodeio Bonito", "Rolador", "Rolante", "Ronda Alta", "Rondinha", "Roque Gonzales",
  "Rosário do Sul", "Sagrada Família", "Saldanha Marinho", "Salto do Jacuí", "Salvador das Missões",
  "Salvador do Sul", "Sananduva", "Santa Bárbara do Sul", "Santa Cecília do Sul", "Santa Clara do Sul",
  "Santa Cruz do Sul", "Santa Margarida do Sul", "Santa Maria", "Santa Maria do Herval", "Santa Rosa",
  "Santa Tereza", "Santa Vitória do Palmar", "Santana da Boa Vista", "Santana do Livramento", "Santiago",
  "Santo Ângelo", "Santo Antônio da Patrulha", "Santo Antônio das Missões", "Santo Antônio do Palma",
  "Santo Antônio do Planalto", "Santo Augusto", "Santo Cristo", "Santo Expedito do Sul", "São Borja",
  "São Domingos do Sul", "São Francisco de Assis", "São Francisco de Paula", "São Gabriel", "São Jerônimo",
  "São João da Urtiga", "São João do Polêsine", "São Jorge", "São José das Missões", "São José do Herval",
  "São José do Hortêncio", "São José do Inhacorá", "São José do Norte", "São José do Ouro", "São José do Sul",
  "São José dos Ausentes", "São Leopoldo", "São Lourenço do Sul", "São Luiz Gonzaga", "São Marcos",
  "São Martinho", "São Martinho da Serra", "São Miguel das Missões", "São Nicolau", "São Paulo das Missões",
  "São Pedro da Serra", "São Pedro das Missões", "São Pedro do Butiá", "São Pedro do Sul", "São Sebastião do Caí",
  "São Sepé", "São Valentim", "São Valentim do Sul", "São Valério do Sul", "São Vendelino", "São Vicente do Sul",
  "Sapucaia do Sul", "Sarandi", "Seberi", "Sede Nova", "Segredo", "Selbach", "Senador Salgado Filho",
  "Sentinela do Sul", "Serafina Corrêa", "Sério", "Sertão", "Sertão Santana", "Sete de Setembro",
  "Severiano de Almeida", "Silveira Martins", "Sinimbu", "Sobradinho", "Soledade", "Tabaí", "Tapejara",
  "Tapera", "Tapes", "Taquara", "Taquari", "Taquaruçu do Sul", "Tavares", "Tenente Portela", "Terra de Areia",
  "Teutônia", "Tio Hugo", "Tiradentes do Sul", "Torres", "Tramandaí", "Travesseiro", "Três Arroios",
  "Três Cachoeiras", "Três Coroas", "Três de Maio", "Três Forquilhas", "Três Passos", "Trindade do Sul",
  "Triunfo", "Tucunduva", "Tunas", "Tupanci do Sul", "Tupanciretã", "Tupandi", "Tuparendi", "Turuçu",
  "Ubiretama", "União da Serra", "Unistalda", "Uruguaiana", "Vacaria", "Vale do Sol", "Vale Real",
  "Vale Verde", "Vanini", "Venâncio Aires", "Vera Cruz", "Veranópolis", "Vespasiano Corrêa", "Viadutos",
  "Viamão", "Vicente Dutra", "Victor Graeff", "Vila Flores", "Vila Lângaro", "Vila Maria", "Vila Nova do Sul",
  "Vista Alegre", "Vista Alegre do Prata", "Vista Gaúcha", "Vitória das Missões", "Westfália", "Xangri-lá"
];

const inputCidade = document.getElementById("cidade");
const inputBairro = document.getElementById("bairro");
const inputEndereco = document.getElementById("endereco");
const datalistCidades = document.getElementById("cidades-list");
const datalistBairros = document.getElementById("bairros-list");
const datalistRuas = document.getElementById("ruas-list");

if (inputCidade && inputBairro && inputEndereco && datalistCidades && datalistBairros && datalistRuas) {
  listaGeralCidadesRS.sort().forEach(cidade => {
    const option = document.createElement("option");
    option.value = cidade;
    datalistCidades.appendChild(option);
  });

  const atualizarBairros = () => {
    const cidadeDigitada = inputCidade.value.trim();
    datalistBairros.innerHTML = "";
    datalistRuas.innerHTML = "";

    const chaveCidade = Object.keys(dadosLocalidadesRS).find(
      c => c.toLowerCase() === cidadeDigitada.toLowerCase()
    );

    const listaBairros = chaveCidade
      ? Object.keys(dadosLocalidadesRS[chaveCidade].bairros)
      : ["Centro", "Industrial", "Navegantes", "São José", "Bairro Operário"];

    listaBairros.sort().forEach(bairro => {
      const option = document.createElement("option");
      option.value = bairro;
      datalistBairros.appendChild(option);
    });
  };

  const atualizarRuas = () => {
    const cidadeDigitada = inputCidade.value.trim();
    const bairroDigitado = inputBairro.value.trim();
    datalistRuas.innerHTML = "";

    const chaveCidade = Object.keys(dadosLocalidadesRS).find(
      c => c.toLowerCase() === cidadeDigitada.toLowerCase()
    );

    if (chaveCidade) {
      const bairrosObj = dadosLocalidadesRS[chaveCidade].bairros;
      const chaveBairro = Object.keys(bairrosObj).find(
        b => b.toLowerCase() === bairroDigitado.toLowerCase()
      );

      if (chaveBairro) {
        bairrosObj[chaveBairro].sort().forEach(rua => {
          const option = document.createElement("option");
          option.value = rua;
          datalistRuas.appendChild(option);
        });
      }
    }
  };

  inputCidade.addEventListener("input", () => {
    inputBairro.value = "";
    inputEndereco.value = "";
    atualizarBairros();
  });
  inputCidade.addEventListener("change", atualizarBairros);

  inputBairro.addEventListener("input", () => {
    inputEndereco.value = "";
    atualizarRuas();
  });
  inputBairro.addEventListener("change", atualizarRuas);
}

const damageForm = document.getElementById("damageForm");
if (damageForm) {
  damageForm.addEventListener("submit", event => {
    event.preventDefault();
    const cidade = document.getElementById("cidade").value;
    const bairro = document.getElementById("bairro").value;
    const endereco = document.getElementById("endereco").value;

    const registro = {
      data: new Date().toLocaleString("pt-BR"),
      cidade,
      bairro,
      endereco
    };
    localStorage.setItem("sos_ventos_ultimo_relato", JSON.stringify(registro));

    document.getElementById("formFeedback").textContent =
      `Registro salvo com sucesso para ${endereco ? endereco + " - " : ""}${bairro} (${cidade}).`;
  });
}

const downloadButton = document.getElementById("downloadGuide");
if (downloadButton) {
  downloadButton.addEventListener("click", () => {
    const guide = `SOS VENTOS — GUIA DE SOBREVIVÊNCIA PÓS-TORNADO
==================================================

1. ANTES DA TEMPESTADE / TORNADO
- Procure um local seguro: cômodo interno sem janelas, corredor central ou o ponto mais baixo da construção.
- Afaste-se de janelas, portas de vidro e paredes externas.
- Mantenha acessível um kit básico com lanterna, água potável, documentos pessoais e medicamentos contínuos.

2. DURANTE A OCORRÊNCIA
- Proteja a cabeça e o pescoço com os braços ou utilize colchões e almofadas contra escombros.
- Não permaneça dentro de veículos estacionados perto de árvores ou postes.

3. APÓS A TEMPESTADE (CUIDADOS PÓS-TORNADO)
- REDE ELÉTRICA: Nunca toque ou se aproxime de cabos caídos ou poças d'água próximas a postes danificados.
- ESTRUTURAS E GÁS: Não entre em imóveis com rachaduras graves ou cheiro de gás. Use a lanterna do celular em vez de velas.
- ABRIGOS OFICIAIS: Procure ginásios e escolas indicados pela Defesa Civil.
- ENERGIA: Reduza o brilho da tela do celular para economizar bateria.

TELEFONES DE EMERGÊNCIA (DISQUE DIRETO):
Defesa Civil: 199 | Bombeiros: 193 | SAMU: 192 | Brigada Militar: 190
`;
    const url = URL.createObjectURL(new Blob([guide], { type: "text/plain;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "guia-sobrevivencia-sos-ventos.txt";
    a.click();
    URL.revokeObjectURL(url);
  });
}
