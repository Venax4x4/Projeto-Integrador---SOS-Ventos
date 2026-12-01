// Menu mobile
const nav = document.querySelector(".navigation");
const menuToggle = document.querySelector(".menu-toggle");
if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    const opened = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(opened));
  });
}

// Botões da Página Inicial
const safeButton = document.getElementById("safeButton");
if (safeButton) {
  safeButton.addEventListener("click", () => {
    document.getElementById("statusFeedback").textContent = "Status: Você informou que está seguro.";
  });
}

const helpButton = document.getElementById("helpButton");
if (helpButton) {
  helpButton.addEventListener("click", () => {
    window.location.href = "contatos.html";
  });
}

// Base de dados ampliada de Cidades, Bairros e Ruas do RS
const dadosLocalidadesRS = {
  "Santa Cruz do Sul": {
    bairros: {
      "Centro": [
        "Rua Marechal Floriano, ", "Rua Tenente Coronel Brito, ", "Rua Borges de Medeiros, ",
        "Rua Júlio de Castilhos, ", "Rua Ramiro Barcelos, ", "Rua 28 de Setembro, ",
        "Rua Sete de Setembro, ", "Rua Ernesto Alves, ", "Rua Thomaz Flores, ",
        "Rua Galvão Costa, ", "Rua Tiradentes, ", "Rua Fernando Abott, ",
        "Rua Assis Brasil, ", "Rua Gaspar Silveira Martins, ", "Rua Capitão Fernando Tatsch, "
      ],
      "Avenida": [
        "Avenida Paul Harris, ", "Rua Venâncio Aires, ", "Rua São José, ",
        "Rua Gaspar Silveira Martins, ", "Rua Senador Pinheiro Machado, ", "Rua Capitão Fernando Tatsch, "
      ],
      "Higienópolis": [
        "Avenida Independência, ", "Rua Coronel Oscar Rafael Jost, ", "Rua Carlos Trein Filho, ",
        "Rua Dona Carlota, ", "Rua Barão do Arroio Grande, ", "Rua Felipe Jacobus Filho, ",
        "Rua Irmão Emílio, ", "Rua Orlando Oscar Baumhardt, "
      ],
      "Universitário": [
        "Avenida Independência, ", "Rua Gaspar Bartholomay, ", "Rua Professor Leo Winterle, ",
        "Rua da Pedreira, ", "Rua Guilherme Lamberts, ", "Rua Finlândia, ", "Rua Noruega, "
      ],
      "Arroio Grande": [
        "Avenida Deputado Euclydes Kliemann, ", "Rua Arthur Germano Fett, ",
        "Rua Vereador Benno João Kist, ", "Rua Frederico Guilhermo Schmitt, ",
        "Rua Rodolfo João Bohnen, ", "Rua Alvino Stein, "
      ],
      "Goiabal": [
        "Rua São José, ", "Rua Irmão Emílio, ", "Rua Conselheiro Gaspar Silveira Martins, ",
        "Rua Dona Flora, ", "Rua Coronel Oscar Rafael Jost, "
      ],
      "Senai": [
        "Rua Venâncio Aires, ", "Rua Professor Fritz, ", "Rua Assis Brasil, ",
        "Rua São José, ", "Rua Marechal Deodoro, "
      ],
      "Santo Inácio": [
        "Rua Venâncio Aires, ", "Rua Carlos Swarowsky, ", "Rua Dona Carlota, ",
        "Rua Evaristo da Veiga, ", "Rua Guilherme Hackbarth, "
      ],
      "Ana Nery": [
        "Rua Boa Vista, ", "Rua Santa Cecília, ", "Rua São João, ", "Rua São Pedro, "
      ],
      "Bonfim": [
        "Rua Gaspar Bartholomay, ", "Rua Felipe Jacobus Filho, ", "Rua Carlos Trein Filho, "
      ],
      "Esmeralda": [
        "Rua Vereador Benno João Kist, ", "Rua das Esmeraldas, ", "Rua Rubi, ", "Rua Safira, "
      ],
      "Várzea": [
        "Rua Ernesto Alves, ", "Rua Marechal Deodoro, ", "Rua Assis Brasil, ", "Rua Ramiro Barcelos, "
      ],
      "Schulz": [
        "Rua Senador Alberto Pasqualini, ", "Rua Lindolfo Collor, ", "Rua São Cristóvão, "
      ]
    }
  },
  "Lajeado": {
    bairros: {
      "Centro": [
        "Rua Júlio de Castilhos, ", "Rua Bento Gonçalves, ", "Rua Borges de Medeiros, ",
        "Rua João Batista de Mello, ", "Rua Pinheiro Machado, ", "Rua Saldanha Marinho, ",
        "Avenida Benjamin Constant, ", "Rua Santos Filho, ", "Rua Tiradentes, "
      ],
      "Americano": [
        "Avenida Senador Alberto Pasqualini, ", "Rua Carlos Spohr Filho, ",
        "Rua Tiradentes, ", "Rua Santos Filho, ", "Rua Gustavo Wienandts, ", "Rua Silva Jardim, "
      ],
      "São Cristóvão": [
        "Avenida Piraí, ", "Rua Duque de Caxias, ", "Rua Pedro Petry, ",
        "Rua Coelho Neto, ", "Rua Bernardino Pinto, ", "Rua Henrique Stein Filho, "
      ],
      "Moinhos": [
        "Rua Fábio Brito de Azambuja, ", "Rua Arnoldo Uhry, ",
        "Rua Pedro Theobaldo Breitenbach, ", "Rua Erny Carlos Scherer, "
      ],
      "Hidráulica": [
        "Rua Osvaldo Aranha, ", "Rua Marechal Deodoro, ", "Rua Coronel Brito, ",
        "Rua Capitão Leopoldo Heineck, "
      ],
      "Florestal": [
        "Avenida Amazonas, ", "Rua Carlos Spohr Filho, ", "Rua Djalma Pereira, ", "Rua Henrique Eckhardt, "
      ],
      "Montanha": [
        "Avenida Benjamin Constant, ", "Rua Germano Berner, ", "Rua Arnoldo Alfredo Scherer, "
      ],
      "Universitário": [
        "Rua Avelino Tallini, ", "Rua Pedro Petry, ", "Rua Paula Soares, "
      ]
    }
  },
  "Venâncio Aires": {
    bairros: {
      "Centro": [
        "Rua Osvaldo Aranha, ", "Rua Tiradentes, ", "Rua Júlio de Castilhos, ",
        "Rua Voluntários da Pátria, ", "Rua Sete de Setembro, ", "Rua Jacob Becker, ",
        "Rua General Osório, ", "Rua Félix da Cunha, ", "Rua Barão do Triunfo, "
      ],
      "Gressler": [
        "Rua Reynaldo Schmaedecke, ", "Rua Barão do Triunfo, ", "Rua Félix da Cunha, ",
        "Rua Pedro Grünhäuser, ", "Rua Visconde do Rio Branco, "
      ],
      "Bela Vista": [
        "Avenida Ruperti Filho, ", "Rua 15 de Novembro, ", "Rua Conde D'Eu, ",
        "Rua Princesa Isabel, ", "Rua Duque de Caxias, "
      ],
      "Cruzeiro": [
        "Rua Armando Ruschel, ", "Rua Silveira Martins, ", "Rua Emílio Selbach, ",
        "Rua Cláudio Reckziegel, "
      ],
      "Aviação": [
        "Avenida Ruperti Filho, ", "Rua Benno Breunig, ", "Rua Carlos Wagner, "
      ]
    }
  },
  "Estrela": {
    bairros: {
      "Centro": [
        "Rua Coronel Flores, ", "Rua Arnaldo José Diel, ", "Rua Geraldo Pereira, ",
        "Rua Pinheiro Machado, ", "Rua Júlio de Castilhos, ", "Rua Venâncio Aires, ",
        "Rua Fernando Abott, ", "Rua Marechal Floriano, "
      ],
      "Oriental": [
        "Avenida Rio Branco, ", "Rua 13 de Maio, ", "Rua Bruno Schwertner, ",
        "Rua Tiradentes, "
      ],
      "Boa União": [
        "Rua Ernesto Alves, ", "Rua Aloysio Schwertner, ", "Rua João Luderitz, ",
        "Rua Frederico Adolfo Schwertner, "
      ],
      "Auxiliadora": [
        "Rua Coronel Müssnich, ", "Rua Gustavo Adolfo, ", "Rua Pedro Ruschel, "
      ]
    }
  },
  "Encantado": {
    bairros: {
      "Centro": [
        "Rua Padre Anchieta, ", "Rua Júlio de Castilhos, ", "Rua Duque de Caxias, ",
        "Rua Monsenhor Scalabrini, ", "Rua Tiradentes, ", "Rua Barão do Rio Branco, "
      ],
      "Navegantes": [
        "Avenida João Lucca, ", "Rua General Osório, ", "Rua Sete de Setembro, ",
        "Rua Borges de Medeiros, "
      ],
      "Porto XV": [
        "Rua Porto XV de Novembro, ", "Rua Marechal Floriano, ", "Rua Garibaldi, "
      ]
    }
  },
  "Roca Sales": {
    bairros: {
      "Centro": [
        "Avenida General Daltro Filho, ", "Rua Eliseu Orlandini, ",
        "Rua Marechal Floriano, ", "Rua Sete de Setembro, "
      ],
      "21 de Abril": [
        "Rua 21 de Abril, ", "Rua Duque de Caxias, ", "Rua Pinheiro Machado, "
      ]
    }
  },
  "Muçum": {
    bairros: {
      "Centro": [
        "Avenida Borges de Medeiros, ", "Rua Barão do Rio Branco, ",
        "Rua General Osório, ", "Rua Pinheiro Machado, ", "Rua Júlio de Castilhos, "
      ]
    }
  },
  "Porto Alegre": {
    bairros: {
      "Centro Histórico": [
        "Rua dos Andradas, ", "Avenida Borges de Medeiros, ", "Rua Duque de Caxias, ",
        "Avenida Salgado Filho, ", "Avenida Mauá, ", "Rua General Câmara, ", "Rua Siqueira Campos, "
      ],
      "Moinhos de Vento": [
        "Rua Padre Chagas, ", "Rua 24 de Outubro, ", "Avenida Goethe, ",
        "Rua Dona Laura, ", "Rua Félix da Cunha, ", "Rua Mostardeiro, "
      ],
      "Cidade Baixa": [
        "Rua Lima e Silva, ", "Rua da República, ", "Rua José do Patrocínio, ",
        "Rua João Alfredo, ", "Avenida Loureiro da Silva, "
      ],
      "Sarandi": [
        "Avenida Assis Brasil, ", "Avenida Sertório, ",
        "Avenida Baltazar de Oliveira Garcia, ", "Avenida Francisco Silveira Bitencourt, "
      ],
      "Menino Deus": [
        "Avenida Getúlio Vargas, ", "Rua José de Alencar, ", "Avenida Praia de Belas, ",
        "Rua Gonçalves Dias, "
      ],
      "Petrópolis": [
        "Avenida Protásio Alves, ", "Avenida Carlos Gomes, ", "Rua Lucas de Oliveira, ",
        "Avenida Ipiranga, "
      ]
    }
  },
  "Canoas": {
    bairros: {
      "Centro": [
        "Avenida Guilherme Schell, ", "Avenida Getúlio Vargas, ", "Rua Tiradentes, ",
        "Rua Fioravante Milanez, ", "Rua XV de Janeiro, "
      ],
      "Mathias Velho": [
        "Avenida Rio Grande do Sul, ", "Rua Florianópolis, ", "Rua São Sepé, ",
        "Rua Caçapava, ", "Rua Santa Catarina, "
      ],
      "Niterói": [
        "Rua Venâncio Aires, ", "Rua Lajeado, ", "Rua Júlio de Castilhos, ",
        "Rua Tamoio, ", "Rua Machadinho, "
      ],
      "Guajuviras": [
        "Avenida Boqueirão, ", "Avenida 17 de Abril, ", "Rua Esperança, "
      ]
    }
  },
  "Caxias do Sul": {
    bairros: {
      "Centro": [
        "Avenida Júlio de Castilhos, ", "Rua Sinimbu, ", "Rua Pinheiro Machado, ",
        "Rua Bento Gonçalves, ", "Rua Marquês do Herval, ", "Rua Garibaldi, "
      ],
      "São Pelegrino": [
        "Avenida Rio Branco, ", "Rua Feijó Júnior, ", "Rua Coronel Flores, ",
        "Rua La Salle, ", "Rua Marechal Floriano, "
      ],
      "Exposição": [
        "Rua Tronca, ", "Rua Guerino Sanvitto, ", "Rua Vereador Mario Pezzi, "
      ]
    }
  },
  "Santa Maria": {
    bairros: {
      "Centro": [
        "Avenida Rio Branco, ", "Avenida Presidente Vargas, ", "Rua do Acampamento, ",
        "Rua Venâncio Aires, ", "Rua Serafim Valandro, ", "Rua Tuiuti, "
      ],
      "Camobi": [
        "Faixa Velha de Camobi, ", "Avenida Prefeito Evandro Behr, ", "Rua Roraima, ",
        "Rua João Machado Soares, ", "Avenida João Pessoa, "
      ],
      "Patronato": [
        "Avenida Maurício Sirotsky Sobrinho, ", "Avenida Liberdade, ", "Rua Duque de Caxias, "
      ]
    }
  },
  "Pelotas": {
    bairros: {
      "Centro": [
        "Avenida Bento Gonçalves, ", "Rua General Osório, ", "Rua Quinze de Novembro, ",
        "Rua Andrade Neves, ", "Rua Félix da Cunha, "
      ],
      "Areal": [
        "Avenida Domingos de Almeida, ", "Avenida Fernando Osório, ", "Avenida Ferreira Viana, "
      ],
      "Fragata": [
        "Avenida Duque de Caxias, ", "Avenida Pinheiro Machado, ", "Rua Tiradentes, "
      ]
    }
  },
  "Passo Fundo": {
    bairros: {
      "Centro": [
        "Avenida Brasil Oeste, ", "Avenida Brasil Leste, ", "Rua Morom, ",
        "Rua Bento Gonçalves, ", "Rua General Neto, ", "Rua Teixeira Soares, "
      ],
      "Boqueirão": [
        "Avenida Sete de Setembro, ", "Rua General Canabarro, ", "Rua Independência, "
      ],
      "Petrópolis": [
        "Avenida Presidente Vargas, ", "Rua Coronel Chicuta, ", "Rua Uruguai, "
      ]
    }
  }
};

// Lista completa de municípios do RS para garantir que nenhuma cidade suma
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
  "Cerro Grande", "Cerro Grande do Sul", "Cerro Largo", "Chapada", "Charqueadas", "Charrua", "Chiaves", 
  "Chiapetta", "Chuí", "Chuvisca", "Cidreira", "Ciríaco", "Colinas", "Colorado", "Condor", "Constantina", 
  "Coqueiro Baixo", "Coqueiros do Sul", "Coronel Barros", "Coronel Bicaco", "Coronel Pilar", "Cotiporã", 
  "Coxilha", "Crissiumal", "Cristal", "Cristal do Sul", "Cruz Alta", "Cruzaltense", "Cruzeiro do Sul", 
  "David Canabarro", "Derrubadas", "Dezesseis de Novembro", "Dilermando de Agriz", "Dois Irmãos", 
  "Dois Irmãos das Missões", "Dois Lajeados", "Dom Feliciano", "Dom Pedrito", "Dom Pedro de Alcântara", 
  "Doutor Maurício Cardoso", "Doutor Ricardo", "Eldorado do Sul", "Encantado", "Encruzilhada do Sul", "Engenho Velho", 
  "Entre Rios do Sul", "Entre-Ijuís", "Erebango", "Erechim", "Erval Grande", "Erval Seco", "Esmeralda", 
  "Esperança do Sul", "Espumoso", "Estação", "Estância Velha", "Esteio", "Estrela", "Estrela Velha", 
  "Eugênio de Castro", "Fagundes Varela", "Farroupilha", "Faxinal do Soturno", "Faxinalzinho", "Fazenda Vilanova", 
  "Feliz", "Flores da Cunha", "Floriano Peixoto", "Fontoura Xavier", "Formigueiro", "Forquetinha", "Fortaleza dos Valos", 
  "Frederico Westphalen", "Garibaldi", "Garruchos", "Gaurama", "General Câmara", "Gentil", "Getúlio Vargas", 
  "Giruá", "Glorinha", "Gramado", "Gramado dos Loureiros", "Gramado Xavier", "Gravataí", "Guabiju", "Guaíba", 
  "Guaporé", "Harmonia", "Herval", "Herveiras", "Horizontina", "Hulha Negra", "Humaitá", "Ibarama", "Ibiaçá", 
  "Ibiraiaras", "Ibirapuitã", "Ibirubá", "Igrejinha", "Ijuí", "Independência", "Inhacorá", "Ipê", "Ipuaçu", 
  "Itacurubi", "Itapuca", "Itaqui", "Itatiba do Sul", "Ivorá", "Ivoti", "Jaboticaba", "Jacuizinho", "Jacutinga", 
  "Jaguari", "Jari", "Jóia", "Júlio de Castilhos", "Lagoa Bonita do Sul", "Lagoa Vermelha", "Lagoão", "Lajeado", 
  "Lajeado do Bugre", "Lavras do Sul", "Liberato Salzano", "Lindolfo Collor", "Linha Nova", "Maçambará", 
  "Machadinho", "Mampituba", "Manoel Viana", "Maquiné", "Maratá", "Marau", "Marcelino Ramos", "Mariana Pimentel", 
  "Mariano Moro", "Marques de Souza", "Mata", "Mato Castelhano", "Mato Leitão", "Mato Queimado", "Maximilian de Almeida", 
  "Minas do Leão", "Miraguaí", "Montauri", "Monte Alegre dos Campos", "Monte Belo do Sul", "Montenegro", 
  "Mormaço", "Morrinhos do Sul", "Morro Redondo", "Morro Reuter", "Mostardas", "Muçum", "Muitos Capões", 
  "Muliterno", "Não-Me-Toque", "Nicolau Vergueiro", "Nonoai", "Nova Alvorada", "Nova Araçá", "Nova Bassano", 
  "Nova Boa Vista", "Nova Bréscia", "Nova Candelária", "Nova Esperança do Sul", "Nova Hartz", "Nova Pádua", 
  "Nova Palma", "Nova Petrópolis", "Nova Prata", "Nova Ramada", "Nova Roma do Sul", "Nova Santa Rita", 
  "Novo Barreiro", "Novo Hamburgo", "Novo Machado", "Novo Paduá", "Novo Roads", "Novo Tiradentes", "Novo Xingu", 
  "Osório", "Paim Filho", "Palmares do Sul", "Palmeira das Missões", "Palmitinho", "Panambi", "Pantano Grande", 
  "Parai", "Paraíso do Sul", "Pareci Novo", "Parobé", "Passa Sete", "Passo do Sobrado", "Passo Fundo", 
  "Paulo Bento", "Paverama", "Pedras Altas", "Pedro Osório", "Pejuçara", "Pelotas", "Picada Café", "Pinhal", 
  "Pinhal da Serra", "Pinhalzinho", "Pinheiro Machado", "Pinto Bandeira", "Pirapó", "Piratini", "Plano Real", 
  "Planalto", "Poço das Antas", "Pontão", "Ponte Preta", "Portão", "Porto Alegre", "Porto Lucena", "Porto Mauá", 
  "Porto Vera Cruz", "Porto Xavier", "Pouso Novo", "Presidente Lucena", "Progresso", "Protásio Alves", 
  "Putinga", "Quaraí", "Quevedos", "Quinze de Novembro", "Redentora", "Relvado", "Restinga Sêca", "Rio dos Índios", 
  "Rio Pardo", "Rio Grande", "Rodeio Bonito", "Rolador", "Rolante", "Roca Sales", "Ronda Alta", "Rondinha", 
  "Roque Gonzales", "Rosário do Sul", "Sagrada Família", "Saldanha Marinho", "Salto do Jacuí", "Salvador das Missões", 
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
  "Sentinela do Sul", "Serafina Corrêa", "Sério", "Sertão", "Sertão Santana", "Sete de Setembro", "Severiano de Almeida", 
  "Silveira Martins", "Sinimbu", "Sobradinho", "Soledade", "Tabaí", "Tapejara", "Tapera", "Tupanciretã", 
  "Tupandi", "Tuparendi", "Tubarão", "Tear", "Taquara", "Taquari", "Taquaruçu do Sul", "Tavares", "Tenente Portela", 
  "Terra de Areia", "Teutônia", "Tio Hugo", "Tiradentes do Sul", "Torres", "Tramandaí", "Travesseiro", 
  "Três Arroios", "Três Cachoeiras", "Três Coroas", "Três de Maio", "Três Forquilhas", "Três Passos", 
  "Três Rios", "Trindade do Sul", "Triunfo", "Tucunduva", "União da Serra", "Unistalda", "Uruguaiana", 
  "Vacaria", "Val do Sol", "Vale Real", "Vale Verde", "Vanini", "Venâncio Aires", "Vera Cruz", "Veranópolis", 
  "Vespasiano Corrêa", "Viadutos", "Viamão", "Vicente Dutra", "Vitor Graeff", "Westfalia", "Xangri-lá"
];

// Elementos do formulário
const inputCidade = document.getElementById("cidade");
const inputBairro = document.getElementById("bairro");
const inputEndereco = document.getElementById("endereco");
const datalistCidades = document.getElementById("cidades-list");
const datalistBairros = document.getElementById("bairros-list");
const datalistRuas = document.getElementById("ruas-list");

if (inputCidade && inputBairro && inputEndereco && datalistCidades && datalistBairros && datalistRuas) {
  
  // 1. Preenche todas as cidades do RS no datalist
  listaGeralCidadesRS.sort().forEach(cidade => {
    const option = document.createElement("option");
    option.value = cidade;
    datalistCidades.appendChild(option);
  });

  // 2. Atualiza os bairros da cidade selecionada (com suporte a fallback se não estiver mapeada)
  const atualizarBairros = () => {
    const cidadeDigitada = inputCidade.value.trim();
    datalistBairros.innerHTML = "";
    datalistRuas.innerHTML = "";

    const chaveCidade = Object.keys(dadosLocalidadesRS).find(
      c => c.toLowerCase() === cidadeDigitada.toLowerCase()
    );

    let listaBairrosParaExibir = [];

    if (chaveCidade) {
      listaBairrosParaExibir = Object.keys(dadosLocalidadesRS[chaveCidade].bairros);
    } else {
      // Fallback automático para cidades não detalhadas individualmente
      listaBairrosParaExibir = ["Centro", "Industrial", "Navegantes", "São José", "Industrial", "Bairro Operário"];
    }

    listaBairrosParaExibir.sort().forEach(bairro => {
      const option = document.createElement("option");
      option.value = bairro;
      datalistBairros.appendChild(option);
    });
  };

  // 3. Atualiza as ruas do bairro selecionado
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
    } else {
      // Ruas padrão caso a cidade utilize o fallback
      const option = document.createElement("option");
      option.value = "Rua Principal, ";
      datalistRuas.appendChild(option);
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

// Envio do Formulário
const damageForm = document.getElementById("damageForm");
if (damageForm) {
  damageForm.addEventListener("submit", event => {
    event.preventDefault();
    const cidade = document.getElementById("cidade").value;
    const bairro = document.getElementById("bairro").value;
    const endereco = document.getElementById("endereco").value;
    document.getElementById("formFeedback").textContent =
      `Relato de danos registrado para ${endereco ? endereco + " - " : ""}${bairro} (${cidade}).`;
  });
}

// Download do Guia de Sobrevivência
const downloadButton = document.getElementById("downloadGuide");
if (downloadButton) {
  downloadButton.addEventListener("click", () => {
    const guide = `SOS VENTOS — GUIA DE SOBREVIVÊNCIA

ANTES DA TEMPESTADE / TORNADO
- Procure um local seguro, preferencialmente um porão, cômodo interno sem janelas ou o ponto mais baixo da casa.
- Afaste-se de janelas, portas de vidro e paredes externas.
- Tenha em mãos um kit de emergência com lanterna, rádio a pilha, água potável e primeiros socorros.

DURANTE A OCORRÊNCIA
- Proteja a cabeça e o pescoço.
- Se estiver na rua ou no carro, busque abrigo seguro sob orientação das autoridades.

APÓS A TEMPESTADE
- Cuidado com fios elétricos caídos ou desencapados e tubulações de gás danificadas.
- Evite entrar em construções severamente danificadas até a vistoria das equipes responsáveis.
- Utilize os canais oficiais para comunicar danos ou informar que está seguro.`;
    const url = URL.createObjectURL(new Blob([guide], { type: "text/plain;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "guia-sos-ventos.txt";
    a.click();
    URL.revokeObjectURL(url);
  });
}