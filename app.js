"use strict";
const groups = [
  {
    id: "nacionais",
    title: "Exames nacionais",
    short: "Nacionais",
    items: [
      {
        id: "nacionais-enamed",
        name: "ENAMED",
        section: "Brasil",
        priority: true,
        official:
          "https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enamed/provas-e-gabaritos",
      },
      {
        id: "nacionais-enare",
        name: "ENARE",
        section: "Brasil",
        priority: true,
        official: "https://enare2026.conhecimento.fgv.br/provas/",
      },
      {
        id: "nacionais-enade-medicina",
        name: "ENADE Medicina",
        section: "Brasil",
        priority: true,
        official:
          "https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enade/provas-e-gabaritos",
      },
      {
        id: "nacionais-revalida",
        name: "Revalida",
        section: "Brasil",
        priority: true,
        official:
          "https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/revalida/provas-e-gabaritos",
      },
      {
        id: "nacionais-teste-de-progresso-nacional-abem",
        name: "Teste de Progresso Nacional (ABEM)",
        section: "Brasil",
        priority: false,
        official:
          "https://website.abem-educmed.org.br/projetos-e-acoes/entenda-o-tp/",
      },
    ],
  },
  {
    id: "publicas",
    title: "Universidades públicas",
    short: "Públicas",
    items: [
      {
        id: "publicas-usp-sao-paulo",
        name: "USP São Paulo",
        section: "SP",
        priority: true,
        official: "https://www.fuvest.br/residencia-medica-provas-gabarito/",
      },
      {
        id: "publicas-usp-ribeirao-preto",
        name: "USP Ribeirão Preto",
        section: "SP",
        priority: true,
        official: "",
      },
      {
        id: "publicas-unifesp",
        name: "UNIFESP",
        section: "SP",
        priority: true,
        official: "https://www.vunesp.com.br/UFSP2602",
      },
      {
        id: "publicas-unicamp",
        name: "UNICAMP",
        section: "SP",
        priority: true,
        official: "",
      },
      {
        id: "publicas-unesp-botucatu",
        name: "UNESP Botucatu",
        section: "SP",
        priority: true,
        official: "",
      },
      {
        id: "publicas-famema",
        name: "FAMEMA",
        section: "SP",
        priority: false,
        official: "",
      },
      {
        id: "publicas-famerp",
        name: "FAMERP",
        section: "SP",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufscar",
        name: "UFSCar",
        section: "SP",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufrj",
        name: "UFRJ",
        section: "RJ",
        priority: true,
        official: "",
      },
      {
        id: "publicas-uerj",
        name: "UERJ",
        section: "RJ",
        priority: false,
        official: "",
      },
      {
        id: "publicas-uff",
        name: "UFF",
        section: "RJ",
        priority: false,
        official: "",
      },
      {
        id: "publicas-unirio",
        name: "UNIRIO",
        section: "RJ",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufmg",
        name: "UFMG",
        section: "MG",
        priority: true,
        official: "",
      },
      {
        id: "publicas-ufjf",
        name: "UFJF",
        section: "MG",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufu",
        name: "UFU",
        section: "MG",
        priority: false,
        official: "",
      },
      {
        id: "publicas-uftm",
        name: "UFTM",
        section: "MG",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufop",
        name: "UFOP",
        section: "MG",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufsj",
        name: "UFSJ",
        section: "MG",
        priority: false,
        official: "",
      },
      {
        id: "publicas-unimontes",
        name: "UNIMONTES",
        section: "MG",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufv",
        name: "UFV",
        section: "MG",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufes",
        name: "UFES",
        section: "ES",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufpr",
        name: "UFPR",
        section: "PR",
        priority: true,
        official: "",
      },
      {
        id: "publicas-uel",
        name: "UEL",
        section: "PR",
        priority: false,
        official: "",
      },
      {
        id: "publicas-uem",
        name: "UEM",
        section: "PR",
        priority: false,
        official: "",
      },
      {
        id: "publicas-unioeste",
        name: "UNIOESTE",
        section: "PR",
        priority: false,
        official: "",
      },
      {
        id: "publicas-uepg",
        name: "UEPG",
        section: "PR",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufrgs",
        name: "UFRGS",
        section: "RS",
        priority: true,
        official: "",
      },
      {
        id: "publicas-ufsm",
        name: "UFSM",
        section: "RS",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufcspa",
        name: "UFCSPA",
        section: "RS",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufpel",
        name: "UFPel",
        section: "RS",
        priority: false,
        official: "",
      },
      {
        id: "publicas-furg",
        name: "FURG",
        section: "RS",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufsc",
        name: "UFSC",
        section: "SC",
        priority: false,
        official: "",
      },
      {
        id: "publicas-uffs",
        name: "UFFS",
        section: "SC",
        priority: false,
        official: "",
      },
      {
        id: "publicas-unb",
        name: "UnB",
        section: "DF",
        priority: false,
        official: "",
      },
      {
        id: "publicas-escs",
        name: "ESCS",
        section: "DF",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufg",
        name: "UFG",
        section: "GO",
        priority: false,
        official: "",
      },
      {
        id: "publicas-unirv",
        name: "UniRV",
        section: "GO",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufcat",
        name: "UFCAT",
        section: "GO",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufj",
        name: "UFJ",
        section: "GO",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufmt",
        name: "UFMT",
        section: "MT",
        priority: false,
        official: "",
      },
      {
        id: "publicas-unemat",
        name: "UNEMAT",
        section: "MT",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufr",
        name: "UFR",
        section: "MT",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufms",
        name: "UFMS",
        section: "MS",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufgd",
        name: "UFGD",
        section: "MS",
        priority: false,
        official: "",
      },
      {
        id: "publicas-uems",
        name: "UEMS",
        section: "MS",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufba",
        name: "UFBA",
        section: "BA",
        priority: false,
        official: "",
      },
      {
        id: "publicas-uesb",
        name: "UESB",
        section: "BA",
        priority: false,
        official: "",
      },
      {
        id: "publicas-uesc",
        name: "UESC",
        section: "BA",
        priority: false,
        official: "",
      },
      {
        id: "publicas-uefs",
        name: "UEFS",
        section: "BA",
        priority: false,
        official: "",
      },
      {
        id: "publicas-uneb",
        name: "UNEB",
        section: "BA",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufrb",
        name: "UFRB",
        section: "BA",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufob",
        name: "UFOB",
        section: "BA",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufpe",
        name: "UFPE",
        section: "PE",
        priority: false,
        official: "",
      },
      {
        id: "publicas-upe",
        name: "UPE",
        section: "PE",
        priority: false,
        official: "",
      },
      {
        id: "publicas-univasf",
        name: "UNIVASF",
        section: "PE",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufc",
        name: "UFC",
        section: "CE",
        priority: false,
        official: "",
      },
      {
        id: "publicas-uece",
        name: "UECE",
        section: "CE",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufca",
        name: "UFCA",
        section: "CE",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufrn",
        name: "UFRN",
        section: "RN",
        priority: false,
        official: "",
      },
      {
        id: "publicas-uern",
        name: "UERN",
        section: "RN",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufersa",
        name: "UFERSA",
        section: "RN",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufpb",
        name: "UFPB",
        section: "PB",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufcg",
        name: "UFCG",
        section: "PB",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufal",
        name: "UFAL",
        section: "AL",
        priority: false,
        official: "",
      },
      {
        id: "publicas-uncisal",
        name: "UNCISAL",
        section: "AL",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufs",
        name: "UFS",
        section: "SE",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufma",
        name: "UFMA",
        section: "MA",
        priority: false,
        official: "",
      },
      {
        id: "publicas-uema",
        name: "UEMA",
        section: "MA",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufpi",
        name: "UFPI",
        section: "PI",
        priority: false,
        official: "",
      },
      {
        id: "publicas-uespi",
        name: "UESPI",
        section: "PI",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufdpar",
        name: "UFDPar",
        section: "PI",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufam",
        name: "UFAM",
        section: "AM",
        priority: false,
        official: "",
      },
      {
        id: "publicas-uea",
        name: "UEA",
        section: "AM",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufpa",
        name: "UFPA",
        section: "PA",
        priority: false,
        official: "",
      },
      {
        id: "publicas-uepa",
        name: "UEPA",
        section: "PA",
        priority: false,
        official: "",
      },
      {
        id: "publicas-unifesspa",
        name: "UNIFESSPA",
        section: "PA",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufac",
        name: "UFAC",
        section: "AC",
        priority: false,
        official: "",
      },
      {
        id: "publicas-unir",
        name: "UNIR",
        section: "RO",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufrr",
        name: "UFRR",
        section: "RR",
        priority: false,
        official: "",
      },
      {
        id: "publicas-unifap",
        name: "UNIFAP",
        section: "AP",
        priority: false,
        official: "",
      },
      {
        id: "publicas-uft",
        name: "UFT",
        section: "TO",
        priority: false,
        official: "",
      },
      {
        id: "publicas-ufnt",
        name: "UFNT",
        section: "TO",
        priority: false,
        official: "",
      },
    ],
  },
  {
    id: "privadas",
    title: "Faculdades e universidades privadas",
    short: "Privadas",
    items: [
      {
        id: "privadas-faculdade-israelita-de-ciencias-da-saude-albert-einstein",
        name: "Faculdade Israelita de Ciências da Saúde Albert Einstein",
        section: "Instituições",
        priority: true,
        official: "https://www.vunesp.com.br/FEAE2603",
      },
      {
        id: "privadas-faculdade-de-ciencias-medicas-da-santa-casa-de-sao-paulo",
        name: "Faculdade de Ciências Médicas da Santa Casa de São Paulo",
        section: "Instituições",
        priority: true,
        official: "",
      },
      {
        id: "privadas-faculdade-sao-leopoldo-mandic",
        name: "Faculdade São Leopoldo Mandic",
        section: "Instituições",
        priority: false,
        official: "",
      },
      {
        id: "privadas-faculdade-de-medicina-do-abc-fmabc",
        name: "Faculdade de Medicina do ABC (FMABC)",
        section: "Instituições",
        priority: false,
        official: "",
      },
      {
        id: "privadas-faculdade-de-ciencias-medicas-de-minas-gerais-fcmmg",
        name: "Faculdade de Ciências Médicas de Minas Gerais (FCMMG)",
        section: "Instituições",
        priority: false,
        official: "",
      },
      {
        id: "privadas-puc-sp",
        name: "PUC-SP",
        section: "Instituições",
        priority: false,
        official: "",
      },
      {
        id: "privadas-puc-pr",
        name: "PUC-PR",
        section: "Instituições",
        priority: false,
        official: "",
      },
      {
        id: "privadas-pucrs",
        name: "PUCRS",
        section: "Instituições",
        priority: false,
        official: "",
      },
      {
        id: "privadas-puc-minas",
        name: "PUC-Minas",
        section: "Instituições",
        priority: false,
        official: "",
      },
      {
        id: "privadas-puc-campinas",
        name: "PUC-Campinas",
        section: "Instituições",
        priority: false,
        official: "",
      },
      {
        id: "privadas-universidade-de-caxias-do-sul-ucs",
        name: "Universidade de Caxias do Sul (UCS)",
        section: "Instituições",
        priority: false,
        official: "",
      },
      {
        id: "privadas-universidade-de-passo-fundo-upf",
        name: "Universidade de Passo Fundo (UPF)",
        section: "Instituições",
        priority: false,
        official: "",
      },
      {
        id: "privadas-universidade-de-marilia-unimar",
        name: "Universidade de Marília (UNIMAR)",
        section: "Instituições",
        priority: false,
        official: "",
      },
      {
        id: "privadas-universidade-de-santo-amaro-unisa",
        name: "Universidade de Santo Amaro (UNISA)",
        section: "Instituições",
        priority: false,
        official: "",
      },
      {
        id: "privadas-universidade-de-mogi-das-cruzes-umc",
        name: "Universidade de Mogi das Cruzes (UMC)",
        section: "Instituições",
        priority: false,
        official: "",
      },
      {
        id: "privadas-universidade-de-taubate-unitau",
        name: "Universidade de Taubaté (UNITAU)",
        section: "Instituições",
        priority: false,
        official: "",
      },
      {
        id: "privadas-unifenas",
        name: "UNIFENAS",
        section: "Instituições",
        priority: false,
        official: "",
      },
      {
        id: "privadas-universidade-de-uberaba-uniube",
        name: "Universidade de Uberaba (UNIUBE)",
        section: "Instituições",
        priority: false,
        official: "",
      },
      {
        id: "privadas-universidade-cidade-de-sao-paulo-unicid",
        name: "Universidade Cidade de São Paulo (UNICID)",
        section: "Instituições",
        priority: false,
        official: "",
      },
      {
        id: "privadas-universidade-nove-de-julho-uninove",
        name: "Universidade Nove de Julho (UNINOVE)",
        section: "Instituições",
        priority: false,
        official: "",
      },
      {
        id: "privadas-universidade-anhembi-morumbi",
        name: "Universidade Anhembi Morumbi",
        section: "Instituições",
        priority: false,
        official: "",
      },
      {
        id: "privadas-universidade-positivo",
        name: "Universidade Positivo",
        section: "Instituições",
        priority: false,
        official: "",
      },
      {
        id: "privadas-universidade-catolica-de-brasilia-ucb",
        name: "Universidade Católica de Brasília (UCB)",
        section: "Instituições",
        priority: false,
        official: "",
      },
      {
        id: "privadas-universidade-de-fortaleza-unifor",
        name: "Universidade de Fortaleza (UNIFOR)",
        section: "Instituições",
        priority: false,
        official: "",
      },
      {
        id: "privadas-escola-bahiana-de-medicina-e-saude-publica",
        name: "Escola Bahiana de Medicina e Saúde Pública",
        section: "Instituições",
        priority: false,
        official: "",
      },
      {
        id: "privadas-faculdade-pernambucana-de-saude-fps",
        name: "Faculdade Pernambucana de Saúde (FPS)",
        section: "Instituições",
        priority: false,
        official: "",
      },
      {
        id: "privadas-universidade-tiradentes-unit",
        name: "Universidade Tiradentes (UNIT)",
        section: "Instituições",
        priority: false,
        official: "",
      },
      {
        id: "privadas-universidade-do-oeste-paulista-unoeste",
        name: "Universidade do Oeste Paulista (UNOESTE)",
        section: "Instituições",
        priority: false,
        official: "",
      },
      {
        id: "privadas-instituicoes-da-rede-afya",
        name: "Instituições da rede Afya",
        section: "Instituições",
        priority: false,
        official: "",
      },
    ],
  },
  {
    id: "hospitais",
    title: "Hospitais de referência",
    short: "Hospitais",
    items: [
      {
        id: "hospitais-hospital-israelita-albert-einstein",
        name: "Hospital Israelita Albert Einstein",
        section: "Hospitais",
        priority: true,
        official: "https://www.vunesp.com.br/FEAE2603",
      },
      {
        id: "hospitais-hospital-sirio-libanes",
        name: "Hospital Sírio-Libanês",
        section: "Hospitais",
        priority: true,
        official: "",
      },
      {
        id: "hospitais-hospital-das-clinicas-da-fmusp",
        name: "Hospital das Clínicas da FMUSP",
        section: "Hospitais",
        priority: false,
        official: "",
      },
      {
        id: "hospitais-hospital-das-clinicas-de-ribeirao-preto",
        name: "Hospital das Clínicas de Ribeirão Preto",
        section: "Hospitais",
        priority: false,
        official: "",
      },
      {
        id: "hospitais-hospital-sao-paulo-unifesp",
        name: "Hospital São Paulo — UNIFESP",
        section: "Hospitais",
        priority: false,
        official: "",
      },
      {
        id: "hospitais-hospital-das-clinicas-da-unicamp",
        name: "Hospital das Clínicas da UNICAMP",
        section: "Hospitais",
        priority: false,
        official: "",
      },
      {
        id: "hospitais-hospital-das-clinicas-da-ufmg",
        name: "Hospital das Clínicas da UFMG",
        section: "Hospitais",
        priority: false,
        official: "",
      },
      {
        id: "hospitais-hospital-de-clinicas-de-porto-alegre-hcpa",
        name: "Hospital de Clínicas de Porto Alegre (HCPA)",
        section: "Hospitais",
        priority: true,
        official: "",
      },
      {
        id: "hospitais-hospital-de-clinicas-da-ufpr",
        name: "Hospital de Clínicas da UFPR",
        section: "Hospitais",
        priority: false,
        official: "",
      },
      {
        id: "hospitais-hospital-universitario-pedro-ernesto-hupe",
        name: "Hospital Universitário Pedro Ernesto (HUPE)",
        section: "Hospitais",
        priority: false,
        official: "",
      },
      {
        id: "hospitais-hospital-universitario-clementino-fraga-filho",
        name: "Hospital Universitário Clementino Fraga Filho",
        section: "Hospitais",
        priority: false,
        official: "",
      },
      {
        id: "hospitais-hospital-moinhos-de-vento",
        name: "Hospital Moinhos de Vento",
        section: "Hospitais",
        priority: false,
        official: "",
      },
      {
        id: "hospitais-hospital-alemao-oswaldo-cruz",
        name: "Hospital Alemão Oswaldo Cruz",
        section: "Hospitais",
        priority: false,
        official: "",
      },
      {
        id: "hospitais-hospital-beneficencia-portuguesa",
        name: "Hospital Beneficência Portuguesa",
        section: "Hospitais",
        priority: false,
        official: "",
      },
      {
        id: "hospitais-hospital-santa-marcelina",
        name: "Hospital Santa Marcelina",
        section: "Hospitais",
        priority: false,
        official: "",
      },
      {
        id: "hospitais-hospital-do-servidor-publico-estadual-iamspe",
        name: "Hospital do Servidor Público Estadual (IAMSPE)",
        section: "Hospitais",
        priority: false,
        official: "",
      },
      {
        id: "hospitais-hospital-do-servidor-publico-municipal-hspm",
        name: "Hospital do Servidor Público Municipal (HSPM)",
        section: "Hospitais",
        priority: false,
        official: "",
      },
      {
        id: "hospitais-hospital-municipal-dr-mario-gatti",
        name: "Hospital Municipal Dr. Mário Gatti",
        section: "Hospitais",
        priority: false,
        official: "",
      },
      {
        id: "hospitais-hospital-erasto-gaertner",
        name: "Hospital Erasto Gaertner",
        section: "Hospitais",
        priority: false,
        official: "",
      },
      {
        id: "hospitais-hospital-pequeno-principe",
        name: "Hospital Pequeno Príncipe",
        section: "Hospitais",
        priority: false,
        official: "",
      },
      {
        id: "hospitais-hospital-de-amor-barretos",
        name: "Hospital de Amor — Barretos",
        section: "Hospitais",
        priority: false,
        official: "",
      },
      {
        id: "hospitais-a-c-camargo-cancer-center",
        name: "A.C.Camargo Cancer Center",
        section: "Hospitais",
        priority: false,
        official: "",
      },
      {
        id: "hospitais-instituto-nacional-de-cancer-inca",
        name: "Instituto Nacional de Câncer (INCA)",
        section: "Hospitais",
        priority: false,
        official: "",
      },
      {
        id: "hospitais-instituto-nacional-de-cardiologia-inc",
        name: "Instituto Nacional de Cardiologia (INC)",
        section: "Hospitais",
        priority: false,
        official: "",
      },
      {
        id: "hospitais-instituto-dante-pazzanese-de-cardiologia",
        name: "Instituto Dante Pazzanese de Cardiologia",
        section: "Hospitais",
        priority: false,
        official: "",
      },
      {
        id: "hospitais-instituto-de-infectologia-emilio-ribas",
        name: "Instituto de Infectologia Emílio Ribas",
        section: "Hospitais",
        priority: false,
        official: "",
      },
    ],
  },
  {
    id: "residencias",
    title: "Processos seletivos de residência",
    short: "Residências",
    items: [
      {
        id: "residencias-sus-sp",
        name: "SUS-SP",
        section: "SP",
        priority: true,
        official: "",
      },
      {
        id: "residencias-psu-mg-aremg",
        name: "PSU-MG / AREMG",
        section: "MG",
        priority: true,
        official: "https://www.aremg.org.br/",
      },
      {
        id: "residencias-surce",
        name: "SURCE",
        section: "CE",
        priority: true,
        official: "",
      },
      {
        id: "residencias-amrigs",
        name: "AMRIGS",
        section: "RS",
        priority: true,
        official: "https://www.amrigs.org.br/prova/",
      },
      {
        id: "residencias-amp",
        name: "AMP",
        section: "PR",
        priority: true,
        official: "https://www.ucamp.org.br/residencia-medica/539",
      },
      {
        id: "residencias-ses-pe",
        name: "SES-PE",
        section: "PE",
        priority: false,
        official: "",
      },
      {
        id: "residencias-ses-go",
        name: "SES-GO",
        section: "GO",
        priority: false,
        official: "",
      },
      {
        id: "residencias-ses-df-fepecs",
        name: "SES-DF / FEPECS",
        section: "DF",
        priority: false,
        official: "",
      },
      {
        id: "residencias-ses-rj",
        name: "SES-RJ",
        section: "RJ",
        priority: false,
        official: "",
      },
      {
        id: "residencias-ses-sc",
        name: "SES-SC",
        section: "SC",
        priority: false,
        official: "",
      },
      {
        id: "residencias-ses-ba-sus-ba",
        name: "SES-BA / SUS-BA",
        section: "BA",
        priority: false,
        official: "",
      },
      {
        id: "residencias-ses-ms",
        name: "SES-MS",
        section: "MS",
        priority: false,
        official: "",
      },
      {
        id: "residencias-ses-mt",
        name: "SES-MT",
        section: "MT",
        priority: false,
        official: "",
      },
      {
        id: "residencias-ses-es",
        name: "SES-ES",
        section: "ES",
        priority: false,
        official: "",
      },
      {
        id: "residencias-ses-pa",
        name: "SES-PA",
        section: "PA",
        priority: false,
        official: "",
      },
      {
        id: "residencias-ses-am",
        name: "SES-AM",
        section: "AM",
        priority: false,
        official: "",
      },
      {
        id: "residencias-ses-ma",
        name: "SES-MA",
        section: "MA",
        priority: false,
        official: "",
      },
    ],
  },
  {
    id: "concursos",
    title: "Concursos públicos para médicos",
    short: "Concursos",
    items: [
      {
        id: "concursos-ebserh-hu-brasil",
        name: "EBSERH / HU Brasil",
        section: "Federais",
        priority: true,
        official: "",
      },
      {
        id: "concursos-ministerio-da-saude",
        name: "Ministério da Saúde",
        section: "Federais",
        priority: false,
        official: "",
      },
      {
        id: "concursos-inss-pericia-medica-federal",
        name: "INSS — Perícia Médica Federal",
        section: "Federais",
        priority: false,
        official: "",
      },
      {
        id: "concursos-fiocruz",
        name: "Fiocruz",
        section: "Federais",
        priority: false,
        official: "",
      },
      {
        id: "concursos-anvisa",
        name: "ANVISA",
        section: "Federais",
        priority: false,
        official: "",
      },
      {
        id: "concursos-ans",
        name: "ANS",
        section: "Federais",
        priority: false,
        official: "",
      },
      {
        id: "concursos-inca",
        name: "INCA",
        section: "Federais",
        priority: false,
        official: "",
      },
      {
        id: "concursos-exercito-brasileiro",
        name: "Exército Brasileiro",
        section: "Federais",
        priority: false,
        official: "",
      },
      {
        id: "concursos-marinha-do-brasil",
        name: "Marinha do Brasil",
        section: "Federais",
        priority: false,
        official: "",
      },
      {
        id: "concursos-forca-aerea-brasileira",
        name: "Força Aérea Brasileira",
        section: "Federais",
        priority: false,
        official: "",
      },
      {
        id: "concursos-hospitais-universitarios-federais",
        name: "Hospitais universitários federais",
        section: "Federais",
        priority: false,
        official: "",
      },
      {
        id: "concursos-universidades-e-institutos-federais",
        name: "Universidades e institutos federais",
        section: "Federais",
        priority: false,
        official: "",
      },
      {
        id: "concursos-secretarias-estaduais-de-saude",
        name: "Secretarias estaduais de Saúde",
        section: "Estaduais e municipais",
        priority: false,
        official: "",
      },
      {
        id: "concursos-secretarias-municipais-de-saude",
        name: "Secretarias municipais de Saúde",
        section: "Estaduais e municipais",
        priority: false,
        official: "",
      },
      {
        id: "concursos-prefeituras",
        name: "Prefeituras",
        section: "Estaduais e municipais",
        priority: false,
        official: "",
      },
      {
        id: "concursos-samu",
        name: "SAMU",
        section: "Estaduais e municipais",
        priority: false,
        official: "",
      },
      {
        id: "concursos-hospitais-publicos",
        name: "Hospitais públicos",
        section: "Estaduais e municipais",
        priority: false,
        official: "",
      },
      {
        id: "concursos-policia-civil-medico-legista",
        name: "Polícia Civil — médico-legista",
        section: "Estaduais e municipais",
        priority: false,
        official: "",
      },
      {
        id: "concursos-policia-militar-oficiais-medicos",
        name: "Polícia Militar — oficiais médicos",
        section: "Estaduais e municipais",
        priority: false,
        official: "",
      },
      {
        id: "concursos-corpo-de-bombeiros-oficiais-medicos",
        name: "Corpo de Bombeiros — oficiais médicos",
        section: "Estaduais e municipais",
        priority: false,
        official: "",
      },
      {
        id: "concursos-tribunais-de-justica",
        name: "Tribunais de Justiça",
        section: "Estaduais e municipais",
        priority: false,
        official: "",
      },
      {
        id: "concursos-ministerios-publicos",
        name: "Ministérios Públicos",
        section: "Estaduais e municipais",
        priority: false,
        official: "",
      },
      {
        id: "concursos-defensorias-publicas",
        name: "Defensorias Públicas",
        section: "Estaduais e municipais",
        priority: false,
        official: "",
      },
      {
        id: "concursos-assembleias-legislativas",
        name: "Assembleias Legislativas",
        section: "Estaduais e municipais",
        priority: false,
        official: "",
      },
      {
        id: "concursos-institutos-de-medicina-legal",
        name: "Institutos de Medicina Legal",
        section: "Estaduais e municipais",
        priority: false,
        official: "",
      },
    ],
  },
  {
    id: "bancas",
    title: "Bancas organizadoras",
    short: "Bancas",
    items: [
      {
        id: "bancas-fgv",
        name: "FGV",
        section: "Bancas",
        priority: false,
        official: "",
      },
      {
        id: "bancas-vunesp",
        name: "VUNESP",
        section: "Bancas",
        priority: false,
        official: "",
      },
      {
        id: "bancas-cebraspe",
        name: "Cebraspe",
        section: "Bancas",
        priority: false,
        official: "",
      },
      {
        id: "bancas-fcc",
        name: "FCC",
        section: "Bancas",
        priority: false,
        official: "",
      },
      {
        id: "bancas-instituto-aocp",
        name: "Instituto AOCP",
        section: "Bancas",
        priority: false,
        official: "",
      },
      {
        id: "bancas-ibfc",
        name: "IBFC",
        section: "Bancas",
        priority: false,
        official: "",
      },
      {
        id: "bancas-fundatec",
        name: "FUNDATEC",
        section: "Bancas",
        priority: false,
        official: "",
      },
      {
        id: "bancas-iades",
        name: "IADES",
        section: "Bancas",
        priority: false,
        official: "",
      },
      {
        id: "bancas-instituto-quadrix",
        name: "Instituto Quadrix",
        section: "Bancas",
        priority: false,
        official: "",
      },
      {
        id: "bancas-idecan",
        name: "IDECAN",
        section: "Bancas",
        priority: false,
        official: "",
      },
      {
        id: "bancas-fumarc",
        name: "FUMARC",
        section: "Bancas",
        priority: false,
        official: "",
      },
      {
        id: "bancas-consulplan",
        name: "CONSULPLAN",
        section: "Bancas",
        priority: false,
        official: "",
      },
      {
        id: "bancas-instituto-access",
        name: "Instituto ACCESS",
        section: "Bancas",
        priority: false,
        official: "",
      },
      {
        id: "bancas-instituto-selecon",
        name: "Instituto Selecon",
        section: "Bancas",
        priority: false,
        official: "",
      },
      {
        id: "bancas-avanca-sp",
        name: "Avança SP",
        section: "Bancas",
        priority: false,
        official: "",
      },
      {
        id: "bancas-nosso-rumo",
        name: "Nosso Rumo",
        section: "Bancas",
        priority: false,
        official: "",
      },
      {
        id: "bancas-rbo",
        name: "RBO",
        section: "Bancas",
        priority: false,
        official: "",
      },
      {
        id: "bancas-ibam",
        name: "IBAM",
        section: "Bancas",
        priority: false,
        official: "",
      },
      {
        id: "bancas-faurgs",
        name: "FAURGS",
        section: "Bancas",
        priority: false,
        official: "",
      },
      {
        id: "bancas-nc-ufpr",
        name: "NC-UFPR",
        section: "Bancas",
        priority: false,
        official: "",
      },
      {
        id: "bancas-copeve",
        name: "COPEVE",
        section: "Bancas",
        priority: false,
        official: "",
      },
      {
        id: "bancas-comperve",
        name: "COMPERVE",
        section: "Bancas",
        priority: false,
        official: "",
      },
      {
        id: "bancas-fundep",
        name: "FUNDEP",
        section: "Bancas",
        priority: false,
        official: "",
      },
      {
        id: "bancas-fuvest",
        name: "FUVEST",
        section: "Bancas",
        priority: false,
        official: "https://www.fuvest.br/residencia-medica-provas-gabarito/",
      },
    ],
  },
  {
    id: "titulos",
    title: "Provas de título de especialista",
    short: "Especialidades",
    items: [
      {
        id: "titulos-cardiologia-sbc",
        name: "Cardiologia — SBC",
        section: "Especialidades",
        priority: false,
        official: "",
      },
      {
        id: "titulos-pediatria-sbp",
        name: "Pediatria — SBP",
        section: "Especialidades",
        priority: false,
        official: "",
      },
      {
        id: "titulos-neurologia-abn",
        name: "Neurologia — ABN",
        section: "Especialidades",
        priority: false,
        official: "",
      },
      {
        id: "titulos-ginecologia-e-obstetricia-febrasgo",
        name: "Ginecologia e Obstetrícia — FEBRASGO",
        section: "Especialidades",
        priority: false,
        official: "",
      },
      {
        id: "titulos-cirurgia-geral-cbc",
        name: "Cirurgia Geral — CBC",
        section: "Especialidades",
        priority: false,
        official: "",
      },
      {
        id: "titulos-clinica-medica-sbcm",
        name: "Clínica Médica — SBCM",
        section: "Especialidades",
        priority: false,
        official: "",
      },
      {
        id: "titulos-psiquiatria-abp",
        name: "Psiquiatria — ABP",
        section: "Especialidades",
        priority: false,
        official: "",
      },
      {
        id: "titulos-dermatologia-sbd",
        name: "Dermatologia — SBD",
        section: "Especialidades",
        priority: false,
        official: "",
      },
      {
        id: "titulos-anestesiologia-sba",
        name: "Anestesiologia — SBA",
        section: "Especialidades",
        priority: false,
        official: "",
      },
      {
        id: "titulos-ortopedia-e-traumatologia-sbot",
        name: "Ortopedia e Traumatologia — SBOT",
        section: "Especialidades",
        priority: false,
        official: "",
      },
      {
        id: "titulos-oftalmologia-cbo",
        name: "Oftalmologia — CBO",
        section: "Especialidades",
        priority: false,
        official: "",
      },
      {
        id: "titulos-urologia-sbu",
        name: "Urologia — SBU",
        section: "Especialidades",
        priority: false,
        official: "",
      },
      {
        id: "titulos-gastroenterologia-fbg",
        name: "Gastroenterologia — FBG",
        section: "Especialidades",
        priority: false,
        official: "",
      },
      {
        id: "titulos-nefrologia-sbn",
        name: "Nefrologia — SBN",
        section: "Especialidades",
        priority: false,
        official: "",
      },
      {
        id: "titulos-endocrinologia-sbem",
        name: "Endocrinologia — SBEM",
        section: "Especialidades",
        priority: false,
        official: "",
      },
      {
        id: "titulos-infectologia-sbi",
        name: "Infectologia — SBI",
        section: "Especialidades",
        priority: false,
        official: "",
      },
      {
        id: "titulos-pneumologia-sbpt",
        name: "Pneumologia — SBPT",
        section: "Especialidades",
        priority: false,
        official: "",
      },
      {
        id: "titulos-reumatologia-sbr",
        name: "Reumatologia — SBR",
        section: "Especialidades",
        priority: false,
        official: "",
      },
      {
        id: "titulos-medicina-intensiva-amib",
        name: "Medicina Intensiva — AMIB",
        section: "Especialidades",
        priority: false,
        official: "",
      },
      {
        id: "titulos-medicina-de-familia-e-comunidade-sbmfc",
        name: "Medicina de Família e Comunidade — SBMFC",
        section: "Especialidades",
        priority: false,
        official: "",
      },
      {
        id: "titulos-radiologia-cbr",
        name: "Radiologia — CBR",
        section: "Especialidades",
        priority: false,
        official: "",
      },
      {
        id: "titulos-medicina-de-emergencia-abramede",
        name: "Medicina de Emergência — ABRAMEDE",
        section: "Especialidades",
        priority: false,
        official: "",
      },
      {
        id: "titulos-geriatria-sbgg",
        name: "Geriatria — SBGG",
        section: "Especialidades",
        priority: false,
        official: "",
      },
      {
        id: "titulos-medicina-do-trabalho-anamt",
        name: "Medicina do Trabalho — ANAMT",
        section: "Especialidades",
        priority: false,
        official: "",
      },
    ],
  },
  {
    id: "graduacao",
    title: "Provas da graduação em Medicina",
    short: "Graduação",
    items: [
      {
        id: "graduacao-testes-de-progresso",
        name: "Testes de Progresso",
        section: "Avaliações",
        priority: false,
        official: "",
      },
      {
        id: "graduacao-anatomia",
        name: "Anatomia",
        section: "Avaliações",
        priority: false,
        official: "",
      },
      {
        id: "graduacao-fisiologia",
        name: "Fisiologia",
        section: "Avaliações",
        priority: false,
        official: "",
      },
      {
        id: "graduacao-histologia-e-embriologia",
        name: "Histologia e Embriologia",
        section: "Avaliações",
        priority: false,
        official: "",
      },
      {
        id: "graduacao-bioquimica",
        name: "Bioquímica",
        section: "Avaliações",
        priority: false,
        official: "",
      },
      {
        id: "graduacao-farmacologia",
        name: "Farmacologia",
        section: "Avaliações",
        priority: false,
        official: "",
      },
      {
        id: "graduacao-microbiologia-e-imunologia",
        name: "Microbiologia e Imunologia",
        section: "Avaliações",
        priority: false,
        official: "",
      },
      {
        id: "graduacao-patologia",
        name: "Patologia",
        section: "Avaliações",
        priority: false,
        official: "",
      },
      {
        id: "graduacao-semiologia",
        name: "Semiologia",
        section: "Avaliações",
        priority: false,
        official: "",
      },
      {
        id: "graduacao-avaliacoes-de-internato",
        name: "Avaliações de internato",
        section: "Avaliações",
        priority: false,
        official: "",
      },
      {
        id: "graduacao-avaliacoes-de-habilidades-clinicas-osce",
        name: "Avaliações de habilidades clínicas (OSCE)",
        section: "Avaliações",
        priority: false,
        official: "",
      },
      {
        id: "graduacao-provas-integradas-por-sistemas-do-organismo",
        name: "Provas integradas por sistemas do organismo",
        section: "Avaliações",
        priority: false,
        official: "",
      },
    ],
  },
];
const items = groups.flatMap((g) =>
  g.items.map((it) => ({ ...it, group: g.id, groupTitle: g.title })),
);
const itemMap = new Map(items.map((x) => [x.id, x]));
const KEY = "ylume-medical-checklist-v1";
let state = {};
let localAvailable = true;
let groupFilter = "all";
let openDetails = new Set();
const $ = (id) => document.getElementById(id);
function normalize(x) {
  return String(x ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}
function cleanState(obj) {
  const out = {};
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) return out;
  for (const k of Object.keys(obj)) {
    if (!itemMap.has(k) || !obj[k] || typeof obj[k] !== "object") continue;
    const v = obj[k];
    out[k] = {
      done: v.done === true,
      links: typeof v.links === "string" ? v.links.slice(0, 40000) : "",
      years: typeof v.years === "string" ? v.years.slice(0, 500) : "",
      notes: typeof v.notes === "string" ? v.notes.slice(0, 20000) : "",
    };
  }
  return out;
}
try {
  const saved = localStorage.getItem(KEY);
  if (saved) state = cleanState(JSON.parse(saved));
} catch (e) {
  localAvailable = false;
}
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    localAvailable = true;
  } catch (e) {
    localAvailable = false;
  }
  $("saveState").textContent = localAvailable
    ? "Progresso salvo localmente neste navegador."
    : "Não foi possível salvar no navegador. Exporte o progresso antes de fechar.";
}
function record(id) {
  return state[id] || { done: false, links: "", years: "", notes: "" };
}
function hasNotes(id) {
  const v = record(id);
  return Boolean(v.links.trim() || v.years.trim() || v.notes.trim());
}
function setRecord(id, prop, value) {
  state[id] = { ...record(id), [prop]: value };
  save();
  updateMetrics();
}
function el(tag, cls, txt) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt !== undefined) e.textContent = txt;
  return e;
}
function count(list) {
  return list.filter((x) => record(x.id).done).length;
}
function updateMetrics() {
  const n = count(items),
    p = Math.round((n / items.length) * 100);
  $("percent").textContent = p + "%";
  $("overallBar").style.width = p + "%";
  $("fraction").textContent = n + " de " + items.length + " itens";
  $("doneCount").textContent = n;
  $("pendingCount").textContent = items.length - n;
  $("withLinks").textContent = items.filter((x) => hasNotes(x.id)).length;
  document.querySelectorAll("[data-nav-count]").forEach((e) => {
    let list =
      e.dataset.navCount === "all"
        ? items
        : groups.find((g) => g.id === e.dataset.navCount).items;
    e.textContent = count(list) + "/" + list.length;
  });
  document.querySelectorAll("[data-section-count]").forEach((e) => {
    let g = groups.find((g) => g.id === e.dataset.sectionCount);
    e.textContent = count(g.items) + "/" + g.items.length;
  });
  document.querySelectorAll("[data-section-bar]").forEach((e) => {
    let g = groups.find((g) => g.id === e.dataset.sectionBar);
    e.style.width = Math.round((count(g.items) / g.items.length) * 100) + "%";
  });
}
function buildNav() {
  const nav = $("nav");
  nav.replaceChildren();
  for (const g of [{ id: "all", short: "Todos os itens" }, ...groups]) {
    const b = el("button", g.id === groupFilter ? "active" : "");
    b.type = "button";
    b.append(el("span", "", g.short));
    const t = el("small");
    t.dataset.navCount = g.id;
    b.append(t);
    b.setAttribute("aria-pressed", g.id === groupFilter);
    b.onclick = () => {
      groupFilter = g.id;
      buildNav();
      render();
    };
    nav.append(b);
  }
}
function matches(it, g) {
  if (groupFilter !== "all" && groupFilter !== g.id) return false;
  const v = record(it.id),
    q = normalize($("search").value);
  if (
    q &&
    !normalize(
      [it.name, it.section, g.title, v.links, v.years, v.notes].join(" "),
    ).includes(q)
  )
    return false;
  const status = $("status").value;
  if (
    (status === "pending" && v.done) ||
    (status === "done" && !v.done) ||
    (status === "notes" && !hasNotes(it.id))
  )
    return false;
  if ($("priority").checked && !it.priority) return false;
  return true;
}
function external(text, url) {
  const a = el("a", "", text);
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  return a;
}
function field(parent, id, key, title, placeholder, multi) {
  const d = el("div", "field"),
    lab = el("label", "", title),
    inp = el(multi ? "textarea" : "input");
  lab.htmlFor = id + "-" + key;
  inp.id = lab.htmlFor;
  inp.placeholder = placeholder;
  inp.value = record(id)[key];
  inp.maxLength = key === "links" ? 40000 : key === "notes" ? 20000 : 500;
  inp.addEventListener("input", () => {
    setRecord(id, key, inp.value);
    const button = document.getElementById(id + "-button");
    if (button) {
      button.textContent = hasNotes(id) ? "Registros ✓" : "Registrar";
      button.classList.toggle("has", hasNotes(id));
    }
  });
  d.append(lab, inp);
  parent.append(d);
}
function searchTerm(it) {
  const suffix = {
    nacionais: "provas gabaritos medicina oficial",
    publicas: "residência médica provas gabaritos",
    privadas: "medicina residência provas gabaritos",
    hospitais: "residência médica provas gabaritos",
    residencias: "residência médica provas gabaritos",
    concursos: "concurso médico provas gabaritos",
    bancas: "concurso médico provas gabaritos",
    titulos: "prova título especialista gabarito",
    graduacao: "medicina prova gabarito faculdade material oficial",
  };
  return (
    it.name +
    " " +
    suffix[it.group] +
    " " +
    (it.section.length === 2 ? it.section : "")
  );
}
function makeItem(it, g) {
  const view = { ...it, group: g.id };
  const v = record(it.id),
    row = el("div", "item" + (v.done ? " done" : ""));
  const line = el("div", "item-line"),
    lab = el("label", "check"),
    cb = el("input");
  cb.type = "checkbox";
  cb.checked = v.done;
  cb.setAttribute("aria-label", "Concluir pesquisa: " + it.name);
  lab.append(cb, el("span", "label", it.name));
  line.append(lab);
  cb.onchange = () => {
    setRecord(it.id, "done", cb.checked);
    row.classList.toggle("done", cb.checked);
    if ($("status").value === "pending" || $("status").value === "done")
      render();
  };
  if (stats.has(it.id))
    line.append(el("span", "tag", sum(stats.get(it.id)) + (sum(stats.get(it.id)) === 1 ? " PDF" : " PDFs")));
  if (it.priority) line.append(el("span", "tag", "Prioridade"));
  const links = el("div", "links");
  if (it.official && !pesquisaHospitais.has(it.id))
    links.append(external("Portal oficial", it.official));
  links.append(
    external(
      "Pesquisar ↗",
      "https://www.google.com/search?q=" + encodeURIComponent(searchTerm(view)),
    ),
  );
  const detailBtn = el(
    "button",
    "details-btn" + (hasNotes(it.id) ? " has" : ""),
    hasNotes(it.id) ? "Registros ✓" : "Registrar",
  );
  detailBtn.id = it.id + "-button";
  detailBtn.type = "button";
  detailBtn.setAttribute("aria-expanded", openDetails.has(it.id));
  links.append(detailBtn);
  line.append(links);
  row.append(line);
  const h = pesquisaHospitais.get(it.id);
  if (h) {
    const info = el("div", "hinfo");
    info.append(
      el("strong", "", h.status + " · " + h.edicao),
      el("div", "", h.nota),
    );
    const bar = el("div", "hbar");
    for (const f of h.fontes) bar.append(external(f.label + " ↗", f.url));
    info.append(bar);
    if (h.documentos.length) {
      const box = el("details"),
        summary = el(
          "summary",
          "",
          h.documentos.length + " PDF(s) · ver links",
        );
      box.append(summary);
      for (const d of h.documentos) {
        const p = el("div", "hfile");
        p.append(
          external(
            d.edicao + " · " + d.tipo + " · " + d.modalidade + " ↗",
            d.url,
          ),
          el(
            "small",
            "",
            d.pdf_aberto === true
              ? "PDF aberto"
              : d.pdf_aberto === false
                ? "Abertura pendente"
                : "Indexado",
          ),
        );
        box.append(p);
      }
      info.append(box);
    }
    row.append(info);
  }

  const detail = el("div", "details" + (openDetails.has(it.id) ? " open" : ""));
  const grid = el("div", "details-grid"),
    left = el("div"),
    right = el("div");
  field(
    left,
    it.id,
    "links",
    "Links encontrados",
    "Um URL por linha: prova, gabarito, edital…",
    true,
  );
  field(
    right,
    it.id,
    "years",
    "Anos / edições",
    "Ex.: 2020–2026; ingresso 2027",
    false,
  );
  field(
    right,
    it.id,
    "notes",
    "Anotações",
    "Ex.: caderno 1 e 2; gabarito definitivo; autorização a confirmar",
    true,
  );
  grid.append(left, right);
  detail.append(
    grid,
    el(
      "p",
      "detail-tip",
      "Não é necessário baixar tudo: links oficiais e informações de procedência já ajudam.",
    ),
  );
  row.append(detail);
  detailBtn.onclick = () => {
    const active = detail.classList.toggle("open");
    if (active) openDetails.add(it.id);
    else openDetails.delete(it.id);
    detailBtn.setAttribute("aria-expanded", active);
  };
  return row;
}
function render() {
  const root = $("sections");
  root.replaceChildren();
  let total = 0;
  for (const g of groups) {
    const filtered = g.items.filter((it) => matches(it, g));
    if (!filtered.length) continue;
    total += filtered.length;
    const section = el("section", "section"),
      head = el("div", "section-head"),
      title = el("div");
    title.append(
      el("h2", "", g.title),
      el(
        "div",
        "hint",
        filtered.length +
          " " +
          (filtered.length === 1 ? "item exibido" : "itens exibidos"),
      ),
    );
    const mini = el("div", "mini"),
      number = el("span");
    number.dataset.sectionCount = g.id;
    const tr = el("div", "progress-track"),
      bar = el("div", "progress-bar");
    bar.dataset.sectionBar = g.id;
    tr.append(bar);
    mini.append(number, tr);
    head.append(title, mini);
    section.append(head);
    let last = null;
    for (const it of filtered) {
      if (it.section !== last) {
        last = it.section;
        section.append(el("div", "subgroup", last));
      }
      section.append(makeItem(it, g));
    }
    root.append(section);
  }
  if (!total)
    root.append(el("div", "empty", "Nenhum item corresponde aos filtros."));
  updateMetrics();
}
function download(name, content, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = el("a");
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
$("exportBtn").onclick = () =>
  download(
    "Ylume_Acervo_Progresso.json",
    JSON.stringify(
      {
        format: "ylume-medical-checklist",
        version: 1,
        exportedAt: new Date().toISOString(),
        state,
      },
      null,
      2,
    ),
    "application/json",
  );
const escCSV = (v) =>
  '"' +
  String(v ?? "")
    .replace(/^[=+\-@\t\r]/, "'$&")
    .replace(/"/g, '""') +
  '"';
$("csvBtn").onclick = () => {
  const rows = [
    [
      "Categoria",
      "Grupo/UF",
      "Item",
      "PDFs vinculados",
      "Provas",
      "Gabaritos",
      "Outros",
      "Prioridade",
      "Concluido",
      "Portal oficial",
      "Links encontrados",
      "Anos/edicoes",
      "Anotacoes",
    ],
    ...items.map((it) => {
      const v = record(it.id);
      return [
        it.groupTitle,
        it.section,
        it.name,
        sum(stats.get(it.id) || []),
        ...(stats.get(it.id) || [0, 0, 0]),
        it.priority ? "Sim" : "Não",
        v.done ? "Sim" : "Não",
        it.official,
        v.links,
        v.years,
        v.notes,
      ];
    }),
  ];
  download(
    "Ylume_Acervo_Checklist.csv",
    "\uFEFF" + rows.map((r) => r.map(escCSV).join(";")).join("\r\n"),
    "text/csv;charset=utf-8",
  );
};
$("importBtn").onclick = () => $("fileInput").click();
$("fileInput").onchange = async (e) => {
  const f = e.target.files[0];
  if (!f) return;
  try {
    const data = JSON.parse(await f.text());
    if (
      data.format !== "ylume-medical-checklist" ||
      data.version !== 1 ||
      !data.state ||
      typeof data.state !== "object"
    )
      throw Error("Formato inválido");
    if (
      !confirm(
        "Substituir as marcações e registros atuais pelos dados do backup?",
      )
    )
      return;
    const entrada = cleanState(data.state);
    for (const [id, v] of Object.entries(entrada)) {
      const a = record(id);
      const add = (p, q) =>
        [...new Set((p + "\n" + q).split("\n").filter(Boolean))].join("\n");
      state[id] = {
        done: a.done || v.done,
        links: add(a.links, v.links),
        years: add(a.years, v.years),
        notes: add(a.notes, v.notes),
      };
    }
    incluirFontes();
    save();
    render();
  } catch (err) {
    alert("Não foi possível importar este backup.");
  } finally {
    e.target.value = "";
  }
};
$("search").addEventListener("input", render);
$("status").onchange = render;
$("priority").onchange = render;
const pesquisaHospitais = new Map(
  [
    {
      edicao: "2026 e 2027",
      status: "Portal da seleção",
      nota: "Vunesp • FEAE2503 e FEAE2603. Abrir Provas e Gabaritos em cada edição.",
      fontes: [
        { label: "2027", url: "https://www.vunesp.com.br/FEAE2603" },
        { label: "2026", url: "https://www.vunesp.com.br/FEAE2503" },
      ],
      documentos: [],
      id: "hospitais-hospital-israelita-albert-einstein",
      instituicao: "Hospital Israelita Albert Einstein",
      prioridade: true,
    },
    {
      edicao: "2026 e 2027",
      status: "Portal da seleção",
      nota: "Vunesp • HSLI2502 e HSLI2601. Conferir a especialidade antes de vincular o gabarito.",
      fontes: [
        { label: "2027", url: "https://www.vunesp.com.br/HSLI2601" },
        { label: "2026", url: "https://www.vunesp.com.br/HSLI2502" },
      ],
      documentos: [],
      id: "hospitais-hospital-sirio-libanes",
      instituicao: "Hospital Sírio-Libanês",
      prioridade: true,
    },
    {
      edicao: "2021–2026",
      status: "Prova e gabarito",
      nota: "FundMed • Seleções regulares. Em 2025, o caderno de pré-requisito está no Drive da banca. Gabaritos conjuntos em 2025 e 2026.",
      fontes: [
        { label: "Acervo FundMed", url: "https://fundmed.org.br/residencias/" },
      ],
      documentos: [
        {
          edicao: "2021",
          tipo: "Prova",
          modalidade: "Acesso direto",
          url: "https://fundmed.org.br/website/wp-content/uploads/2024/04/2021-HCPA-Residencia-Medica-Acesso-Direto.pdf",
          pdf_aberto: true,
        },
        {
          edicao: "2021",
          tipo: "Gabarito",
          modalidade: "Acesso direto",
          url: "https://fundmed.org.br/website/wp-content/uploads/2024/04/2021-HCPA-Residencia-Medica-Acesso-Direto-GABARITO.pdf",
          pdf_aberto: true,
        },
        {
          edicao: "2021",
          tipo: "Prova",
          modalidade: "Pré-requisito",
          url: "https://fundmed.org.br/website/wp-content/uploads/2024/10/HCPA-PROCESSO-SELETIVO-PUBLICO-PARA-RESIDENCIAS-MEDICAS_2021-PRE-REQUISITO_compressed-1-1.pdf",
          pdf_aberto: true,
        },
        {
          edicao: "2021",
          tipo: "Gabarito",
          modalidade: "Pré-requisito",
          url: "https://fundmed.org.br/website/wp-content/uploads/2024/04/2021-HCPA-Residencia-Medica-Pre-Requisito-GABARITO.pdf",
          pdf_aberto: true,
        },
        {
          edicao: "2022",
          tipo: "Prova",
          modalidade: "Acesso direto",
          url: "https://fundmed.org.br/website/wp-content/uploads/2024/04/2022-HCPA-Residencia-Medica-Acesso-Direto.pdf",
          pdf_aberto: true,
        },
        {
          edicao: "2022",
          tipo: "Gabarito",
          modalidade: "Acesso direto",
          url: "https://fundmed.org.br/website/wp-content/uploads/2024/04/2022-HCPA-Residencia-Medica-Acesso-Direto-GABARITO.pdf",
          pdf_aberto: true,
        },
        {
          edicao: "2022",
          tipo: "Prova",
          modalidade: "Pré-requisito",
          url: "https://fundmed.org.br/website/wp-content/uploads/2024/04/2022-HCPA-Residencia-Medica-Pre-Requisito-1.pdf",
          pdf_aberto: true,
        },
        {
          edicao: "2022",
          tipo: "Gabarito",
          modalidade: "Pré-requisito",
          url: "https://fundmed.org.br/website/wp-content/uploads/2024/04/2022-HCPA-Residencia-Medica-Pre-Requisito-GABARITO.pdf",
          pdf_aberto: true,
        },
        {
          edicao: "2023",
          tipo: "Prova",
          modalidade: "Acesso direto",
          url: "https://fundmed.org.br/website/wp-content/uploads/2024/04/2023-HCPA-Residencia-Medica-Acesso-Direto.pdf",
          pdf_aberto: true,
        },
        {
          edicao: "2023",
          tipo: "Gabarito",
          modalidade: "Acesso direto",
          url: "https://fundmed.org.br/website/wp-content/uploads/2024/04/2023-HCPA-Residencia-Medica-Acesso-Direto-GABARITO.pdf",
          pdf_aberto: true,
        },
        {
          edicao: "2023",
          tipo: "Prova",
          modalidade: "Pré-requisito",
          url: "https://fundmed.org.br/website/wp-content/uploads/2024/04/2023-HCPA-Residencia-Medica-Pre-Requisito_compressed.pdf",
          pdf_aberto: true,
        },
        {
          edicao: "2023",
          tipo: "Gabarito",
          modalidade: "Pré-requisito",
          url: "https://fundmed.org.br/website/wp-content/uploads/2024/04/2023-HCPA-Residencia-Medica-Pre-Requisito-GABARITO.pdf",
          pdf_aberto: true,
        },
        {
          edicao: "2024",
          tipo: "Prova",
          modalidade: "Acesso direto",
          url: "https://fundmed.org.br/website/wp-content/uploads/2024/04/2024-HCPA-Residencia-Medica-Acesso-Direto.pdf",
          pdf_aberto: true,
        },
        {
          edicao: "2024",
          tipo: "Gabarito",
          modalidade: "Acesso direto",
          url: "https://fundmed.org.br/website/wp-content/uploads/2024/04/2024-HCPA-Residencia-Medica-Acesso-Direto-GABARITO.pdf",
          pdf_aberto: true,
        },
        {
          edicao: "2024",
          tipo: "Prova",
          modalidade: "Pré-requisito",
          url: "https://fundmed.org.br/website/wp-content/uploads/2024/04/2024-HCPA-Residencia-Medica-Pre-Requisito.pdf",
          pdf_aberto: true,
        },
        {
          edicao: "2024",
          tipo: "Gabarito",
          modalidade: "Pré-requisito",
          url: "https://fundmed.org.br/website/wp-content/uploads/2024/04/2024-HCPA-Residencia-Medica-Pre-Requisito-GABARITO.pdf",
          pdf_aberto: true,
        },
        {
          edicao: "2025",
          tipo: "Prova",
          modalidade: "Acesso direto",
          url: "https://fundmed.org.br/website/wp-content/uploads/2025/04/HCPA-PROCESSO-SELETIVO-PUBLICO-PARA-RESIDENCIAS-MEDICAS-2025-ACESSO-DIRETO-E-PROVA-DE-AUTOAVALIACAO-1o-EDITAL.pdf",
          pdf_aberto: true,
        },
        {
          edicao: "2025",
          tipo: "Gabarito",
          modalidade: "Conjunto",
          url: "https://fundmed.org.br/website/wp-content/uploads/2025/04/HCPA-GABARITO-MEDICA-2025-1o-EDITAL.pdf",
          pdf_aberto: true,
        },
        {
          edicao: "2026",
          tipo: "Prova",
          modalidade: "Acesso direto",
          url: "https://fundmed.org.br/website/wp-content/uploads/2026/11/HCPA-ACESSO-DIRETO-2026.pdf",
          pdf_aberto: true,
        },
        {
          edicao: "2026",
          tipo: "Prova",
          modalidade: "Pré-requisito",
          url: "https://fundmed.org.br/website/wp-content/uploads/2026/11/HCPA-PRE-REQUISITO-2026.pdf",
          pdf_aberto: true,
        },
        {
          edicao: "2026",
          tipo: "Gabarito",
          modalidade: "Conjunto",
          url: "https://fundmed.org.br/website/wp-content/uploads/2026/11/HCPA-MEDICA-Gabarito-Definitivo.pdf",
          pdf_aberto: true,
        },
      ],
      id: "hospitais-hospital-de-clinicas-de-porto-alegre-hcpa",
      instituicao: "Hospital de Clínicas de Porto Alegre (HCPA)",
      prioridade: true,
    },
    {
      edicao: "2026",
      status: "Prova e gabarito",
      nota: "Fuvest • Edital 3/2025. Preferir os gabaritos retificados de acesso direto.",
      fontes: [
        {
          label: "Provas e gabaritos",
          url: "https://www.fuvest.br/residencia-medica-provas-e-gabarito/",
        },
      ],
      documentos: [],
      id: "hospitais-hospital-das-clinicas-da-fmusp",
      instituicao: "Hospital das Clínicas da FMUSP",
      prioridade: false,
    },
    {
      edicao: "2025 e 2026",
      status: "Gabarito localizado",
      nota: "R1 • Acesso direto. Falta localizar os cadernos correspondentes.",
      fontes: [
        {
          label: "R1 2026",
          url: "https://extranet.hcrp.usp.br/novorh/arquivos/3234/E323420112025190856.pdf",
        },
        {
          label: "R1 2025",
          url: "https://extranet.hcrp.usp.br/novorh/arquivos/2869/E286927112024105343.pdf",
        },
      ],
      documentos: [
        {
          edicao: "R1 2026",
          tipo: "Gabarito",
          modalidade: "R1 2026",
          url: "https://extranet.hcrp.usp.br/novorh/arquivos/3234/E323420112025190856.pdf",
          pdf_aberto: null,
        },
        {
          edicao: "R1 2025",
          tipo: "Gabarito",
          modalidade: "R1 2025",
          url: "https://extranet.hcrp.usp.br/novorh/arquivos/2869/E286927112024105343.pdf",
          pdf_aberto: null,
        },
      ],
      id: "hospitais-hospital-das-clinicas-de-ribeirao-preto",
      instituicao: "Hospital das Clínicas de Ribeirão Preto",
      prioridade: false,
    },
    {
      edicao: "2026/2027",
      status: "Portal da seleção",
      nota: "Vunesp • Escola Paulista de Medicina, UFSP2602.",
      fontes: [{ label: "Vunesp", url: "https://www.vunesp.com.br/UFSP2602" }],
      documentos: [],
      id: "hospitais-hospital-sao-paulo-unifesp",
      instituicao: "Hospital São Paulo — UNIFESP",
      prioridade: false,
    },
    {
      edicao: "Publicação 03/2026",
      status: "Prova e gabarito",
      nota: "Vagas remanescentes • Acesso direto, prova 2. Manter separada da seleção regular.",
      fontes: [
        {
          label: "FCM",
          url: "https://portal.fcm.unicamp.br/provas-e-gabaritos/",
        },
      ],
      documentos: [
        {
          edicao: "Publicação 03/2026",
          tipo: "Prova",
          modalidade: "Acesso direto P2",
          url: "https://portal.fcm.unicamp.br/wp-content/uploads/sites/58/2026/03/AD-P2-para-publicar-1.pdf",
          pdf_aberto: true,
        },
        {
          edicao: "Publicação 03/2026",
          tipo: "Gabarito",
          modalidade: "Acesso direto P2",
          url: "https://portal.fcm.unicamp.br/wp-content/uploads/sites/58/2026/03/AD-prova-2-gabarito-1.pdf",
          pdf_aberto: true,
        },
      ],
      id: "hospitais-hospital-das-clinicas-da-unicamp",
      instituicao: "Hospital das Clínicas da UNICAMP",
      prioridade: false,
    },
    {
      edicao: "Histórico e consulta 2026",
      status: "Seleção compartilhada",
      nota: "HC-UFMG • A página documenta 2021. Confirmar adesão por edição. ENARE • Vincular por programa e edição. Conferir o ENAMED para acesso direto. Evitar duplicar cadernos.",
      fontes: [
        {
          label: "Instituição",
          url: "https://www.gov.br/hubrasil/pt-br/hospitais-universitarios/regiao-sudeste/hc-ufmg/ensino-e-pesquisa/residencia-medica/processo-seletivo",
        },
        {
          label: "ENARE",
          url: "https://enare2026.conhecimento.fgv.br/provas/",
        },
        {
          label: "ENAMED",
          url: "https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enamed/provas-e-gabaritos",
        },
      ],
      documentos: [],
      id: "hospitais-hospital-das-clinicas-da-ufmg",
      instituicao: "Hospital das Clínicas da UFMG",
      prioridade: false,
    },
    {
      edicao: "2026/2027",
      status: "Seleção compartilhada",
      nota: "ENARE • Vincular por programa e edição. Conferir o ENAMED para acesso direto. Evitar duplicar cadernos.",
      fontes: [
        {
          label: "Instituição",
          url: "https://www.gov.br/hubrasil/pt-br/hospitais-universitarios/regiao-sul/chc-ufpr/ensino-e-pesquisa/enare-processo-seletivo-residencia/enare-edicao-2026-2027/residencia-medica-selecao-2026-2027/",
        },
        {
          label: "ENARE",
          url: "https://enare2026.conhecimento.fgv.br/provas/",
        },
        {
          label: "ENAMED",
          url: "https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enamed/provas-e-gabaritos",
        },
      ],
      documentos: [],
      id: "hospitais-hospital-de-clinicas-da-ufpr",
      instituicao: "Hospital de Clínicas da UFPR",
      prioridade: false,
    },
    {
      edicao: "Ano a confirmar",
      status: "Gabarito localizado",
      nota: "CEPUERJ • Arquivo histórico pós-recurso. Confirmar ano e vínculo com o HUPE antes de importar.",
      fontes: [
        {
          label: "Acesso direto",
          url: "https://www.cepuerj.uerj.br/arquivo/Gabarito%20P%C3%B3s%20-%20Acesso%20Direto.pdf",
        },
        {
          label: "Clínica médica",
          url: "https://www.cepuerj.uerj.br/arquivo/Gabarito%20P%C3%B3s%20-%20Pr%C3%A9-Requisito%20-%20Cl%C3%ADnica%20M%C3%A9dica.pdf",
        },
      ],
      documentos: [
        {
          edicao: "Ano a confirmar",
          tipo: "Gabarito",
          modalidade: "Acesso direto",
          url: "https://www.cepuerj.uerj.br/arquivo/Gabarito%20P%C3%B3s%20-%20Acesso%20Direto.pdf",
          pdf_aberto: null,
        },
        {
          edicao: "Ano a confirmar",
          tipo: "Gabarito",
          modalidade: "Clínica médica",
          url: "https://www.cepuerj.uerj.br/arquivo/Gabarito%20P%C3%B3s%20-%20Pr%C3%A9-Requisito%20-%20Cl%C3%ADnica%20M%C3%A9dica.pdf",
          pdf_aberto: null,
        },
      ],
      id: "hospitais-hospital-universitario-pedro-ernesto-hupe",
      instituicao: "Hospital Universitário Pedro Ernesto (HUPE)",
      prioridade: false,
    },
    {
      edicao: "2026/2027",
      status: "Seleção compartilhada",
      nota: "ENARE • Vincular por programa e edição. Conferir o ENAMED para acesso direto. Evitar duplicar cadernos.",
      fontes: [
        {
          label: "Instituição",
          url: "https://enare-hubrasil-2026.conhecimento.fgv.br/Publico/PreviewArquivo?bucketDocumentId=2bd002f3-831b-438d-84ae-fcc6a45e137e",
        },
        {
          label: "ENARE",
          url: "https://enare2026.conhecimento.fgv.br/provas/",
        },
        {
          label: "ENAMED",
          url: "https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enamed/provas-e-gabaritos",
        },
      ],
      documentos: [],
      id: "hospitais-hospital-universitario-clementino-fraga-filho",
      instituicao: "Hospital Universitário Clementino Fraga Filho",
      prioridade: false,
    },
    {
      edicao: "2026 e 2027",
      status: "Gabarito localizado",
      nota: "FundMed • Usar apenas o anexo de gabaritos definitivos. Excluir resultados individuais.",
      fontes: [
        {
          label: "2027",
          url: "https://fundmed.org.br/website/wp-content/uploads/2026/08/HMV-MEDICA-Gabarito-e-resultado-definitivo-da-prova-objetiva-e-convocacao-para-analise-curricular.pdf",
        },
        {
          label: "2026",
          url: "https://fundmed.org.br/website/wp-content/uploads/2025/08/HMV-MEDICA-Gabarito-e-resultado-definitivo-da-prova-objetiva-convocacao-para-analise-curricular-e-demais-disposicoes1.pdf",
        },
      ],
      documentos: [
        {
          edicao: "2027",
          tipo: "Gabarito",
          modalidade: "2027",
          url: "https://fundmed.org.br/website/wp-content/uploads/2026/08/HMV-MEDICA-Gabarito-e-resultado-definitivo-da-prova-objetiva-e-convocacao-para-analise-curricular.pdf",
          pdf_aberto: null,
        },
        {
          edicao: "2026",
          tipo: "Gabarito",
          modalidade: "2026",
          url: "https://fundmed.org.br/website/wp-content/uploads/2025/08/HMV-MEDICA-Gabarito-e-resultado-definitivo-da-prova-objetiva-convocacao-para-analise-curricular-e-demais-disposicoes1.pdf",
          pdf_aberto: null,
        },
      ],
      id: "hospitais-hospital-moinhos-de-vento",
      instituicao: "Hospital Moinhos de Vento",
      prioridade: false,
    },
    {
      edicao: "2027",
      status: "Portal da seleção",
      nota: "Tekyou • Edital com errata. Caderno e gabarito pendentes.",
      fontes: [
        {
          label: "Edital",
          url: "https://www.tekyou.com.br/haoc/selecao2027/edital/HAOC_Edital_2027_Errata3.pdf",
        },
      ],
      documentos: [],
      id: "hospitais-hospital-alemao-oswaldo-cruz",
      instituicao: "Hospital Alemão Oswaldo Cruz",
      prioridade: false,
    },
    {
      edicao: "2026",
      status: "Seleção compartilhada",
      nota: "SUS-SP • SESA2504. Relacionar a unidade à especialidade prevista no edital.",
      fontes: [
        { label: "Vunesp", url: "https://www.vunesp.com.br/SESA2504" },
        {
          label: "Vagas",
          url: "https://doe.sp.gov.br/executivo/secretaria-da-saude/selecao-publica-para-residencia-medica-2026-2025093014341061374382",
        },
      ],
      documentos: [],
      id: "hospitais-hospital-beneficencia-portuguesa",
      instituicao: "Hospital Beneficência Portuguesa",
      prioridade: false,
    },
    {
      edicao: "2027",
      status: "Portal da seleção",
      nota: "Santa Marcelina • Seleção CONSESP 4962.",
      fontes: [
        { label: "CIFEP", url: "https://santamarcelina.org/cifep/editais/" },
        {
          label: "CONSESP",
          url: "https://sis.consesp.com.br/site/index.php?pg=concursos/info&codigo=4962",
        },
      ],
      documentos: [],
      id: "hospitais-hospital-santa-marcelina",
      instituicao: "Hospital Santa Marcelina",
      prioridade: false,
    },
    {
      edicao: "Edital 02/2026",
      status: "Prova e gabarito",
      nota: "Avança SP • 12 cadernos listados pela banca. Abertura dos cadernos pendente. Gabarito definitivo de 15/12/2026.",
      fontes: [
        {
          label: "Avança SP",
          url: "https://avancasp.selecao.net.br/informacoes/283/",
        },
      ],
      documentos: [
        {
          edicao: "Edital 02/2026",
          tipo: "Prova",
          modalidade: "acesso direto",
          url: "https://anexos-r2.selecao.net.br/uploads/301/concursos/283/anexos/90bc1151-f818-4f24-8fc8-1813ce366817.pdf",
          pdf_aberto: false,
        },
        {
          edicao: "Edital 02/2026",
          tipo: "Prova",
          modalidade: "pré-requisito - alergia e imunologia pediátrica",
          url: "https://anexos-r2.selecao.net.br/uploads/301/concursos/283/anexos/21c15301-234e-412a-9480-58202d1ca324.pdf",
          pdf_aberto: false,
        },
        {
          edicao: "Edital 02/2026",
          tipo: "Prova",
          modalidade:
            "pré-requisito - angiorradiologia e cirurgia endovascular",
          url: "https://anexos-r2.selecao.net.br/uploads/301/concursos/283/anexos/460cbe73-5122-4e4f-a436-39f6ea6d5081.pdf",
          pdf_aberto: false,
        },
        {
          edicao: "Edital 02/2026",
          tipo: "Prova",
          modalidade: "pré-requisito - cirurgia geral",
          url: "https://anexos-r2.selecao.net.br/uploads/301/concursos/283/anexos/f3bdfe3f-3de0-42b4-ba11-836a6998883d.pdf",
          pdf_aberto: false,
        },
        {
          edicao: "Edital 02/2026",
          tipo: "Prova",
          modalidade:
            "pré-requisito - cirurgia geral - cirurgia de cabeça e pescoço",
          url: "https://anexos-r2.selecao.net.br/uploads/301/concursos/283/anexos/8774eaae-0a4a-499b-98bb-6b5b4df7a62f.pdf",
          pdf_aberto: false,
        },
        {
          edicao: "Edital 02/2026",
          tipo: "Prova",
          modalidade: "pré-requisito - cirurgia geral - endoscopia",
          url: "https://anexos-r2.selecao.net.br/uploads/301/concursos/283/anexos/c63bb987-f36e-4ffc-ba63-a60cb73f89ea.pdf",
          pdf_aberto: false,
        },
        {
          edicao: "Edital 02/2026",
          tipo: "Prova",
          modalidade: "pré-requisito - cirurgia geral - mastologia",
          url: "https://anexos-r2.selecao.net.br/uploads/301/concursos/283/anexos/fe165165-0cbd-4e61-97bd-3d814f868254.pdf",
          pdf_aberto: false,
        },
        {
          edicao: "Edital 02/2026",
          tipo: "Prova",
          modalidade: "pré-requisito - cirurgia geral - programa avançado",
          url: "https://anexos-r2.selecao.net.br/uploads/301/concursos/283/anexos/e2f56978-2019-45de-b7cf-0cafa14adb54.pdf",
          pdf_aberto: false,
        },
        {
          edicao: "Edital 02/2026",
          tipo: "Prova",
          modalidade: "pré-requisito - clínica médica",
          url: "https://anexos-r2.selecao.net.br/uploads/301/concursos/283/anexos/bdc6b30b-de65-4d09-97b3-9e45a9ad110a.pdf",
          pdf_aberto: false,
        },
        {
          edicao: "Edital 02/2026",
          tipo: "Prova",
          modalidade:
            "pré-requisito - ecocardiografia, hemodinâmica e cardiologia intervencionista",
          url: "https://anexos-r2.selecao.net.br/uploads/301/concursos/283/anexos/d502ea40-b909-428f-b1b7-529aa07f6d78.pdf",
          pdf_aberto: false,
        },
        {
          edicao: "Edital 02/2026",
          tipo: "Prova",
          modalidade: "pré-requisito - infectologia hospitalar",
          url: "https://anexos-r2.selecao.net.br/uploads/301/concursos/283/anexos/83096746-9583-4dc4-ba1d-6cdbb29d172b.pdf",
          pdf_aberto: false,
        },
        {
          edicao: "Edital 02/2026",
          tipo: "Prova",
          modalidade: "pré-requisito - medicina paliativa",
          url: "https://anexos-r2.selecao.net.br/uploads/301/concursos/283/anexos/da44d076-15ba-4948-9e35-8161d85d8895.pdf",
          pdf_aberto: false,
        },
        {
          edicao: "Edital 02/2026",
          tipo: "Gabarito",
          modalidade: "Conjunto",
          url: "https://anexos-r2.selecao.net.br/uploads/301/concursos/283/anexos/b990254d-13f7-466b-9d26-71d63221b5b5.pdf",
          pdf_aberto: true,
        },
      ],
      id: "hospitais-hospital-do-servidor-publico-estadual-iamspe",
      instituicao: "Hospital do Servidor Público Estadual (IAMSPE)",
      prioridade: false,
    },
    {
      edicao: "2026/2027",
      status: "Seleção compartilhada",
      nota: "ENARE • Vincular por programa e edição. Conferir o ENAMED para acesso direto. Evitar duplicar cadernos.",
      fontes: [
        {
          label: "Instituição",
          url: "https://enare-hubrasil-2026.conhecimento.fgv.br/Publico/InstituicaoPublicacao?Id=999c69ec-567a-4c24-b6b4-b31b11c0203e&Tipo=1",
        },
        {
          label: "ENARE",
          url: "https://enare2026.conhecimento.fgv.br/provas/",
        },
        {
          label: "ENAMED",
          url: "https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enamed/provas-e-gabaritos",
        },
      ],
      documentos: [],
      id: "hospitais-hospital-do-servidor-publico-municipal-hspm",
      instituicao: "Hospital do Servidor Público Municipal (HSPM)",
      prioridade: false,
    },
    {
      edicao: "2027-I",
      status: "Portal da seleção",
      nota: "IADHED • Prova de 20/12/2026. Falta confirmar arquivos.",
      fontes: [
        {
          label: "Seleção",
          url: "https://www.residenciamedicamariogatti.com/",
        },
        {
          label: "Prefeitura",
          url: "https://campinas.sp.gov.br/noticia/156629",
        },
      ],
      documentos: [],
      id: "hospitais-hospital-municipal-dr-mario-gatti",
      instituicao: "Hospital Municipal Dr. Mário Gatti",
      prioridade: false,
    },
    {
      edicao: "2026/2027",
      status: "Seleção compartilhada",
      nota: "AMP • Conferir especialidade e etapa aplicável no edital do hospital.",
      fontes: [
        {
          label: "Erasto Gaertner",
          url: "https://erastogaertner.com.br/residencia-medica-2026-27-217/",
        },
        {
          label: "Gabarito AMP",
          url: "https://cms.amp.org.br/arquivos/bibliotecaarquivos/gabarito-oficial-2026_1793890235.pdf",
        },
      ],
      documentos: [],
      id: "hospitais-hospital-erasto-gaertner",
      instituicao: "Hospital Erasto Gaertner",
      prioridade: false,
    },
    {
      edicao: "Dezembro de 2026",
      status: "Gabarito localizado",
      nota: "FPP • Separar editais e especialidades. Cadernos pendentes.",
      fontes: [{ label: "FPP", url: "https://fpp.edu.br/residencia-medica/" }],
      documentos: [
        {
          edicao: "Dezembro de 2026",
          tipo: "Gabarito",
          modalidade: "Pediatria",
          url: "https://fpp.edu.br/wp-content/uploads/2026/12/GABARITO-DEFINITIVO-DE-RM-PEDIATRIA.pdf",
          pdf_aberto: true,
        },
        {
          edicao: "Dezembro de 2026",
          tipo: "Gabarito",
          modalidade: "Ortopedia",
          url: "https://fpp.edu.br/wp-content/uploads/2026/12/GABARITO-DEFITIVO-DA-PROVA-OBJETIVA-DE-RM-ORTOPEDIA-E-TRAUMATOLOGIA.pdf",
          pdf_aberto: true,
        },
        {
          edicao: "Dezembro de 2026",
          tipo: "Gabarito",
          modalidade: "Áreas de atuação",
          url: "https://fpp.edu.br/wp-content/uploads/2026/12/GABARITO-DEFINITIVO-PROVA-AREAS-DE-ATUACAO.pdf",
          pdf_aberto: true,
        },
        {
          edicao: "Dezembro de 2026",
          tipo: "Gabarito",
          modalidade: "Oncologia",
          url: "https://fpp.edu.br/wp-content/uploads/2026/12/GABARITO-DEFINITIVO-PROVA-ONCOLOGIA.pdf",
          pdf_aberto: true,
        },
        {
          edicao: "Dezembro de 2026",
          tipo: "Gabarito",
          modalidade: "Cirurgia pediátrica",
          url: "https://fpp.edu.br/wp-content/uploads/2026/12/GABARITO-DEFINITIVO-PROVA-OBJETIVA-DE-RESIDENCIA-MEDICA-EM-CIRURGIA-PEDIATRICA.pdf",
          pdf_aberto: true,
        },
      ],
      id: "hospitais-hospital-pequeno-principe",
      instituicao: "Hospital Pequeno Príncipe",
      prioridade: false,
    },
    {
      edicao: "Edital 023/2026",
      status: "Portal da seleção",
      nota: "Barretos • Endoscopia. Não extrapolar para os demais programas.",
      fontes: [
        {
          label: "IEP",
          url: "https://iep.hospitaldeamor.com.br/edital/edital-n-023-2026/",
        },
      ],
      documentos: [],
      id: "hospitais-hospital-de-amor-barretos",
      instituicao: "Hospital de Amor — Barretos",
      prioridade: false,
    },
    {
      edicao: "2026",
      status: "Gabarito localizado",
      nota: "ACCA2501 • Gabarito divulgado em 28/10/2025. Verificar retificações.",
      fontes: [
        {
          label: "Gabarito",
          url: "https://accamargo.org.br/sites/default/files/2025/10/acca2501-edital-de-divulgacao-do-gabarito_28.10.2025.pdf",
        },
      ],
      documentos: [
        {
          edicao: "2026",
          tipo: "Gabarito",
          modalidade: "Gabarito",
          url: "https://accamargo.org.br/sites/default/files/2025/10/acca2501-edital-de-divulgacao-do-gabarito_28.10.2025.pdf",
          pdf_aberto: null,
        },
      ],
      id: "hospitais-a-c-camargo-cancer-center",
      instituicao: "A.C.Camargo Cancer Center",
      prioridade: false,
    },
    {
      edicao: "2026/2027",
      status: "Seleção compartilhada",
      nota: "ENARE • Vincular por programa e edição. Conferir o ENAMED para acesso direto. Evitar duplicar cadernos.",
      fontes: [
        {
          label: "Instituição",
          url: "https://www.gov.br/inca/pt-br/assuntos/ensino/residencias/medica/residencia-medica/",
        },
        {
          label: "ENARE",
          url: "https://enare2026.conhecimento.fgv.br/provas/",
        },
        {
          label: "ENAMED",
          url: "https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enamed/provas-e-gabaritos",
        },
      ],
      documentos: [],
      id: "hospitais-instituto-nacional-de-cancer-inca",
      instituicao: "Instituto Nacional de Câncer (INCA)",
      prioridade: false,
    },
    {
      edicao: "2026/2027",
      status: "Seleção compartilhada",
      nota: "ENARE • Vincular por programa e edição. Conferir o ENAMED para acesso direto. Evitar duplicar cadernos.",
      fontes: [
        {
          label: "Instituição",
          url: "https://enare-hubrasil-2026.conhecimento.fgv.br/Publico/InstituicaoPublicacao?Id=1b472a77-58d2-4ca4-ba83-028ab8c4a729&Tipo=1",
        },
        {
          label: "ENARE",
          url: "https://enare2026.conhecimento.fgv.br/provas/",
        },
        {
          label: "ENAMED",
          url: "https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enamed/provas-e-gabaritos",
        },
      ],
      documentos: [],
      id: "hospitais-instituto-nacional-de-cardiologia-inc",
      instituicao: "Instituto Nacional de Cardiologia (INC)",
      prioridade: false,
    },
    {
      edicao: "2027",
      status: "Portal da seleção",
      nota: "Edudata • Divulgação de gabaritos indicada em 29/11/2026. PDF pendente.",
      fontes: [
        {
          label: "Edudata",
          url: "https://www.edudata.com.br/dantepazzanese27/",
        },
      ],
      documentos: [],
      id: "hospitais-instituto-dante-pazzanese-de-cardiologia",
      instituicao: "Instituto Dante Pazzanese de Cardiologia",
      prioridade: false,
    },
    {
      edicao: "2026",
      status: "Seleção compartilhada",
      nota: "SUS-SP • SESA2504. Relacionar a unidade à especialidade prevista no edital.",
      fontes: [
        { label: "Vunesp", url: "https://www.vunesp.com.br/SESA2504" },
        {
          label: "Vagas",
          url: "https://iepac.seconci-sp.org.br/wp-content/uploads/2025/10/Edital-SES-SP-2026.pdf",
        },
      ],
      documentos: [],
      id: "hospitais-instituto-de-infectologia-emilio-ribas",
      instituicao: "Instituto de Infectologia Emílio Ribas",
      prioridade: false,
    },
  ].map((x) => [x.id, x]),
);
const baseFiles = {
    "5feba6e9075d4440bd41994f82d65bfe2f2f8ed44af21975ff3d877dfc6ba202": [
      "AMP",
      1,
    ],
    d4bcab85e0729976da2603a4e15a26566fdc38c8b29091789c6c75ee8dd796cf: [
      "AMP",
      0,
    ],
    eb5bcc0b91b7cdc5898b1b033726cc5fd1eba68db1b041ccf814d7359d72c7fa: [
      "AMP",
      0,
    ],
    "34d6a9aadf09464a1f69a7436791b98ee95ec1560d23f7b5f439e21b5eb53000": [
      "AMP",
      0,
    ],
    "4e6e5fd31c941febfafb5f1a186cfa7b4e246d813d7d66df91e468fab9265ad2": [
      "AMP",
      0,
    ],
    "57814e2489e91b14bcc361ebc343a7747c51155be6c5447c5837966a4aa3e60a": [
      "AMRIGS",
      1,
    ],
    "3b78e9e339a077b02ef3eedaa2ed0bedf3db0129c3e10489df0b69f010488584": [
      "AMRIGS",
      0,
    ],
    "8dbb3f6f55f66d3e260f2b90cac7e454b48b5bef3d70e11c1bd2795eadba55d8": [
      "AMRIGS",
      1,
    ],
    b9e5c173e73370b15af4ea9ce1eed9ddfa21440e0a9aa3a9c4e08e5c8ede1dff: [
      "AMRIGS",
      0,
    ],
    "006d5bd909248dbfd5e07aedd684f325f5a11db4865fa96f1590fa2c65bff912": [
      "AMRIGS",
      0,
    ],
    deb4b59855b7d739266d344c5bd76e535fa9e38e5aa1c1bac29056d5b2c34aed: [
      "AMRIGS",
      0,
    ],
    "7d712d6545524e6b5db207a32dc0107fdc4e63ca0b9e87b74e552c27322c5d00": [
      "AMRIGS",
      0,
    ],
    f65b705f97ab56f603b29ab201b185d1493ed07b70c70420c4c4155106f97850: [
      "AMRIGS",
      0,
    ],
    c873bf1b7a8db3f724ab4b6a851aec05b9127995a9d8056621ed9dc676315ac0: [
      "AMRIGS",
      0,
    ],
    "626a165c4ac59b53fb5a2b0abec16feb28efa8ed956e4b40e7a96088a2ca6bf8": [
      "AMRIGS",
      0,
    ],
    f23bad1c4d8229daece69e23d27c00aa33d8d96fd90eee842ac6f868232a5121: [
      "AMRIGS",
      0,
    ],
    "5bddfc6139a107e802512e554dfe7e3fe1b87fc2210f16b761058c0a9195520f": [
      "AMRIGS",
      0,
    ],
    "47e2b70a4f6dc63073a416dc7ac952b9bf59299b5af3a4e2e5549554df19788f": [
      "AMRIGS",
      0,
    ],
    "8050d7c328b1d8f975e8fbec4ba0dd0e7702fd6f6533a41b748b000ea678f696": [
      "AMRIGS",
      0,
    ],
    "2fcc71689f12efdcc2914faaac2f0022ea57aeac90941f13b1c34ddebfbfa325": [
      "AMRIGS",
      0,
    ],
    a65cc544082f18b762bf477117124807208ff650b15e4a2a634f8672f8366bf2: [
      "AMRIGS",
      0,
    ],
    fb91647593849423deee26338b8b484482f527382fa1a3852483951d54d2019d: [
      "AMRIGS",
      0,
    ],
    "5e386acab1a4c1ce147ec7db5ca72d113deb557c0a4c692031fa7e53e575741b": [
      "AMRIGS",
      0,
    ],
    "11fa6fcafb5408fd8e45dc8180010f7c861f973b718d0109f29623046d158040": [
      "AMRIGS",
      0,
    ],
    "21729cedc1e6735d2d932185eb2c9fa4524371f2ff4e1b2ad89a51687d54e0c9": [
      "AMRIGS",
      0,
    ],
    bec6177dcfa479f670867eaa8877001d10aac8465dc68a53691177eb7118d4ce: [
      "AMRIGS",
      0,
    ],
    aa5cfe00ca6eb7b93dd15d2e6e8ae2b84bab3ffbbc0cd96699e46a73a86418e6: [
      "AMRIGS",
      0,
    ],
    "72d61887ab2243377459c7e99fbb0083e633171cbb3203005af65dd556bbd437": [
      "AMRIGS",
      0,
    ],
    a07483b721cb8ad12285435ec18421ca27ce49ee021316ece48164757d338f9d: [
      "AMRIGS",
      0,
    ],
    ddef8320b29383dd21ded796d0c5263540fe6290478a4abf3a891d3b8f5c2dbd: [
      "AMRIGS",
      0,
    ],
    "512a4213864bafeda302065ef9fcb1ef970ac576ab21f30f270a5ed2fabaf69a": [
      "AMRIGS",
      0,
    ],
    "22b49aa9d366c2a544148d6d2e9e227d5907f76131215ea04058402c6e11cd3e": [
      "AMRIGS",
      0,
    ],
    b352ab7772fd00f395591c95f8051fe2b7facddcc97311fbdb1581d15d3494f7: [
      "AMRIGS",
      0,
    ],
    "006af4f0facb9b30a22f03810e051514828177291fceeacc5f0ccbf01e58e874": [
      "AMRIGS",
      0,
    ],
    "2be8439063b968f60ad62e85e0a320db60931961dbf1833db8a9b5bafa8555db": [
      "AMRIGS",
      0,
    ],
    a25d0aee9567994285f6a7768ba6bc571f6a5c06f14fd9aba690c93ddb314fdb: [
      "AMRIGS",
      0,
    ],
    cba9438d461ba89f48bced930e96144e37c48829e38812b83b95d46410dfc7a1: [
      "AMRIGS",
      0,
    ],
    d10cd8d7375f51d3d70a3d482fb2cfe51faf8501ab6685291e596c4b2a30d0ef: [
      "AMRIGS",
      0,
    ],
    "348c7dcc38a61b8ef5310da4e72bcd470fbad96c761c4d73a123060854bc727b": [
      "AMRIGS",
      0,
    ],
    "06edf9835bbca8eb4e23b6de1da894a2cc573d09fa06f93d75763bfb5c86b5a0": [
      "AMRIGS",
      0,
    ],
    "1960311518005751781f4c33a4705fc63119ade3fa4e1c58e1ad3b861db11c94": [
      "AMRIGS",
      0,
    ],
    "94bddabf72fad58dde9abb831b7a926569d85777f5525d625dc755bcaf57840c": [
      "AMRIGS",
      0,
    ],
    e46b14ef1e435db987904ef9fb0e3dc086223f43c63f5dc316caa7eb976e58f5: [
      "AMRIGS",
      0,
    ],
    dcd2a7a6fe52fe146b293c3294c3a881fd62968cae7099e8072551a113d0d03e: [
      "AMRIGS",
      0,
    ],
    c33980606d8816b7919ac8b86b9a5c06f62d7f260d10e2fccdd328ba8495e3fb: [
      "AMRIGS",
      0,
    ],
    "4c327860b5292213c7bab48a37f3c7444a30afa70894f59ce2a5f7e1f063c501": [
      "AMRIGS",
      0,
    ],
    "4c7f9203632b2a41310f647a68ba0b17558566a0f09aa5be800969a8102013d8": [
      "AMRIGS",
      0,
    ],
    "3b596c4125860e120b2940af45686ca2a3a1d749a469254c869b907a22c955ee": [
      "AMRIGS",
      0,
    ],
    f9bc072be98514e9991516697cd6224ac103987aee0820ba17df724af04dcf3e: [
      "AMRIGS",
      0,
    ],
    b19e6593587b16ab8c84ed675d6828f109703881933cb4add5f9612129fb8cd5: [
      "AMRIGS",
      0,
    ],
    "5e4709a112763b8ff6b2a5a5b32ae218717f7d61c5ea8b5cc1fd4a014bc48d1c": [
      "AMRIGS",
      0,
    ],
    "2a200a029010afcb6915ab5ffb505597f83b419e673892cd1d0e2d12a80da875": [
      "AMRIGS",
      0,
    ],
    "61e4398c191f788c4c9e082d54ae95c390b2da3e55a614477a31955a540ae622": [
      "AMRIGS",
      0,
    ],
    "66f423f2b46a6efdee30ef1dffbbb0a7dfc78eaed951301bea6910c8635ff2f9": [
      "AMRIGS",
      0,
    ],
    d092368a80af82009c2f11c51d166b1d5e35e6e2829fdf615b7e3e8fdbf79885: [
      "AMRIGS",
      0,
    ],
    "74344a117a33cce4ab2d513af67d50ed061ebe2014edeed78822bdf565f4ee0c": [
      "AMRIGS",
      0,
    ],
    "58a1bb58a0dbf89a70b95b2199d72335ee80ea134f4be633ef616d489157f2e3": [
      "AMRIGS",
      0,
    ],
    e7988450bfb2815d6f5243b699856a718b0b3fdd33a17eb22dee8a38f88657f9: [
      "AMRIGS",
      0,
    ],
    "0b78beee3f580315aa2de66430b7a2bfd8f488b5658df76d9a5a58ccb0047dbc": [
      "AMRIGS",
      0,
    ],
    "1fa364435d370b1ccb8ffac3916f70aa05c29bcf42993ebc6574ccf78bc5fe8e": [
      "AMRIGS",
      0,
    ],
    "0327999be2d42cd144ff426780fea88962656fbe87728cc222f4ec35968f8f13": [
      "AMRIGS",
      0,
    ],
    "15f4e3460887c5cae905de1e964509eb69a6c162b3134fe867e785e63d446948": [
      "AMRIGS",
      0,
    ],
    "98f1106b81e095da308718ae2cff6f813556f37546df66710fb2dca11c828d53": [
      "AMRIGS",
      0,
    ],
    "1051fc1b9697cc002cf32f439401f2c2cb67bf366805b44c9f245110855e8224": [
      "AMRIGS",
      0,
    ],
    ccbfacb4cae0846521b8c36ea13a285e9a6c579eb4836d28564e89fcfb4e407a: [
      "AMRIGS",
      0,
    ],
    c5fe15fdc8c30f939279a9a75fd471ed5e19fbdd594c19b56ba896c4d2bf1c8f: [
      "AMRIGS",
      0,
    ],
    "0a73e58461fab2a194e4e6a3057c4cc04513521f4365de01406df885da081d74": [
      "AMRIGS",
      0,
    ],
    "2842d53adb2178f70275870dbb43c4d6bfec7c3303e27067a5101dcfeb026d93": [
      "AMRIGS",
      0,
    ],
    e8107250870e767e3c10bd1abe7a25494606bed0d348a77603c7afa2057111a0: [
      "AMRIGS",
      0,
    ],
    ce2b3473afbc88276c74bc5db7a7444eafba96b3569769a3d946d1a1f20d2e1b: [
      "AMRIGS",
      0,
    ],
    "691a9dda8d1a9b0b5bce2c26cf9668220e0ace3c9e60dc6b2d711057f442256a": [
      "AMRIGS",
      0,
    ],
    d564f91bd885aa4fd6630c2c30a9ce739b1bb0f5a5de7b21df0132b94a68762f: [
      "AMRIGS",
      0,
    ],
    edb4ff7729f13069f2761996ba2e2f4369a4fbb91b98162ec17677245d5a628a: [
      "AMRIGS",
      0,
    ],
    "868dab3e00cc146ddca8a173d0aa65f454d6b5dbf5a8ea9b1683710ce0c75ca9": [
      "AMRIGS",
      0,
    ],
    "69b9234a1a20ca056a3a3cdb55b5acbd0677de75fa6b8bef0e9162ca0987f236": [
      "AMRIGS",
      0,
    ],
    "29494d3725439f0390083b25bb2b57ca0a13737fac036899c0649e9066a1e1ac": [
      "AMRIGS",
      0,
    ],
    "4626eb7896a84bd709f4fab871c13fa02f12d8d9c96f5a69e9f7aa633420a253": [
      "AMRIGS",
      0,
    ],
    e79ece0aa0ef7c0ef6ddb74c2db9653e68b79f585c3fa5c2a6af0f3174dc6fdf: [
      "AMRIGS",
      0,
    ],
    "9d8c83b185edd89821d285c5aaa3c7588fbd3e81611b786f4285c21633d2fc43": [
      "AMRIGS",
      0,
    ],
    c01c7bf527ad1b9234b008dd5f512685981e534da3a552d8affab041c270401d: [
      "AMRIGS",
      0,
    ],
    "77e47728c0f1263fe2fc813f308b631d5db0620e973a371d714b8adcbec44d96": [
      "AMRIGS",
      0,
    ],
    f7f7239675baf0c5aa3f0cc48ce1e76348514de42b583582cbc219fbb5af5223: [
      "AMRIGS",
      0,
    ],
    "0d568e9c28cf71bc8f2fca4805ae89e46320c946d685de0510844b2a88f6cbc0": [
      "AMRIGS",
      0,
    ],
    "2bfaa0ffe5acce32ba3d2af8930d85d53313040e367b834318c7d84c3a9a8dae": [
      "AMRIGS",
      0,
    ],
    "58b875ae967e29ee6655c7b463f00b7e6b7de4ab29e1637d01fce5870f9000da": [
      "AMRIGS",
      0,
    ],
    "842aeef46884be11fb666a3b66df2349199f7f4a157a35a92930c4034eba92b4": [
      "AMRIGS",
      0,
    ],
    "7ef37829f44507d607e4bfd0404f1cc52dfc9784f9a0d19545f50702bebfeeed": [
      "AMRIGS",
      0,
    ],
    "5e3dcfd2932e4058fdfc25cf48746a27ba234703bab3b72cad0a1687a02fea99": [
      "AMRIGS",
      0,
    ],
    "2fde373fc6611d3855566bf6827f731b3c5b1c7fd0bf2ded74ec25c100e8d983": [
      "AMRIGS",
      0,
    ],
    a4668b7ef7b48f529b91f66550787f0b32004dea416fb2ae9a63dadbc818d64a: [
      "AMRIGS",
      0,
    ],
    "70455f6ba307341ab2dbb7399f10a8ce417f86b63c0454e2bdcefe4802a1b91e": [
      "AMRIGS",
      0,
    ],
    "5f21ecfddf01c541ed882c8390050686e031df1691a0610eae22f6b9178e3e9a": [
      "AMRIGS",
      0,
    ],
    b28b52f039f7c13b5f6a9f895c3961a0051bbaf0b942c015f2ba25e921a0e4a5: [
      "AMRIGS",
      0,
    ],
    f32bfc3351ff7483eeaafcf2aa09fc95b6620d11597430c9fd9b8c476b05bfd8: [
      "AMRIGS",
      0,
    ],
    "45d1d03c1ec02c49b72a51cf88d5b429eedc4a6ecf6f38ae23dc24bc034a3e96": [
      "AMRIGS",
      0,
    ],
    "6a4e6a2098507d0188b81a835ab9e47267db5c58a578753f0bd5db53761f1071": [
      "AMRIGS",
      0,
    ],
    ec5e84e79f143a9e0325aba2c75e47e8d8f18a1aa321fd10f63d1f3d031e19bf: [
      "AMRIGS",
      0,
    ],
    "37cf4c6f5158317933e794cf42dbb5c28c85854dbe6041073effed99f8bf2757": [
      "AMRIGS",
      0,
    ],
    "72d526667c619e75deb19038a6eb3a3a7a007780827b930e688c327e46ba890c": [
      "AMRIGS",
      0,
    ],
    "8bb1396a517c2fc2dfc26c863d96b57d4bb4159d9bee9892c4d411b09fcb33f7": [
      "AMRIGS",
      0,
    ],
    d6bd7708b8c16269b09d85f7c65dceeaebbc3b47c20eb8ea4a35b1b28f397b6e: [
      "AMRIGS",
      0,
    ],
    "0faac285ca08cba9a49d602515f08103c480048ebb223bb29dfb067d5764dac2": [
      "AMRIGS",
      0,
    ],
    "58e29940fab30ea329bfcc09f5ef5bc7afef32276d762d38eac75168df7185c1": [
      "AMRIGS",
      0,
    ],
    "2da17b142c8f96553083ddccc4ad79ee2d70df8bc52b112ac111b86508bbcb50": [
      "AMRIGS",
      0,
    ],
    a313c5f715730e511629cb721ffab124386e2478d382b3700933af63bd860461: [
      "AMRIGS",
      0,
    ],
    "534b3ad7d1f10d7bb5a4cd940ebfdf05c8db4cfd80767fffb3e7532858a5bf36": [
      "AMRIGS",
      0,
    ],
    ce6bc55b33e23b4e035c1a462f35d941fe35745fa18e749e3d65434537694cb6: [
      "AMRIGS",
      0,
    ],
    f857dad584cb9df419f93883bd10065ed889e53681095afd9cde840492a9f21c: [
      "AMRIGS",
      0,
    ],
    "33e6906a071d18b288aa3b71d6a8dfc5550c533d81d40f043a060ed0f7e06a40": [
      "AMRIGS",
      0,
    ],
    ba7d48df6f1c61be86453ce38615b834c5d29c9e8d8567312638e69f3e773ab0: [
      "AMRIGS",
      0,
    ],
    b3de1694da9c41ddab548446b7df2a98fde3fb307def60c2b16aab4253c71941: [
      "AMRIGS",
      0,
    ],
    c6d7a922e8adaffadeb1ee9f3fbdddfdf8f456337481a2b5fb09e23221fefc20: [
      "AMRIGS",
      0,
    ],
    "6d500752425f5e4ee8b6f22a5332c7757dbd0511bd85ac59e88261b26c86bce5": [
      "AMRIGS",
      0,
    ],
    "0849c44d1dcbfeca93b6dac475e6eb5f80fc56e3ddc23367cd924e717ba2b029": [
      "AMRIGS",
      0,
    ],
    "538e70a2123c46ca35c0ee2d31d5639f109ae65355ec86226a33ccb0bf37284f": [
      "AMRIGS",
      0,
    ],
    "8025e7947111ca62d3edd37af751bf701c344bdfa6381b57ba8fef208aeabf6f": [
      "AMRIGS",
      0,
    ],
    e62876f884c03e2a4fed6d657753eb28e8568f61886297b3d786a327c814e05d: [
      "AMRIGS",
      0,
    ],
    ee5492da1ebf8bbdc51bde857219c3fc342cc4c6890e0002898aa80f191a1922: [
      "AMRIGS",
      0,
    ],
    fcfc636555a13c0434287036391251b7a515617209ead451d0492c108a4a965c: [
      "AMRIGS",
      0,
    ],
    "8158f46677302350cb82eeee657681dc8039c4602251866ff59ef9279224b986": [
      "AMRIGS",
      0,
    ],
    "47c7814fe66b667ac24d12b5669c20193ca9cc9e2b07e40ba44ff3355ae216d6": [
      "AMRIGS",
      0,
    ],
    "4fd9d7b8717c9bba0d2ebf7dfd102f2f5091005ed8740d5e0dc21424390e1150": [
      "AMRIGS",
      0,
    ],
    "270308a901f2d49898b53922d32aa8fcd55ec50e01af2a209beb25b3d051a87f": [
      "AMRIGS",
      0,
    ],
    fa8bafea9ff2c3201dff9c1b359eed01b658d702bdeeeb9d3aa9d701cb9c0986: [
      "AMRIGS",
      0,
    ],
    fa1625d0bbbc7f84895639501bef8c4ec51b5247fb3fcc2d487cec9be80af48d: [
      "AMRIGS",
      0,
    ],
    "6016e7a23951fa11edb9b3b61c5775429b84d96e3b4c006df679036ac5f98376": [
      "AMRIGS",
      0,
    ],
    "4f9c244f26fb4d0d0cd740b3fc0552b92663681f4613a78600e9fe914aa72ea4": [
      "AMRIGS",
      0,
    ],
    f2d1a78dc55000a088a6751e783c362e3042091bb4e5c9737406f3b222a708d8: [
      "AMRIGS",
      0,
    ],
    "1f52cda8c8347e5930032bd4157c5ea14c46b2e1f737cac77019201aa90892ad": [
      "AMRIGS",
      0,
    ],
    "97652139ea57d39808dbc146b8ded7001316b7b011866c07fc0d9172191ff228": [
      "AMRIGS",
      0,
    ],
    "7f159195679a51106e04e0367059c41c1cfcac07a26e251ec2888750798b9837": [
      "AMRIGS",
      0,
    ],
    c837508db72d25eb767ab11757f3444ea7693063cb408a15e027b694a7e0a6eb: [
      "AMRIGS",
      1,
    ],
    "358b5f8c0cd31cca5db3b4f8c153e972cf44b75031ba46c5bdff1de43682b3f1": [
      "AMRIGS",
      1,
    ],
    "73b87de3c053b2cdf1261eb30dea1dabd35e785a56cf32b159e948a7ed14084f": [
      "AMRIGS",
      0,
    ],
    afb351dbc04685d69d250f259dbb60d08f9c9aae3f961e8098c52ba7b471a625: [
      "AMRIGS",
      0,
    ],
    d417898729b39a4a3725f570b83849373d68cb5cd33282c0a7d057668b4109e9: [
      "AMRIGS",
      0,
    ],
    "5e60d8fd18aac18d078c1048ab6b23a50f9448372b85b97a0142ef86e9eaa455": [
      "AMRIGS",
      0,
    ],
    e6024cadc382fe76ceba28d2e9aa287a0a3cb5fd8f2d8b700c42fc0ea34f2910: [
      "AMRIGS",
      0,
    ],
    "5ab22f3dc24e6539a41e63ba9a638d5db63e30ad5a3340b26e521e5d5935a7b5": [
      "AMRIGS",
      0,
    ],
    "6ee9dd8f49f94c5da8fbbb614bf53ed5ca56ebb8f314b9aba7a03543b1c84a25": [
      "AMRIGS",
      0,
    ],
    ff632df1ed86bf3c6f70caf2ba85456b8f9e4f83887f78837338e2f2338507ab: [
      "AMRIGS",
      0,
    ],
    "8ef8d4fabf0c99f5fa9e8b83b7719c8975fa8b4d96cf61ebcc6a6f9495291c94": [
      "AMRIGS",
      0,
    ],
    b9173ca27632be176d5dada22c4e27cb59d080488028967f7b96bf316ce3f9a1: [
      "AMRIGS",
      0,
    ],
    c8c584fc0669c3bc0dc6f38a2eab59d1e28682965d86ecd2fb792ede978d7982: [
      "AMRIGS",
      0,
    ],
    f9559cd72a2ef2aecb74e56fe8899989f262ab5d89966e3fb3a9dcb09b00ce00: [
      "AMRIGS",
      0,
    ],
    "655c434682e6545d296b804ebceb7692369fec81b5051d2e9fcdbcec1979c8f8": [
      "AMRIGS",
      0,
    ],
    caeea223ea9e3f13baf1ca5535f2b050c0c069a35bf5012adbe3a63cceddc854: [
      "AMRIGS",
      0,
    ],
    "6092765a55f09c823589471610e0b0e1aded92a96ad8063e7c5bb1487d3df43e": [
      "AMRIGS",
      0,
    ],
    cda55d076c85f08a0d622c053462e0f833c5b601d21af11a2fb355e964897407: [
      "AMRIGS",
      0,
    ],
    "1e7075a17d19ba6b88dc197de7583ad5741920867b98beb5f9784141497a0704": [
      "AMRIGS",
      0,
    ],
    "980dcbcab71d1fa6c2ebb425ac648e65d98d2794f7ef6b5f85075b32946016c5": [
      "AMRIGS",
      0,
    ],
    afc57694524380cede178d68e7f2b7a6125512f77a4a14a1b2ba011348f43031: [
      "AMRIGS",
      0,
    ],
    "996398a89ebafb56e0a6311385223b73bc056eea841fb09baf4e0bf737621ab1": [
      "AMRIGS",
      0,
    ],
    f9cbace457b3a5dc08e8315747037cce709ca963f3086d58b5239cb30f9b837b: [
      "AMRIGS",
      0,
    ],
    d9ca0b4a0f6b4f2b19fe5ecc1a46cd86c0e307c6c010bb61780aa67ebf76e0a2: [
      "CERMAM",
      1,
    ],
    "3494781b2389f78fc53acc019247ca06356d318a960ce40a65ca404a8c52be54": [
      "CERMAM",
      1,
    ],
    "68f9d0eb1bd693f57e8444ccbe0317cb68698f7020bb1e194d601f590586326f": [
      "CERMAM",
      1,
    ],
    "782eab81460a7049469dcfb2690b82cef651b1770aa24a2599997571dde89c39": [
      "CERMAM",
      1,
    ],
    a8ae6de1f62864e006ce45b7abd5d91f53d5acb49242af7a9febabb999d83691: [
      "CERMAM",
      1,
    ],
    b950a60ebaca4a1108a02dec47ef06668bc0cab1c7d0476f6c0d9813ac7ec1e5: [
      "CERMAM",
      1,
    ],
    "94b90ca196299f7c9b110c79cfc0cbc4102557e1b3b348f4296eb991059f2939": [
      "CERMAM",
      1,
    ],
    "9b5f5c8f31038d0b6e6ca8cdc312c14721be37096c27bb755c9026fa119f9cda": [
      "CERMAM",
      1,
    ],
    "8fb7558011cfce44e70a6f218e59add3ab9df7f2be7dee1b174743596ea4b918": [
      "CERMAM",
      1,
    ],
    "8c89cf7bee626e2d3803e7e7456a6497b918dff05b9a3b4ae7fb4cdc18e8c8dc": [
      "CERMAM",
      1,
    ],
    "71c65deafb38c82e8a7e86c5edc2465777baec5a42c6eea6065e87696d6e54cc": [
      "CERMAM",
      1,
    ],
    "03c100d6f6f60c8ac21cca37f4217bb35b7548f8cd1f63d8a33f8a1f340f520f": [
      "CERMAM",
      1,
    ],
    "2f0c54a8c4d98f272865e8e2a2b21589c391ba612a64cdf60d088ead5f9952be": [
      "CERMAM",
      1,
    ],
    "4912209cc8719aeb12285894b2f057041c29203a4597b20fa38193fc90499565": [
      "CERMAM",
      1,
    ],
    "857babe844a0d9ba3bbbdd9b6ed44a9f070d94ff57a190f3ff15066b39e78148": [
      "CERMAM",
      1,
    ],
    ab11198b6593475be919ad10f1410e238014c8e1c92aa8c75e999bc4ebeec0b8: [
      "CERMAM",
      1,
    ],
    "2393f423d5bfc404d424d68d7767d7432f922ba8025f799e7a5c6d319a800bd1": [
      "CERMAM",
      1,
    ],
    "168ac3fae8c0a26f0505a58df0370c1ca623bc089c7c4b386af8e7c71e80508d": [
      "CERMAM",
      1,
    ],
    "25ecce7e640274a9df06f24c5bcdf1d445b54bd4c79afeb41ceeb8a842cf1579": [
      "CERMAM",
      1,
    ],
    "085a354ae11a2ea7f5840b38806a56a3292d89d089f9e22024d7a27058c03626": [
      "CERMAM",
      1,
    ],
    "4606bac85d5a1f966c6d9d66ae8eb4e9de486cc284bfd971dd24370768581291": [
      "CERMAM",
      1,
    ],
    a746d900812233988bf24ff9e3f8108e1b3cda2885bf2a974c52bbbceba038de: [
      "CERMAM",
      0,
    ],
    f6337de34472b53aaf4507f7515bf9b48cca63b2842e49885bedd2815567f5e3: [
      "CERMAM",
      0,
    ],
    "2992195434abb0ab14d5f156e45c5079cdfeff003049886337809ae9fb5a6561": [
      "CERMAM",
      0,
    ],
    "57dabe8d5b47419f3fc583cfa3b9eadf68cf448ffe820007ccda476c936ac472": [
      "CERMAM",
      0,
    ],
    "507c2e62f383552c43be51606a926f953019b8ad7cc30c982579e8b14bfe690f": [
      "CERMAM",
      0,
    ],
    addc6a495d9a6bcd6b34c4533cf1ba24fa53553cac682ec1d2c189ac7fed67f3: [
      "CERMAM",
      0,
    ],
    efd3d64e78bdb0ce3b11e574988a91a9ca0a966a43e36e101729b6ac1349a542: [
      "ICEPi",
      1,
    ],
    "693f9bc898d0471382733539ed91db580ed8549f18e7ea41fe91c8e84a1b9eda": [
      "ICEPi",
      1,
    ],
    "262c31ff1ae09d7165ceac39bb41e62742aaed979f3f6fb7481d71bdf5819927": [
      "PSU-MG",
      1,
    ],
    "9c430645898771d5a78a9b960bb9150f56a0e5e034e6536ab44bd51b86f40211": [
      "SES-GO",
      1,
    ],
    "39f70a4d8729e403f99c19e0b191232cbf8095dfa05a4b28d3bba5db42503dd0": [
      "SES-GO",
      1,
    ],
    "38ddb83f8246cdebc118293245b84023f09c6cc1c7e1096df18ea88a9bc0a466": [
      "SES-GO",
      1,
    ],
    "93bcece7bd6f3a437fb7ce15b79a43f1a475bf90691f6fe9704bb704ac821097": [
      "SES-GO",
      1,
    ],
    dbc8c01ddfcc73bc7774466f6f04f064205a36d963bb9c3ea1e5d2f9e0af714e: [
      "SES-GO",
      1,
    ],
    "522e03f69dea69ebb0ad154828080bab6be6f3870bb385d8820c12c41042006b": [
      "SES-GO",
      1,
    ],
    a3aabfdea2a9beecebba91f3793c8abec937e5a5770b7cea0e3ba99eb831f860: [
      "SES-GO",
      1,
    ],
    "16c93c0ae077379acad2fa66675665d20fe521ec57a3b170aa0935f4a8586417": [
      "SES-GO",
      1,
    ],
    bd59783c57675c6e10e462dba9ce97145b935181a9136cca9e69bd5bc740194d: [
      "SES-GO",
      0,
    ],
    "59c5552d30d1dbda90bb5e1642f439a37e7e27c1c859ed0981378df8ff5b499b": [
      "SES-GO",
      0,
    ],
    "20116d839abd153522d1fa6b12a0ae457b4f91b9483969c5b2cffc1a5a4cca51": [
      "SES-GO",
      0,
    ],
    fcd4fdf03d5b8eccc74ccd4390e094c0085b45d2bc954f1175ca35ce9604f285: [
      "SES-GO",
      0,
    ],
    "9c617e4c1e45c8131666d479fffa1c88323f893355bb17b132cdaf1b1c60bf1e": [
      "SES-GO",
      0,
    ],
    fc456402d9be6fb891d9de3df60b5d5e07e8794216a13c058c84a126da774025: [
      "SES-GO",
      0,
    ],
    a8752041f03391eb2a95e46f7fda36338f8f602923e2309a427cb373dfb7bc83: [
      "SES-GO",
      0,
    ],
    "3f87ec4f9b43dcbc6a97b7c29dfb6b52aee342100b46e2bb5b6696eb76fcfa21": [
      "SES-GO",
      0,
    ],
    "52b2a43f983f912e9ed0bc8033369c66989ddde3affca7c2f0b757421e889f37": [
      "SES-GO",
      1,
    ],
    "2e3a5268ae18f233949089680b3f22230abedaf6461c495a2b28023c79443c76": [
      "SES-GO",
      1,
    ],
    d3cfa8933d74ff23989d0168d378f12108ea7db5c3c6ff98b11a23e8ce0828dd: [
      "SES-GO",
      1,
    ],
    c42088b1140359a449d639ee4ae71bfc23e76632f914c24910030fc80b3b8134: [
      "SES-GO",
      1,
    ],
    "4aa5fd4d3baa9ec88b4272fdf80c08a15c636f9a2a63ef503ee9811ccaa6831c": [
      "SES-GO",
      1,
    ],
    "6645afdc817b8af45e722f9f0ac16e8f0dd849393e7179a199b030f67c60fd69": [
      "SES-GO",
      1,
    ],
    d7884d7e2047add4eb753d3f9163ece2db20051c4b80274337e36b33a5c6c995: [
      "SES-GO",
      1,
    ],
    "01da9ca73a950f90e487e9f761f6be7e6a7712f1cb26d92472c8f5f6abaf9757": [
      "SES-GO",
      1,
    ],
    "315c11103d7b66a6033a0c84fbd89abf09bece116310c62ac59cb1bc80cf53f1": [
      "SES-GO",
      0,
    ],
    "2fac550d042b4bc1981b4c117c060cb178079ea9b52ecb26bf6b13bb0fd4d42d": [
      "SES-GO",
      0,
    ],
    "54449b4120cc70e2e3f39013905d51f8cffd02d33ebf4ae6ed8c053b7874979b": [
      "SES-GO",
      0,
    ],
    c4ca44217abe6031ff0b7befb9f0cda0356e995e1f00aede67ded1ffbb3d086c: [
      "SES-GO",
      0,
    ],
    "0794f3645d2529d94cc80ea9ff7ed47f331e9c80d2a8855cdfb88fc532e665d0": [
      "SES-GO",
      0,
    ],
    c8a0c5bfaa7962b52ad15321de360393d246eee872dbf9fec38435463af06859: [
      "SES-GO",
      0,
    ],
    "9ea4eb0dafec0bc69698b592a824fadb526a2b87e9ab58d6aaae5c0f636bb02c": [
      "SES-GO",
      0,
    ],
    "64ded4d8775c86660fd15e387028b18425b1f50d2b125ca4925c69755649412c": [
      "SES-GO",
      1,
    ],
    "5803d1e36ddb1d27865e299cb69f820b7fe3f98a5f75fc7d155ac847ae4eb22f": [
      "SES-GO",
      1,
    ],
    "0cd73b7278b533ca82b46e22086a990dc1d990b74b40cc4a3b035dfa35751646": [
      "SES-GO",
      1,
    ],
    e61cb435cfd3cfeb69a5c105c7c3b5875d334968c43f44597790ca9e1ec9bed2: [
      "SES-GO",
      1,
    ],
    "4adeb23a60161d45ea29e5f5f1e68bb23312ea0dde5b3196d2c234d5c497f22d": [
      "SES-GO",
      1,
    ],
    "3d130733c1949473d444f23b736c44882636b464bf49486663825d70e907179f": [
      "SES-GO",
      1,
    ],
    "8850a3b7352bc3f21b005da1a4dc649b74e9075f08d56ed4617801d4199e5c1f": [
      "SES-GO",
      1,
    ],
    "6ed732fceefa33a0b42f0285b631bff207d79992c20b17ffe795df1404f48209": [
      "SES-GO",
      1,
    ],
    "9bc73800d3d506ab3d29b9b716ce76ec74cf628f5f3c8e64b04ea0c77dc8f0a1": [
      "SES-GO",
      0,
    ],
    "87d164b136f87ca8918e1a63e52cd976f66a6a8acb3aa24992ddde6545c591d6": [
      "SES-GO",
      0,
    ],
    "29cc88be5928075f479cabf6ff1ff1f79342378956e787149e5fa4bc2ebc7bf6": [
      "SES-GO",
      0,
    ],
    fae2c457a61647258dde9e38d4f49c48de2e8e9af2e765ca5633aa28c32403ff: [
      "SES-GO",
      0,
    ],
    "567695694d27e97b870b10e3578beef134deac6493d4d24542a1955ba1471873": [
      "SES-GO",
      0,
    ],
    "3d2a70449369cc3337a07bcbf6794308c274de84078e7453f58218758f383075": [
      "SES-GO",
      0,
    ],
    "4ad0d2df8a50bfc4fe1fe537acbc127c61f5b9863916be1ad0b23508e654f6ed": [
      "SES-GO",
      0,
    ],
    abfadda475ed73554bf8d55d3a2744e33d2ed77a583603dbfadd10c6cf14e0c0: [
      "SES-GO",
      0,
    ],
    e21ef9f519b0931ee3be6fc210eab9eb6a119a5ffb8805c7d61d35f4732af3c5: [
      "SES-GO",
      1,
    ],
    "6545394d80a8ee18a72a039a2a962d65541a112f52b0e542edd2d440f5407855": [
      "SES-GO",
      1,
    ],
    "35bae4da17dca8c1b0453d465c2ad1c55d77cb0a59d3b2e4b26d635870d0afe3": [
      "SES-GO",
      1,
    ],
    "258b6b6d8eba2b3fa7767f132df4ed339f52fce24732bb9db9cb87f4f0d94f72": [
      "SES-GO",
      1,
    ],
    "6599eae1dfad1045225623250e2b35d7325d26277cc762cd5dd9d00b0fad8408": [
      "SES-GO",
      1,
    ],
    "1c897fbace7bc30c0c75948680d40c6528c3ac353d11ae7c0e18ebe6b1615559": [
      "SES-GO",
      1,
    ],
    "99f5cd545b213f9acf193c8d8a0182fd3e01e0e65901b6ba275746b148f1757f": [
      "SES-GO",
      1,
    ],
    "7c17d5130b0617c5060163c66269598512e042a850f20c9f11a7d2ca6b8bcb58": [
      "SES-GO",
      0,
    ],
    "47f3f836adea7d7a1200ad6ca8485537555b90e6977459f4168e3f7c9f710e88": [
      "SES-GO",
      0,
    ],
    "92d669b57a7ae940fc2851bc9187b70fea1aa9ff71e763ef51ed38f1fe3be2bd": [
      "SES-GO",
      0,
    ],
    "255ff15e2d08dc44068d8f1a17202a1ed3ff4738085d08fcb69042a1130c63d3": [
      "SES-GO",
      0,
    ],
    "76968ed636fe483bc4fb319dd41581505ef77eb12d66749559df0b569df6b51b": [
      "SES-GO",
      0,
    ],
    "16ea471df1808b988b30fc27c034243666e2b57825a4b44a38388d306eaced3a": [
      "SES-GO",
      0,
    ],
    "39a5f2c0c939673aad64527093afb5d2e45bbc2bf103b69fb57af7bd9145272c": [
      "SES-GO",
      0,
    ],
    ed25c9643a43405accff6e6e0bcbe46bbf97063024fa62365997771fbd2fe24d: [
      "SES-GO",
      1,
    ],
    "9c84fb44d3ca05ff892801c56fa9938e0a4aced8bff1dae42732e03e992d2020": [
      "SES-GO",
      1,
    ],
    e30832426fa5c36e587a68636b2e3c7cf506f30fd5aa9cba342efbea38a27f7b: [
      "SES-GO",
      1,
    ],
    ed2d9df3d96d993ce8173a63eb7ce492e17daeac72dbfd9fe7b66fe9a484d7ee: [
      "SES-GO",
      1,
    ],
    "5380893e51ee7edd64e2df2a6ad32fa3088fe42af79659bd08c2fc63f7ea8040": [
      "SES-GO",
      1,
    ],
    ee3872137da7224ed0c944a947bb87dbbbf7074323d9bd54708347013fc057d7: [
      "SES-GO",
      1,
    ],
    "682498d7cba2d49ef207c1a0aba066ef123f5fed1168f5e984c4ad3eee77e252": [
      "SES-GO",
      1,
    ],
    "591556d985f5a3ca87bc94b3eab12772dfd11593650e88c0423dc591afd0d00f": [
      "SES-GO",
      0,
    ],
    "29d01f7e4be34a25b3f999f6d810e3f45f2efc6e38458f48d0a6e51d6f2a38e6": [
      "SES-GO",
      0,
    ],
    b140e1bb56a4956dc8a5923d73a7981c27455ad3b5e60b341ec94d84e2117027: [
      "SES-GO",
      0,
    ],
    "51e4bdcb043906da4e0b993cadf8c61f148bc80f80cbb62e2213508f3e7b1401": [
      "SES-GO",
      0,
    ],
    "65d8c1906791748a7c12117d0964c453657922df9a671ead2bffa5e844369fb7": [
      "SES-GO",
      0,
    ],
    af3167139302f00f856a7d3e30878d7a39a3a7df2863bf49178f0a3eea7763a3: [
      "SES-GO",
      0,
    ],
    "05242df36eb0a9eb685dbaf849dd67d5b36dce41d60a712d4fbd883fdc57f33e": [
      "SES-GO",
      0,
    ],
    "3fe4d12450ee78866e2deeb9f93d19e839426285b381da3723482d999940776e": [
      "SES-GO",
      1,
    ],
    c8ecaa0c49e307486defa60914979085b645f07ef467efe0d42a4661826b3419: [
      "SES-GO",
      1,
    ],
    "720e0b52f971e3ba649c5df14560ee871d1ea04acac71b4e833bdcbc336bcabe": [
      "SES-GO",
      1,
    ],
    d8f403b782715ee5aa5f02112b05e16bbfba8e7fa3c8785e1403d85ce481428e: [
      "SES-GO",
      1,
    ],
    "2ef9a203254fae083ca83e06385f508cbeadc66f67392e025bc9827c42d4584d": [
      "SES-GO",
      1,
    ],
    "085ec4f0d2f7bf0a5063eebec5ed8a2e00f0640c90f5df684925eb6c81012e0b": [
      "SES-GO",
      1,
    ],
    "8e3efffff4dd78740f695eec99db80bf9d5aced567db96372498ef595ee71818": [
      "SES-GO",
      1,
    ],
    "9501a976083f33a2c96f71cab941f7228edac6f2276680c9408712d1b0a08e4c": [
      "SES-GO",
      1,
    ],
    "9c81f56223896e2f16155a9b068feed5464be61f26654d57e862e34b5294792c": [
      "SES-GO",
      0,
    ],
    "6959f9afbdb607c52c98f096cf561dc78cc4c9aab778c7ad2dba7f311590c03e": [
      "SES-GO",
      0,
    ],
    bc47034af1bc6d4269b3c0cf631c705b31629ed862cf008945d12647b9867409: [
      "SES-GO",
      0,
    ],
    "4b5697b3a3d83b87dc829c24b82a250c1ed7ef4f18fd57bfa29a2cc61888ede2": [
      "SES-GO",
      0,
    ],
    bc88c221c20684c3a596dfa8d1cf25962b3d5139cb70b1046acbe0052269ba1f: [
      "SES-GO",
      0,
    ],
    d6f863f872ac9cef82330105bf9cc07f00043d31f8041b27bde85e3e305f7822: [
      "SES-GO",
      0,
    ],
    da2ba56aeee2a38f1e81882d4a34e96f9c7c965e19a2f638a9ef6b89911f2036: [
      "SES-GO",
      0,
    ],
    "5a37bc5d267af4c7e37bbd987d7155b6fdbf7d29ac0db8fb0f7bfacc6cd5e91e": [
      "SES-GO",
      0,
    ],
    feb9920077cbad1905832d5c86d57a0690fe24f60dd9cbfbb47247e0dd95a6bc: [
      "SES-MT",
      1,
    ],
    a35a76a8a9c71ff07410ac70ea63a1db797f16abc6622c10075f1e2aac6cef03: [
      "SES-MT",
      1,
    ],
    "75df63ead8495c02e7c8944c4a6925aa3884f9dd754a7d0fed97cc9a85f5c4f4": [
      "SES-RJ",
      1,
    ],
    c0dbc135d237155e41de37fda1bbe814c9090f8337da74ba14c57ffaeb265656: [
      "SES-RJ",
      1,
    ],
    f53b1cae997edc52af41926533c7abe024f81bdabac02ea7464d94406b3297f3: [
      "SES-RJ",
      1,
    ],
    d0f829ad32ce0bc341b079c23cfd72602db13331e52a6a1fdfde1d2d9abc1908: [
      "SES-RJ",
      0,
    ],
    edd6bf7f6448916fe9b2f1ede4924924e2bb1c06cb2947715e6512ff0ee1580b: [
      "SES-RJ",
      0,
    ],
    ac1edb839a0d73616443b6fab1cd5576dcc6362e3da27a2ff255a57f7fe19a29: [
      "SES-RJ",
      0,
    ],
    "43e9d51fb4d2b44f7da493e07168effcf5af25e08f5a296f74a691935b269126": [
      "SES-RJ",
      0,
    ],
    "87fd12dc151bb40d40520b59bd7bde2b908cbc1a4ef93db5e2723bcc07b67e5f": [
      "SES-RJ",
      0,
    ],
    "3e023af5e73883da044a011fd926fb94513026dfe8bafef42a4f1f313d249638": [
      "SES-RJ",
      0,
    ],
    c6149a8a7faa3c5ccd3c39ebe1bcdcf77031e1319b06230e2b1d730cc089af97: [
      "SES-RJ",
      0,
    ],
    "0c5699ab9f512f6306995f7c515df6a7cd26dcc169c9d7da0e463b3dbce60e9c": [
      "SES-RJ",
      0,
    ],
    e952f6932382017a7fb4dff2e7712bf6d12eb26f2a24a4e2547e156c1c7225d0: [
      "SES-RJ",
      0,
    ],
    "2b4ffa13d15913ed619606c94e2261b9b7790784f0d66c69a8dba5b980a0d384": [
      "SES-RJ",
      0,
    ],
    c2c326b5700c783b102a18cc836ee591556304437d3ff3c40f7e2ca8ae179342: [
      "SES-RJ",
      0,
    ],
    ef8b78af2eb08495350e1074868993674ee33413aa1615e6b501200ddf511253: [
      "SES-RJ",
      0,
    ],
    "4abccb518697ff6a3114562d8d28742072c7f05bfefc8667e5e96c21073d8614": [
      "SES-RJ",
      0,
    ],
    "4195f4e63d2df246b955015633591535fc5162b4a0542ae54b864f3029e21cc7": [
      "SES-RJ",
      0,
    ],
    "91b78aa275a6756fede30a583b4bb3a10869bc70cbe6881298fbe4575d54ecc4": [
      "SES-RJ",
      0,
    ],
    "2c5a5f9b5a76c58cef9dbbab3c46fdbc33f92a883c07d3d840f17c017e9ec8cb": [
      "SUS-BA",
      1,
    ],
    "77bce2105f88b6a7b5d3a3287729bd654eb6cf1df93d62c128fe312de8a3b2a2": [
      "SUS-BA",
      0,
    ],
    "2c29e4b1067a1e17cff637dacbf35ef61392125dff8c1a2d1fffaba1e86d1853": [
      "SUS-BA",
      0,
    ],
    c58b6575186819ec41c6015d90077c26eb5ae004f55cad9e714b92ee6587e9ef: [
      "SUS-BA",
      0,
    ],
    e4d16aa9e0129cb3b4c6efb2711ce3087f966d883934b9991020b4857a41afdb: [
      "SUS-BA",
      0,
    ],
    "0228912b29a4250210226abb4d2462d3dc39c08477c415bdf3d8294a1afc429b": [
      "SUS-BA",
      0,
    ],
    "2887752b256e6fa3adf8481124049e1496b37b65e9ddc87830467a4bc9c19648": [
      "SUS-BA",
      0,
    ],
    "76e3d64722e997ac247c061132ba2d295458111321f536e78935467f81829be8": [
      "SUS-BA",
      0,
    ],
    "444a211bd28bb246717aeb63fee7c0751d342118960e95866cf455eb69bcc74f": [
      "SUS-BA",
      0,
    ],
    fe9e7c06b2f6bdc275eb1ce8b51f49b2c552e2229551048bb5aa0c34acf07592: [
      "SUS-BA",
      0,
    ],
    "52142b87ae16a76bf2b10318ee214d1a2f0a9ab254776d5f474d2f2f3418c696": [
      "SUS-BA",
      0,
    ],
    "4496546cc542e5c1a5a830198eaa7133d0662484f0586133c9c60106e6949eda": [
      "SUS-BA",
      0,
    ],
    "91eacfd2151e8ee1c551db1e603fb3b75d80b829a789145132c93a0a198a2131": [
      "SUS-BA",
      0,
    ],
    f365321543d14873f1abf716b8d96757f74a0c38422e460489d89589350d3ace: [
      "SUS-BA",
      0,
    ],
    b58feea17bfa9045543e32faf0eb66b704754de9d6bcc2a987904c6f8baa91fe: [
      "SUS-BA",
      0,
    ],
    "4a6c46038ade37ce23b0838862042d887bdfb90c2470c6cf6f3263a8dd9c4055": [
      "SUS-BA",
      0,
    ],
    c4ca83f47e8b28395cefd12ed71ad7e3223ef33ef76e635f0e6290376264806e: [
      "SUS-BA",
      0,
    ],
    f51a591143e0ab42677d85188d31fe4bd16474a133f9206133ad116a3ab81a94: [
      "SUS-BA",
      0,
    ],
    "7476eb18febe4afe63b02ab749a036915e22026264d77c6c67fa6120c71a7f89": [
      "SUS-BA",
      0,
    ],
    "13372815f59b30dee733ba676f8e0c91215edc794b484e5e14a5bd00f3d5f534": [
      "SUS-BA",
      0,
    ],
    "19ee47c05d694052b3ffc4cd08fbfbdb3092394062ebaba1d020b3821356e4f0": [
      "SUS-BA",
      0,
    ],
    "45b8fe94180e4cfd7be14a63143bb684c42b55b96a5970f195ee92e86d682e79": [
      "SUS-BA",
      0,
    ],
    "48e577e2f23bf58f18d6c6e4529b76ac96a2709fe914391a66274f1567bb3d1b": [
      "SUS-SP",
      1,
    ],
    ab8d13a370bd9cf479f928bd503264eff962fa30dd9542c7652e22b3e1e184fe: [
      "SUS-SP",
      0,
    ],
    "1af154b262fb95079bac5a5b786c57d6c6a9c3afe3b6d3c514735a685e0ea161": [
      "CERMAM",
      1,
    ],
    "35b7431bccb245e5c89e0021d00c7d85b69d7c8f7a5566bf754a4a69c7f3d98d": [
      "CERMAM",
      0,
    ],
    "3d8c82007181b82d35b295f11c2695a2905e54d76a0e81819d4dd8839918aaa4": [
      "CERMAM",
      0,
    ],
    afb66a38c1a38a7105e7ee69d5388c872274df4507bc052806b361af039b254c: [
      "SUS-BA",
      0,
    ],
    "1469a9b4a8ed6eb98f2b3b8876e79feb0b87df7339aa412bc6585314b41a6b4a": [
      "SUS-BA",
      0,
    ],
    "7a706a7ce4e235f03d547fc1205d268d70a408272a7bcf11b8fc5a414b27cbd7": [
      "SUS-BA",
      0,
    ],
    b130bca050a76e2e9be9b03a3c6d283d01877a827417a50ffd2659016b1b61fd: [
      "SUS-BA",
      0,
    ],
    d3cc2eba6212302ede4c1d47f81162c74a26500165f79a3489005da3cb3f590c: [
      "SUS-BA",
      0,
    ],
    "84ce236cf8130eedcb3e29c616cd7c8e7210132c7bc03f03bb73ec579b52ca16": [
      "SUS-BA",
      0,
    ],
    b1b667d43be74e7c11b168bda254448f6e4167b8ff9a5167ab6e6dcb8dc451ec: [
      "SUS-BA",
      0,
    ],
    b759013de4c22ae544f7d5857afd84b2d53f2fa93df6a1942c29b1be53da13de: [
      "SUS-BA",
      0,
    ],
    "750dca6188adef85266e476f2d6de004f36f3e797821e2d4afab9fe3f415525f": [
      "SUS-BA",
      0,
    ],
    "60c38e9b62af0dc01e1e8a38fc7d6d34ff18f49b6c6a0d2b8f44bbdbc92a5f6e": [
      "SUS-BA",
      0,
    ],
    "7b378fc2efb7f58cafc93d98fc9f241d72c778119df94e90d5050e45dee57850": [
      "SUS-BA",
      0,
    ],
    ad5d076c75424c72cd9a4679288607cab0af9e1053536a9177ee1e6b7dfee1cc: [
      "SUS-BA",
      0,
    ],
    d487c94e9398243554422a5b042edfde8887333f5ce2450aa7fe4609309e4b09: [
      "SUS-BA",
      0,
    ],
    "7d0588cc419688ab24bfb18c0ddaf25a946fc2c08ab6679b51efedbec6d585d3": [
      "SUS-BA",
      0,
    ],
    "790dcede663a3a675cfbe86c9af7e18a3942457b767f2c9372f12bd1e5f016c4": [
      "SUS-BA",
      0,
    ],
    "35cdcf2383b50442a9ea7dc010026d0a0a622beaf49fa13ddb771afd7084f8c2": [
      "SUS-BA",
      0,
    ],
    "61c37c1cf5b301597a333c12be5bbd7307a108bf7023e9d444887569d6860c3c": [
      "ICEPi",
      1,
    ],
    "5b45c63a3b5bdfafc019cc55933eba31e6535102bbbea9584f483535560a21da": [
      "SES-GO",
      1,
    ],
    a84654993d9ab20db437a78dd32a6af100ca4d64847092dfe348325c9d9b0b49: [
      "SES-GO",
      1,
    ],
    cae6c0b89f77b2900de35bdfe6fc2c3e1276e04991c5197f3fecd7b95d2f5960: [
      "SES-GO",
      1,
    ],
    c57c21f78e65f4ed76a7e799deba551726630222e990b7bdc5fac6d500792ac9: [
      "SES-GO",
      1,
    ],
    "7ea14e9e3426cc7dfcf96933cc9f5598c2c6ef256992d86205316703405a6066": [
      "SES-GO",
      1,
    ],
    "578ddd9ec3c6c8b836074a75d0b262ef880fcbb4a3fc1742998b7c3d274f4ded": [
      "SES-GO",
      1,
    ],
    d49d639bc11d84bf17ace43c69d6f2ddec97deb80a381ea78591e5e0a2caed2d: [
      "SES-GO",
      1,
    ],
    "029be510f98bfcb128fa6e5cbccea36d55fa52430611da4135df5d577b73fed8": [
      "SES-GO",
      1,
    ],
    fb5eea7fd1e684054d444893de480ee199d9cf407008176069d2592e939dc330: [
      "SES-GO",
      1,
    ],
    df9b964af8f8f016cce19e94c0cd08640e066efff0f92609c618614e38beded4: [
      "SES-GO",
      1,
    ],
    "633068a08b3a156111e45edbbf817f8b139ef86a3d6b5d3553e27590fa26d124": [
      "SES-GO",
      1,
    ],
    eb21e1a835d8db3cb22ba70b3794b8c515f5c3a8013af52efe2b966a7cd2c9c3: [
      "SES-GO",
      1,
    ],
    "7f2f401fff132bc2e6b9627098ca0675358c944e2d63dac2f2bc21149d336bb5": [
      "SES-GO",
      1,
    ],
    bbaeb29d9cac54829e7d3b2a08ab35e81261abf6b48ca9e4f031427827190e5a: [
      "SES-GO",
      1,
    ],
    "2d30dc4413c2c4fb0bf3383d4380c63db80a0f953914ff0bc1bfb4136d610540": [
      "SES-GO",
      1,
    ],
    c85efe327958e07f280e41c50070fe8058421b27e5de996dc15992f49f116ddb: [
      "SES-GO",
      1,
    ],
    "1f17512932a1c00de4de2aeb2dfd4d71ee756c8e3220efbd7634400ae3bc9b58": [
      "SES-GO",
      1,
    ],
    f02d84d75ff5b3b1be79240c190b1f2cccf87794e9a8fc92a0dda084ea48c3f3: [
      "SES-GO",
      1,
    ],
    "7c21dcda90ddb1c1c30b9552fef3660395da21d30a5d7d8798dc9a22d0a8d8c8": [
      "SES-GO",
      1,
    ],
    "1c63fd5e85337e36d2f63cd19044934dbe40596df292c66ee82c67fc80cc890e": [
      "SES-GO",
      1,
    ],
    "2055e8b63d7df64400d0bbfa8428133743317851b03b2a6775110561f5681e2f": [
      "SES-GO",
      1,
    ],
    a9dd79fc2b10f02805c3531e15f67a5ded1fcc5168cfc1f70842d1a6901fe084: [
      "SES-GO",
      1,
    ],
    f52e41babfb6127b86c44b6d8a66e60140cf344c47529dfa8dd255fb046fc951: [
      "SES-GO",
      1,
    ],
    d4f42a00f02e5e5be3545af3a790e481d55ff5bf2c80ea107af9b6aa9357bf5b: [
      "SES-GO",
      1,
    ],
    "2549135a47a5f55a337bf1db260ae736d1a0e8eecded5e96eed0d2964173ab33": [
      "SES-GO",
      1,
    ],
    "9d53c28acb9d28edb04cd51794d128bb6bb70a55f264eb413fc6b6e1c9e2b25e": [
      "SES-GO",
      1,
    ],
    ba4ca944f3245c7e24fc1ae1232fe18c7717371bddab1ba7d0df730ed3281e13: [
      "SES-GO",
      1,
    ],
    f9ed4076c2268530b9f2a5033c2e1c11cfad77c723395794aa3c9b0c098a9d87: [
      "SES-GO",
      1,
    ],
    d4c117fd19fe33949a925f49c954d6842ac7cd3e15850207fdbe6b2c068a6f91: [
      "SES-GO",
      1,
    ],
    ff4e5b1f0bf9d554e4a47911a5ba7fd2dc6216ee4d3eb603ee0a226ba9b772b0: [
      "SES-GO",
      1,
    ],
    "34ac2f69237f9cdf24a1259a90fa3d5cc8a8382628941bbf31f6ad19178743d3": [
      "SES-GO",
      1,
    ],
    "873fd08e9df86f6e84de0fabfddcb0cc8ff85e3ea64a0f75d778ad699006bb3c": [
      "SES-GO",
      1,
    ],
    f917158362316384fa4306bc26076680ad835c8717c03365fcdaa6b87ab87a9a: [
      "SES-GO",
      1,
    ],
    d59b926afe2f4ecdc852a6410dd0bc778cedb2c401ea2811c454824e2a3ae696: [
      "SES-GO",
      1,
    ],
    dc16b9abfb102f272df8efdfc4264ba5083a8302455a808574bd25602a0d364a: [
      "SES-GO",
      1,
    ],
    addf3b46cdee3490b2ad646538b6db8332ee244e9f216d50ef12e6299bebab63: [
      "SES-GO",
      1,
    ],
    e246f276da9a601a9f54606c71e6fc8770f12b5880776827b70df716cc4e47b2: [
      "SES-GO",
      1,
    ],
    eba24d1a94bb4f899983f427dfb7394be54c18e9a4e09fecf3c9fa76d1362311: [
      "SES-GO",
      1,
    ],
    "0afe3f633ef8522dbe520cc8380dbde8b110fb308d1d99788044c99610bd00a6": [
      "SES-GO",
      1,
    ],
    a73a4f6a53fa1bbf43bb6ddeb996b7d5a80fa246764cc0e86d52571f2bbcb8d9: [
      "SES-GO",
      1,
    ],
    e22b5c098beaad840181d3cfc601998925c494a77a85fc6279c0e1022ec52e79: [
      "SES-GO",
      1,
    ],
    "825622c9c796a2d5902dc67d7774d0c287250ee921d8ef0537929733db5bf792": [
      "SES-GO",
      1,
    ],
    a8b7b9da903f3d2d87d3d09ee2581678736807e3490dbbeb27ab8f87f07e8b61: [
      "SES-GO",
      1,
    ],
    a9feb436e589624db2f03977cd068f5182825d999adfd2502d6b46b7993087d1: [
      "SES-GO",
      1,
    ],
    e73d9ae6f5184f1c6f3e25b8b39fb84e6a27c0610c8d33cab0c6fb26f001bf66: [
      "SES-GO",
      1,
    ],
    "77a36b5032636d588c7a76ab05e565167404930a743da7cdeacdd5caf965c653": [
      "SES-GO",
      0,
    ],
    "424a3a7615231e4cf2a871949a0516d611ee23168434cded2d78b72c7d3fd931": [
      "SES-GO",
      0,
    ],
    aa7a5cd433de960950b40c51a07fde140940e41128fca6a4cf9eb48ea47e5ba3: [
      "SES-GO",
      0,
    ],
    bdc77c26e03ccfe379c8a24f4988344ef5002529b43232f53479edb563e6be9f: [
      "SES-GO",
      0,
    ],
    "3bf210a92496a97fd54cd6023af9906c861f71274ee211b0090f9abecf7db0cf": [
      "SES-GO",
      0,
    ],
    decca70dfd1617124eacef23143e4033800f347cdbb353b8501276893d9c463b: [
      "SES-GO",
      0,
    ],
    "70b69da67f1ff0ff06bc04043e55a0d291fc8dc5127724577db4e5bf5b2bf62c": [
      "SES-GO",
      0,
    ],
    "60f8c1e999a8174820970665de61e6ef76e4cafb907e31242e11bed89bd5bd1f": [
      "SES-GO",
      0,
    ],
    c096b577e39903366b7ba6ecf7772688509cf30e15bb6d85907c65e0021b75eb: [
      "SES-GO",
      0,
    ],
    c053447ae27ef013856d927750684a08672a6fa71f3c60eb309de39cf2c7f973: [
      "SES-GO",
      0,
    ],
    "0e33e017efd19851a61995a603fedee7ecc38ee628789ad52dbee5d20dfe7132": [
      "SES-GO",
      0,
    ],
    e1ae01528f38e748766a03adf9861a307d55c8e49b56c9a11b6c74bf37df5659: [
      "SES-GO",
      0,
    ],
    e77801f474bbe288c9fe2051ca5508939bae24a54b09c01bc3bdf9fac1e31f3b: [
      "SES-GO",
      0,
    ],
    "942cf4d31550c9298ee595a99a7039f81d39f52125a7d63fcbb591e397b7ca48": [
      "SES-GO",
      0,
    ],
    "2deba62b272328f708e8254de760af2571a40fdeb96ddb81b8278c07ad2c58b9": [
      "SES-GO",
      0,
    ],
    b693568cc88ac93fe1f13716f0a7cb2bdbd3aa095a6cdf10ea26ed1c191be051: [
      "SES-GO",
      0,
    ],
    aea6d53187a36b70271d3925cc4181e7feb3f7c59442be6ffd8da395c9ed2ca1: [
      "SES-GO",
      0,
    ],
    "2db5b4370a250951a90f1fa6f2ca2ff30ab9ae2ffc5d19248a44f59e68916809": [
      "SES-GO",
      0,
    ],
    a0551934d1011b5034652b0c5afa39c2db33ca198ae1f66256c1780c0eacd2a4: [
      "SES-GO",
      0,
    ],
    "6162d25eab03aef5603723fef27302272eb33d3e22c3f2726a72e102e57db67d": [
      "SES-GO",
      0,
    ],
    "8f941ef244721cde6036bb1abe24c80f22b7ce67849edbac14c89456121fa39d": [
      "SES-GO",
      0,
    ],
    "43e58f3b39e4c3280be86d505916773ae1b65ef4bd344ff44c67d383e1f599e4": [
      "SES-GO",
      0,
    ],
    "00fddd605abf4a7f848069ddd29e99a66f1cb3f882e8a4ec17ee96d2572a8958": [
      "SES-GO",
      0,
    ],
    "7468b7eb7add27bf1f4149f049187b47b716f85bbce3cab01572abb1350239d9": [
      "SES-GO",
      0,
    ],
    fd7bf276d30033d4b4bef7096e6f6b4c1d4e3e140bcb4bf381d0bd94f33a73f8: [
      "SES-GO",
      0,
    ],
    "54c66c43cf1fe24e9569709168f1324e34a133850ecaffb73b602d991b064501": [
      "SES-GO",
      0,
    ],
    "7abc5b2c3c4bf79069c92d1e7b8960cf66c8da56591e18075b2f55ac94f93036": [
      "SES-GO",
      0,
    ],
    d2edb94b9cb782a55449d56629e0853862d572c6995442244e58a186e2bbef67: [
      "SES-GO",
      0,
    ],
    "49e83ed443a025c70f1cff5bb11ac8819f9b2a0f0971c787c59d5a96bdc4acb7": [
      "SES-GO",
      0,
    ],
    "29af841c7522cf58f70a14aeda47c74620f68f9dc315ea63cb5240e5e001ed21": [
      "SES-GO",
      0,
    ],
    fed04ab767c71f008b63f74f1ae3c983f63074714266c9268e2b33b367d7066c: [
      "SES-GO",
      0,
    ],
    "622994434667878bcc40f3fd5da10783fb31d3935d821a6088454e739a380745": [
      "SES-GO",
      0,
    ],
    "23da07ae30a4500d80eba5362a1d6c5c369542c29351f7ae0f773691acdca400": [
      "SES-GO",
      0,
    ],
    "892016de7147d39aeddcfa4436451dcbc32ecfb0247500de51ea20add86c2cf9": [
      "SES-GO",
      0,
    ],
    "608c4a0758b17e11de15c0031880cd164a67a5a148544be10c148ff588bef232": [
      "SES-GO",
      0,
    ],
    a6d449e50676d8a19c16ff84b9074b26429efaeb99cf03e8866ed7a51ae28762: [
      "SES-GO",
      0,
    ],
    aa6b2a6d70524c8f9e9e57c3b760b2f274bbfcdb59e58d3dc462314469789f8a: [
      "SES-GO",
      0,
    ],
    "64f28d6ebd50dd3c175840064369293758576b832f7fb3c09a3044741dc51c21": [
      "SES-GO",
      0,
    ],
    a8fe15193b880eb7529a12296ddf209effd4fe01032cd952cf8cd86e4b519125: [
      "SES-GO",
      0,
    ],
    "51dc09345ad5c20d1b62034c901a777bae7c3e4b8e1e808aed8e1ccc21ce871a": [
      "SES-GO",
      0,
    ],
    df82a2a1e0975422df0880675ed0e8994aecdeb9ba2b8ba5785c1c144e0d5a3b: [
      "SES-GO",
      0,
    ],
    a5e7c3924361baa069efa60d9fad54eddea1ac93b9a188165f551c33546a3192: [
      "SES-GO",
      0,
    ],
    "22ff989682e89ba1e2838e549bd1733f29ace35f4bd52921844c9b8229e112eb": [
      "SES-GO",
      0,
    ],
    "996e1ae1ff3aa9a917a0d0c6507d7f15c84b7e393d09037523262679c3c0e354": [
      "SES-GO",
      0,
    ],
    ad9e09f1904fe0734b3707d4cb505b51cdc2e92dfd2b27a1ea8a1cafc40c3296: [
      "SES-GO",
      0,
    ],
    "0a56e3966481a97be237f862d1738c19adb45d4d70517c0d2e6336320a0a4e5a": [
      "SES-GO",
      1,
    ],
    "85415d702a4f36d07ce55f9edbea95741a77c3918bc2d3b960d6a6a4d03f7dbd": [
      "SES-GO",
      1,
    ],
    af610eed6736a37fdad3dd6856911ce21f594af8913bfc7c64b9ca9346be3935: [
      "SES-GO",
      1,
    ],
    d20587ec7ee5361e719ac45117fb0c91453ba12b0ef87fc6f4f601b6434fd7a8: [
      "SES-GO",
      1,
    ],
    "65e1fbd11a04c8e8f437bb2a34feb84bcad3a793287fc7140b0b6eaaed6319bc": [
      "SES-GO",
      1,
    ],
    "7f8805a5b89673fbcaa5f8452c474299ca472357500c234256c7847a50d08247": [
      "SES-GO",
      1,
    ],
    "30c83ace994f3df560603741bcfdad0d3a1ee17c99a35afbfd604faec658f299": [
      "SES-GO",
      1,
    ],
    "7b9425ce15bb118f78f69a72e16441919097bb4d527e384ed0ca9a5ae7494eda": [
      "SES-GO",
      1,
    ],
    "65ed0adb53ac4425c1bf9dc3361ad98651a39138e466d6ab71011b8b32f8811c": [
      "SES-GO",
      1,
    ],
    faac35b815a685a61ad7fc1d65f3645c43d8b3dff6eda936f92edf440357282a: [
      "SES-GO",
      1,
    ],
    "1a2ce182dbd35b9ed98cd2330b24ace132bf7855ad575990fc0ed881aad1c39e": [
      "SES-GO",
      1,
    ],
    "1d2566112b81083e1237adaa3126fc3f9d20fb053d94363ad5d14a3a43c4199f": [
      "SES-GO",
      1,
    ],
    "0ebcf042af2a946d7e5cd5f7898534f6bae808aec531a05efe87adca0e48db70": [
      "SES-GO",
      1,
    ],
    f138095adacdd1c0825d38bf5c65ca7be83c49201d61531517db9717b46e0b11: [
      "SES-GO",
      1,
    ],
    "7b8ba416298b5d2b13e9a5605540dc9328f060d21769d30ec7bf07a4d9bdb9ca": [
      "SES-GO",
      1,
    ],
    "3e8c7f1a9428fe5aa9b5baec818d23d0c0a1f3c44333c0f1d7cb1fe225e0cc8b": [
      "SES-GO",
      1,
    ],
    f6ad2a502e437a2830700c7cd5759c2729577f12db3245b1d9ea93e0d02c0db1: [
      "SES-GO",
      1,
    ],
    "7e4a3e774d2a02e8f86b3ad697790febf04bb893d69d94f8845a7044a1c5f292": [
      "SES-GO",
      1,
    ],
    "57fab259fcb0d7411758a15767a6a66c1fc8b933a12024596608567ff6ddf75b": [
      "SES-GO",
      1,
    ],
    "495cb53bfebf7badf87b9d62d67dd32b55aa2bae0c59a9550bb06fe03a21eae4": [
      "SES-GO",
      1,
    ],
    "578a75ddbf2171106650c9d9c3cc49949273957b9e11c365e963503972afdb25": [
      "SES-GO",
      1,
    ],
    "5b749037a759e4c48dc8f2ba94a1d4fbe032071fe66ff132f822da4434e03082": [
      "SES-GO",
      1,
    ],
    "62f561214acc6da1df8f62b76ada9efa4d62e5ef0ddc08177c825bca72825dc3": [
      "SES-GO",
      1,
    ],
    dbc970fd0cb1f2861337a23891576cb3dcbbfd20e51cf59039f9664b342a7884: [
      "SES-GO",
      1,
    ],
    "20a530017c7757b6c59d1939b576c70fad80458d489d7cc967c0a545c59b8286": [
      "SES-GO",
      1,
    ],
    "2e5da36d9966f62d992522f9c7ca3de5ab09f33513ac02325f8a2f0a8832c581": [
      "SES-GO",
      1,
    ],
    c3721479161961c652bd7a1ee4dc7aed5756bc04553a49529b6f05c00ca9c9c2: [
      "SES-GO",
      1,
    ],
    "6d04b357f1c8f925d63db2c2a2a52ec4b8cb63b1a8e4ed09c282ffb3cb7e6011": [
      "SES-GO",
      1,
    ],
    "2a9ec38f2661747eb68afd977e7fbaed86f399f8112453f8d85b4b30f4530287": [
      "SES-GO",
      1,
    ],
    "2b6427ebef6a031318e46f324d7ce86527ccb76c940f5ed40d94b2cc9895c49f": [
      "SES-GO",
      1,
    ],
    "40333b6101165ef8b5a7fcdb130ea836a59b5eaa0e01f08e4c6f026271c8eff6": [
      "SES-GO",
      0,
    ],
    af1f98fc3e59609c20610ae504056fa2c26d743ac1d55865c6a6cb853a8426f1: [
      "SES-GO",
      0,
    ],
    b34b4b108a41d2279bb8cb7ed62cf5b57fbc22c6b6ef2cc433b521baeca66bdf: [
      "SES-GO",
      0,
    ],
    "4cbe9490c968b53391bc441a4c20407419e96b1f7e2558ce04ab2e6fd535ab95": [
      "SES-GO",
      0,
    ],
    b54d617aff08130ac59a909ec8ddb22c54e87c8e4c2a6cef4577d48e8c55edde: [
      "SES-GO",
      0,
    ],
    "1f47f99c42711d0d3d28dd076424a534c7f243866a91a14ae2e866ea09c37915": [
      "SES-GO",
      0,
    ],
    "037b941d28dc97208e87956f3951e579cba5c6be417f4fe110da30b63c0c0b62": [
      "SES-GO",
      0,
    ],
    "911ab718710a30cad5263948163c284564d5f9fc137deeb1c3deda822e43593e": [
      "SES-GO",
      0,
    ],
    f3d25f3f1070c5e34ee87e938b92c4c921c8ce8a02ce6f2441755716f0ce5440: [
      "SES-GO",
      0,
    ],
    "4b6ce1c94fab74868458b380f8706cdcae6765d180ca23a344abc979e7682868": [
      "SES-GO",
      0,
    ],
    "05219e67cb0ba110d5622e9f73386216568173eaef164c85f32915a942061b78": [
      "SES-GO",
      0,
    ],
    "565a4a77369a56e38d2220d7b5d2a4fe2ce6fafb7cf6c82e379606415174bf50": [
      "SES-GO",
      0,
    ],
    dfb668759c66e9131a2980e5b5ef99ccf5bfa3654068798548df83cd88d70415: [
      "SES-GO",
      0,
    ],
    "462521dc98cceb082c8e898b8550089efcd98548981087bb9dfc825e01f53960": [
      "SES-GO",
      0,
    ],
    b107d27f5eb34622a3344bc9bee425f40af9cdaf324df7715fdfbaa4933c1848: [
      "SES-GO",
      0,
    ],
    f187a93f9d88e1d92dc5a8f17bf8fea73c8525b029476b5400dacb914f961b54: [
      "SES-GO",
      0,
    ],
    "71a50df64dd72ad9ed702d62c785b3f6ccd92e6143fc241f5651492d4f0f09c1": [
      "SES-GO",
      0,
    ],
    "188b7bfaa175ae245642e15b2542eabc638db6a1b19ff03357ce600e786ea329": [
      "SES-GO",
      0,
    ],
    "2ba06b738b5c699725a4daa2891aa79d21806aaa50757c3c59f390721dc51607": [
      "SES-GO",
      0,
    ],
    "33da4f4acdc9919440bc02697b1c2047a71cc0f1761b5d9dccd1e02bb8f7546a": [
      "SES-GO",
      0,
    ],
    "5ebd927cd059558fae0854b8859f99a8380fe2358e256412a7849e51926faa8a": [
      "SES-GO",
      0,
    ],
    "9e2c3d033d6bb5f3f40c6547cb903ca4507fc698452ac8103dad86be3008ec96": [
      "SES-GO",
      0,
    ],
    b38ee369d79086078007768226227aecee3bbc022fdc464a28e66dc669d9b323: [
      "SES-GO",
      0,
    ],
    ba13ac0e0de8419574732713f986453aeb56753b03872967b25e2de2b8beff58: [
      "SES-GO",
      0,
    ],
    e4d328e0c7f2da6062f85fe7ba344db7a62bd656b4b2e91c977561907da4f780: [
      "SES-GO",
      0,
    ],
    fe0480cb798534adb57aa3992f3aea07495920ed4d43579c11a689c866634fce: [
      "SES-GO",
      0,
    ],
    "230adf9f88208783d7c8863a0d48e163ac62136984ca60e4020195928891d2c7": [
      "SES-GO",
      0,
    ],
    "3f6dd151daa1f8fb316e44ef1c82b2e37266574c5e2a114e61251918eba2782e": [
      "SES-GO",
      0,
    ],
    "3b819c108fcce238b635978732ddb0257e0bf869a9828bc2de86941c17522fd7": [
      "SES-GO",
      0,
    ],
    "612daf7141687b92ca855b5048746b4735abcaae1e76c0835728bab212b01d7c": [
      "SES-GO",
      0,
    ],
    "878243e07d94db7bb39d832f96e538690c7f68cb8163e2d5e64b59fbd9bb1bc6": [
      "SES-GO",
      1,
    ],
    "56a54ce3414ea6045a235015ceb889ac38655302f33ee866507c9bd4f64d1809": [
      "SES-GO",
      1,
    ],
    "487a51843d76d0192779e403c4ffecf8fc48649e52913e469c89186146bd36f1": [
      "SES-GO",
      1,
    ],
    "6b85f23b6c44678f794c7460e1519615b9a52872a04b4a18303bf12fc918d67c": [
      "SES-GO",
      1,
    ],
    "199d433555a68ae1a25c4b30a847388b0276046097bb627a305e6dc9e88d447e": [
      "SES-GO",
      1,
    ],
    b96fd83978de747bfefb10332e91d5b9290588bfe4a3c0227d431a38be4e669c: [
      "SES-GO",
      1,
    ],
    b730b1d348b4685243b94863048b659de101e22dfb85397115818a6990652b86: [
      "SES-GO",
      1,
    ],
    f51e9ff7dadf9d799b4b1aa7c004ae7cf2e658462f6430cabf218008c2541cff: [
      "SES-GO",
      1,
    ],
    "160f38b3d892e60f3dc4596833b99c1f1ae307fb48269ba9712844f9ad7f7063": [
      "SES-GO",
      1,
    ],
    b03d9819d58c67ed74b34007b6030306dcd76c4eca3250b263f22bda379b0c0b: [
      "SES-GO",
      1,
    ],
    b09344d4732384a1a33b8f1c10c3ce00c6e8a3e4092503530717edc6acc7f00e: [
      "SES-GO",
      1,
    ],
    "3e12860b83e22a2721e255f7a38cd1489fb2cb83d776dcd72ee63a25bdf9fcc6": [
      "SES-GO",
      1,
    ],
    e1ea5babaedd5a4addd885490c750ffb8eb7382c6fd3229c4f2986f52943b6e2: [
      "SES-GO",
      1,
    ],
    bfbce154f2feab3074155f1ec19941e3d5b57f7b30be3719b5f087fd8de335a9: [
      "SES-GO",
      1,
    ],
    aecbd527a478bbd674a339f0e8a8f81530b945b8389042098393b1a061a9c74a: [
      "SES-GO",
      0,
    ],
    cb6ad4ad74a4a8eb33a11aa96b5fa63634c739e5176c0d3b966afb0dfb011d5b: [
      "SES-GO",
      0,
    ],
    "89cfdeff22006c21f722fdf24fddb04798a0c86d3c7c36b28a106b277392a459": [
      "SES-GO",
      0,
    ],
    a2f3418af9abfa1be7bc33173b0a3bc40c201c8b1b21461af7fad295ba622418: [
      "SES-GO",
      0,
    ],
    "5a628890559c3e109f72b5748045bcc0364a335deadc009f790f482a53350342": [
      "SES-GO",
      0,
    ],
    "21042a110d2b2c1d758a2d515644b4fe2cc1dcd0b7bc42c0d9f1342d27d2fba3": [
      "SES-GO",
      0,
    ],
    "376113e8c2c22aeba9ff21a37bc090842fe0c7a83e432720a3833f48f272b65b": [
      "SES-GO",
      0,
    ],
    c53c4ea8986b3092b577af5de1e50b9ed330afcaa3a5ed11c87bbb7aafe0d101: [
      "SES-GO",
      0,
    ],
    "71cc7a4eb999034dcec27dcffffbfaad2c2900a72540524c35dfc801a8bc6a0a": [
      "SES-GO",
      0,
    ],
    a472e7eed38dba6e65c785d7eb118d1b5ecfcb929e1d918c1b6a04b30df936a5: [
      "SES-GO",
      0,
    ],
    "73141fbf23160f1dc3ee12a471fdb55ce92bcfd9417a386f418759e25a2812e1": [
      "SES-GO",
      0,
    ],
    "8639137eb7f86a682ecc8c205a1d03b43c36ce6a02111a339c33049335625e49": [
      "SES-GO",
      0,
    ],
    d1b15e58e9b2d56eeb40be7ea3c412f29925b8dba0052767c98ce6d48a6b4fcd: [
      "SES-GO",
      0,
    ],
    ac9f9973b0e531715da15ab63dccb18978b889579476b0c7db3129e9e3aec5f8: [
      "SES-GO",
      1,
    ],
    "4ad922abd44ea05fb34ce5ccd443576c6e282b37a14282959c10832a5b09d144": [
      "SES-GO",
      1,
    ],
    c9b050463278e1bf1401904dd0d5b193863635e67160a5f758fa1b2c81eb4795: [
      "SES-GO",
      1,
    ],
    "4fb7a98e64a8db6fc8095dc0fabb475b3b531fef62b49afb7caa31bb511bed92": [
      "SES-GO",
      1,
    ],
    acf2095bb165c1b4f2a3a5715300dcf2f59504c3bd96d69ca027fbc8b9681572: [
      "SES-GO",
      1,
    ],
    b6970d71bf34416893b659ae24afc0303853c9f4bf704fcc1aa3dc031084c1fc: [
      "SES-GO",
      1,
    ],
    e27368a70aa0b55fdebee72082906f8b0e952ad33df4193d9ae30b7b0ad8887b: [
      "SES-GO",
      1,
    ],
    "25005eec78378038e6151b58a6e74be62c71012b8172155904c2ed89592ddece": [
      "SES-GO",
      0,
    ],
    "4e25f486fb132a5733528f7c9faf2697d094e8eef9cf316d1c1b059b071e8f59": [
      "SES-GO",
      0,
    ],
    "239a2ba41fa742cc7c26f651b625db50ae33efff29279fae09e4238d38cc13b3": [
      "SES-GO",
      0,
    ],
    "09fdd912c424468664a2ea3413f1e7790fe108e583525a5a279e6b3a96108286": [
      "SES-GO",
      0,
    ],
    "58aaa5d63a15faf13ddf8838a49bf21258f95922c30e2e983d34efaffb01db28": [
      "SES-GO",
      0,
    ],
    "166083dcdc7bd1a054c317f18c0b02be7ec3cacf3ed2111f8fa0ab880e60fd29": [
      "SES-GO",
      0,
    ],
    dd428fda176790395475df4257f3b5ea127fd5c29823739ff70edb43db5e24a5: [
      "SES-GO",
      0,
    ],
    "611497546054202581807f23278c91cb2f4fadce7c02cf8205213ad0ebc3b1c6": [
      "SES-GO",
      1,
    ],
    "9eccc4f55410e68cda1b4f3dfec8f64b14abe1d97e1d2f8cbf8a1cef3d6fd1d8": [
      "SES-GO",
      1,
    ],
    a16dd6217a5f2a9c66d5065041d9f3792d6e0b854b3a1986d38efb6ddef063ee: [
      "SES-GO",
      1,
    ],
    "731da31ca67a116ce735234f4921dc86121cdf52206e31bd5856fd623b56c9fa": [
      "SES-GO",
      1,
    ],
    a3ba4d5f5cc73dc0fe0c189ca30f14b0e6c7e074fb2d8c979024bd16bd887498: [
      "SES-GO",
      1,
    ],
    af7c01080be2252082c51624614e62175ca3db44f4e1472f0bc40ad59a263a1c: [
      "SES-GO",
      1,
    ],
    "4d093fa64277cea03057495fcc0c090f57a25a775d638110f051b60fd051e776": [
      "SES-GO",
      1,
    ],
    d340946033159a31b6acad1cc6f46adc0f956b2fe09cd2abf96715d3c466cc8a: [
      "SES-GO",
      0,
    ],
    "3cf4835ca8d33e2a095e230b409e6f1f0c665af0465d7662938e136d4111a450": [
      "SES-GO",
      0,
    ],
    "5934d76f3179fed0c3b5ad07332ac1f23894c46dd4ec0374cbbc643d66bbb82e": [
      "SES-GO",
      0,
    ],
    ab5ffb2a9da71278ecaab5ce4b3a931a2d3694f4cc587798b0f26d48c13797b7: [
      "SES-GO",
      0,
    ],
    "8876659710c21b3da32b528443fe21c3b3ddae55cf77da61e17b3bf8eb09889e": [
      "SES-GO",
      0,
    ],
    bdc0de16d0314424c6c36a25682029a8a99efe9d9f47484cf8eb35317bd3929e: [
      "SES-GO",
      0,
    ],
    a9d6c05b1b9b1c8d48f1d7d7dbfc1bc5def04298bf7e13ef531d537c6fd7a2c5: [
      "SES-GO",
      0,
    ],
    aca23f975c7bd7d3f8e28018e7a8864050dc281abce6eec0eda9c55a3df1427b: [
      "PSU-MG",
      0,
    ],
    "308f3155d065203a7ab874ca2e406342aefd31602142551ec5f1c4197166d2a3": [
      "PSU-MG",
      0,
    ],
    abf598616cdae3ed1db9b3a6e6ef0ad01e0f3fdc659b4e3d1fc150fb88aea934: [
      "PSU-MG",
      0,
    ],
    f5961fe8a36e7d123b45b83e4b747636eaaa004a2221e395faf703490a5b5cdf: [
      "PSU-MG",
      0,
    ],
    "8cd7ec2c79866af1c21825fa0b7aaba4ed64db483d3d174af7988beb422db717": [
      "PSU-MG",
      0,
    ],
    b12f2486e99e3986becc7af8d1c693375585808e852bdf0c7e0d76f276326766: [
      "PSU-MG",
      1,
    ],
    bca31d4796b8f04a873c217bdfe680ad7e64f4d56420679471a97a67dd136f2c: [
      "PSU-MG",
      1,
    ],
    "33a91da3d0243199adf6ab45a17ca7b26184ec0051106670a34d7ffa114ab1d8": [
      "PSU-MG",
      1,
    ],
    e03103c604166f002f9048ce94611cd679b797075b62fa954d060067725bf329: [
      "PSU-MG",
      1,
    ],
    a257b428109a1dd8915b39a1944c5cc8dc9d97aaad6ea8855ae915ff9c0c7afa: [
      "PSU-MG",
      0,
    ],
    "79257415d743407d303b3ab83d60ac6d3c7383e6a08167b962e88fcdc213017b": [
      "PSU-MG",
      0,
    ],
    "69114757f95b2230bc72c0067f5d57010c2d1f1419d8972826226d4a7a5ee12a": [
      "PSU-MG",
      0,
    ],
    dfffe8cf8eb085520e93fa0d9a6ec0814593c4f8a3097d85616058ce27ba749d: [
      "PSU-MG",
      0,
    ],
    "01be81bc005c5348e2ee88f6ef8b5bdbc6339f96a19583bf825d628de3170db8": [
      "PSU-MG",
      1,
    ],
    "8151bcb3bdc45b48252f18b8b6adf37e638c21f18fb04ad74073048851d8cf7f": [
      "PSU-MG",
      1,
    ],
    "180bd0e8b7d0b6167621d6a3d20988f3956460285fc015599df443bfca0b8a61": [
      "PSU-MG",
      1,
    ],
    bff1b3e52a5b6cf1de6f9cdb942b3a7de3de16ea2cc37bfb3ef2f0144c4923fc: [
      "PSU-MG",
      1,
    ],
    "3370f5c4ac1f15c7924c42a4363868368c0cc01fd0ef813a058111c9cdc2eca6": [
      "PSU-MG",
      1,
    ],
    d2efd67361d25bd4e61be15aeeda7416e8d20038619a86d22b071f7a74e10ec0: [
      "PSU-MG",
      0,
    ],
    "171756c37baf62836007856230ee7480d016588cdd260c476ab4811c56bfc8c1": [
      "PSU-MG",
      0,
    ],
    "009bf0bdc5481e94994ca3ece25cd79da397136b3efe63ba95992e8f88062480": [
      "PSU-MG",
      0,
    ],
    "34651b8c3641fd50695b9800204d4a35a80363548fb546ed602ce99421b13341": [
      "PSU-MG",
      0,
    ],
    bc021f6e2e17eb678ea176459d42cd4f4db2aa66e8ffd9d719cade8791d26510: [
      "PSU-MG",
      0,
    ],
    "0130a80c08473896206b818eea27057932af5f179216682510522b5064b62423": [
      "PSU-MG",
      1,
    ],
    afff2e7809e735d404c2acc3e3b8c5a9628e95365bc71260843664591aac691a: [
      "PSU-MG",
      1,
    ],
    aa27fc904aa24e67082586a6515d52322705fedb0889e0bd55d2edf94e0d668a: [
      "PSU-MG",
      1,
    ],
    "5a27f115cd42e7954e20ca699b4e371030d54eab7da92a35667f04c016b79df4": [
      "PSU-MG",
      1,
    ],
    f37c8bafa4f2789041bb5d4e8d989a572c20abf9a738a189c208910687cd085e: [
      "PSU-MG",
      1,
    ],
    e74b7f9038e6f34483639b7a90482bc92c1d331acde12563ce4b1b20d354876e: [
      "PSU-MG",
      0,
    ],
    "650ecd0804f45115d786c8cacd306146531dd9f27f79d56baef046ad0942d6e9": [
      "PSU-MG",
      0,
    ],
    "442e61f07a023893a065f56edb07ab703e6d7902ae5c3da5cb5aa599f6dd5c62": [
      "PSU-MG",
      0,
    ],
    "221baee31c66df0d2f383678e15bbc2963227ea7191f74838c429780ba16b2fb": [
      "PSU-MG",
      0,
    ],
    f0f805daa100e0d69cc75eeaa33275891b17784181b9811c6b9add7730a3bfde: [
      "PSU-MG",
      0,
    ],
    "4fccc21007fcf43f985e58d900d165b6b7c1c5e8e88d354bbf44c49bcd9c51f5": [
      "SES-MT",
      1,
    ],
    "5e2fc7466f57ac366734e37fa808e5f8a1895787935f345dfe66a0649a19fe49": [
      "PSU-PA",
      1,
    ],
    f21ea48d28315f458218fa9b0a33c3d5bde677f9e4ba60e8f543d9e6a1c36d14: [
      "PSU-PA",
      1,
    ],
    ecc37338c4af6e2e58467219a125e4a52de6e196c16affb10317df3370fdf4a0: [
      "PSU-PA",
      1,
    ],
    "9e62e58644ed55914cc4e112083bf8698e992af57e6c8fd335a0d0d884dd9216": [
      "PSU-PA",
      1,
    ],
    "57d747b2366838fe5b5dd1ed4d5e252a4eb59f2a6dc26ba236505df276fe6fae": [
      "PSU-PA",
      1,
    ],
    "27b3153ce1e30a976ea9678579fde6f9b203f8aa3dc6ed5fc484bd7a07074647": [
      "PSU-PA",
      1,
    ],
    a1eb294a4f4483f342b4e0859ff5bd93d29fb1651e3a383d4083869f2b51bf79: [
      "PSU-PA",
      1,
    ],
    "3f10d4768e698135a298c4d67ac1d5b0a73b722be3eb73a671945b1a84f5f940": [
      "PSU-PA",
      1,
    ],
    e5232106344bac2fbf8bdc32fbd6b2188153aac98f4079235842bd5bee36683a: [
      "PSU-PA",
      1,
    ],
    "26a97cd165575ad829018b53eefbb632db80173bc43d0624690089fee62cf993": [
      "PSU-PA",
      1,
    ],
    "60e37ee9f16ebe7f7b07fe6827acf2033168ca391303913e99abd3c261eb9a1d": [
      "PSU-PA",
      1,
    ],
    b8dbe0a4a5dcef5d08145b598bd1981daab3a295265fe9a964470247e049a8cc: [
      "PSU-PA",
      1,
    ],
    "0468a015e3979cf65286503f300e80e234865339ec8866b59eeaedc2c41378e3": [
      "PSU-PA",
      0,
    ],
    "7988d5272f0d1fa52c2e43bffad116bb133afa89d13beb756be60f0d900d1d39": [
      "PSU-PA",
      0,
    ],
    "36f03b2eb3a1e0f3be144b06f36ae6424e458f7aeaf741681a779ba2976754b1": [
      "PSU-PA",
      0,
    ],
    "062086d118c4d6d002c7b249ca79cdfea5e944fcf573d6571da4a5ef2d4b7b25": [
      "PSU-PA",
      0,
    ],
    "5c0c5d18cde44961a15fc2527f69585c993d865bb3cc082aa84c0eaa38b5e887": [
      "PSU-PA",
      0,
    ],
    fa43455e993bce13d22546aa6c83667cf3a7a22fbf009dc06a4699b512445c2d: [
      "PSU-PA",
      0,
    ],
    "06e52bb21c36a1e48657a56a661267369e6bcc7028c35d76b347b18a174e8d22": [
      "PSU-PA",
      0,
    ],
    "50cc746f116c186359cc1b6bafcfd20252f9d7f0667961e89fce7b0aea420348": [
      "PSU-PA",
      0,
    ],
    ddf8fd48a6172229b607b7fafe496c1efef9cda1768bf6d7db7a7e01e3383f22: [
      "PSU-PA",
      0,
    ],
    "349461279d7f37cff11b8377b601ec8986a7b321f547fa0150eb7328a324ac80": [
      "PSU-PA",
      0,
    ],
    "4972e1caab9bdfc82d02c74b5eacc95890da744a811bb2dda49b2e3cfb1a7d98": [
      "PSU-PA",
      0,
    ],
    "49c6074a6cf0991df1f360e4b88d08d7094f7d0568929fb01302ac941987fd0f": [
      "PSU-PA",
      0,
    ],
    "93896fd78fd76c93c03a00852c2a3cd59266c4fe90247054d266281047faf049": [
      "PSU-PA",
      1,
    ],
    "65dd6533c9ae6a6f6bfa02f08021a3ed99a8da3d89e791e3c41dd682e9b45093": [
      "PSU-PA",
      1,
    ],
    f0cedf177bab7b6a5536989cb5c82ae914216843740e93368e6ef34c507287ac: [
      "PSU-PA",
      1,
    ],
    "047d8efc562c743778d9420ee31db7f85c88cb276dc261c4c579310bbbf55c1c": [
      "PSU-PA",
      1,
    ],
    "2f7f8fa80a9cdfc2a25aef9dc1cf11d56c1d6de7c129856843139551dddbb856": [
      "PSU-PA",
      1,
    ],
    d417b9f9db50ed33fc59e81968044d5f5191c056591bb9453254e729724464b3: [
      "PSU-PA",
      1,
    ],
    d573c5efd2894b4d6f52cee9c9e6c9fc48db2c8a1ac37e3b9865e8750e5a2f50: [
      "PSU-PA",
      1,
    ],
    f8c01cd9b7633cbe16e0d43524968464a06b9a2a3d814ffab0b56a6d75784741: [
      "PSU-PA",
      1,
    ],
    c9bbb32348c3ef1ed842fdcc8cd17d0065feec8c71d1bfb4296c2ac47314b7c2: [
      "PSU-PA",
      1,
    ],
    "4d6f0db0fe7a29ccad8740466308441ab6accb28b21fd354bf306276daa1dd34": [
      "PSU-PA",
      0,
    ],
    "0d1dc96258438aacb4029fd4aa002fde527e6091ae6e81670adfb03664d41e80": [
      "PSU-PA",
      0,
    ],
    "1be762da854c736f7a4cb7bfa9839443df6aea32cea8d283b3d9796fc46f7505": [
      "PSU-PA",
      0,
    ],
    "003a46bdd56c34185a79791e0f32d7ada02b8928c95c533e93c5dd323243a022": [
      "PSU-PA",
      0,
    ],
    "7a083dcf9ac1826de3d32a7b744d91fb96a1fe0bf3aec4d0fb7929a9e799b620": [
      "PSU-PA",
      0,
    ],
    "09d9ef95911c399aab065951bc9ca535daff21888319f698f26dd967fa9fe81a": [
      "PSU-PA",
      0,
    ],
    "231e3a1a7b92aa4c161639224a8a3f1a5c8a4f77a09d7a8150db3f9c03aa6c2d": [
      "PSU-PA",
      0,
    ],
    "00bd50107307956a6ed383f401a3465a5591ae2e954e2faef106b60654fdc6de": [
      "PSU-PA",
      0,
    ],
    b652cdedfa053788d4cb9b1ff79d21e0644d62c2676a660415055574f741f269: [
      "PSU-PA",
      0,
    ],
    "588b7219c4e4f9bc50da168045a1b0ea783953fc207a442a862d881fd00f3d48": [
      "PSU-PA",
      1,
    ],
    a556eceff939a1a4c713d1c0dec245eac40331d5eeadb5f84e729fea38b6a8e4: [
      "PSU-PA",
      1,
    ],
    "0c0b54c15a456db59a2aa3ef3ffd79cb77bfaf1987bd60ac78dcfd2dd2faefca": [
      "PSU-PA",
      1,
    ],
    "83c3a12f0b5f6ad5061887894e71b6202c8870532a2da2ebc26f1b4363f83670": [
      "PSU-PA",
      1,
    ],
    "096d33f924e252851d47da9a373131e73b6ce48e97c7973b2908a3abcee66d77": [
      "PSU-PA",
      1,
    ],
    "998a9e10247e52259fa4fef3a280470abf32fdee44036820085f2ea89dad89d5": [
      "PSU-PA",
      1,
    ],
    "173254f6260531502bb7b1f3c477cc1e2c63df8a14cd24f3798d8d26b580d9ee": [
      "PSU-PA",
      1,
    ],
    e1f8d6129a78a13cff567948717aabc6dad3a4ff7c7c399ce4dc463143cf447b: [
      "PSU-PA",
      1,
    ],
    d18cc12f1a6971a1f6a9bc95e6cb2ad506fb67854a3d03c678fe9b0cf563995e: [
      "PSU-PA",
      0,
    ],
    a18a5d64f499c84df09a89d4a75d6a12b679b12520aa00abdd76e3d8159a1aee: [
      "PSU-PA",
      0,
    ],
    "573177cf2caaf87142943bb403333ea74b9ca28da9ac7e99fe7e4a3f06a3439a": [
      "PSU-PA",
      0,
    ],
    bc8a5971fdffb17660ee3e1aeecb41ece5e42436d84aa4defcd3809fd9ced2f7: [
      "PSU-PA",
      0,
    ],
    "6fefb80533df7a40b2cceec55da265b00ba1c920458788af18dfcefd3b6c3487": [
      "PSU-PA",
      0,
    ],
    d2639dfb1710f59dae6983feae5f39c2945fabefda40f835385b97059b545286: [
      "PSU-PA",
      0,
    ],
    ebf0e79fd60ffe01c5ed9160631fb84d4e79b81791888dad1548e9ae6633e209: [
      "PSU-PA",
      0,
    ],
    "4ccd8aebfd0d52d7f6430c4b0f419d279333f6e9205b5da7596791a343417f24": [
      "PSU-PA",
      0,
    ],
    "7b8c8a16ced7d2536e3c37feeb695dcde7282a307138f1455b698e9057adc20a": [
      "PSU-PA",
      1,
    ],
    c3bf05b86d1dfe2659304c0394fb251d24e9ec4f502fc340ce5b843c54a9e662: [
      "PSU-PA",
      1,
    ],
    c2eb046d463292991cdfe8a4c35d6aebe111be2fdb9c3102fcb165796e0d1278: [
      "PSU-PA",
      1,
    ],
    f2c32877537de2248df20c4f61813485ca2cc34cca09beacd305c7a7533e62ef: [
      "PSU-PA",
      1,
    ],
    "43da2efca0e9bcc8c58bbc16ace6a5b90d451568fb0a7d38ca3b33f005a3247e": [
      "PSU-PA",
      1,
    ],
    "76d80d0a705931307ccbfc389a9c089c23b19e1c69328d59df220afd022103d4": [
      "PSU-PA",
      1,
    ],
    "5138a0d93e817b00662eb247521673ca607b825cd49a4b2121ba060909d409fb": [
      "PSU-PA",
      1,
    ],
    "36047f5fc4ddd1303c3a29f5bca68baf9500cb0068301ba972545b615b8c78f3": [
      "PSU-PA",
      1,
    ],
    "3cf117734bc0367c6d2f2db488a612e08b6e7ed43feef3de9c52716a57a1601a": [
      "PSU-PA",
      0,
    ],
    e76fd9eb1509701f524a830232b19cccffe98be3b8fb5585efa543f4c7ae9ceb: [
      "PSU-PA",
      0,
    ],
    f370fa40faca480385b24a0404cabca74603fb0baaaf4bf11e7b79d42555b0d8: [
      "PSU-PA",
      0,
    ],
    "022476c2ef83d004d5a149dd7441ba8ea03ce16f557b9ceb0b4cbc4e16aec4b8": [
      "PSU-PA",
      0,
    ],
    "4ec78f283a487ce387083c269e7fc7a4c046db77ed9443dc6368a223274ace72": [
      "PSU-PA",
      0,
    ],
    "97168821c75af165cbe93a8d885a23e97d5ab66e15739d2a843d56e0dbc8bf86": [
      "PSU-PA",
      0,
    ],
    "0e18037a0686e752807c151d129e8e21d1e6bbc491f153d4dc31352f5d865e92": [
      "PSU-PA",
      0,
    ],
    "078339e589ff3901c8eaedaa5f67d51ad506461c2c527e4a4bd1a773b426bcbb": [
      "PSU-PA",
      0,
    ],
    "7af55aba2e87e73a9b657c945c62b8a337978d65b8c4e6c239a1a15d84f4080e": [
      "PSU-PA",
      1,
    ],
    e8a1bd7bbd7686f94cb96ef78c269602407b4e3a94af7d304fac2d56177b3cfa: [
      "PSU-PA",
      1,
    ],
    "170d2e082990ecf6095df3d496570b2618673acc54e1ab94f8c4cdf88e71bb3c": [
      "PSU-PA",
      1,
    ],
    da7bf9703791c0156b6ad1cc80e00e58d0d87f28134fc74d33e6f11e744346be: [
      "PSU-PA",
      1,
    ],
    bb3244ba5eaffc67353cf6a2f979e87635fcddd917ef93e333120343b7825bb3: [
      "PSU-PA",
      1,
    ],
    "46486462072a9857662f976e1cbf5564873fdcd0dd269b43f64fa2861d67b2ea": [
      "PSU-PA",
      1,
    ],
    "7157ac50550cf4d0ec4b82c48c2815b1028d9501b3981e946eb1c3453387c25e": [
      "PSU-PA",
      1,
    ],
    "4858f52f38fc6ee6d8e878b0a8fad5be38b48f655379c6953123f4d5c658358b": [
      "PSU-PA",
      0,
    ],
    e159d01352ccf9d14c47fdb1c1eb3fe60bf928badbd84b8fa88f02a684b76f31: [
      "PSU-PA",
      0,
    ],
    "7b6928846f2117d87578c024b6ef0761ed437e8112af735623776c2a64fe3d7a": [
      "PSU-PA",
      0,
    ],
    "4e9ae3e98f727c3afab006414db801cff037fb5b9078b4a239cd98a8a12088c4": [
      "PSU-PA",
      0,
    ],
    "5db31dff1de1f68f78eb44be24a1bdf0107b02bbd641b235fe1f2378fc419b2d": [
      "PSU-PA",
      0,
    ],
    "73dc7adbca710df2d05addfa83bf4dd8eb3892d4f9a799bb9f32843c675e95bc": [
      "PSU-PA",
      0,
    ],
    "7912addd5c97ef32cf72681f7de6c6b993c229805f4b03236c424fb380be54a3": [
      "PSU-PA",
      0,
    ],
    "10c4610f7a41b162b6892ac0e6ac118934aa81c7367e9b1cede8a6998bea5f12": [
      "PSU-PA",
      1,
    ],
    b674a23128a6bd15bbba2a48e88253a688c09c1988e647d156183ac015f1f1bc: [
      "PSU-PA",
      1,
    ],
    "60df1b4457d9540b92ba0c53bbb0eb80a394e051846bdb10863e61eae42887a9": [
      "PSU-PA",
      1,
    ],
    "66f26e2787884690f32bdf5116fdaf7a7efae0d90bc5dee3f218a2fee9fe856c": [
      "PSU-PA",
      1,
    ],
    "2f7d6dd4fc04755ccf1551941e0631995480032958e835927b16b9a994ea660a": [
      "PSU-PA",
      1,
    ],
    c7b90b2a5f44268da950f727bf231624c6604d004c5f3e020b2800721bfe895f: [
      "PSU-PA",
      1,
    ],
    "927be262568cdd58f4fa6038636b4834472db2af5c958991f01c6fb9068e24cf": [
      "PSU-PA",
      1,
    ],
    e0def4cd4a3f294e0caa9d4f7de1aa83155e0e142087466b2d69d1b204604ecb: [
      "PSU-PA",
      1,
    ],
    "48ea755836088308ad0703245900a0648077508fe63190242163f1b14ce5163b": [
      "PSU-PA",
      1,
    ],
    a5ef0a0cd4e367accc42637534eb37b0aafb9c38c05016d21b73d375505e4fd4: [
      "PSU-PA",
      1,
    ],
    a2246e13bf5342c562ffe7114c375471f3e0e800c10a369bc719512501839860: [
      "PSU-PA",
      0,
    ],
    "06a0571a4179460c94310f4534bb0dc3750a9a9b9b4ebf8eceecaa1af2885e9a": [
      "PSU-PA",
      1,
    ],
    cac7010a59fa432245c253ced62cd87315c3689b02993ef779a69b375ecbc33b: [
      "PSU-PA",
      1,
    ],
    ecc7c546f301ff923e50d5e65472b30b8cb08032fb761b1e1402bd7d3cdbd4c6: [
      "PSU-PA",
      1,
    ],
    fd6c20ec1804dcad3cf06b4cd679c7518cdd79668f80aecabc43c4fb86b536fb: [
      "PSU-PA",
      1,
    ],
    d1286eb87bdb92ac1e676b7624efc849afc1c304f4da928d818598a1fb241a3b: [
      "PSU-PA",
      1,
    ],
    "66ffa62f289504bb162e22c20b624ed678f11223f010848130e65e48a03d423c": [
      "PSU-PA",
      1,
    ],
    ded3da42b5ed998faa6318199fb865df451cd349c2b40ae89ac787b3ae949e50: [
      "PSU-PA",
      1,
    ],
    e47c214376e3f737450da48be1f820921b7320f9c02bfbbe951c357890fae679: [
      "PSU-PA",
      1,
    ],
    be76a0ba1870b5f34bb95ce596b2ad632db7fb2a0dca4739832bea390119e866: [
      "PSU-PA",
      1,
    ],
    a7bbfa507654bea8dc9441e776bba8a3be1a4e40afd4c699cb8abfa3d750b31a: [
      "PSU-PA",
      1,
    ],
    "145c24aa3127ee6a7b81bb0467f9ebdfeb7463173b0ffcf05a11a8744019c848": [
      "PSU-PA",
      0,
    ],
    dfd309546b1b1f946c8edef7f6e48b617e2d2e1780295bdef0ae0d634465b0b3: [
      "PSU-PA",
      0,
    ],
    "7c66d4ccc826031f67505b041702aed86e0d7807e9d8b450ed5bf37d08766b47": [
      "PSU-PA",
      0,
    ],
    "983f8bd9e4a5d0278bad2795ed790fed1331b63dfe613f126aac526d547de4ce": [
      "PSU-PA",
      0,
    ],
    "51fe61b31d3bbaa7c824e567b767a6ef9a33d6f5a014d951ac526c95199a5434": [
      "PSU-PA",
      0,
    ],
    "262891e82e3699c0c0946f49aa60462f3ca0e1c636a6dd556859e283d59bf75b": [
      "PSU-PA",
      0,
    ],
    a11c0cf7c0ec2bb791021049ba1f7e6d850e7de0dad70e47137e045f3969f11e: [
      "PSU-PA",
      0,
    ],
    bae5c09dc5f11590f5d863b6eae297c9b53ff772890ef96ad952608c372ecebd: [
      "PSU-PA",
      0,
    ],
    e36a9e38a738e0e6dff31f6d969a3d7574352f4d521601dbe8d50cb387946fcd: [
      "PSU-PA",
      0,
    ],
    "8cd520cf7415285b4a81aa2b801ddbcb20fa44abd321428725c265b862552d25": [
      "PSU-PA",
      0,
    ],
    "073722afc5890ccc7568b3fefc45b62630202c1b790cefb9a3ac67f346d7227c": [
      "PSU-PA",
      1,
    ],
    "40725355d90a164edb9b9137d6d9c641da4963bf6d3b8cc0fb31d0f9524e3946": [
      "PSU-PA",
      1,
    ],
    "058bec5bf2728800885b249ac96d6da47f74deb7a62a31bf2dc71c36109aba83": [
      "PSU-PA",
      1,
    ],
    "2b3cb718d4f3d7172f3a3079c78b78fc0f98a94ab6c9b08d8f0d6decab3e8ed6": [
      "PSU-PA",
      1,
    ],
    "11f0ffd79aa747da3ee3a9645f7481e3debbce84375e0a9b73a56036ebbb93a9": [
      "PSU-PA",
      1,
    ],
    "571bcb2927dde92cdd433b6fd6ff69581ba3bfd8e38469e185d73b3982d2daaa": [
      "PSU-PA",
      1,
    ],
    "81b10d7b5c371550307f5a0fdd5aeda3c1337b7a8d09984d1e3c49aef202bb99": [
      "PSU-PA",
      1,
    ],
    b9efa826f96daa102b882675b3cff60ad4a2bada809e0c96780d77cdbf13ce3c: [
      "PSU-PA",
      1,
    ],
    "7fd9dd7e38ab431a9c9e99d5b4dabc49c5fb83b0c1427a28934b538cff72accb": [
      "PSU-PA",
      0,
    ],
    c52d687cbca9052b57f48054786322ebf6e02ab2562d429c0bcb085170570912: [
      "PSU-PA",
      0,
    ],
    "5082b392e3e824fc086648495b5cd3ee565f0b837694821a3fb01c6636a31e50": [
      "PSU-PA",
      0,
    ],
    "2a2bd8e68308048e00168baa0973fb028c66240fb56961ed4dea819ee496c9eb": [
      "PSU-PA",
      0,
    ],
    "94bfa8b4402093b3ced88eb05fe3f19df4cbc5d64ae7ca1051389f04431759c7": [
      "PSU-PA",
      0,
    ],
    "47fc1203fc20f7ed7a2800be1f15573f803d73659d786fdf82b7f5bc68fbfa59": [
      "PSU-PA",
      0,
    ],
    "079ab2d875155088645de86dd8c9fad060b2f2c309e1374c6e46199502258ce0": [
      "PSU-PA",
      0,
    ],
    "686d67e7b43899dd7f6435af633112e5cd803415ca0dfe1e6c8782e3d8ad044a": [
      "PSU-PA",
      0,
    ],
    "48f1c0ce59a96fb2de3e618f5b350bedc2d8f5cc04ff17ef0913b3d1b0d5b95f": [
      "PSU-PA",
      1,
    ],
    "1e4dfc43f6df9e22e643f4ba403e48e664bcee4a0cb5fc282bb2e2537702c8af": [
      "PSU-PA",
      1,
    ],
    "07dc1767014817774509d705abf0f8e48ccad03b7aea88269720eeafc751fe87": [
      "PSU-PA",
      0,
    ],
    "5fda4a9d52e2c81ecb542e2eff3b014c3c84af66632b495cc31d69639426ce6f": [
      "PSU-PA",
      0,
    ],
    "2ad1769039ce17251642376ac6052cb1ea75a3a529f873f6c449e658dd0d46cb": [
      "PSU-PA",
      0,
    ],
    "1bb3b266a87109122bfe03f19ac940f23822c50264066e708a225c7ba32ba933": [
      "PSU-PA",
      0,
    ],
    d2c5d9f584aab96ffa746f84f459c90d3c47a89d4a37fc1526fc2f70b9ca2241: [
      "PSU-PA",
      0,
    ],
    "4af87aa98006c6ba6606b5947454250872201d41d0ab9e3b98e77dbc52f2e3b2": [
      "PSU-PA",
      0,
    ],
    "13fccfd50999de74ee61aaa98293dddeeecc9c8ac173bd5022fe2541e2cbd643": [
      "PSU-PA",
      0,
    ],
    "3b735d187e72208f3cf09588010463289632c9c8f0e5413a1517a23555a2702b": [
      "PSU-PA",
      0,
    ],
    "8aad2717c3af44f8f12550cbe10a915cc82f0df0b601a8ae2feec5f3d201eee0": [
      "PSU-PA",
      0,
    ],
    "36c92c5307ead3fbb1ba94a9a85915a97732d4cce614a3a9a0f9d235ac9ff917": [
      "PSU-PA",
      0,
    ],
    "9e91ca2e30df0e39f4875fedf10a753c5783552b69daae28c2d43387ca9944dc": [
      "PSU-PA",
      1,
    ],
    "74ec14f26cb4d4cf7332b4f88ad69de89a95a476dd0c736587368533b21e6673": [
      "PSU-PA",
      0,
    ],
    be7c1be6af50cbabba96bcf8ac1d0b996d2fc8adcbf291937ab272b952b5925c: [
      "PSU-PA",
      0,
    ],
    "8558f82e28322e31769ac651753c8df6c6ec2b286bfd328b4c96479a4a718481": [
      "PSU-PA",
      0,
    ],
    "2913694ed45fda6d057bc850912624102dd87864d29d9f0f08702706c102bbb1": [
      "AMP",
      1,
    ],
    a627ce5ddc8f81a5de2f74cc9e8fcc14b126eaf489c16769b9dfa2e7a92dd424: [
      "AMP",
      1,
    ],
    d0a58468437e34d27fa678a51ed95279db15e19b036dc92e6e6251fe7b615019: [
      "AMP",
      0,
    ],
    a0d8108b707bd8925c608e6a681c44dbd5aa59770fb7a2307d290d6a2c2f3a9f: [
      "AMP",
      0,
    ],
    ea357cdaad551335182d304db266d0781797669577ddbcd834fa63b51f612ed5: [
      "AMP",
      0,
    ],
    "0d2bce1db3fef46fc8264e9afd30ef4dd483490e8f58c01189b18a3ef89b2c11": [
      "AMP",
      0,
    ],
    "708c2a0f5327ef213ce3756b62309e5ee78bc91a3145dd65f5f8708f4ee1d1cd": [
      "AMP",
      0,
    ],
    ba705fa4b6fb699ba37c7552632c2ed1828729a40490f929f4036d489d055aea: [
      "AMP",
      0,
    ],
    "730df5f4e74e01084df8bb7826fde58c3b3b1b27491dd9c3178e5dfc7a1ee970": [
      "AMP",
      0,
    ],
    e2a48a8bdf9c58891ba30a99f3df04ed470c92c4733c6fbe382c4eed2c5dcb5f: [
      "AMP",
      0,
    ],
    "9b5c7c9fa4a60e5f87d8a1c692b1719b23bd6f516e947410100db2da3ea61fbe": [
      "AMP",
      0,
    ],
    "8ee670eebf521cd525fd9c23b1a9ecb05c76a139226a42bfd6767e18e5219c45": [
      "AMP",
      0,
    ],
    "4852016dfb8560b070ddfe988d307792b05d894bc6b83ab33a6cad30cd4bbf5a": [
      "AMP",
      0,
    ],
    "3efd97fd664de861a9fa28d95b0a8443f9f92844501bb364e131e2c6e7780fcc": [
      "AMP",
      0,
    ],
    bb5c2fc751ad321023d10816c7874f235ef6085ebe1c39490edd0ae893ebf490: [
      "AMP",
      0,
    ],
    ae4c4cfad45fd7e7fbd722ebde3216fc5c041ec3a636d10cb495fd7de742f50c: [
      "AMP",
      0,
    ],
    fdd253de278893a09fa17b723d3ceb9f4837669493d074d54a086c0ce68f2129: [
      "AMP",
      0,
    ],
    "8afecd5c34d4cf285fe5de7b183591b39fe266cd69eba1d4289656bfc9e3db2c": [
      "AMP",
      0,
    ],
    "2e3066cdabc9bcdbefa08c2fab3c7e84edf3784cb8bbfbdd9f034daa22e16f59": [
      "AMP",
      0,
    ],
    ddf2b196c2bfc5dc3a977132260eb26bc6bddf66548b3e726c96eeadd240bd65: [
      "AMP",
      0,
    ],
    "39c755738f544ef7173350246cba07dfc0b16f028f661eb9960954990c79c299": [
      "AMP",
      0,
    ],
    "9e315ace5e6957e4e4a5d3b0bb3db1f495b18b1a99c69d92c93f37dc2c276d4a": [
      "AMP",
      0,
    ],
    a5c2bf56ed7fefce5ecb4eb9cab2efa3d32dc8dfc0382cc3867776b593240a37: [
      "SES-RJ",
      0,
    ],
    f11a2f195f3bb4e204001e0c5780d9364fc0edec3d320ec7a715b6a50a1aa53f: [
      "SES-RJ",
      1,
    ],
    "4d872e47b645525e8296065513721867eeda2b68a3e80c50feb2b6fa2debbffc": [
      "SES-RJ",
      0,
    ],
    "0c225a9aa23a9360763560e728e1f085162bba6eecd7a20d0c051e60a7001f6d": [
      "SES-RJ",
      0,
    ],
    "111c96a8e9d160a0bd3d8fc090508f56521b5d530b43775f4bcd03ef701846b2": [
      "SES-RJ",
      0,
    ],
    "438bc489a0659c3798937205414132f6d5b03fb18122deaaaf72d11ee8175a2b": [
      "SES-RJ",
      0,
    ],
    c838ee61b726d97439c8144bc61ccf66a9a829a74928074903b2d426bb7c94a4: [
      "AMRIGS",
      1,
    ],
    "2f293208b51d4b92199b23f2fcdbdbc31f2a9caf2b3c6d87aaa0d662e7eb1912": [
      "AMRIGS",
      1,
    ],
    "2293987e61c40b0d31327292354027a712588873f1e7e08a3f24fe8441537f47": [
      "AMRIGS",
      0,
    ],
    "3dcd47da9fd9e8dff63f6b1b7017367f2309189149478148a74b947f26165305": [
      "AMRIGS",
      0,
    ],
    b795fe74cbee562f6ffc8f8c6a8dedbc71e71672302d08b1fe13a5fcbbcb0b7c: [
      "AMRIGS",
      0,
    ],
    "6eda622e57d79e6f4ad7b5b986a035e121d00f888f4568cba35e9faa7b057414": [
      "AMRIGS",
      0,
    ],
    "2a2f6ee980589cf71b0e3ab4dc5c930537f9bf62acfa944c2699c1c95b1ea1ed": [
      "AMRIGS",
      0,
    ],
    "64b9f4e41b143084f243ed94c949b510f12b184a48a070f7c5e732182e116419": [
      "AMRIGS",
      0,
    ],
    "658f3d6a21ab75cdffab95b850566020e0b3e1b540c53faa3d4440b0b29795d6": [
      "AMRIGS",
      0,
    ],
    a0979cbbb9e8b6856cf3d135b60c5e69b4ef2a6cf023a1d1abdaae9ad29fd4c1: [
      "AMRIGS",
      0,
    ],
    fe915861639f5164b825a6db8b97e840754d48d96f33544a2f5e2f4038b0162e: [
      "AMRIGS",
      1,
    ],
    "7b9c8c43ae727d8dd0d9af236e72e7df56a89414d1aaa4efe46f0c1a5e622eac": [
      "AMRIGS",
      1,
    ],
    e1cf9de4ffe8a7e6fa07b2b0bf6b4fc39cef2ca480048be670a0172a4f2c479e: [
      "AMRIGS",
      0,
    ],
    "8e6994cd54f5d0601facaedb4f6e279795e16976f2ea8026e7ce66c41623be21": [
      "AMRIGS",
      0,
    ],
    "0d3ffbb117cb036e164044b705a1f26b2eea74e6fd42f0108a498999121d3d1c": [
      "AMRIGS",
      0,
    ],
    def2e6bf888a2ae45fc28c1cdc11bc7c0df63a6ceb57c0ef84cc838635ddb23e: [
      "AMRIGS",
      0,
    ],
    c6c710005dc4773620dd6a400c6a72f533565c407dbce70561c5b29319ea7100: [
      "AMRIGS",
      0,
    ],
    a052f9a541136d30183ee0cfd15f8db23a1c36f234fda00bfd96013fe0872d80: [
      "AMRIGS",
      1,
    ],
    d171c424374a6d6cb8bff68d0fc37d34b87ba7573625c38bae26b16cc4a1da2c: [
      "AMRIGS",
      0,
    ],
    "31976a7650a2ea1ce8c13f6559c77f08b3183615768f0062e082cf3e3241694e": [
      "AMRIGS",
      0,
    ],
    "9c8998dcc1ed99b2080f39bcb7b28a1a59d153fc18f9db494c982d9bc32d1c34": [
      "AMRIGS",
      0,
    ],
    "156b1d89ef962522b0e281367b3638c3b090bc2021eb1e662ac93b38ffde649f": [
      "AMRIGS",
      0,
    ],
    dc29a07df098d7e0ba9da1186d702f8713db7cf6bf3e6ab75ee51fa8fc7a968a: [
      "AMRIGS",
      1,
    ],
    a4405e6066c548a2ce2f4eb1c5c7bf450bc01f79485d64496a95f8e1191af63e: [
      "AMRIGS",
      1,
    ],
    b57d1a7629f47d523e25d9eedf2cc02f9ae6f83b17fd25bd6d8207bf75323dbe: [
      "AMRIGS",
      1,
    ],
    "6f107f2c26863f76158e7b3eac66062ef9f3410986ef40d54916c29595a517fb": [
      "AMRIGS",
      1,
    ],
    "815849981634ba45288efe1607fbd3050e2499d2e28004242ce2bbe6864f9037": [
      "SUS-SP",
      0,
    ],
    "948677a7d1c76753816e81c126661a6d601f49c7fc346f805d78d49a9ead3589": [
      "SUS-SP",
      0,
    ],
    "3dd95101a265ca236c2181942a0197b8672f0a55517984324965824b3c457ebd": [
      "SUS-SP",
      0,
    ],
    e61d1db07814c42fb08ea58e699d2cc15eb7539a60ac12a4b1a933b373c8417a: [
      "SUS-SP",
      0,
    ],
    "49c1eb565d6f406773a7fb18eddf792232e8035de18d313346b6409548e45e20": [
      "SUS-SP",
      0,
    ],
    "725285e17d925f017c8c42c995c9ad3654b17df9f4261eaefc71a7dd15ff96bb": [
      "SUS-SP",
      0,
    ],
    "0e6b6d371c265bca72c10e99d32b1c07cb3b0966d3a43d4809ece7e21c660781": [
      "SUS-SP",
      0,
    ],
    "3211e0a3600fe3315a43d48fb35bfb26b834a9304987c0a4a63d9a1770e8a65f": [
      "SUS-SP",
      0,
    ],
    "1e3e6443df4beb12c3988618a178891ae63bc245173c396ac08b126799b2d9c5": [
      "SUS-SP",
      1,
    ],
    b3e86cc7216df3d7c99ae7fa0a84875ecda54a887cf3b46ed2e0920782a8022c: [
      "SUS-SP",
      0,
    ],
    "3a359f8ae9ac9071be512fc670df9fdcac3921fe4c844abbd6649df782316893": [
      "SUS-SP",
      0,
    ],
    bcc3ad6320aaa5069c3a11e3923dba2756f2eb937ff95348a7f103e74e66c093: [
      "SUS-SP",
      0,
    ],
    "2e31ed52630311a6b84bea482d1043a7a88e35f6311ce72f7eb4557a54601e19": [
      "SUS-SP",
      0,
    ],
    b5db4b4bcec97f2d8f689c5ad7bfaf7ebb2e9c23945f8a6f2ebc7a0e335121ea: [
      "SUS-SP",
      0,
    ],
    "64815a92862c3c4393b06b0cffa1b9cab1184c26e6b4e5c41eab0b9e881ea5f9": [
      "SUS-SP",
      0,
    ],
    "48389eccee99d73dfbe630737295218deeeb1a96de265f83c50c96379b14b9f4": [
      "SUS-SP",
      0,
    ],
    "00ae92f8381fdffff654eb7ef4834410bdb52ed23478a9f830d9349f3378a91b": [
      "SUS-SP",
      0,
    ],
    "796296b81bca7c12cf8dc98470c67dff07aa3fdcf951bebbe1fce71618f1afbd": [
      "SUS-SP",
      0,
    ],
    "86f3aa012747768b714e04e07db367775ee92b2b1aa3923586ba07d3dabf8584": [
      "SUS-SP",
      0,
    ],
    f4347041cff3b611c0664782a806d6f8a7f57205e5948c4fa2e83560c818f8c0: [
      "SUS-SP",
      0,
    ],
    "6bf459b8764e7ea6df64445e6c319816964db602975c3139a776f2a49d87a4e6": [
      "SUS-SP",
      0,
    ],
    "94684d019df7e21afef67ee0734692e79dc055b3fc35a78999681ba840d8bd6c": [
      "SUS-SP",
      0,
    ],
    bae469759472ad45b9b6606182f8ba34d0a2f7649564b19ce3423418f5842225: [
      "SUS-SP",
      0,
    ],
    "874e51e6de06faada661c39b75ee9d2b38402161da392707938875c22775298b": [
      "SUS-SP",
      0,
    ],
    d3fd3283d8f399906b70139b9f46032592796455a02108d2f5481cea2c3715ea: [
      "SUS-SP",
      0,
    ],
    a8f3bf8ba54deb92a05c9d4b8f45690defe83c8c82b9d5e467b833044a6556ff: [
      "SUS-SP",
      0,
    ],
    "8dac02cef92d79aab7bac1d1aadd7ec26804db39718d42830828bec01c917fcd": [
      "SUS-SP",
      0,
    ],
    cc88d0e3335b23e0e0d09cb3147a7076b60e6748a12e3b6660a5dec2df7afebd: [
      "SUS-SP",
      0,
    ],
    "9e13c536ce3151fb92ffb24df6d1dbdb23fbaf539e6842b2039d7ae3d3d79bec": [
      "SUS-SP",
      0,
    ],
    "0179b67a64bdb4071c14bee05c2750dd19e8f455d52faf6427232efa4fb4a3a1": [
      "SUS-SP",
      1,
    ],
    b4b773c176bec226842391240c1938d5b26c027076351521e10ea75cc9a3d176: [
      "SUS-SP",
      0,
    ],
    "2a28f52864b2a385398df00c61c83bc3b69227f42cea4812fe382befc1659a69": [
      "SUS-SP",
      0,
    ],
    "683db5c9642cc787afc0c2e50deec4b7d043126f4f60730b84bd00e7f894496f": [
      "SUS-SP",
      0,
    ],
    "5cee72c8cd9c17bd613825824ef8a0aae53ed73384f7ede161bcab453ea34284": [
      "SUS-SP",
      0,
    ],
    "4d0e8cdd12426f8a4c98383e1569d754a345736e00859c253327e0ee6e5fb395": [
      "SUS-SP",
      0,
    ],
    "3a2d2a0acb00b4e32f140f02ea87edc5d3eababf0c7d06e5a2c7bed086b970d2": [
      "SUS-SP",
      0,
    ],
    "2cea01b77a44841a55de0f99b1de253d5393342e56371f3024fc050b6b19cfac": [
      "SUS-SP",
      0,
    ],
    "2e2d78dd541de2c23b6e14bdd83a3d46e8f85dfdbb005e2ae4fb2da281c651ed": [
      "SUS-SP",
      0,
    ],
    a0f4f2ea779b659e7f15a430ecb2c97be6b9f8759bd40f0785bc911174d8990d: [
      "SUS-SP",
      0,
    ],
    "8ba77268ec60bc965e90e8c9d79eedf48aa243ae9b6f2909ceb8301f067df16a": [
      "SUS-SP",
      0,
    ],
    "18dec776ce8fd467720d5954479c1fc4cbaee7283869c2aca2be220c45f8142f": [
      "SUS-SP",
      0,
    ],
    "1c40ee195dce0c83aeb1ccc734183d15fd66c8e8850b1897968c20a52242787f": [
      "SUS-SP",
      0,
    ],
    ed4ddcb405dcf3b5a70bc3ed0f3d0b3b09886f6aeb750d37bf716a600fdb2704: [
      "SUS-SP",
      0,
    ],
    "989580050420d978626f43ab8125ee34bb2ff0457534b812e10f6c6909e740d6": [
      "SUS-SP",
      1,
    ],
    f024d128829ac65f9dd076828c151e21e4ef9595073761cf21db51dc84e8d8e8: [
      "SUS-SP",
      0,
    ],
    "894d1cc03553c6620bbe2eff15156289df46a6f1daba0740f360292f34bc390e": [
      "SUS-SP",
      0,
    ],
    "7fc1005ff6c08c3b6f0a9c7557f11b54a55a14dc6371230c500f0843be7b4121": [
      "SUS-SP",
      0,
    ],
    "46d3134f60e78344b215d83595520278f43492ed0a605faf854964ecd600da28": [
      "SUS-SP",
      0,
    ],
    b18514ed7df3f9111dd1cbdddb6f82df56d888ed9bdf9dc3c5e54e749055bb16: [
      "SUS-SP",
      0,
    ],
    "50b03f82547c7142c94dc76c9f7ee19fa34a54cea9a30ba7cf9a84099e240f50": [
      "SUS-SP",
      0,
    ],
    d88a1a17846d3054eb1547c783a508a62d3f87f3e3561d5324e6ddad13d9c251: [
      "SUS-SP",
      0,
    ],
    "24fbb69f53e898cdb36158ea877cbeca5cc046a8cc4b25b050b549d452732b92": [
      "SUS-SP",
      0,
    ],
    "68096bcee41c57fad2bc93e6e6e8792bb82dc6f94e801eb946b9051410116ced": [
      "SUS-SP",
      0,
    ],
    fdffc61fa825e02516e3e70432ffc8bc6ff95eeef50f2ddf17f50b88f2f4eb97: [
      "SUS-SP",
      0,
    ],
    "9b6758fc48c6bbc8f9f00fa207d43e0a41cdcd8c45e1ec381488948124c52e66": [
      "SUS-SP",
      0,
    ],
    "1e706519f54ae43ca177f73a22bd84de038c610206a9d53bc7b47fa8cc343a57": [
      "SUS-SP",
      1,
    ],
    b6414c402c59c46c10a902489873255a940cae19fbb4f5034c20d2d5946cd4e5: [
      "SUS-SP",
      0,
    ],
    "104d0353f05a2a4c3cf4db26149689eb19e9e97c316e2a197deed4102b115e54": [
      "SUS-SP",
      0,
    ],
    "1d0bfb28baf165a961e02ea2df51eaa1ebc0cfd5cefe796997f569236c15d446": [
      "SUS-SP",
      0,
    ],
    "7dc43af22fee35b01a47210fee9d7e5d0ebdb55a511eccf903a074bebfbefe08": [
      "SUS-SP",
      0,
    ],
    addc4d4385b63e6264710892caca4a25b57d492704ccc3fc996d0701831dddbe: [
      "SUS-SP",
      0,
    ],
    "15e28407aaf873a65aefc308c4356338412a938d3ad66fce9c6e8dec234f6352": [
      "SUS-SP",
      0,
    ],
    "82a0fdcb6675aca8601bbba937e874b3986d51105a23cba69ec34e0c98cf1271": [
      "SUS-SP",
      0,
    ],
    "557d442a97c2f06b3397e53c75168cca58083abebecfacf4d00446b8943126a9": [
      "SUS-SP",
      0,
    ],
    "4abb665128c871c8ee8ffcb5fd734058f0d174dcaeff64d2208134f7b6ee341f": [
      "SUS-SP",
      0,
    ],
    c04a2fe7acdae60a97128cc9837a05ea7306f17b16df0eeac78fb7f2b2c0b217: [
      "SUS-SP",
      0,
    ],
  },
  fkey = "ylume-inventario-1",
  inventory = new Map(),
  labels = new Map(),
  bindings = new Map(),
  kinds = ["Prova", "Gabarito", "Outro"];
const keyOf = (s) => normalize(s).replace(/[^a-z0-9]/g, "");
for (const it of items) {
  const key = keyOf(it.name);
  labels.set(key, labels.has(key) ? null : it.id);
}
for (const [key, id] of Object.entries({
  psumg: "residencias-psu-mg-aremg",
  psupa: "residencias-ses-pa",
  cermam: "residencias-ses-am",
  susba: "residencias-ses-ba-sus-ba",
  icepi: "residencias-ses-es",
  santacasasp:
    "privadas-faculdade-de-ciencias-medicas-da-santa-casa-de-sao-paulo",
}))
  labels.set(key, id);
function mergePDF(arr) {
  let skipped = 0;
  for (const r of arr) {
    const sha = String(r?.sha256 || "").toLowerCase(),
      name = String(r?.campus || r?.instituicao || r?.institution || "")
        .trim()
        .slice(0, 130),
      type = normalize(r?.tipo || r?.type);
    if (!/^[0-9a-f]{64}$/.test(sha) || !name) {
      skipped++;
      continue;
    }
    if (!inventory.has(sha))
      inventory.set(sha, [
        name,
        type.includes("gabarito") ? 1 : type.includes("prova") ? 0 : 2,
      ]);
  }
  return skipped;
}
function restorePDF(v) {
  if (!v) return;
  if (Array.isArray(v.rows)) mergePDF(v.rows);
  for (const [k, id] of Object.entries(v.bindings || {}))
    if (itemMap.has(id)) bindings.set(k, id);
}
function bundle() {
  return {
    rows: [...inventory]
      .filter(([k]) => !Object.hasOwn(baseFiles, k))
      .map(([sha256, [campus, i]]) => ({ sha256, campus, tipo: kinds[i] })),
    bindings: Object.fromEntries(bindings),
  };
}
function savePDF() {
  try {
    localStorage.setItem(fkey, JSON.stringify(bundle()));
  } catch {
    alert(
      "Exporte o progresso para não perder as alterações. O armazenamento local está cheio ou indisponível.",
    );
  }
}
for (const [hash, v] of Object.entries(baseFiles)) inventory.set(hash, v);
try {
  restorePDF(JSON.parse(localStorage.getItem(fkey)));
} catch {}
let stats = new Map(), diskInventory = null;
function refreshPDF() {
  const shown = diskInventory ?? inventory;
  const byName = new Map(),
    total = [0, 0, 0];
  stats.clear();
  for (const [name, i] of shown.values()) {
    total[i]++;
    const key = keyOf(name) || name,
      id = bindings.get(key) || labels.get(key);
    if (!byName.has(key)) byName.set(key, { name, id, n: 0 });
    byName.get(key).n++;
    const tag = id || "unmapped:" + key;
    if (!stats.has(tag)) stats.set(tag, [0, 0, 0]);
    stats.get(tag)[i]++;
  }
  const countText=(n,one,many=one+"s")=>n+" "+(n===1?one:many);
  const breakdown=v=>[countText(v[0],"prova"),countText(v[1],"gabarito"),...(v[2]?[countText(v[2],"outro")]:[])].join(" · ");
  $("figures").textContent=countText(shown.size,"PDF único","PDFs únicos")+" · "+breakdown(total);
  const list = $("dist");
  list.replaceChildren();
  for (const [id, v] of [...stats].sort((a, b) => sum(b[1]) - sum(a[1]))) {
    const line = el("div", "distLine"),
      name = itemMap.get(id)?.name || byName.get(id.substring(9))?.name;
    line.append(
      el("span", "", name),
      el("b", "", countText(sum(v),"PDF")),
      el("small", "", breakdown(v))
    );
    list.append(line);
  }
  const edit = $("bindRows");
  edit.replaceChildren();
  $("bindInfo").textContent =
    "Vincular instituições · " +
    [...byName.values()].filter((o) => !o.id).length +
    " sem vínculo";
  if (!edit.parentElement.open) return;
  for (const [key, { name, id, n }] of byName) {
    const line = el("label", "bindLine"),
      select = el("select");
    select.add(new Option("Usar associação original", ""));
    for (const it of items)
      select.add(new Option(it.groupTitle + " · " + it.name, it.id));
    select.value = bindings.get(key) || "";
    select.onchange = () => {
      if (select.value) bindings.set(key, select.value);
      else bindings.delete(key);
      savePDF();
      refreshPDF();
      render();
    };
    line.append(
      el(
        "span",
        "",
        name + " (" + n + ") → " + (itemMap.get(id)?.name || "Sem vínculo"),
      ),
      select,
    );
    edit.append(line);
  }
}
function sum(v) {
  return v.reduce((a, b) => a + b, 0);
}
$("pickCatalog").onclick = () => $("catalogInput").click();
$("catalogInput").onchange = async (e) => {
  const before = inventory.size;
  let skipped = 0,
    bad = 0;
  for (const file of e.target.files) {
    try {
      const v = JSON.parse((await file.text()).replace(/^\uFEFF/, "")),
        arr = Array.isArray(v)
          ? v
          : v.arquivos
            ? Object.values(v.arquivos)
            : null;
      if (!arr) throw Error();
      skipped += mergePDF(arr);
    } catch {
      bad++;
    }
  }
  savePDF();
  refreshPDF();
  render();
  e.target.value = "";
  $("feedback").textContent =
    inventory.size -
    before +
    " PDF(s) adicionado(s). " +
    skipped +
    " registros sem código SHA-256 ou instituição. " +
    bad +
    " arquivos inválidos. Duplicatas ignoradas.";
};
refreshPDF();

groupFilter = "residencias";
groups
  .find((g) => g.id === "hospitais")
  .items.sort((a, b) => Number(b.priority) - Number(a.priority));
function incluirFontes() {
  for (const [id, h] of pesquisaHospitais) {
    const v = record(id);
    const merge = (a, b) =>
      [...new Set((a + "\n" + b).split("\n").filter(Boolean))].join("\n");
    state[id] = {
      done: v.done,
      years: merge(v.years, h.edicao),
      links: merge(
        v.links,
        [...h.fontes, ...h.documentos].map((x) => x.url).join("\n"),
      ),
      notes: merge(v.notes, h.status + " • " + h.nota),
    };
  }
}
incluirFontes();
buildNav();
render();
save();

const documentsData = [
  {
    id: "ff88bffe6de94f22a49f",
    title: "2025 caderno 1 preliminar",
    name: "2025_caderno_1_preliminar.pdf",
    edition: "ENAMED_2025",
    type: "Prova",
    url: "https://download.inep.gov.br/enamed/provas_e_gabaritos/2025_caderno_1_preliminar.pdf",
    done: true,
    error: "",
  },
  {
    id: "5eb8294c94bf444b258a",
    title: "2025 caderno 2 preliminar",
    name: "2025_caderno_2_preliminar.pdf",
    edition: "ENAMED_2025",
    type: "Prova",
    url: "https://download.inep.gov.br/enamed/provas_e_gabaritos/2025_caderno_2_preliminar.pdf",
    done: true,
    error: "",
  },
  {
    id: "b2a2d8c24372735f2a65",
    title: "2025 caderno ampliado preliminar",
    name: "2025_caderno_ampliado_preliminar.pdf",
    edition: "ENAMED_2025",
    type: "Prova",
    url: "https://download.inep.gov.br/enamed/provas_e_gabaritos/2025_caderno_ampliado_preliminar.pdf",
    done: true,
    error: "",
  },
  {
    id: "f4c98d9d89ac477a5f19",
    title: "2025 caderno ledor preliminar",
    name: "2025_caderno_ledor_preliminar.pdf",
    edition: "ENAMED_2025",
    type: "Prova",
    url: "https://download.inep.gov.br/enamed/provas_e_gabaritos/2025_caderno_ledor_preliminar.pdf",
    done: true,
    error: "",
  },
  {
    id: "58b6e9d3f58da13ceb0f",
    title: "2025 caderno superampliado preliminar",
    name: "2025_caderno_superampliado_preliminar.pdf",
    edition: "ENAMED_2025",
    type: "Prova",
    url: "https://download.inep.gov.br/enamed/provas_e_gabaritos/2025_caderno_superampliado_preliminar.pdf",
    done: true,
    error: "",
  },
  {
    id: "62957231dc817752235f",
    title: "2025 gabarito caderno 1 v2",
    name: "2025_gabarito_caderno_1_v2.pdf",
    edition: "ENAMED_2025",
    type: "Gabarito",
    url: "https://download.inep.gov.br/enamed/provas_e_gabaritos/2025_gabarito_caderno_1_v2.pdf",
    done: true,
    error: "",
  },
  {
    id: "28a9edfbb6ad023d4b6b",
    title: "2025 gabarito caderno 2 v2",
    name: "2025_gabarito_caderno_2_v2.pdf",
    edition: "ENAMED_2025",
    type: "Gabarito",
    url: "https://download.inep.gov.br/enamed/provas_e_gabaritos/2025_gabarito_caderno_2_v2.pdf",
    done: true,
    error: "",
  },
  {
    id: "86d6f22ffb8dfd1911d3",
    title: "Nota gabarito enamed revalida 2025",
    name: "nota_gabarito_enamed_revalida_2025.pdf",
    edition: "ENAMED_2025",
    type: "Gabarito",
    url: "https://download.inep.gov.br/revalida/provas_e_gabaritos/nota_gabarito_enamed_revalida_2025.pdf",
    done: true,
    error: "",
  },
  {
    id: "6719a406460db2593737",
    title: "2026 caderno 1",
    name: "2026_caderno_1.pdf",
    edition: "ENAMED_2026",
    type: "Prova",
    url: "https://download.inep.gov.br/enamed/provas_e_gabaritos/2026_caderno_1.pdf",
    done: true,
    error: "",
  },
  {
    id: "d5eed1e0ca2d04dccbb1",
    title: "2026 caderno 1 ampliado",
    name: "2026_caderno_1_ampliado.pdf",
    edition: "ENAMED_2026",
    type: "Prova",
    url: "https://download.inep.gov.br/enamed/provas_e_gabaritos/2026_caderno_1_ampliado.pdf",
    done: true,
    error: "",
  },
  {
    id: "2125dcb52a38094314d2",
    title: "2026 caderno 1 ledor",
    name: "2026_caderno_1_ledor.pdf",
    edition: "ENAMED_2026",
    type: "Prova",
    url: "https://download.inep.gov.br/enamed/provas_e_gabaritos/2026_caderno_1_ledor.pdf",
    done: true,
    error: "",
  },
  {
    id: "8feab0ec9aae5a120ab7",
    title: "2026 caderno 1 reaplicacao",
    name: "2026_caderno_1_reaplicacao.pdf",
    edition: "ENAMED_2026",
    type: "Prova",
    url: "https://download.inep.gov.br/enamed/provas_e_gabaritos/2026_caderno_1_reaplicacao.pdf",
    done: true,
    error: "",
  },
  {
    id: "1d3bc8d4b3db087372c9",
    title: "2026 caderno 1 superampliado",
    name: "2026_caderno_1_superampliado.pdf",
    edition: "ENAMED_2026",
    type: "Prova",
    url: "https://download.inep.gov.br/enamed/provas_e_gabaritos/2026_caderno_1_superampliado.pdf",
    done: true,
    error: "",
  },
  {
    id: "bd0211a8891069bad71f",
    title: "2026 caderno 2",
    name: "2026_caderno_2.pdf",
    edition: "ENAMED_2026",
    type: "Prova",
    url: "https://download.inep.gov.br/enamed/provas_e_gabaritos/2026_caderno_2.pdf",
    done: true,
    error: "",
  },
  {
    id: "b651cbd7e2c99c6f30c5",
    title: "2026 caderno 2 reaplicacao",
    name: "2026_caderno_2_reaplicacao.pdf",
    edition: "ENAMED_2026",
    type: "Prova",
    url: "https://download.inep.gov.br/enamed/provas_e_gabaritos/2026_caderno_2_reaplicacao.pdf",
    done: true,
    error: "",
  },
  {
    id: "8279c809e888c3d38601",
    title: "2026 gabarito 1 reaplicacao",
    name: "2026_gabarito_1_reaplicacao.pdf",
    edition: "ENAMED_2026",
    type: "Gabarito",
    url: "https://download.inep.gov.br/enamed/provas_e_gabaritos/2026_gabarito_1_reaplicacao.pdf",
    done: true,
    error: "",
  },
  {
    id: "dda302f9a73d9aca6cfc",
    title: "2026 gabarito 2 reaplicacao",
    name: "2026_gabarito_2_reaplicacao.pdf",
    edition: "ENAMED_2026",
    type: "Gabarito",
    url: "https://download.inep.gov.br/enamed/provas_e_gabaritos/2026_gabarito_2_reaplicacao.pdf",
    done: true,
    error: "",
  },
  {
    id: "1e7b2077e78c288da0bc",
    title: "2026 gabarito caderno 1",
    name: "2026_gabarito_caderno_1.pdf",
    edition: "ENAMED_2026",
    type: "Gabarito",
    url: "https://download.inep.gov.br/enamed/provas_e_gabaritos/2026_gabarito_caderno_1.pdf",
    done: true,
    error: "",
  },
  {
    id: "aced52da0f37c2db287d",
    title: "2026 gabarito caderno 2",
    name: "2026_gabarito_caderno_2.pdf",
    edition: "ENAMED_2026",
    type: "Gabarito",
    url: "https://download.inep.gov.br/enamed/provas_e_gabaritos/2026_gabarito_caderno_2.pdf",
    done: true,
    error: "",
  },
  {
    id: "2d1a2ae590507c69cc87",
    title: "Acesso direto",
    name: "prm-acesso-direto-m209-divulgacao.pdf",
    edition: "ENARE_2020-2021",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2020-2021/provas/area-medica/prm-acesso-direto-m209-divulgacao.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "5e8f54baa4db3035bd51",
    title: "Are de atu ang e cirurgia endovascular",
    name: "prm-are-de-atu-ang-e-cirurgia-endovascular-m254-divulgacao.pdf",
    edition: "ENARE_2020-2021",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2020-2021/provas/area-medica/prm-are-de-atu-ang-e-cirurgia-endovascular-m254-divulgacao.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "23207cf7da7328f2702c",
    title: "Area de atuacao ecocardiografia",
    name: "prm-area-de-atuacao-ecocardiografia-m256-divulgacao.pdf",
    edition: "ENARE_2020-2021",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2020-2021/provas/area-medica/prm-area-de-atuacao-ecocardiografia-m256-divulgacao.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "c4c6b9925c4e460e7dc7",
    title: "Area de atuacao endoscopia digestiva",
    name: "prm-area-de-atuacao-endoscopia-digestiva-m257-divulgacao.pdf",
    edition: "ENARE_2020-2021",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2020-2021/provas/area-medica/prm-area-de-atuacao-endoscopia-digestiva-m257-divulgacao.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "b217b0f772ca98c3e7fe",
    title: "Area de atuacao neonatologia",
    name: "prm-area-de-atuacao-neonatologia-m258-divulgacao.pdf",
    edition: "ENARE_2020-2021",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2020-2021/provas/area-medica/prm-area-de-atuacao-neonatologia-m258-divulgacao.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "235bd64899fdc18eeef4",
    title: "Pre can cli car end e met gas ger nef pne reu",
    name: "prm-pre-can-cli-car-end-e-met-gas-ger-nef-pne-reu-divulgacao.pdf",
    edition: "ENARE_2020-2021",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2020-2021/provas/area-medica/prm-pre-can-cli-car-end-e-met-gas-ger-nef-pne-reu-divulgacao.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "4d8520f5be35cb4d0a38",
    title: "Pre e ano adi cir apa dig cir pla cir ger cir vas col uro",
    name: "prm-pre-e-ano-adi-cir-apa-dig-cir-pla-cir-ger-cir-vas-col-uro-m237-divulgacao.pdf",
    edition: "ENARE_2020-2021",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2020-2021/provas/area-medica/prm-pre-e-ano-adi-cir-apa-dig-cir-pla-cir-ger-cir-vas-col-uro-m237-divulgacao.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "e336dcbf12ade8d9cf09",
    title: "Pre requisito endoscopia",
    name: "prm-pre-requisito-endoscopia-m242-divulgacao.pdf",
    edition: "ENARE_2020-2021",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2020-2021/provas/area-medica/prm-pre-requisito-endoscopia-m242-divulgacao.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "d092aa74fe4c72be0918",
    title: "Pre requisito mastologia",
    name: "prm-pre-requisito-mastologia-m246-divulgacao.pdf",
    edition: "ENARE_2020-2021",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2020-2021/provas/area-medica/prm-pre-requisito-mastologia-m246-divulgacao.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "4185d540adb890ed1348",
    title: "Pre requisito medicina intensiva",
    name: "prm-pre-requisito-medicina-intensiva-m247-divulgacao.pdf",
    edition: "ENARE_2020-2021",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2020-2021/provas/area-medica/prm-pre-requisito-medicina-intensiva-m247-divulgacao.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "db2a8f725407b64a38ca",
    title: "Pre requisito medicina intensiva pediatrica",
    name: "prm-pre-requisito-medicina-intensiva-pediatrica-m248-divulgacao.pdf",
    edition: "ENARE_2020-2021",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2020-2021/provas/area-medica/prm-pre-requisito-medicina-intensiva-pediatrica-m248-divulgacao.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "c95ed88c46f0a871b293",
    title: "Gabarito pos recursos acesso e outros",
    name: "gabarito-pos-recursos-acesso-e-outros.pdf",
    edition: "ENARE_2020-2021",
    type: "Gabarito",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2020-2021/provas/area-medica/gabarito-pos-recursos-acesso-e-outros.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "acfa6e419026264fda47",
    title: "Acesso direto",
    name: "prm-acesso-direto-t102-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-acesso-direto-t102-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "dd92f16639a93053f3e7",
    title:
      "Ano adi car r3 eco r3 e are de atu eco ele cli inv erg hem e car intervencionista",
    name: "prm-ano-adi-car-r3-eco-r3-e-are-de-atu-eco-ele-cli-inv-erg-hem-e-car-intervencionista-t141-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-ano-adi-car-r3-eco-r3-e-are-de-atu-eco-ele-cli-inv-erg-hem-e-car-intervencionista-t141-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "ea76332fb66e1468a481",
    title:
      "Ano adi cir ger area de atu cir tra pre req cir cab cir apa dig cir onc cir ped cir pla cir tor cir vas col uro",
    name: "prm-ano-adi-cir-ger-area-de-atu-cir-tra-pre-req-cir-cab-cir-apa-dig-cir-onc-cir-ped-cir-pla-cir-tor-cir-vas-col-uro-t178-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-ano-adi-cir-ger-area-de-atu-cir-tra-pre-req-cir-cab-cir-apa-dig-cir-onc-cir-ped-cir-pla-cir-tor-cir-vas-col-uro-t178-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "a53df9d91112851f213c",
    title:
      "Ano adi cli med e pre al e imu car end e met gas ger hem e hem nef onc cli pne reu 145",
    name: "prm-ano-adi-cli-med-e-pre-al-e-imu-car-end-e-met-gas-ger-hem-e-hem-nef-onc-cli-pne-reu-145-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-ano-adi-cli-med-e-pre-al-e-imu-car-end-e-met-gas-ger-hem-e-hem-nef-onc-cli-pne-reu-145-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "7ba7b848e271ceeaabb9",
    title:
      "Ano adi gin e obs r4 e are de atu end gin med fet rep ass ult em gin e obstetricia",
    name: "prm-ano-adi-gin-e-obs-r4-e-are-de-atu-end-gin-med-fet-rep-ass-ult-em-gin-e-obstetricia-t190-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-ano-adi-gin-e-obs-r4-e-are-de-atu-end-gin-med-fet-rep-ass-ult-em-gin-e-obstetricia-t190-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "15941b21664cdeb41229",
    title:
      "Ano adicional cirurgia plastica e area de atuacao atendimento ao queimado",
    name: "prm-ano-adicional-cirurgia-plastica-e-area-de-atuacao-atendimento-ao-queimado-t142-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-ano-adicional-cirurgia-plastica-e-area-de-atuacao-atendimento-ao-queimado-t142-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "97ce34c1066af4dd094f",
    title:
      "Ano adicional cirurgia toracica cirurgia toracica r3 endoscopia respiratoria",
    name: "prm-ano-adicional-cirurgia-toracica-cirurgia-toracica-r3-endoscopia-respiratoria-t143-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-ano-adicional-cirurgia-toracica-cirurgia-toracica-r3-endoscopia-respiratoria-t143-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "3485eb2c37d09b63b5c2",
    title: "Ano adicional homeopatia r3",
    name: "prm-ano-adicional-homeopatia-r3-t147-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-ano-adicional-homeopatia-r3-t147-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "a820c33a2688646fd1d9",
    title: "Ano adicional oftalmologia r4 transplante de cornea",
    name: "prm-ano-adicional-oftalmologia-r4-transplante-de-cornea-t151-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-ano-adicional-oftalmologia-r4-transplante-de-cornea-t151-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "3cda0cfab98d56717453",
    title: "Ano adicional ortopedia e traumatologia r4",
    name: "prm-ano-adicional-ortopedia-e-traumatologia-r4-t152-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-ano-adicional-ortopedia-e-traumatologia-r4-t152-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "acd90617be725dd79ce6",
    title: "Ano adicional patologia r4",
    name: "prm-ano-adicional-patologia-r4-t154-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-ano-adicional-patologia-r4-t154-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "fee329bbf996c352ab46",
    title: "Ano adicional radiologia e diagnostico por imagem",
    name: "prm-ano-adicional-radiologia-e-diagnostico-por-imagem-t155-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-ano-adicional-radiologia-e-diagnostico-por-imagem-t155-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "f1cb52f00b1047f3d4dc",
    title:
      "Ano adicional transplante de rim nefrologia r3 transplante de rim urologia",
    name: "prm-ano-adicional-transplante-de-rim-nefrologia-r3-transplante-de-rim-urologia-t169-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-ano-adicional-transplante-de-rim-nefrologia-r3-transplante-de-rim-urologia-t169-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "d803d470d710090610e0",
    title:
      "Are de atu psi psicoterapia psiquiatria da infancia e adolescencia psiquiatria forense",
    name: "prm-are-de-atu-psi-psicoterapia-psiquiatria-da-infancia-e-adolescencia-psiquiatria-forense-t220-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-are-de-atu-psi-psicoterapia-psiquiatria-da-infancia-e-adolescencia-psiquiatria-forense-t220-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "03f350bd6353a8e8235d",
    title: "Area de atuacao administracao em saude",
    name: "prm-area-de-atuacao-administracao-em-saude-t171-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-area-de-atuacao-administracao-em-saude-t171-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "4fbb258aa97c1e1898f7",
    title: "Area de atuacao alergia e imunologia pediatrica",
    name: "prm-area-de-atuacao-alergia-e-imunologia-pediatrica-t172-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-area-de-atuacao-alergia-e-imunologia-pediatrica-t172-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "24a69b87881566f96bbf",
    title:
      "Area de atuacao angiorradiologia e cirurgia endovascular ecografia vascular com doppler",
    name: "prm-area-de-atuacao-angiorradiologia-e-cirurgia-endovascular-ecografia-vascular-com-doppler-t173-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-area-de-atuacao-angiorradiologia-e-cirurgia-endovascular-ecografia-vascular-com-doppler-t173-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "589dceaa0b6dcd1e1d8e",
    title: "Area de atuacao cardiologia pediatrica",
    name: "prm-area-de-atuacao-cardiologia-pediatrica-t175-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-area-de-atuacao-cardiologia-pediatrica-t175-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "a09ab945fcd956e85623",
    title: "Area de atuacao cirurgia bariatrica cirurgia videolaparoscopica",
    name: "prm-area-de-atuacao-cirurgia-bariatrica-cirurgia-videolaparoscopica-t176-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-area-de-atuacao-cirurgia-bariatrica-cirurgia-videolaparoscopica-t176-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "7449cd07f803201cb69f",
    title: "Area de atuacao dor",
    name: "prm-area-de-atuacao-dor-t182-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-area-de-atuacao-dor-t182-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "f728dae03d0e3f583a57",
    title: "Area de atuacao emergencia pediatrica",
    name: "prm-area-de-atuacao-emergencia-pediatrica-t186-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-area-de-atuacao-emergencia-pediatrica-t186-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "6f4ec79454a3edce503e",
    title: "Area de atuacao endocrinologia pediatrica",
    name: "prm-area-de-atuacao-endocrinologia-pediatrica-t187-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-area-de-atuacao-endocrinologia-pediatrica-t187-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "e4077ab06e752ad6e073",
    title: "Area de atuacao endoscopia digestiva",
    name: "prm-area-de-atuacao-endoscopia-digestiva-t189-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-area-de-atuacao-endoscopia-digestiva-t189-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "acaf8cc706f2c8704da1",
    title: "Area de atuacao endoscopia respiratoria",
    name: "prm-area-de-atuacao-endoscopia-respiratoria-t191-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-area-de-atuacao-endoscopia-respiratoria-t191-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "e006aac4a0e0407e8bc5",
    title: "Area de atuacao foniatria",
    name: "prm-area-de-atuacao-foniatria-t194-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-area-de-atuacao-foniatria-t194-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "366b9f8b4cfe80a8a534",
    title: "Area de atuacao gastroenterologia pediatrica",
    name: "prm-area-de-atuacao-gastroenterologia-pediatrica-t195-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-area-de-atuacao-gastroenterologia-pediatrica-t195-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "77ed24f55b97088031db",
    title: "Area de atuacao hansenologia",
    name: "prm-area-de-atuacao-hansenologia-t196-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-area-de-atuacao-hansenologia-t196-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "228584ff0b6aa9d03414",
    title: "Area de atuacao hematologia e hemoterapia pediatrica",
    name: "prm-area-de-atuacao-hematologia-e-hemoterapia-pediatrica-t197-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-area-de-atuacao-hematologia-e-hemoterapia-pediatrica-t197-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "5b1d5a27947f221a2512",
    title: "Area de atuacao hepatologia",
    name: "prm-area-de-atuacao-hepatologia-t199-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-area-de-atuacao-hepatologia-t199-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "53627468af7674b55a94",
    title: "Area de atuacao infectologia pediatrica",
    name: "prm-area-de-atuacao-infectologia-pediatrica-t201-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-area-de-atuacao-infectologia-pediatrica-t201-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "a41608fb0dbc58e62c7a",
    title: "Area de atuacao medicina do adolescente neonatologia",
    name: "prm-area-de-atuacao-medicina-do-adolescente-neonatologia-t204-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-area-de-atuacao-medicina-do-adolescente-neonatologia-t204-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "d269e768c8d5e1274a65",
    title: "Area de atuacao medicina do sono",
    name: "prm-area-de-atuacao-medicina-do-sono-t205-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-area-de-atuacao-medicina-do-sono-t205-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "bb33883c8de17c915077",
    title: "Area de atuacao medicina intensiva pediatrica",
    name: "prm-area-de-atuacao-medicina-intensiva-pediatrica-t207-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-area-de-atuacao-medicina-intensiva-pediatrica-t207-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "20b72cd64dc1aff28728",
    title: "Area de atuacao medicina paliativa",
    name: "prm-area-de-atuacao-medicina-paliativa-t208-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-area-de-atuacao-medicina-paliativa-t208-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "81f845e960174756e0f6",
    title: "Area de atuacao nefrologia pediatrica",
    name: "prm-area-de-atuacao-nefrologia-pediatrica-t210-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-area-de-atuacao-nefrologia-pediatrica-t210-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "56c0a3e96de0f699cde0",
    title: "Area de atuacao neurofisiologia clinica",
    name: "prm-area-de-atuacao-neurofisiologia-clinica-t212-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-area-de-atuacao-neurofisiologia-clinica-t212-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "63583b273a6d8d3a4a9b",
    title: "Area de atuacao neurologia pediatrica",
    name: "prm-area-de-atuacao-neurologia-pediatrica-t213-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-area-de-atuacao-neurologia-pediatrica-t213-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "5c1497d5aee8ce1ce631",
    title: "Area de atuacao oncologia pediatrica",
    name: "prm-area-de-atuacao-oncologia-pediatrica-t218-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-area-de-atuacao-oncologia-pediatrica-t218-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "c0d7b309f59a72d1944a",
    title: "Area de atuacao pneumologia pediatrica",
    name: "prm-area-de-atuacao-pneumologia-pediatrica-t219-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-area-de-atuacao-pneumologia-pediatrica-t219-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "6e5d3ed31da825d0863b",
    title: "Area de atuacao toxicologia medica",
    name: "prm-area-de-atuacao-toxicologia-medica-t228-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-area-de-atuacao-toxicologia-medica-t228-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "1297e3f04312eb907b44",
    title: "Area de atuacao transplante de medula ossea",
    name: "prm-area-de-atuacao-transplante-de-medula-ossea-t229-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-area-de-atuacao-transplante-de-medula-ossea-t229-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "b472237b33c48d6c2aa6",
    title: "Pre requisito cirurgia da mao",
    name: "prm-pre-requisito-cirurgia-da-mao-t233-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-pre-requisito-cirurgia-da-mao-t233-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "d3ebef594149cad54758",
    title: "Pre requisito endoscopia",
    name: "prm-pre-requisito-endoscopia-t244-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-pre-requisito-endoscopia-t244-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "cac301660f3c54ede277",
    title: "Pre requisito mastologia",
    name: "prm-pre-requisito-mastologia-t248-divulgar.pdf",
    edition: "ENARE_2021-2022",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/prm-pre-requisito-mastologia-t248-divulgar.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "5ed0475f290f6d8dff9d",
    title: "Enare pre requisitos gabarito definitivo",
    name: "enare-pre-requisitos-gabarito-definitivo.pdf",
    edition: "ENARE_2021-2022",
    type: "Gabarito",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/enare-pre-requisitos-gabarito-definitivo.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "b70a67d28277b6c9a099",
    title: "Enare pre requisitos gabarito pos recursos",
    name: "enare-pre-requisitos-gabarito-pos-recursos.pdf",
    edition: "ENARE_2021-2022",
    type: "Gabarito",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica/enare-pre-requisitos-gabarito-pos-recursos.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "6ca6148ea73c2abd3613",
    title: "Acesso direto todas as areas tipo 1",
    name: "prm-acesso-direto-todas-as-areas-t361-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-acesso-direto-todas-as-areas-t361-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "14b024da9e6393d4e457",
    title: "Acesso direto todas as areas tipo 2",
    name: "prm-acesso-direto-todas-as-areas-t361-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-acesso-direto-todas-as-areas-t361-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "db787cf97da869cfa193",
    title: "Acesso direto todas as areas tipo 3",
    name: "prm-acesso-direto-todas-as-areas-t361-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-acesso-direto-todas-as-areas-t361-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "cd60e2864d9de811d4fd",
    title: "Acesso direto todas as areas tipo 4",
    name: "prm-acesso-direto-todas-as-areas-t361-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-acesso-direto-todas-as-areas-t361-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "ca62fba9d4ead9f26de1",
    title:
      "Ano adi eco r3 are de atu ele clinica invasiva hemodinamica e cardiologia intervencionista ecocardiografia tipo 3",
    name: "prm-ano-adi-eco-r3-prm-are-de-atu-ele-clinica-invasiva-hemodinamica-e-cardiologia-intervencionista-ecocardiografia-t104-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adi-eco-r3-prm-are-de-atu-ele-clinica-invasiva-hemodinamica-e-cardiologia-intervencionista-ecocardiografia-t104-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "4473b466d8248ce7dc1f",
    title:
      "Ano adi eco r3 are de atu ele clinica invasiva hemodinamica e cardiologia intervencionista ecocardiografia tipo 4",
    name: "prm-ano-adi-eco-r3-prm-are-de-atu-ele-clinica-invasiva-hemodinamica-e-cardiologia-intervencionista-ecocardiografia-t104-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adi-eco-r3-prm-are-de-atu-ele-clinica-invasiva-hemodinamica-e-cardiologia-intervencionista-ecocardiografia-t104-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "e71ab377a085091566a0",
    title:
      "Ano adi gin e obs r4 are de atu end gin med fet rep ass ultrassonografia em ginecologia e obstetricia tipo 1",
    name: "prm-ano-adi-gin-e-obs-r4-prm-are-de-atu-end-gin-med-fet-rep-ass-ultrassonografia-em-ginecologia-e-obstetricia-t110-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adi-gin-e-obs-r4-prm-are-de-atu-end-gin-med-fet-rep-ass-ultrassonografia-em-ginecologia-e-obstetricia-t110-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "7abecd781a01db6e5d7c",
    title:
      "Ano adi gin e obs r4 are de atu end gin med fet rep ass ultrassonografia em ginecologia e obstetricia tipo 2",
    name: "prm-ano-adi-gin-e-obs-r4-prm-are-de-atu-end-gin-med-fet-rep-ass-ultrassonografia-em-ginecologia-e-obstetricia-t110-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adi-gin-e-obs-r4-prm-are-de-atu-end-gin-med-fet-rep-ass-ultrassonografia-em-ginecologia-e-obstetricia-t110-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "3603d793a4228e4b4141",
    title:
      "Ano adi gin e obs r4 are de atu end gin med fet rep ass ultrassonografia em ginecologia e obstetricia tipo 3",
    name: "prm-ano-adi-gin-e-obs-r4-prm-are-de-atu-end-gin-med-fet-rep-ass-ultrassonografia-em-ginecologia-e-obstetricia-t110-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adi-gin-e-obs-r4-prm-are-de-atu-end-gin-med-fet-rep-ass-ultrassonografia-em-ginecologia-e-obstetricia-t110-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "55609a4c09aea26ef304",
    title:
      "Ano adi gin e obs r4 are de atu end gin med fet rep ass ultrassonografia em ginecologia e obstetricia tipo 4",
    name: "prm-ano-adi-gin-e-obs-r4-prm-are-de-atu-end-gin-med-fet-rep-ass-ultrassonografia-em-ginecologia-e-obstetricia-t110-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adi-gin-e-obs-r4-prm-are-de-atu-end-gin-med-fet-rep-ass-ultrassonografia-em-ginecologia-e-obstetricia-t110-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "3f3c93d04cb1bfa619b2",
    title: "Ano adicional cirurgia plastica tipo 1",
    name: "prm-ano-adicional-cirurgia-plastica-t078-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adicional-cirurgia-plastica-t078-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "20b11bdc0b7918467ab7",
    title: "Ano adicional cirurgia plastica tipo 2",
    name: "prm-ano-adicional-cirurgia-plastica-t078-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adicional-cirurgia-plastica-t078-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "f5ede55d8265429c3cee",
    title: "Ano adicional cirurgia plastica tipo 3",
    name: "prm-ano-adicional-cirurgia-plastica-t078-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adicional-cirurgia-plastica-t078-tipo-3.pdf/@@download/file",
    done: false,
    error: "Servidor indisponível (503)",
  },
  {
    id: "1349d06463fd88fb4f61",
    title: "Ano adicional cirurgia plastica tipo 4",
    name: "prm-ano-adicional-cirurgia-plastica-t078-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adicional-cirurgia-plastica-t078-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "275b649adff0b29c2de1",
    title: "Ano adicional cirurgia toracica r3 endoscopia respiratoria tipo 1",
    name: "prm-ano-adicional-cirurgia-toracica-r3-endoscopia-respiratoria-t079-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adicional-cirurgia-toracica-r3-endoscopia-respiratoria-t079-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "40680e792fcc3b91da6f",
    title: "Ano adicional cirurgia toracica r3 endoscopia respiratoria tipo 2",
    name: "prm-ano-adicional-cirurgia-toracica-r3-endoscopia-respiratoria-t079-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adicional-cirurgia-toracica-r3-endoscopia-respiratoria-t079-tipo-2.pdf/@@download/file",
    done: false,
    error: "Servidor indisponível (503)",
  },
  {
    id: "dcf72dd0a0664226c4db",
    title: "Ano adicional cirurgia toracica r3 endoscopia respiratoria tipo 3",
    name: "prm-ano-adicional-cirurgia-toracica-r3-endoscopia-respiratoria-t079-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adicional-cirurgia-toracica-r3-endoscopia-respiratoria-t079-tipo-3.pdf/@@download/file",
    done: false,
    error: "Servidor indisponível (503)",
  },
  {
    id: "81dd87c4162db9fb9e7b",
    title: "Ano adicional cirurgia toracica r3 endoscopia respiratoria tipo 4",
    name: "prm-ano-adicional-cirurgia-toracica-r3-endoscopia-respiratoria-t079-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adicional-cirurgia-toracica-r3-endoscopia-respiratoria-t079-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "b32a5a97af4b91983c22",
    title: "Ano adicional oftalmologia r4 transplante de cornea tipo 1",
    name: "prm-ano-adicional-oftalmologia-r4-transplante-de-cornea-t085-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adicional-oftalmologia-r4-transplante-de-cornea-t085-tipo-1.pdf/@@download/file",
    done: false,
    error: "Servidor indisponível (503)",
  },
  {
    id: "e7522a7ed72191967522",
    title: "Ano adicional oftalmologia r4 transplante de cornea tipo 2",
    name: "prm-ano-adicional-oftalmologia-r4-transplante-de-cornea-t085-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adicional-oftalmologia-r4-transplante-de-cornea-t085-tipo-2.pdf/@@download/file",
    done: false,
    error: "Servidor indisponível (503)",
  },
  {
    id: "9a1674134d98f2e2d6ee",
    title: "Ano adicional oftalmologia r4 transplante de cornea tipo 3",
    name: "prm-ano-adicional-oftalmologia-r4-transplante-de-cornea-t085-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adicional-oftalmologia-r4-transplante-de-cornea-t085-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "f5814522974ca8482615",
    title: "Ano adicional oftalmologia r4 transplante de cornea tipo 4",
    name: "prm-ano-adicional-oftalmologia-r4-transplante-de-cornea-t085-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adicional-oftalmologia-r4-transplante-de-cornea-t085-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "dc7eac35e974e1a636d8",
    title: "Ano adicional ortopedia e traumatologia r4 tipo 1",
    name: "prm-ano-adicional-ortopedia-e-traumatologia-r4-t086-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adicional-ortopedia-e-traumatologia-r4-t086-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "8f449c22e83131244a6e",
    title: "Ano adicional ortopedia e traumatologia r4 tipo 2",
    name: "prm-ano-adicional-ortopedia-e-traumatologia-r4-t086-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adicional-ortopedia-e-traumatologia-r4-t086-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "a5525032600748ef3564",
    title: "Ano adicional ortopedia e traumatologia r4 tipo 3",
    name: "prm-ano-adicional-ortopedia-e-traumatologia-r4-t086-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adicional-ortopedia-e-traumatologia-r4-t086-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "1b630ca8efdff1aa9a76",
    title: "Ano adicional ortopedia e traumatologia r4 tipo 4",
    name: "prm-ano-adicional-ortopedia-e-traumatologia-r4-t086-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adicional-ortopedia-e-traumatologia-r4-t086-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "cc7b44eaf0f6b2a0edd6",
    title: "Ano adicional patologia r4 tipo 1",
    name: "prm-ano-adicional-patologia-r4-t087-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adicional-patologia-r4-t087-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "71e2316e1b7897122b2c",
    title: "Ano adicional patologia r4 tipo 2",
    name: "prm-ano-adicional-patologia-r4-t087-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adicional-patologia-r4-t087-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "676390e12fff2a7ee6d8",
    title: "Ano adicional patologia r4 tipo 3",
    name: "prm-ano-adicional-patologia-r4-t087-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adicional-patologia-r4-t087-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "e34a80e802e1099704b4",
    title: "Ano adicional patologia r4 tipo 4",
    name: "prm-ano-adicional-patologia-r4-t087-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adicional-patologia-r4-t087-tipo-4.pdf/@@download/file",
    done: false,
    error: "Tempo limite de acesso",
  },
  {
    id: "60ff1f8a543cec5b8e28",
    title: "Ano adicional radiologia e diagnostico por imagem r4 tipo 1",
    name: "prm-ano-adicional-radiologia-e-diagnostico-por-imagem-r4-t088-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adicional-radiologia-e-diagnostico-por-imagem-r4-t088-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "336a5ea2934d882d9608",
    title: "Ano adicional radiologia e diagnostico por imagem r4 tipo 2",
    name: "prm-ano-adicional-radiologia-e-diagnostico-por-imagem-r4-t088-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adicional-radiologia-e-diagnostico-por-imagem-r4-t088-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "2163de5dd77d91b7f580",
    title: "Ano adicional radiologia e diagnostico por imagem r4 tipo 3",
    name: "prm-ano-adicional-radiologia-e-diagnostico-por-imagem-r4-t088-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adicional-radiologia-e-diagnostico-por-imagem-r4-t088-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "bb1b4f86220458d2a590",
    title: "Ano adicional radiologia e diagnostico por imagem r4 tipo 4",
    name: "prm-ano-adicional-radiologia-e-diagnostico-por-imagem-r4-t088-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adicional-radiologia-e-diagnostico-por-imagem-r4-t088-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "a094f94e322248d537fe",
    title:
      "Ano adicional transplante de rim nefrologia r3 transplante de rim urologia tipo 1",
    name: "prm-ano-adicional-transplante-de-rim-nefrologia-r3-transplante-de-rim-urologia-t090-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adicional-transplante-de-rim-nefrologia-r3-transplante-de-rim-urologia-t090-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "9c4cbb4a0c9c23e4004b",
    title:
      "Ano adicional transplante de rim nefrologia r3 transplante de rim urologia tipo 2",
    name: "prm-ano-adicional-transplante-de-rim-nefrologia-r3-transplante-de-rim-urologia-t090-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adicional-transplante-de-rim-nefrologia-r3-transplante-de-rim-urologia-t090-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "fe96720c148d5e5a3639",
    title:
      "Ano adicional transplante de rim nefrologia r3 transplante de rim urologia tipo 3",
    name: "prm-ano-adicional-transplante-de-rim-nefrologia-r3-transplante-de-rim-urologia-t090-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adicional-transplante-de-rim-nefrologia-r3-transplante-de-rim-urologia-t090-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "7f32755657e8fd728afe",
    title:
      "Ano adicional transplante de rim nefrologia r3 transplante de rim urologia tipo 4",
    name: "prm-ano-adicional-transplante-de-rim-nefrologia-r3-transplante-de-rim-urologia-t090-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-ano-adicional-transplante-de-rim-nefrologia-r3-transplante-de-rim-urologia-t090-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "534c3065d288fccf4855",
    title:
      "Are de atu cir do tra pre col uro cir do apa dig cir onc cir ped cir pla cir tor cir vascular tipo 1",
    name: "prm-are-de-atu-cir-do-tra-prm-pre-col-uro-cir-do-apa-dig-cir-onc-cir-ped-cir-pla-cir-tor-cir-vascular-t156-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-are-de-atu-cir-do-tra-prm-pre-col-uro-cir-do-apa-dig-cir-onc-cir-ped-cir-pla-cir-tor-cir-vascular-t156-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "c92ab058b4041b62c207",
    title:
      "Are de atu cir do tra pre col uro cir do apa dig cir onc cir ped cir pla cir tor cir vascular tipo 2",
    name: "prm-are-de-atu-cir-do-tra-prm-pre-col-uro-cir-do-apa-dig-cir-onc-cir-ped-cir-pla-cir-tor-cir-vascular-t156-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-are-de-atu-cir-do-tra-prm-pre-col-uro-cir-do-apa-dig-cir-onc-cir-ped-cir-pla-cir-tor-cir-vascular-t156-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "307686d9e99b21be7449",
    title:
      "Are de atu cir do tra pre col uro cir do apa dig cir onc cir ped cir pla cir tor cir vascular tipo 3",
    name: "prm-are-de-atu-cir-do-tra-prm-pre-col-uro-cir-do-apa-dig-cir-onc-cir-ped-cir-pla-cir-tor-cir-vascular-t156-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-are-de-atu-cir-do-tra-prm-pre-col-uro-cir-do-apa-dig-cir-onc-cir-ped-cir-pla-cir-tor-cir-vascular-t156-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "a82f72200832307b3951",
    title:
      "Are de atu cir do tra pre col uro cir do apa dig cir onc cir ped cir pla cir tor cir vascular tipo 4",
    name: "prm-are-de-atu-cir-do-tra-prm-pre-col-uro-cir-do-apa-dig-cir-onc-cir-ped-cir-pla-cir-tor-cir-vascular-t156-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-are-de-atu-cir-do-tra-prm-pre-col-uro-cir-do-apa-dig-cir-onc-cir-ped-cir-pla-cir-tor-cir-vascular-t156-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "dab946e14835f0321e91",
    title: "Area de atuacao administracao em saude tipo 1",
    name: "prm-area-de-atuacao-administracao-em-saude-t092-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-administracao-em-saude-t092-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "bd12f61062085e1b7f24",
    title: "Area de atuacao administracao em saude tipo 2",
    name: "prm-area-de-atuacao-administracao-em-saude-t092-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-administracao-em-saude-t092-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "2f3764d2738ab648f3d1",
    title: "Area de atuacao administracao em saude tipo 3",
    name: "prm-area-de-atuacao-administracao-em-saude-t092-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-administracao-em-saude-t092-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "8a5374d75977521595a4",
    title: "Area de atuacao administracao em saude tipo 4",
    name: "prm-area-de-atuacao-administracao-em-saude-t092-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-administracao-em-saude-t092-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "c481c97de62c8bb4b3bd",
    title: "Area de atuacao alergia e imunologia pediatrica tipo 1",
    name: "prm-area-de-atuacao-alergia-e-imunologia-pediatrica-t093-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-alergia-e-imunologia-pediatrica-t093-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "1d0e5377bcfc691427ca",
    title: "Area de atuacao alergia e imunologia pediatrica tipo 2",
    name: "prm-area-de-atuacao-alergia-e-imunologia-pediatrica-t093-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-alergia-e-imunologia-pediatrica-t093-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "71466abdc31f3804b7ee",
    title: "Area de atuacao alergia e imunologia pediatrica tipo 3",
    name: "prm-area-de-atuacao-alergia-e-imunologia-pediatrica-t093-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-alergia-e-imunologia-pediatrica-t093-tipo-3.pdf/@@download/file",
    done: false,
    error: "Servidor indisponível (503)",
  },
  {
    id: "bbc1a7f030ed36012834",
    title: "Area de atuacao alergia e imunologia pediatrica tipo 4",
    name: "prm-area-de-atuacao-alergia-e-imunologia-pediatrica-t093-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-alergia-e-imunologia-pediatrica-t093-tipo-4.pdf/@@download/file",
    done: false,
    error: "Servidor indisponível (503)",
  },
  {
    id: "5ee71c20a8115471ec5a",
    title:
      "Area de atuacao angiorradiologia e cirurgia endovascular ecografia vascular com doppler tipo 1",
    name: "prm-area-de-atuacao-angiorradiologia-e-cirurgia-endovascular-ecografia-vascular-com-doppler-t105-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-angiorradiologia-e-cirurgia-endovascular-ecografia-vascular-com-doppler-t105-tipo-1.pdf/@@download/file",
    done: false,
    error: "Servidor indisponível (503)",
  },
  {
    id: "3cf409edb6127c738f87",
    title:
      "Area de atuacao angiorradiologia e cirurgia endovascular ecografia vascular com doppler tipo 2",
    name: "prm-area-de-atuacao-angiorradiologia-e-cirurgia-endovascular-ecografia-vascular-com-doppler-t105-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-angiorradiologia-e-cirurgia-endovascular-ecografia-vascular-com-doppler-t105-tipo-2.pdf/@@download/file",
    done: false,
    error: "Servidor indisponível (503)",
  },
  {
    id: "bc601ee94dbcab9b557d",
    title:
      "Area de atuacao angiorradiologia e cirurgia endovascular ecografia vascular com doppler tipo 3",
    name: "prm-area-de-atuacao-angiorradiologia-e-cirurgia-endovascular-ecografia-vascular-com-doppler-t105-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-angiorradiologia-e-cirurgia-endovascular-ecografia-vascular-com-doppler-t105-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "0de2a12d6c8d84515a02",
    title:
      "Area de atuacao angiorradiologia e cirurgia endovascular ecografia vascular com doppler tipo 4",
    name: "prm-area-de-atuacao-angiorradiologia-e-cirurgia-endovascular-ecografia-vascular-com-doppler-t105-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-angiorradiologia-e-cirurgia-endovascular-ecografia-vascular-com-doppler-t105-tipo-4.pdf/@@download/file",
    done: false,
    error: "Tempo limite de acesso",
  },
  {
    id: "efe7173733730a8c8a0b",
    title: "Area de atuacao cardiologia pediatrica tipo 1",
    name: "prm-area-de-atuacao-cardiologia-pediatrica-t096-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-cardiologia-pediatrica-t096-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "b1e5bf57d1f41f840026",
    title: "Area de atuacao cardiologia pediatrica tipo 2",
    name: "prm-area-de-atuacao-cardiologia-pediatrica-t096-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-cardiologia-pediatrica-t096-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "d5c5b5bcfb2ca56f1f40",
    title: "Area de atuacao cardiologia pediatrica tipo 3",
    name: "prm-area-de-atuacao-cardiologia-pediatrica-t096-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-cardiologia-pediatrica-t096-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "ce25ae84905fb832585e",
    title: "Area de atuacao cardiologia pediatrica tipo 4",
    name: "prm-area-de-atuacao-cardiologia-pediatrica-t096-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-cardiologia-pediatrica-t096-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "2f3d7562610a23fd3b24",
    title:
      "Area de atuacao cirurgia bariatrica cirurgia videolaparoscopica tipo 1",
    name: "prm-area-de-atuacao-cirurgia-bariatrica-cirurgia-videolaparoscopica-t100-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-cirurgia-bariatrica-cirurgia-videolaparoscopica-t100-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "4b45847c7943c05ce3c2",
    title:
      "Area de atuacao cirurgia bariatrica cirurgia videolaparoscopica tipo 2",
    name: "prm-area-de-atuacao-cirurgia-bariatrica-cirurgia-videolaparoscopica-t100-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-cirurgia-bariatrica-cirurgia-videolaparoscopica-t100-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "800ba7f2fb185d6ac49e",
    title:
      "Area de atuacao cirurgia bariatrica cirurgia videolaparoscopica tipo 3",
    name: "prm-area-de-atuacao-cirurgia-bariatrica-cirurgia-videolaparoscopica-t100-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-cirurgia-bariatrica-cirurgia-videolaparoscopica-t100-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "0682efca0a330fe19937",
    title:
      "Area de atuacao cirurgia bariatrica cirurgia videolaparoscopica tipo 4",
    name: "prm-area-de-atuacao-cirurgia-bariatrica-cirurgia-videolaparoscopica-t100-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-cirurgia-bariatrica-cirurgia-videolaparoscopica-t100-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "a4cf25c2e66e27c65cd0",
    title: "Area de atuacao dor tipo 1",
    name: "prm-area-de-atuacao-dor-t103-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-dor-t103-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "44b726b7bf5e3d9bea4a",
    title: "Area de atuacao dor tipo 2",
    name: "prm-area-de-atuacao-dor-t103-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-dor-t103-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "0c384fbbec8a8c6cfb93",
    title: "Area de atuacao dor tipo 3",
    name: "prm-area-de-atuacao-dor-t103-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-dor-t103-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "e866e4a2f015b4896b49",
    title: "Area de atuacao dor tipo 4",
    name: "prm-area-de-atuacao-dor-t103-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-dor-t103-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "8c9bc17d84bd0a9b7bc2",
    title: "Area de atuacao emergencia pediatrica tipo 1",
    name: "prm-area-de-atuacao-emergencia-pediatrica-t107-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-emergencia-pediatrica-t107-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "1da98149a62181bd8857",
    title: "Area de atuacao emergencia pediatrica tipo 2",
    name: "prm-area-de-atuacao-emergencia-pediatrica-t107-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-emergencia-pediatrica-t107-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "fdbd42f544a06b3fa656",
    title: "Area de atuacao emergencia pediatrica tipo 3",
    name: "prm-area-de-atuacao-emergencia-pediatrica-t107-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-emergencia-pediatrica-t107-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "5e6a8964528f5bdbaafc",
    title: "Area de atuacao emergencia pediatrica tipo 4",
    name: "prm-area-de-atuacao-emergencia-pediatrica-t107-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-emergencia-pediatrica-t107-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "7f9a42208e852091fa41",
    title: "Area de atuacao endocrinologia pediatrica tipo 1",
    name: "prm-area-de-atuacao-endocrinologia-pediatrica-t108-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-endocrinologia-pediatrica-t108-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "c2103b595a8d0c093838",
    title: "Area de atuacao endocrinologia pediatrica tipo 2",
    name: "prm-area-de-atuacao-endocrinologia-pediatrica-t108-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-endocrinologia-pediatrica-t108-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "8653c1475f4144522f1f",
    title: "Area de atuacao endocrinologia pediatrica tipo 3",
    name: "prm-area-de-atuacao-endocrinologia-pediatrica-t108-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-endocrinologia-pediatrica-t108-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "9977dbfe220367a1359b",
    title: "Area de atuacao endocrinologia pediatrica tipo 4",
    name: "prm-area-de-atuacao-endocrinologia-pediatrica-t108-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-endocrinologia-pediatrica-t108-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "108f236abeb70ee9e594",
    title: "Area de atuacao endoscopia digestiva tipo 1",
    name: "prm-area-de-atuacao-endoscopia-digestiva-t109-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-endoscopia-digestiva-t109-tipo-1.pdf/@@download/file",
    done: false,
    error: "Tempo limite de acesso",
  },
  {
    id: "6d580aedc6e992c65dd5",
    title: "Area de atuacao endoscopia digestiva tipo 2",
    name: "prm-area-de-atuacao-endoscopia-digestiva-t109-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-endoscopia-digestiva-t109-tipo-2.pdf/@@download/file",
    done: false,
    error: "Servidor indisponível (503)",
  },
  {
    id: "e2f215a52bd0115551d1",
    title: "Area de atuacao endoscopia digestiva tipo 3",
    name: "prm-area-de-atuacao-endoscopia-digestiva-t109-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-endoscopia-digestiva-t109-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "cf0fc8f952fb41d69b15",
    title: "Area de atuacao endoscopia digestiva tipo 4",
    name: "prm-area-de-atuacao-endoscopia-digestiva-t109-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-endoscopia-digestiva-t109-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "cab3aa211a0b05e066f3",
    title: "Area de atuacao endoscopia respiratoria tipo 1",
    name: "prm-area-de-atuacao-endoscopia-respiratoria-t111-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-endoscopia-respiratoria-t111-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "822e50cb9e937130d2d8",
    title: "Area de atuacao endoscopia respiratoria tipo 2",
    name: "prm-area-de-atuacao-endoscopia-respiratoria-t111-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-endoscopia-respiratoria-t111-tipo-2.pdf/@@download/file",
    done: false,
    error: "Tempo limite de acesso",
  },
  {
    id: "0c5250f8a2bebcc0d381",
    title: "Area de atuacao endoscopia respiratoria tipo 3",
    name: "prm-area-de-atuacao-endoscopia-respiratoria-t111-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-endoscopia-respiratoria-t111-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "59a719110d4d9285ee76",
    title: "Area de atuacao endoscopia respiratoria tipo 4",
    name: "prm-area-de-atuacao-endoscopia-respiratoria-t111-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-endoscopia-respiratoria-t111-tipo-4.pdf/@@download/file",
    done: false,
    error: "Tempo limite de acesso",
  },
  {
    id: "6a98b8158a157108b1eb",
    title: "Area de atuacao foniatria tipo 1",
    name: "prm-area-de-atuacao-foniatria-t114-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-foniatria-t114-tipo-1.pdf/@@download/file",
    done: false,
    error: "Tempo limite de acesso",
  },
  {
    id: "45150a46b40c391ac5d0",
    title: "Area de atuacao foniatria tipo 2",
    name: "prm-area-de-atuacao-foniatria-t114-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-foniatria-t114-tipo-2.pdf/@@download/file",
    done: false,
    error: "Servidor indisponível (503)",
  },
  {
    id: "e0d3d346643428db57db",
    title: "Area de atuacao foniatria tipo 3",
    name: "prm-area-de-atuacao-foniatria-t114-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-foniatria-t114-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "af96d69b9a3fb7280abd",
    title: "Area de atuacao foniatria tipo 4",
    name: "prm-area-de-atuacao-foniatria-t114-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-foniatria-t114-tipo-4.pdf/@@download/file",
    done: false,
    error: "Servidor indisponível (503)",
  },
  {
    id: "c4ecf001a1f43b721560",
    title: "Area de atuacao gastroenterologia pediatrica tipo 1",
    name: "prm-area-de-atuacao-gastroenterologia-pediatrica-t115-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-gastroenterologia-pediatrica-t115-tipo-1.pdf/@@download/file",
    done: false,
    error: "Servidor indisponível (503)",
  },
  {
    id: "cc9c66c0c6f5521aec7c",
    title: "Area de atuacao gastroenterologia pediatrica tipo 2",
    name: "prm-area-de-atuacao-gastroenterologia-pediatrica-t115-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-gastroenterologia-pediatrica-t115-tipo-2.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "fe4d262b0f5db1ce3db2",
    title: "Area de atuacao gastroenterologia pediatrica tipo 3",
    name: "prm-area-de-atuacao-gastroenterologia-pediatrica-t115-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-gastroenterologia-pediatrica-t115-tipo-3.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "13f708c4bb55e3887202",
    title: "Area de atuacao gastroenterologia pediatrica tipo 4",
    name: "prm-area-de-atuacao-gastroenterologia-pediatrica-t115-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-gastroenterologia-pediatrica-t115-tipo-4.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "5580928e3a5e6609168e",
    title: "Area de atuacao hansenologia tipo 1",
    name: "prm-area-de-atuacao-hansenologia-t116-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-hansenologia-t116-tipo-1.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "ec51ed081dd573b0bef7",
    title: "Area de atuacao hansenologia tipo 2",
    name: "prm-area-de-atuacao-hansenologia-t116-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-hansenologia-t116-tipo-2.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "f33c85974d63227265b3",
    title: "Area de atuacao hansenologia tipo 3",
    name: "prm-area-de-atuacao-hansenologia-t116-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-hansenologia-t116-tipo-3.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "54164e19d9d01a8eb45a",
    title: "Area de atuacao hansenologia tipo 4",
    name: "prm-area-de-atuacao-hansenologia-t116-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-hansenologia-t116-tipo-4.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "5fe98434244c69394a86",
    title: "Area de atuacao hematologia e hemoterapia pediatrica tipo 1",
    name: "prm-area-de-atuacao-hematologia-e-hemoterapia-pediatrica-t117-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-hematologia-e-hemoterapia-pediatrica-t117-tipo-1.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "5963a260dafb5f5f2b25",
    title: "Area de atuacao hematologia e hemoterapia pediatrica tipo 2",
    name: "prm-area-de-atuacao-hematologia-e-hemoterapia-pediatrica-t117-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-hematologia-e-hemoterapia-pediatrica-t117-tipo-2.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "0644a42e640f4561ea0a",
    title: "Area de atuacao hematologia e hemoterapia pediatrica tipo 3",
    name: "prm-area-de-atuacao-hematologia-e-hemoterapia-pediatrica-t117-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-hematologia-e-hemoterapia-pediatrica-t117-tipo-3.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "f81a90d043aef017152c",
    title: "Area de atuacao hematologia e hemoterapia pediatrica tipo 4",
    name: "prm-area-de-atuacao-hematologia-e-hemoterapia-pediatrica-t117-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-hematologia-e-hemoterapia-pediatrica-t117-tipo-4.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "183e59dacf1512a30559",
    title: "Area de atuacao hepatologia tipo 1",
    name: "prm-area-de-atuacao-hepatologia-t119-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-hepatologia-t119-tipo-1.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "25536a7c46c28735c059",
    title: "Area de atuacao hepatologia tipo 2",
    name: "prm-area-de-atuacao-hepatologia-t119-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-hepatologia-t119-tipo-2.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "e4eb1f373fd0f6b89990",
    title: "Area de atuacao hepatologia tipo 3",
    name: "prm-area-de-atuacao-hepatologia-t119-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-hepatologia-t119-tipo-3.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "d355b4751569244886bd",
    title: "Area de atuacao hepatologia tipo 4",
    name: "prm-area-de-atuacao-hepatologia-t119-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-hepatologia-t119-tipo-4.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "8071c34dc73b8676a3e0",
    title: "Area de atuacao medicina do sono tipo 1",
    name: "prm-area-de-atuacao-medicina-do-sono-t129-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-medicina-do-sono-t129-tipo-1.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "3c2d56567751b8cebd83",
    title: "Area de atuacao medicina do sono tipo 2",
    name: "prm-area-de-atuacao-medicina-do-sono-t129-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-medicina-do-sono-t129-tipo-2.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "301c36883a8e609d5b21",
    title: "Area de atuacao medicina do sono tipo 3",
    name: "prm-area-de-atuacao-medicina-do-sono-t129-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-medicina-do-sono-t129-tipo-3.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "b058c9e3bb76d1c7a0c8",
    title: "Area de atuacao medicina do sono tipo 4",
    name: "prm-area-de-atuacao-medicina-do-sono-t129-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-medicina-do-sono-t129-tipo-4.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "e14839738dd295d37d57",
    title: "Area de atuacao medicina intensiva pediatrica tipo 1",
    name: "prm-area-de-atuacao-medicina-intensiva-pediatrica-t126-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-medicina-intensiva-pediatrica-t126-tipo-1.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "f31794e9c0bd746b4b10",
    title: "Area de atuacao medicina intensiva pediatrica tipo 2",
    name: "prm-area-de-atuacao-medicina-intensiva-pediatrica-t126-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-medicina-intensiva-pediatrica-t126-tipo-2.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "f6feb67cb57dbcc3d293",
    title: "Area de atuacao medicina intensiva pediatrica tipo 3",
    name: "prm-area-de-atuacao-medicina-intensiva-pediatrica-t126-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-medicina-intensiva-pediatrica-t126-tipo-3.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "9ad92035f2359b747928",
    title: "Area de atuacao medicina intensiva pediatrica tipo 4",
    name: "prm-area-de-atuacao-medicina-intensiva-pediatrica-t126-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-medicina-intensiva-pediatrica-t126-tipo-4.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "b9b8d8d6ada479e7073d",
    title: "Area de atuacao medicina paliativa tipo 1",
    name: "prm-area-de-atuacao-medicina-paliativa-t127-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-medicina-paliativa-t127-tipo-1.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "92e9b81e37395c887174",
    title: "Area de atuacao medicina paliativa tipo 2",
    name: "prm-area-de-atuacao-medicina-paliativa-t127-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-medicina-paliativa-t127-tipo-2.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "1ac64ae7539a68629077",
    title: "Area de atuacao medicina paliativa tipo 3",
    name: "prm-area-de-atuacao-medicina-paliativa-t127-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-medicina-paliativa-t127-tipo-3.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "0e464bc4aea81a35ef32",
    title: "Area de atuacao medicina paliativa tipo 4",
    name: "prm-area-de-atuacao-medicina-paliativa-t127-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-medicina-paliativa-t127-tipo-4.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "cfe584468d1595a8d33d",
    title: "Area de atuacao nefrologia pediatrica tipo 1",
    name: "prm-area-de-atuacao-nefrologia-pediatrica-t130-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-nefrologia-pediatrica-t130-tipo-1.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "0d5625910baa098d358b",
    title: "Area de atuacao nefrologia pediatrica tipo 2",
    name: "prm-area-de-atuacao-nefrologia-pediatrica-t130-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-nefrologia-pediatrica-t130-tipo-2.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "1efd69630bb2d2164973",
    title: "Area de atuacao nefrologia pediatrica tipo 3",
    name: "prm-area-de-atuacao-nefrologia-pediatrica-t130-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-nefrologia-pediatrica-t130-tipo-3.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "d732e2340be6c171520e",
    title: "Area de atuacao nefrologia pediatrica tipo 4",
    name: "prm-area-de-atuacao-nefrologia-pediatrica-t130-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-nefrologia-pediatrica-t130-tipo-4.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "346486e6b35b432a1661",
    title: "Area de atuacao neonatologia medicina do adolescente tipo 1",
    name: "prm-area-de-atuacao-neonatologia-medicina-do-adolescente-t124-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-neonatologia-medicina-do-adolescente-t124-tipo-1.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "8c43b6912025b18e3f60",
    title: "Area de atuacao neonatologia medicina do adolescente tipo 2",
    name: "prm-area-de-atuacao-neonatologia-medicina-do-adolescente-t124-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-neonatologia-medicina-do-adolescente-t124-tipo-2.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "30ea14788e01ca5eda38",
    title: "Area de atuacao neonatologia medicina do adolescente tipo 3",
    name: "prm-area-de-atuacao-neonatologia-medicina-do-adolescente-t124-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-neonatologia-medicina-do-adolescente-t124-tipo-3.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "5c8f7f98a52f68eade20",
    title: "Area de atuacao neonatologia medicina do adolescente tipo 4",
    name: "prm-area-de-atuacao-neonatologia-medicina-do-adolescente-t124-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-neonatologia-medicina-do-adolescente-t124-tipo-4.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "4aa4486c51001e109322",
    title: "Area de atuacao neurofisiologia clinica tipo 1",
    name: "prm-area-de-atuacao-neurofisiologia-clinica-t132-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-neurofisiologia-clinica-t132-tipo-1.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "59a48a6b679658a00728",
    title: "Area de atuacao neurofisiologia clinica tipo 2",
    name: "prm-area-de-atuacao-neurofisiologia-clinica-t132-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-neurofisiologia-clinica-t132-tipo-2.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "d07431190af4405b825d",
    title: "Area de atuacao neurofisiologia clinica tipo 3",
    name: "prm-area-de-atuacao-neurofisiologia-clinica-t132-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-neurofisiologia-clinica-t132-tipo-3.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "1376387a726f868bc9c4",
    title: "Area de atuacao neurofisiologia clinica tipo 4",
    name: "prm-area-de-atuacao-neurofisiologia-clinica-t132-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-neurofisiologia-clinica-t132-tipo-4.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "d5477e7853135fcf90ed",
    title: "Area de atuacao neurologia pediatrica tipo 1",
    name: "prm-area-de-atuacao-neurologia-pediatrica-t133-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-neurologia-pediatrica-t133-tipo-1.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "9857bcdf749cdd40a60c",
    title: "Area de atuacao neurologia pediatrica tipo 2",
    name: "prm-area-de-atuacao-neurologia-pediatrica-t133-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-neurologia-pediatrica-t133-tipo-2.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "0f4774511bb15e4cf3cb",
    title: "Area de atuacao neurologia pediatrica tipo 3",
    name: "prm-area-de-atuacao-neurologia-pediatrica-t133-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-neurologia-pediatrica-t133-tipo-3.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "ea7d99965503c607004a",
    title: "Area de atuacao neurologia pediatrica tipo 4",
    name: "prm-area-de-atuacao-neurologia-pediatrica-t133-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-neurologia-pediatrica-t133-tipo-4.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "5d2d792954335754bd58",
    title: "Area de atuacao oncologia pediatrica tipo 1",
    name: "prm-area-de-atuacao-oncologia-pediatrica-t138-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-oncologia-pediatrica-t138-tipo-1.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "9177fa2420caa157bb63",
    title: "Area de atuacao oncologia pediatrica tipo 2",
    name: "prm-area-de-atuacao-oncologia-pediatrica-t138-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-oncologia-pediatrica-t138-tipo-2.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "97d9cfa9770b5c71fb6d",
    title: "Area de atuacao oncologia pediatrica tipo 3",
    name: "prm-area-de-atuacao-oncologia-pediatrica-t138-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-oncologia-pediatrica-t138-tipo-3.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "d9fedc5e2962e42f4f6b",
    title: "Area de atuacao oncologia pediatrica tipo 4",
    name: "prm-area-de-atuacao-oncologia-pediatrica-t138-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-oncologia-pediatrica-t138-tipo-4.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "d6f7227ea0fc66be0bf6",
    title: "Area de atuacao pneumologia pediatrica tipo 1",
    name: "prm-area-de-atuacao-pneumologia-pediatrica-t139-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-pneumologia-pediatrica-t139-tipo-1.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "db7c7d57318bea698105",
    title: "Area de atuacao pneumologia pediatrica tipo 2",
    name: "prm-area-de-atuacao-pneumologia-pediatrica-t139-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-pneumologia-pediatrica-t139-tipo-2.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "912427889ab8df678049",
    title: "Area de atuacao pneumologia pediatrica tipo 3",
    name: "prm-area-de-atuacao-pneumologia-pediatrica-t139-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-pneumologia-pediatrica-t139-tipo-3.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "b3ebc415e8a6f8277c95",
    title: "Area de atuacao pneumologia pediatrica tipo 4",
    name: "prm-area-de-atuacao-pneumologia-pediatrica-t139-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-pneumologia-pediatrica-t139-tipo-4.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "6eca2939a6fe33d2736d",
    title:
      "Area de atuacao psicoterapia psiquiatria da infancia e adolescencia psiquiatria forense tipo 1",
    name: "prm-area-de-atuacao-psicoterapia-psiquiatria-da-infancia-e-adolescencia-psiquiatria-forense-t141-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-psicoterapia-psiquiatria-da-infancia-e-adolescencia-psiquiatria-forense-t141-tipo-1.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "2beb5f728cde85da22e2",
    title:
      "Area de atuacao psicoterapia psiquiatria da infancia e adolescencia psiquiatria forense tipo 2",
    name: "prm-area-de-atuacao-psicoterapia-psiquiatria-da-infancia-e-adolescencia-psiquiatria-forense-t141-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-psicoterapia-psiquiatria-da-infancia-e-adolescencia-psiquiatria-forense-t141-tipo-2.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "a1d546ce9bfc28d9577d",
    title:
      "Area de atuacao psicoterapia psiquiatria da infancia e adolescencia psiquiatria forense tipo 3",
    name: "prm-area-de-atuacao-psicoterapia-psiquiatria-da-infancia-e-adolescencia-psiquiatria-forense-t141-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-psicoterapia-psiquiatria-da-infancia-e-adolescencia-psiquiatria-forense-t141-tipo-3.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "b48e0fd4aa1835e18847",
    title:
      "Area de atuacao psicoterapia psiquiatria da infancia e adolescencia psiquiatria forense tipo 4",
    name: "prm-area-de-atuacao-psicoterapia-psiquiatria-da-infancia-e-adolescencia-psiquiatria-forense-t141-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-psicoterapia-psiquiatria-da-infancia-e-adolescencia-psiquiatria-forense-t141-tipo-4.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "457a4d2ccd6f5c23bd65",
    title: "Area de atuacao toxicologia medica tipo 1",
    name: "prm-area-de-atuacao-toxicologia-medica-t148-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-toxicologia-medica-t148-tipo-1.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "59b0d5d124c9e76ce199",
    title: "Area de atuacao toxicologia medica tipo 2",
    name: "prm-area-de-atuacao-toxicologia-medica-t148-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-toxicologia-medica-t148-tipo-2.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "8d21e5f8ca0cc11bc37b",
    title: "Area de atuacao toxicologia medica tipo 3",
    name: "prm-area-de-atuacao-toxicologia-medica-t148-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-toxicologia-medica-t148-tipo-3.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "0342e62933ab0fb0ff8e",
    title: "Area de atuacao toxicologia medica tipo 4",
    name: "prm-area-de-atuacao-toxicologia-medica-t148-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-toxicologia-medica-t148-tipo-4.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "15c4e266f91d535e12ee",
    title: "Area de atuacao transplante de medula ossea tipo 1",
    name: "prm-area-de-atuacao-transplante-de-medula-ossea-t149-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-transplante-de-medula-ossea-t149-tipo-1.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "1a1dd445f2cb95a8cf3a",
    title: "Area de atuacao transplante de medula ossea tipo 2",
    name: "prm-area-de-atuacao-transplante-de-medula-ossea-t149-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-transplante-de-medula-ossea-t149-tipo-2.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "c9c83d0243ad40a6fbe7",
    title: "Area de atuacao transplante de medula ossea tipo 3",
    name: "prm-area-de-atuacao-transplante-de-medula-ossea-t149-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-transplante-de-medula-ossea-t149-tipo-3.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "ea353ec81e1d7f80918c",
    title: "Area de atuacao transplante de medula ossea tipo 4",
    name: "prm-area-de-atuacao-transplante-de-medula-ossea-t149-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-area-de-atuacao-transplante-de-medula-ossea-t149-tipo-4.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "3b38c1279d6c6039de4c",
    title: "Pre requisito cirurgia da mao tipo 1",
    name: "prm-pre-requisito-cirurgia-da-mao-t154-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-pre-requisito-cirurgia-da-mao-t154-tipo-1.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "a875415f5faa11678eca",
    title: "Pre requisito cirurgia da mao tipo 2",
    name: "prm-pre-requisito-cirurgia-da-mao-t154-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-pre-requisito-cirurgia-da-mao-t154-tipo-2.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "0a4c2910747668528e7d",
    title: "Pre requisito cirurgia da mao tipo 3",
    name: "prm-pre-requisito-cirurgia-da-mao-t154-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-pre-requisito-cirurgia-da-mao-t154-tipo-3.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "5adcd0554e53534f8dbb",
    title: "Pre requisito cirurgia da mao tipo 4",
    name: "prm-pre-requisito-cirurgia-da-mao-t154-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-pre-requisito-cirurgia-da-mao-t154-tipo-4.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "ddbc0df6f42c4a520a28",
    title: "Pre requisito cirurgia de cabeca e pescoco tipo 1",
    name: "prm-pre-requisito-cirurgia-de-cabeca-e-pescoco-t155-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-pre-requisito-cirurgia-de-cabeca-e-pescoco-t155-tipo-1.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "37a8e8042355a29cad72",
    title: "Pre requisito cirurgia de cabeca e pescoco tipo 2",
    name: "prm-pre-requisito-cirurgia-de-cabeca-e-pescoco-t155-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-pre-requisito-cirurgia-de-cabeca-e-pescoco-t155-tipo-2.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "dea550af7924645b0f38",
    title: "Pre requisito cirurgia de cabeca e pescoco tipo 3",
    name: "prm-pre-requisito-cirurgia-de-cabeca-e-pescoco-t155-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-pre-requisito-cirurgia-de-cabeca-e-pescoco-t155-tipo-3.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "4a87709bbe9ac6ffd7c8",
    title: "Pre requisito cirurgia de cabeca e pescoco tipo 4",
    name: "prm-pre-requisito-cirurgia-de-cabeca-e-pescoco-t155-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-pre-requisito-cirurgia-de-cabeca-e-pescoco-t155-tipo-4.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "8fe173123e5522204ef7",
    title: "Pre requisito endoscopia tipo 1",
    name: "prm-pre-requisito-endoscopia-t165-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-pre-requisito-endoscopia-t165-tipo-1.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "574cd674e0317c32bebf",
    title: "Pre requisito endoscopia tipo 2",
    name: "prm-pre-requisito-endoscopia-t165-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-pre-requisito-endoscopia-t165-tipo-2.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "596971b6abc0e4b10490",
    title: "Pre requisito endoscopia tipo 3",
    name: "prm-pre-requisito-endoscopia-t165-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-pre-requisito-endoscopia-t165-tipo-3.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "0e399390b62d62b7aeff",
    title: "Pre requisito endoscopia tipo 4",
    name: "prm-pre-requisito-endoscopia-t165-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-pre-requisito-endoscopia-t165-tipo-4.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "748578afc91338beea3c",
    title: "Pre requisito mastologia tipo 1",
    name: "prm-pre-requisito-mastologia-t169-tipo-1.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-pre-requisito-mastologia-t169-tipo-1.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "eb478b7cbcbc32ba55a6",
    title: "Pre requisito mastologia tipo 2",
    name: "prm-pre-requisito-mastologia-t169-tipo-2.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-pre-requisito-mastologia-t169-tipo-2.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "643c14ab2482e3a85af4",
    title: "Pre requisito mastologia tipo 3",
    name: "prm-pre-requisito-mastologia-t169-tipo-3.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-pre-requisito-mastologia-t169-tipo-3.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "f9aadfca1594fa1a8e8b",
    title: "Pre requisito mastologia tipo 4",
    name: "prm-pre-requisito-mastologia-t169-tipo-4.pdf",
    edition: "ENARE_2022-2023",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/prm-pre-requisito-mastologia-t169-tipo-4.pdf/@@download/file",
    done: false,
    error: "",
  },
  {
    id: "2acb0e324fa92c17414a",
    title: "Enare2022 medicos gabaritos",
    name: "enare2022-medicos-gabaritos.pdf",
    edition: "ENARE_2022-2023",
    type: "Gabarito",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica/enare2022-medicos-gabaritos.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "ed0c190ea83d86b94014",
    title:
      "Ano adi car car are de atu eco ele cli inv erg hem e cardiologia intervencionista tipo 1",
    name: "prm-ano-adi-car-car-prm-are-de-atu-eco-ele-cli-inv-erg-hem-e-cardiologia-intervencionista-t104-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adi-car-car-prm-are-de-atu-eco-ele-cli-inv-erg-hem-e-cardiologia-intervencionista-t104-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "c88c49fc11d5bbcb79a6",
    title:
      "Ano adi car car are de atu eco ele cli inv erg hem e cardiologia intervencionista tipo 2",
    name: "prm-ano-adi-car-car-prm-are-de-atu-eco-ele-cli-inv-erg-hem-e-cardiologia-intervencionista-t104-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adi-car-car-prm-are-de-atu-eco-ele-cli-inv-erg-hem-e-cardiologia-intervencionista-t104-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "4a673da47b731fb7af87",
    title:
      "Ano adi car car are de atu eco ele cli inv erg hem e cardiologia intervencionista tipo 3",
    name: "prm-ano-adi-car-car-prm-are-de-atu-eco-ele-cli-inv-erg-hem-e-cardiologia-intervencionista-t104-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adi-car-car-prm-are-de-atu-eco-ele-cli-inv-erg-hem-e-cardiologia-intervencionista-t104-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "3f7ace0ee481fb778205",
    title:
      "Ano adi car car are de atu eco ele cli inv erg hem e cardiologia intervencionista tipo 4",
    name: "prm-ano-adi-car-car-prm-are-de-atu-eco-ele-cli-inv-erg-hem-e-cardiologia-intervencionista-t104-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adi-car-car-prm-are-de-atu-eco-ele-cli-inv-erg-hem-e-cardiologia-intervencionista-t104-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "667cd92005b9738f485d",
    title:
      "Ano adi cli med pre ale e imu car end e met gas ger hem e hem nef onc cli pne reu 151 tip 1",
    name: "prm-ano-adi-cli-med-prm-pre-ale-e-imu-car-end-e-met-gas-ger-hem-e-hem-nef-onc-cli-pne-reu-151-tip-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adi-cli-med-prm-pre-ale-e-imu-car-end-e-met-gas-ger-hem-e-hem-nef-onc-cli-pne-reu-151-tip-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "0f6de7600de818d12bb4",
    title:
      "Ano adi cli med pre ale e imu car end e met gas ger hem e hem nef onc cli pne reu 151 tip 2",
    name: "prm-ano-adi-cli-med-prm-pre-ale-e-imu-car-end-e-met-gas-ger-hem-e-hem-nef-onc-cli-pne-reu-151-tip-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adi-cli-med-prm-pre-ale-e-imu-car-end-e-met-gas-ger-hem-e-hem-nef-onc-cli-pne-reu-151-tip-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "f797e2b95876c1dc4a84",
    title:
      "Ano adi cli med pre ale e imu car end e met gas ger hem e hem nef onc cli pne reu 151 tip 3",
    name: "prm-ano-adi-cli-med-prm-pre-ale-e-imu-car-end-e-met-gas-ger-hem-e-hem-nef-onc-cli-pne-reu-151-tip-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adi-cli-med-prm-pre-ale-e-imu-car-end-e-met-gas-ger-hem-e-hem-nef-onc-cli-pne-reu-151-tip-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "0d4e7ce06c654dbc8488",
    title:
      "Ano adi cli med pre ale e imu car end e met gas ger hem e hem nef onc cli pne reu 151 tip 4",
    name: "prm-ano-adi-cli-med-prm-pre-ale-e-imu-car-end-e-met-gas-ger-hem-e-hem-nef-onc-cli-pne-reu-151-tip-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adi-cli-med-prm-pre-ale-e-imu-car-end-e-met-gas-ger-hem-e-hem-nef-onc-cli-pne-reu-151-tip-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "3006b182ad61961dd8ff",
    title:
      "Ano adi gin e obs r4 are de atu end gin med fet rep ass ult em gin e obstetricia tipo 1",
    name: "prm-ano-adi-gin-e-obs-r4-prm-are-de-atu-end-gin-med-fet-rep-ass-ult-em-gin-e-obstetricia-t110-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adi-gin-e-obs-r4-prm-are-de-atu-end-gin-med-fet-rep-ass-ult-em-gin-e-obstetricia-t110-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "bea0291e1d397f524778",
    title:
      "Ano adi gin e obs r4 are de atu end gin med fet rep ass ult em gin e obstetricia tipo 2",
    name: "prm-ano-adi-gin-e-obs-r4-prm-are-de-atu-end-gin-med-fet-rep-ass-ult-em-gin-e-obstetricia-t110-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adi-gin-e-obs-r4-prm-are-de-atu-end-gin-med-fet-rep-ass-ult-em-gin-e-obstetricia-t110-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "5e3dd83339ba2933d74e",
    title:
      "Ano adi gin e obs r4 are de atu end gin med fet rep ass ult em gin e obstetricia tipo 3",
    name: "prm-ano-adi-gin-e-obs-r4-prm-are-de-atu-end-gin-med-fet-rep-ass-ult-em-gin-e-obstetricia-t110-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adi-gin-e-obs-r4-prm-are-de-atu-end-gin-med-fet-rep-ass-ult-em-gin-e-obstetricia-t110-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "7f66de4932e6cef8cc5a",
    title:
      "Ano adi gin e obs r4 are de atu end gin med fet rep ass ult em gin e obstetricia tipo 4",
    name: "prm-ano-adi-gin-e-obs-r4-prm-are-de-atu-end-gin-med-fet-rep-ass-ult-em-gin-e-obstetricia-t110-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adi-gin-e-obs-r4-prm-are-de-atu-end-gin-med-fet-rep-ass-ult-em-gin-e-obstetricia-t110-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "8d583bfbc37cc7fd89e3",
    title:
      "Ano adicional cirurgia plastica area de atuacao atendimento ao queimado tipo 1",
    name: "prm-ano-adicional-cirurgia-plastica-prm-area-de-atuacao-atendimento-ao-queimado-t078-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-cirurgia-plastica-prm-area-de-atuacao-atendimento-ao-queimado-t078-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "f492f8906130ece47267",
    title:
      "Ano adicional cirurgia plastica area de atuacao atendimento ao queimado tipo 2",
    name: "prm-ano-adicional-cirurgia-plastica-prm-area-de-atuacao-atendimento-ao-queimado-t078-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-cirurgia-plastica-prm-area-de-atuacao-atendimento-ao-queimado-t078-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "21e5e7b367d83d9db87a",
    title:
      "Ano adicional cirurgia plastica area de atuacao atendimento ao queimado tipo 3",
    name: "prm-ano-adicional-cirurgia-plastica-prm-area-de-atuacao-atendimento-ao-queimado-t078-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-cirurgia-plastica-prm-area-de-atuacao-atendimento-ao-queimado-t078-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "3b522a2b3dde8aed0cb9",
    title:
      "Ano adicional cirurgia plastica area de atuacao atendimento ao queimado tipo 4",
    name: "prm-ano-adicional-cirurgia-plastica-prm-area-de-atuacao-atendimento-ao-queimado-t078-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-cirurgia-plastica-prm-area-de-atuacao-atendimento-ao-queimado-t078-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "9b02640a1d8af461db13",
    title:
      "Ano adicional cirurgia toracica cirurgia toracica r3 endoscopia respiratoria tipo 1",
    name: "prm-ano-adicional-cirurgia-toracica-cirurgia-toracica-r3-endoscopia-respiratoria-t079-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-cirurgia-toracica-cirurgia-toracica-r3-endoscopia-respiratoria-t079-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "8d25ffad0f204d0aacdb",
    title:
      "Ano adicional cirurgia toracica cirurgia toracica r3 endoscopia respiratoria tipo 2",
    name: "prm-ano-adicional-cirurgia-toracica-cirurgia-toracica-r3-endoscopia-respiratoria-t079-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-cirurgia-toracica-cirurgia-toracica-r3-endoscopia-respiratoria-t079-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "6edcf20ba9bb3263d189",
    title:
      "Ano adicional cirurgia toracica cirurgia toracica r3 endoscopia respiratoria tipo 3",
    name: "prm-ano-adicional-cirurgia-toracica-cirurgia-toracica-r3-endoscopia-respiratoria-t079-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-cirurgia-toracica-cirurgia-toracica-r3-endoscopia-respiratoria-t079-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "f3956439cd15c6dfc265",
    title:
      "Ano adicional cirurgia toracica cirurgia toracica r3 endoscopia respiratoria tipo 4",
    name: "prm-ano-adicional-cirurgia-toracica-cirurgia-toracica-r3-endoscopia-respiratoria-t079-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-cirurgia-toracica-cirurgia-toracica-r3-endoscopia-respiratoria-t079-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "d7a578689e38dbd2a6d6",
    title: "Ano adicional neurologia tipo 1",
    name: "prm-ano-adicional-neurologia-t393-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-neurologia-t393-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "36c16f2405956d13f29d",
    title: "Ano adicional neurologia tipo 2",
    name: "prm-ano-adicional-neurologia-t393-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-neurologia-t393-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "5e2d9a41feaab70934d3",
    title: "Ano adicional neurologia tipo 3",
    name: "prm-ano-adicional-neurologia-t393-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-neurologia-t393-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "b1ed071faae5da35d313",
    title: "Ano adicional neurologia tipo 4",
    name: "prm-ano-adicional-neurologia-t393-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-neurologia-t393-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "52e28a18381b23ab7edb",
    title: "Ano adicional ortopedia e traumatologia r4 tipo 1",
    name: "prm-ano-adicional-ortopedia-e-traumatologia-r4-t086-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-ortopedia-e-traumatologia-r4-t086-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "14bce547f525087cb352",
    title: "Ano adicional ortopedia e traumatologia r4 tipo 2",
    name: "prm-ano-adicional-ortopedia-e-traumatologia-r4-t086-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-ortopedia-e-traumatologia-r4-t086-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "a8cf705a91ab8b748aca",
    title: "Ano adicional ortopedia e traumatologia r4 tipo 3",
    name: "prm-ano-adicional-ortopedia-e-traumatologia-r4-t086-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-ortopedia-e-traumatologia-r4-t086-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "bdd94914f451d14d071c",
    title: "Ano adicional ortopedia e traumatologia r4 tipo 4",
    name: "prm-ano-adicional-ortopedia-e-traumatologia-r4-t086-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-ortopedia-e-traumatologia-r4-t086-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "4c87dc9de9a8f6aac181",
    title: "Ano adicional radiologia e diagnostico por imagem r4 tipo 1",
    name: "prm-ano-adicional-radiologia-e-diagnostico-por-imagem-r4-t088-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-radiologia-e-diagnostico-por-imagem-r4-t088-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "a79bc6dd0da0c3db76b7",
    title: "Ano adicional radiologia e diagnostico por imagem r4 tipo 2",
    name: "prm-ano-adicional-radiologia-e-diagnostico-por-imagem-r4-t088-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-radiologia-e-diagnostico-por-imagem-r4-t088-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "549c7194c75727a54cf3",
    title: "Ano adicional radiologia e diagnostico por imagem r4 tipo 3",
    name: "prm-ano-adicional-radiologia-e-diagnostico-por-imagem-r4-t088-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-radiologia-e-diagnostico-por-imagem-r4-t088-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "42ad1061bc20f42de93a",
    title: "Ano adicional radiologia e diagnostico por imagem r4 tipo 4",
    name: "prm-ano-adicional-radiologia-e-diagnostico-por-imagem-r4-t088-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-radiologia-e-diagnostico-por-imagem-r4-t088-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "064fb6981b5801e90e9e",
    title: "Ano adicional transplante de cornea tipo 1",
    name: "prm-ano-adicional-transplante-de-cornea-t089-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-transplante-de-cornea-t089-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "78b2dd10caeb84f9d21e",
    title: "Ano adicional transplante de cornea tipo 2",
    name: "prm-ano-adicional-transplante-de-cornea-t089-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-transplante-de-cornea-t089-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "e6a4145e75a41826fd04",
    title: "Ano adicional transplante de cornea tipo 3",
    name: "prm-ano-adicional-transplante-de-cornea-t089-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-transplante-de-cornea-t089-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "f262494e58bc371b2dd5",
    title: "Ano adicional transplante de cornea tipo 4",
    name: "prm-ano-adicional-transplante-de-cornea-t089-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-transplante-de-cornea-t089-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "a5164a0683330d0a588a",
    title: "Ano adicional transplante de rim nefrologia r3 tipo 1",
    name: "prm-ano-adicional-transplante-de-rim-nefrologia-r3-t091-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-transplante-de-rim-nefrologia-r3-t091-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "a31e4bbf0feb21e4aba7",
    title: "Ano adicional transplante de rim nefrologia r3 tipo 2",
    name: "prm-ano-adicional-transplante-de-rim-nefrologia-r3-t091-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-transplante-de-rim-nefrologia-r3-t091-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "4994233a94b2cb2508a8",
    title: "Ano adicional transplante de rim nefrologia r3 tipo 3",
    name: "prm-ano-adicional-transplante-de-rim-nefrologia-r3-t091-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-transplante-de-rim-nefrologia-r3-t091-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "926e9b0c958b45f63fec",
    title: "Ano adicional transplante de rim nefrologia r3 tipo 4",
    name: "prm-ano-adicional-transplante-de-rim-nefrologia-r3-t091-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-transplante-de-rim-nefrologia-r3-t091-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "a705ccb94d6b5675c7a4",
    title: "Ano adicional transplante de rim urologia tipo 1",
    name: "prm-ano-adicional-transplante-de-rim-urologia-t090-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-transplante-de-rim-urologia-t090-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "c54544f216a30d49d7d9",
    title: "Ano adicional transplante de rim urologia tipo 2",
    name: "prm-ano-adicional-transplante-de-rim-urologia-t090-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-transplante-de-rim-urologia-t090-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "5918aec9707d06ae87fd",
    title: "Ano adicional transplante de rim urologia tipo 3",
    name: "prm-ano-adicional-transplante-de-rim-urologia-t090-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-transplante-de-rim-urologia-t090-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "22099cdfbf28953b7c16",
    title: "Ano adicional transplante de rim urologia tipo 4",
    name: "prm-ano-adicional-transplante-de-rim-urologia-t090-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-ano-adicional-transplante-de-rim-urologia-t090-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "0e10b00ed10a1107944c",
    title:
      "Are de atu cir do tra pre cir do apa dig cir onc cir ped cir pla cir tor cir vas col uro 156 tip 1",
    name: "prm-are-de-atu-cir-do-tra-prm-pre-cir-do-apa-dig-cir-onc-cir-ped-cir-pla-cir-tor-cir-vas-col-uro-156-tip-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-are-de-atu-cir-do-tra-prm-pre-cir-do-apa-dig-cir-onc-cir-ped-cir-pla-cir-tor-cir-vas-col-uro-156-tip-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "9e1788b3590f2e46da01",
    title:
      "Are de atu cir do tra pre cir do apa dig cir onc cir ped cir pla cir tor cir vas col uro 156 tip 2",
    name: "prm-are-de-atu-cir-do-tra-prm-pre-cir-do-apa-dig-cir-onc-cir-ped-cir-pla-cir-tor-cir-vas-col-uro-156-tip-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-are-de-atu-cir-do-tra-prm-pre-cir-do-apa-dig-cir-onc-cir-ped-cir-pla-cir-tor-cir-vas-col-uro-156-tip-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "a4062751e7aab69ac696",
    title:
      "Are de atu cir do tra pre cir do apa dig cir onc cir ped cir pla cir tor cir vas col uro 156 tip 3",
    name: "prm-are-de-atu-cir-do-tra-prm-pre-cir-do-apa-dig-cir-onc-cir-ped-cir-pla-cir-tor-cir-vas-col-uro-156-tip-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-are-de-atu-cir-do-tra-prm-pre-cir-do-apa-dig-cir-onc-cir-ped-cir-pla-cir-tor-cir-vas-col-uro-156-tip-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "431dea7f1b5cebec2f6d",
    title:
      "Are de atu cir do tra pre cir do apa dig cir onc cir ped cir pla cir tor cir vas col uro 156 tip 4",
    name: "prm-are-de-atu-cir-do-tra-prm-pre-cir-do-apa-dig-cir-onc-cir-ped-cir-pla-cir-tor-cir-vas-col-uro-156-tip-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-are-de-atu-cir-do-tra-prm-pre-cir-do-apa-dig-cir-onc-cir-ped-cir-pla-cir-tor-cir-vas-col-uro-156-tip-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "41c1bdd97dfa34a99e32",
    title:
      "Are de atu psi psiquiatria da infancia e adolescencia psiquiatria forense psicogeriatria tipo 1",
    name: "prm-are-de-atu-psi-psiquiatria-da-infancia-e-adolescencia-psiquiatria-forense-psicogeriatria-t140-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-are-de-atu-psi-psiquiatria-da-infancia-e-adolescencia-psiquiatria-forense-psicogeriatria-t140-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "e202fec6aee7e9e584e7",
    title:
      "Are de atu psi psiquiatria da infancia e adolescencia psiquiatria forense psicogeriatria tipo 2",
    name: "prm-are-de-atu-psi-psiquiatria-da-infancia-e-adolescencia-psiquiatria-forense-psicogeriatria-t140-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-are-de-atu-psi-psiquiatria-da-infancia-e-adolescencia-psiquiatria-forense-psicogeriatria-t140-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "d1693df74befe2a75187",
    title:
      "Are de atu psi psiquiatria da infancia e adolescencia psiquiatria forense psicogeriatria tipo 3",
    name: "prm-are-de-atu-psi-psiquiatria-da-infancia-e-adolescencia-psiquiatria-forense-psicogeriatria-t140-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-are-de-atu-psi-psiquiatria-da-infancia-e-adolescencia-psiquiatria-forense-psicogeriatria-t140-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "384965d63b6405e12b30",
    title:
      "Are de atu psi psiquiatria da infancia e adolescencia psiquiatria forense psicogeriatria tipo 4",
    name: "prm-are-de-atu-psi-psiquiatria-da-infancia-e-adolescencia-psiquiatria-forense-psicogeriatria-t140-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-are-de-atu-psi-psiquiatria-da-infancia-e-adolescencia-psiquiatria-forense-psicogeriatria-t140-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "28782b0613b2da768119",
    title: "Area de atuacao administracao em saude tipo 1",
    name: "prm-area-de-atuacao-administracao-em-saude-t092-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-administracao-em-saude-t092-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "62c0a2b81576998b2b38",
    title: "Area de atuacao administracao em saude tipo 2",
    name: "prm-area-de-atuacao-administracao-em-saude-t092-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-administracao-em-saude-t092-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "ddc02b675ea2723403f3",
    title: "Area de atuacao administracao em saude tipo 3",
    name: "prm-area-de-atuacao-administracao-em-saude-t092-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-administracao-em-saude-t092-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "02a3f3ba89bd25250ff5",
    title: "Area de atuacao administracao em saude tipo 4",
    name: "prm-area-de-atuacao-administracao-em-saude-t092-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-administracao-em-saude-t092-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "dde405cc8c784d720ddb",
    title: "Area de atuacao alergia e imunologia pediatrica tipo 1",
    name: "prm-area-de-atuacao-alergia-e-imunologia-pediatrica-t093-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-alergia-e-imunologia-pediatrica-t093-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "dabbca496c2160cbd959",
    title: "Area de atuacao alergia e imunologia pediatrica tipo 2",
    name: "prm-area-de-atuacao-alergia-e-imunologia-pediatrica-t093-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-alergia-e-imunologia-pediatrica-t093-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "865857f88ca87e1f4c80",
    title: "Area de atuacao alergia e imunologia pediatrica tipo 3",
    name: "prm-area-de-atuacao-alergia-e-imunologia-pediatrica-t093-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-alergia-e-imunologia-pediatrica-t093-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "afc9287a66bf0403ea15",
    title: "Area de atuacao alergia e imunologia pediatrica tipo 4",
    name: "prm-area-de-atuacao-alergia-e-imunologia-pediatrica-t093-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-alergia-e-imunologia-pediatrica-t093-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "556939863a96049f87e7",
    title:
      "Area de atuacao angiorradiologia e cirurgia endovascular ecografia vascular com doppler tipo 1",
    name: "prm-area-de-atuacao-angiorradiologia-e-cirurgia-endovascular-ecografia-vascular-com-doppler-t105-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-angiorradiologia-e-cirurgia-endovascular-ecografia-vascular-com-doppler-t105-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "4a03621435cfa1f45375",
    title:
      "Area de atuacao angiorradiologia e cirurgia endovascular ecografia vascular com doppler tipo 2",
    name: "prm-area-de-atuacao-angiorradiologia-e-cirurgia-endovascular-ecografia-vascular-com-doppler-t105-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-angiorradiologia-e-cirurgia-endovascular-ecografia-vascular-com-doppler-t105-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "472cbfd69842037c5063",
    title:
      "Area de atuacao angiorradiologia e cirurgia endovascular ecografia vascular com doppler tipo 3",
    name: "prm-area-de-atuacao-angiorradiologia-e-cirurgia-endovascular-ecografia-vascular-com-doppler-t105-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-angiorradiologia-e-cirurgia-endovascular-ecografia-vascular-com-doppler-t105-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "eff4f9dbba8315b88324",
    title:
      "Area de atuacao angiorradiologia e cirurgia endovascular ecografia vascular com doppler tipo 4",
    name: "prm-area-de-atuacao-angiorradiologia-e-cirurgia-endovascular-ecografia-vascular-com-doppler-t105-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-angiorradiologia-e-cirurgia-endovascular-ecografia-vascular-com-doppler-t105-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "2bebcef27e11a8494286",
    title: "Area de atuacao cardiologia pediatrica tipo 1",
    name: "prm-area-de-atuacao-cardiologia-pediatrica-t096-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-cardiologia-pediatrica-t096-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "94328a03c05487e3dae1",
    title: "Area de atuacao cardiologia pediatrica tipo 2",
    name: "prm-area-de-atuacao-cardiologia-pediatrica-t096-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-cardiologia-pediatrica-t096-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "59bbcc06f601b4cb90ef",
    title: "Area de atuacao cardiologia pediatrica tipo 3",
    name: "prm-area-de-atuacao-cardiologia-pediatrica-t096-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-cardiologia-pediatrica-t096-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "ab208f849672eed7c05f",
    title: "Area de atuacao cardiologia pediatrica tipo 4",
    name: "prm-area-de-atuacao-cardiologia-pediatrica-t096-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-cardiologia-pediatrica-t096-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "2a437bd32a14e53f69be",
    title:
      "Area de atuacao cirurgia bariatrica cirurgia videolaparoscopica tipo 1",
    name: "prm-area-de-atuacao-cirurgia-bariatrica-cirurgia-videolaparoscopica-t100-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-cirurgia-bariatrica-cirurgia-videolaparoscopica-t100-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "a588be79e039e91a39a6",
    title:
      "Area de atuacao cirurgia bariatrica cirurgia videolaparoscopica tipo 2",
    name: "prm-area-de-atuacao-cirurgia-bariatrica-cirurgia-videolaparoscopica-t100-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-cirurgia-bariatrica-cirurgia-videolaparoscopica-t100-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "891fdd3b71586e8e1148",
    title:
      "Area de atuacao cirurgia bariatrica cirurgia videolaparoscopica tipo 3",
    name: "prm-area-de-atuacao-cirurgia-bariatrica-cirurgia-videolaparoscopica-t100-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-cirurgia-bariatrica-cirurgia-videolaparoscopica-t100-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "d5b6912e48aae8b4f34f",
    title:
      "Area de atuacao cirurgia bariatrica cirurgia videolaparoscopica tipo 4",
    name: "prm-area-de-atuacao-cirurgia-bariatrica-cirurgia-videolaparoscopica-t100-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-cirurgia-bariatrica-cirurgia-videolaparoscopica-t100-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "701f7a47318b434f8e0a",
    title: "Area de atuacao dor tipo 1",
    name: "prm-area-de-atuacao-dor-t103-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-dor-t103-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "e704a22754880f06f935",
    title: "Area de atuacao dor tipo 2",
    name: "prm-area-de-atuacao-dor-t103-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-dor-t103-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "08d976df510d1330b6d4",
    title: "Area de atuacao dor tipo 3",
    name: "prm-area-de-atuacao-dor-t103-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-dor-t103-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "255041c741b00b583b49",
    title: "Area de atuacao dor tipo 4",
    name: "prm-area-de-atuacao-dor-t103-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-dor-t103-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "8d18aa30945e95498ab8",
    title: "Area de atuacao emergencia pediatrica tipo 1",
    name: "prm-area-de-atuacao-emergencia-pediatrica-t107-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-emergencia-pediatrica-t107-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "43823d499b1ac33b5aee",
    title: "Area de atuacao emergencia pediatrica tipo 2",
    name: "prm-area-de-atuacao-emergencia-pediatrica-t107-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-emergencia-pediatrica-t107-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "8bff3a2d0c124db7ab43",
    title: "Area de atuacao emergencia pediatrica tipo 3",
    name: "prm-area-de-atuacao-emergencia-pediatrica-t107-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-emergencia-pediatrica-t107-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "131099cac2f35bf91037",
    title: "Area de atuacao emergencia pediatrica tipo 4",
    name: "prm-area-de-atuacao-emergencia-pediatrica-t107-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-emergencia-pediatrica-t107-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "bfe2e08c041606d1784a",
    title: "Area de atuacao endocrinologia pediatrica tipo 1",
    name: "prm-area-de-atuacao-endocrinologia-pediatrica-t108-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-endocrinologia-pediatrica-t108-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "ec132baa65ca126e89a1",
    title: "Area de atuacao endocrinologia pediatrica tipo 2",
    name: "prm-area-de-atuacao-endocrinologia-pediatrica-t108-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-endocrinologia-pediatrica-t108-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "725c170a877f18fb4f65",
    title: "Area de atuacao endocrinologia pediatrica tipo 3",
    name: "prm-area-de-atuacao-endocrinologia-pediatrica-t108-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-endocrinologia-pediatrica-t108-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "ac3e5ed069bfc0f60fe2",
    title: "Area de atuacao endocrinologia pediatrica tipo 4",
    name: "prm-area-de-atuacao-endocrinologia-pediatrica-t108-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-endocrinologia-pediatrica-t108-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "6280c2e97df95097193a",
    title: "Area de atuacao endoscopia digestiva tipo 1",
    name: "prm-area-de-atuacao-endoscopia-digestiva-t109-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-endoscopia-digestiva-t109-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "83aa65b4b7a7bde97cc3",
    title: "Area de atuacao endoscopia digestiva tipo 2",
    name: "prm-area-de-atuacao-endoscopia-digestiva-t109-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-endoscopia-digestiva-t109-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "338dd898ed7901290763",
    title: "Area de atuacao endoscopia digestiva tipo 3",
    name: "prm-area-de-atuacao-endoscopia-digestiva-t109-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-endoscopia-digestiva-t109-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "ff9f489617842f789121",
    title: "Area de atuacao endoscopia digestiva tipo 4",
    name: "prm-area-de-atuacao-endoscopia-digestiva-t109-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-endoscopia-digestiva-t109-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "fc24f7370187b5bb4e03",
    title: "Area de atuacao endoscopia respiratoria tipo 1",
    name: "prm-area-de-atuacao-endoscopia-respiratoria-t111-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-endoscopia-respiratoria-t111-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "3d2c1acfbdf6b93289d8",
    title: "Area de atuacao endoscopia respiratoria tipo 2",
    name: "prm-area-de-atuacao-endoscopia-respiratoria-t111-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-endoscopia-respiratoria-t111-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "9c030daf5e298e37d0b9",
    title: "Area de atuacao endoscopia respiratoria tipo 3",
    name: "prm-area-de-atuacao-endoscopia-respiratoria-t111-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-endoscopia-respiratoria-t111-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "38ad424b2d9e5face6ed",
    title: "Area de atuacao endoscopia respiratoria tipo 4",
    name: "prm-area-de-atuacao-endoscopia-respiratoria-t111-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-endoscopia-respiratoria-t111-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "2296ca0e6017c6146f1d",
    title: "Area de atuacao foniatria tipo 1",
    name: "prm-area-de-atuacao-foniatria-t114-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-foniatria-t114-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "58e03de43e3b4f4c6dd3",
    title: "Area de atuacao foniatria tipo 2",
    name: "prm-area-de-atuacao-foniatria-t114-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-foniatria-t114-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "b37b34b15500c3d0eefd",
    title: "Area de atuacao foniatria tipo 3",
    name: "prm-area-de-atuacao-foniatria-t114-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-foniatria-t114-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "813ee95c89cd8a3fc6eb",
    title: "Area de atuacao foniatria tipo 4",
    name: "prm-area-de-atuacao-foniatria-t114-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-foniatria-t114-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "3f463c0764ac60ff09b1",
    title: "Area de atuacao gastroenterologia pediatrica tipo 1",
    name: "prm-area-de-atuacao-gastroenterologia-pediatrica-t115-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-gastroenterologia-pediatrica-t115-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "a9eb81e737c386678891",
    title: "Area de atuacao gastroenterologia pediatrica tipo 2",
    name: "prm-area-de-atuacao-gastroenterologia-pediatrica-t115-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-gastroenterologia-pediatrica-t115-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "9dda6693bfdad709c5d0",
    title: "Area de atuacao gastroenterologia pediatrica tipo 3",
    name: "prm-area-de-atuacao-gastroenterologia-pediatrica-t115-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-gastroenterologia-pediatrica-t115-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "ec6b9df7cde5830783df",
    title: "Area de atuacao gastroenterologia pediatrica tipo 4",
    name: "prm-area-de-atuacao-gastroenterologia-pediatrica-t115-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-gastroenterologia-pediatrica-t115-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "c3e9aeb56feb04d7e7a3",
    title: "Area de atuacao hansenologia tipo 1",
    name: "prm-area-de-atuacao-hansenologia-t116-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-hansenologia-t116-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "d87f4e6fe0eb35ee436a",
    title: "Area de atuacao hansenologia tipo 2",
    name: "prm-area-de-atuacao-hansenologia-t116-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-hansenologia-t116-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "f93b3d117f611be720c0",
    title: "Area de atuacao hansenologia tipo 3",
    name: "prm-area-de-atuacao-hansenologia-t116-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-hansenologia-t116-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "9aea469e5efdf3633dfd",
    title: "Area de atuacao hansenologia tipo 4",
    name: "prm-area-de-atuacao-hansenologia-t116-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-hansenologia-t116-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "4481e26010f586b94d35",
    title: "Area de atuacao hematologia e hemoterapia pediatrica tipo 1",
    name: "prm-area-de-atuacao-hematologia-e-hemoterapia-pediatrica-t117-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-hematologia-e-hemoterapia-pediatrica-t117-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "a7e4333e7864085f4d97",
    title: "Area de atuacao hematologia e hemoterapia pediatrica tipo 2",
    name: "prm-area-de-atuacao-hematologia-e-hemoterapia-pediatrica-t117-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-hematologia-e-hemoterapia-pediatrica-t117-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "8111f16617abca87f93f",
    title: "Area de atuacao hematologia e hemoterapia pediatrica tipo 3",
    name: "prm-area-de-atuacao-hematologia-e-hemoterapia-pediatrica-t117-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-hematologia-e-hemoterapia-pediatrica-t117-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "fa3fac47fdb1f697f630",
    title: "Area de atuacao hematologia e hemoterapia pediatrica tipo 4",
    name: "prm-area-de-atuacao-hematologia-e-hemoterapia-pediatrica-t117-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-hematologia-e-hemoterapia-pediatrica-t117-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "b7ea22cb7fc8da6c88f5",
    title: "Area de atuacao hepatologia tipo 1",
    name: "prm-area-de-atuacao-hepatologia-t119-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-hepatologia-t119-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "7a7e48d891a825253929",
    title: "Area de atuacao hepatologia tipo 2",
    name: "prm-area-de-atuacao-hepatologia-t119-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-hepatologia-t119-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "c62ea5de2e602cd74533",
    title: "Area de atuacao hepatologia tipo 3",
    name: "prm-area-de-atuacao-hepatologia-t119-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-hepatologia-t119-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "b13ef78f2549da312451",
    title: "Area de atuacao hepatologia tipo 4",
    name: "prm-area-de-atuacao-hepatologia-t119-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-hepatologia-t119-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "a8223394c6775a9e07b7",
    title: "Area de atuacao infectologia pediatrica tipo 1",
    name: "prm-area-de-atuacao-infectologia-pediatrica-t121-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-infectologia-pediatrica-t121-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "ec220c9c4365b9f14a60",
    title: "Area de atuacao infectologia pediatrica tipo 2",
    name: "prm-area-de-atuacao-infectologia-pediatrica-t121-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-infectologia-pediatrica-t121-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "94659e09810d7b6afdd2",
    title: "Area de atuacao infectologia pediatrica tipo 3",
    name: "prm-area-de-atuacao-infectologia-pediatrica-t121-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-infectologia-pediatrica-t121-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "89644fe4e2ba4e1ce19a",
    title: "Area de atuacao infectologia pediatrica tipo 4",
    name: "prm-area-de-atuacao-infectologia-pediatrica-t121-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-infectologia-pediatrica-t121-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "8bdd40afd0022841ad3d",
    title: "Area de atuacao medicina do adolescente neonatologia tipo 1",
    name: "prm-area-de-atuacao-medicina-do-adolescente-neonatologia-t124-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-medicina-do-adolescente-neonatologia-t124-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "4ed696b9dd4c6d5346bd",
    title: "Area de atuacao medicina do adolescente neonatologia tipo 2",
    name: "prm-area-de-atuacao-medicina-do-adolescente-neonatologia-t124-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-medicina-do-adolescente-neonatologia-t124-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "e5f2b8dc02907155b208",
    title: "Area de atuacao medicina do adolescente neonatologia tipo 3",
    name: "prm-area-de-atuacao-medicina-do-adolescente-neonatologia-t124-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-medicina-do-adolescente-neonatologia-t124-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "62107ad87b61e93702ed",
    title: "Area de atuacao medicina do adolescente neonatologia tipo 4",
    name: "prm-area-de-atuacao-medicina-do-adolescente-neonatologia-t124-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-medicina-do-adolescente-neonatologia-t124-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "b8c35a07c8c449de65f2",
    title: "Area de atuacao medicina do sono tipo 1",
    name: "prm-area-de-atuacao-medicina-do-sono-t129-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-medicina-do-sono-t129-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "d6cf22d83b3ecf67a04f",
    title: "Area de atuacao medicina do sono tipo 2",
    name: "prm-area-de-atuacao-medicina-do-sono-t129-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-medicina-do-sono-t129-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "abd5a94de23163a3f23c",
    title: "Area de atuacao medicina do sono tipo 3",
    name: "prm-area-de-atuacao-medicina-do-sono-t129-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-medicina-do-sono-t129-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "ea41ac399348324bd30f",
    title: "Area de atuacao medicina do sono tipo 4",
    name: "prm-area-de-atuacao-medicina-do-sono-t129-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-medicina-do-sono-t129-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "ebe4f3bc80762402d238",
    title: "Area de atuacao medicina intensiva pediatrica tipo 1",
    name: "prm-area-de-atuacao-medicina-intensiva-pediatrica-t126-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-medicina-intensiva-pediatrica-t126-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "9e5312c8b8f251a75ea1",
    title: "Area de atuacao medicina intensiva pediatrica tipo 2",
    name: "prm-area-de-atuacao-medicina-intensiva-pediatrica-t126-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-medicina-intensiva-pediatrica-t126-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "763e5134a96d1ce36f97",
    title: "Area de atuacao medicina intensiva pediatrica tipo 3",
    name: "prm-area-de-atuacao-medicina-intensiva-pediatrica-t126-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-medicina-intensiva-pediatrica-t126-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "87eb3e354048e0b57417",
    title: "Area de atuacao medicina intensiva pediatrica tipo 4",
    name: "prm-area-de-atuacao-medicina-intensiva-pediatrica-t126-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-medicina-intensiva-pediatrica-t126-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "df93c90b78b6a4375d9e",
    title: "Area de atuacao medicina paliativa tipo 1",
    name: "prm-area-de-atuacao-medicina-paliativa-t127-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-medicina-paliativa-t127-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "be7bc1cd89240e7405fd",
    title: "Area de atuacao medicina paliativa tipo 2",
    name: "prm-area-de-atuacao-medicina-paliativa-t127-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-medicina-paliativa-t127-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "8e7264e6de961f07bca8",
    title: "Area de atuacao medicina paliativa tipo 3",
    name: "prm-area-de-atuacao-medicina-paliativa-t127-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-medicina-paliativa-t127-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "566b8ebe9bf693f89bb6",
    title: "Area de atuacao medicina paliativa tipo 4",
    name: "prm-area-de-atuacao-medicina-paliativa-t127-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-medicina-paliativa-t127-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "96cf7062d7ce030dcba8",
    title: "Area de atuacao nefrologia pediatrica tipo 1",
    name: "prm-area-de-atuacao-nefrologia-pediatrica-t130-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-nefrologia-pediatrica-t130-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "8e334c8820e87115af3f",
    title: "Area de atuacao nefrologia pediatrica tipo 2",
    name: "prm-area-de-atuacao-nefrologia-pediatrica-t130-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-nefrologia-pediatrica-t130-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "3e6259ffaed1ef18e123",
    title: "Area de atuacao nefrologia pediatrica tipo 3",
    name: "prm-area-de-atuacao-nefrologia-pediatrica-t130-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-nefrologia-pediatrica-t130-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "225fca74c8822b8bb881",
    title: "Area de atuacao nefrologia pediatrica tipo 4",
    name: "prm-area-de-atuacao-nefrologia-pediatrica-t130-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-nefrologia-pediatrica-t130-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "dcf9ea2c2348d5125330",
    title: "Area de atuacao neurofisiologia clinica tipo 1",
    name: "prm-area-de-atuacao-neurofisiologia-clinica-t132-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-neurofisiologia-clinica-t132-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "d7258f188ad226af5878",
    title: "Area de atuacao neurofisiologia clinica tipo 2",
    name: "prm-area-de-atuacao-neurofisiologia-clinica-t132-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-neurofisiologia-clinica-t132-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "6fad133ae5ea7baabafd",
    title: "Area de atuacao neurofisiologia clinica tipo 3",
    name: "prm-area-de-atuacao-neurofisiologia-clinica-t132-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-neurofisiologia-clinica-t132-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "68c57b341d43b2546eeb",
    title: "Area de atuacao neurofisiologia clinica tipo 4",
    name: "prm-area-de-atuacao-neurofisiologia-clinica-t132-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-neurofisiologia-clinica-t132-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "0224820c326a865c4647",
    title: "Area de atuacao neurologia pediatrica tipo 1",
    name: "prm-area-de-atuacao-neurologia-pediatrica-t133-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-neurologia-pediatrica-t133-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "c8a37c451ee099bcba6b",
    title: "Area de atuacao neurologia pediatrica tipo 2",
    name: "prm-area-de-atuacao-neurologia-pediatrica-t133-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-neurologia-pediatrica-t133-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "a4866d9211b910a77134",
    title: "Area de atuacao neurologia pediatrica tipo 3",
    name: "prm-area-de-atuacao-neurologia-pediatrica-t133-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-neurologia-pediatrica-t133-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "71ec316e2d1e4b5668a1",
    title: "Area de atuacao neurologia pediatrica tipo 4",
    name: "prm-area-de-atuacao-neurologia-pediatrica-t133-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-neurologia-pediatrica-t133-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "423693350d60b6cfb618",
    title: "Area de atuacao oncologia pediatrica tipo 1",
    name: "prm-area-de-atuacao-oncologia-pediatrica-t138-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-oncologia-pediatrica-t138-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "39f80c8087f9379dded3",
    title: "Area de atuacao oncologia pediatrica tipo 2",
    name: "prm-area-de-atuacao-oncologia-pediatrica-t138-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-oncologia-pediatrica-t138-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "aaa9654df927776a4a60",
    title: "Area de atuacao oncologia pediatrica tipo 3",
    name: "prm-area-de-atuacao-oncologia-pediatrica-t138-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-oncologia-pediatrica-t138-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "69124212b3bae40fe985",
    title: "Area de atuacao oncologia pediatrica tipo 4",
    name: "prm-area-de-atuacao-oncologia-pediatrica-t138-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-oncologia-pediatrica-t138-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "4ad0816bb2858d381851",
    title: "Area de atuacao pneumologia pediatrica tipo 1",
    name: "prm-area-de-atuacao-pneumologia-pediatrica-t139-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-pneumologia-pediatrica-t139-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "defd35ae57e836eeff9a",
    title: "Area de atuacao pneumologia pediatrica tipo 2",
    name: "prm-area-de-atuacao-pneumologia-pediatrica-t139-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-pneumologia-pediatrica-t139-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "3a163f5160fa3a03f4cb",
    title: "Area de atuacao pneumologia pediatrica tipo 3",
    name: "prm-area-de-atuacao-pneumologia-pediatrica-t139-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-pneumologia-pediatrica-t139-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "c837caeb365ab1a1273a",
    title: "Area de atuacao pneumologia pediatrica tipo 4",
    name: "prm-area-de-atuacao-pneumologia-pediatrica-t139-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-pneumologia-pediatrica-t139-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "0ae93fdab364684eaa6e",
    title: "Area de atuacao transplante de medula ossea tipo 1",
    name: "prm-area-de-atuacao-transplante-de-medula-ossea-t149-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-transplante-de-medula-ossea-t149-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "f02c89f439d653f4a705",
    title: "Area de atuacao transplante de medula ossea tipo 2",
    name: "prm-area-de-atuacao-transplante-de-medula-ossea-t149-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-transplante-de-medula-ossea-t149-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "98684c0552121b057ccf",
    title: "Area de atuacao transplante de medula ossea tipo 3",
    name: "prm-area-de-atuacao-transplante-de-medula-ossea-t149-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-transplante-de-medula-ossea-t149-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "9c12345c729c86acd0dd",
    title: "Area de atuacao transplante de medula ossea tipo 4",
    name: "prm-area-de-atuacao-transplante-de-medula-ossea-t149-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/prm-area-de-atuacao-transplante-de-medula-ossea-t149-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "434ee6fc002be9a4bfab",
    title: "Programa de residencia com acesso direto todos os programas tipo 1",
    name: "programa-de-residencia-com-acesso-direto-todos-os-programas-t361-tipo-1.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/programa-de-residencia-com-acesso-direto-todos-os-programas-t361-tipo-1.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "8ebb6a29949b6ead8762",
    title: "Programa de residencia com acesso direto todos os programas tipo 2",
    name: "programa-de-residencia-com-acesso-direto-todos-os-programas-t361-tipo-2.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/programa-de-residencia-com-acesso-direto-todos-os-programas-t361-tipo-2.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "999895fae1aae7a44627",
    title: "Programa de residencia com acesso direto todos os programas tipo 3",
    name: "programa-de-residencia-com-acesso-direto-todos-os-programas-t361-tipo-3.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/programa-de-residencia-com-acesso-direto-todos-os-programas-t361-tipo-3.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "d6d127e680d4862b8933",
    title: "Programa de residencia com acesso direto todos os programas tipo 4",
    name: "programa-de-residencia-com-acesso-direto-todos-os-programas-t361-tipo-4.pdf",
    edition: "ENARE_2023-2024",
    type: "Prova",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/programa-de-residencia-com-acesso-direto-todos-os-programas-t361-tipo-4.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "0e531a01186e2d048f31",
    title:
      "Gabarito pre requisito ano adicional area de atuacao e acesso direto",
    name: "gabarito-pre-requisito-ano-adicional-area-de-atuacao-e-acesso-direto.pdf",
    edition: "ENARE_2023-2024",
    type: "Gabarito",
    url: "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica/gabarito-pre-requisito-ano-adicional-area-de-atuacao-e-acesso-direto.pdf/@@download/file",
    done: true,
    error: "",
  },
  {
    id: "0651024f396710b49dc5",
    title: "ACESSO DIRETO (ADACEDIRT01) Tipo 1",
    name: "ACESSO DIRETO (ADACEDIRT01) - Tipo 1.pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/acesso-direto/ACESSO%20DIRETO%20%28ADACEDIRT01%29%20-%20Tipo%201.pdf",
    done: true,
    error: "",
  },
  {
    id: "497fdd9b5ea33c8c5d13",
    title: "ACESSO DIRETO (ADACEDIRT02) Tipo 2",
    name: "ACESSO DIRETO (ADACEDIRT02) - Tipo 2.pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/acesso-direto/ACESSO%20DIRETO%20%28ADACEDIRT02%29%20-%20Tipo%202.pdf",
    done: true,
    error: "",
  },
  {
    id: "c0689cac1b7bea671f54",
    title: "ACESSO DIRETO (ADACEDIRT03) Tipo 3",
    name: "ACESSO DIRETO (ADACEDIRT03) - Tipo 3.pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/acesso-direto/ACESSO%20DIRETO%20%28ADACEDIRT03%29%20-%20Tipo%203.pdf",
    done: true,
    error: "",
  },
  {
    id: "43defe52ad256b689b94",
    title: "ACESSO DIRETO (ADACEDIRT04) Tipo 4",
    name: "ACESSO DIRETO (ADACEDIRT04) - Tipo 4.pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/acesso-direto/ACESSO%20DIRETO%20%28ADACEDIRT04%29%20-%20Tipo%204.pdf",
    done: true,
    error: "",
  },
  {
    id: "b49ed66b8a6395b703a5",
    title: "ANO ADICIONAL CARDIOLOGIA CARDIOONCOLOGIA",
    name: "ANO ADICIONAL - CARDIOLOGIA CARDIOONCOLOGIA.pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/ano-adicional/ANO%20ADICIONAL%20-%20CARDIOLOGIA%20CARDIOONCOLOGIA.pdf",
    done: true,
    error: "",
  },
  {
    id: "ffcc93c8f79167e79664",
    title: "ANO ADICIONAL CARDIOLOGIA R3",
    name: "ANO ADICIONAL - CARDIOLOGIA R3.pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/ano-adicional/ANO%20ADICIONAL%20-%20CARDIOLOGIA%20R3.pdf",
    done: true,
    error: "",
  },
  {
    id: "8fddd692c95aac72fb37",
    title: "ANO ADICIONAL CIRURGIA PLASTICA",
    name: "ANO ADICIONAL - CIRURGIA PLASTICA.pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/ano-adicional/ANO%20ADICIONAL%20-%20CIRURGIA%20PLASTICA.pdf",
    done: true,
    error: "",
  },
  {
    id: "f0f3dff34186d0b04c5e",
    title: "ANO ADICIONAL CIRURGIA TORACICA",
    name: "ANO ADICIONAL - CIRURGIA TORACICA.pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/ano-adicional/ANO%20ADICIONAL%20-%20CIRURGIA%20TORACICA.pdf",
    done: true,
    error: "",
  },
  {
    id: "d8294a22a5237d31bd09",
    title: "ANO ADICIONAL CLINICA MEDICA",
    name: "ANO ADICIONAL - CLINICA MEDICA.pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/ano-adicional/ANO%20ADICIONAL%20-%20CLINICA%20MEDICA.pdf",
    done: true,
    error: "",
  },
  {
    id: "0a37cc9e4c06203a8ff0",
    title: "ANO ADICIONAL GINECOLOGIA E OBSTETRICIA R4 (AAGINOBST01)",
    name: "ANO ADICIONAL - GINECOLOGIA E OBSTETRICIA R4 (AAGINOBST01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/ano-adicional/ANO%20ADICIONAL%20-%20GINECOLOGIA%20E%20OBSTETRICIA%20R4%20%28AAGINOBST01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "9e5a7cb127b3ecbc3928",
    title: "ANO ADICIONAL HOMEOPATIA R3 (AAHOMEOPT01)",
    name: "ANO ADICIONAL - HOMEOPATIA R3 (AAHOMEOPT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/ano-adicional/ANO%20ADICIONAL%20-%20HOMEOPATIA%20R3%20%28AAHOMEOPT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "8d18ce5d9e977cfe24f2",
    title:
      "ANO ADICIONAL MEDICINA DE FAMILIA E COMUNIDADE SAUDE MENTAL (AAMFCSMET01)",
    name: "ANO ADICIONAL - MEDICINA DE FAMILIA E COMUNIDADE - SAUDE MENTAL (AAMFCSMET01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/ano-adicional/ANO%20ADICIONAL%20-%20MEDICINA%20DE%20FAMILIA%20E%20COMUNIDADE%20-%20SAUDE%20MENTAL%20%28AAMFCSMET01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "d3a4a6bb18032c0bc42d",
    title: "ANO ADICIONAL MEDICINA DE FAMILIA E COMUNIDADE R3 (AAMEFACOT01)",
    name: "ANO ADICIONAL - MEDICINA DE FAMILIA E COMUNIDADE R3 (AAMEFACOT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/ano-adicional/ANO%20ADICIONAL%20-%20MEDICINA%20DE%20FAMILIA%20E%20COMUNIDADE%20R3%20%28AAMEFACOT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "691a5081c066bb1d865b",
    title: "ANO ADICIONAL NEUROLOGIA (AANEUROLT01)",
    name: "ANO ADICIONAL - NEUROLOGIA (AANEUROLT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/ano-adicional/ANO%20ADICIONAL%20-%20NEUROLOGIA%20%28AANEUROLT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "d6233cdf30c69d3ba5b2",
    title: "ANO ADICIONAL ORTOPEDIA E TRAUMATOLOGIA R4 (AAORTTRAT01)",
    name: "ANO ADICIONAL - ORTOPEDIA E TRAUMATOLOGIA R4 (AAORTTRAT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/ano-adicional/ANO%20ADICIONAL%20-%20ORTOPEDIA%20E%20TRAUMATOLOGIA%20R4%20%28AAORTTRAT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "5c4f8e6aaaad607c247d",
    title: "ANO ADICIONAL PATOLOGIA R4 (AAPatoloT01)",
    name: "ANO ADICIONAL - PATOLOGIA R4 (AAPatoloT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/ano-adicional/ANO%20ADICIONAL%20-%20PATOLOGIA%20R4%20%28AAPatoloT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "7860b20f6cbbc1c0c831",
    title: "ANO ADICIONAL RADIOLOGIA E DIAGNOSTICO POR IMAGEM R4 (AARADIIMT01)",
    name: "ANO ADICIONAL - RADIOLOGIA E DIAGNOSTICO POR IMAGEM R4 (AARADIIMT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/ano-adicional/ANO%20ADICIONAL%20-%20RADIOLOGIA%20E%20DIAGNOSTICO%20POR%20IMAGEM%20R4%20%28AARADIIMT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "1a904ba1c749cfd094f2",
    title: "ANO ADICIONAL TRANSPLANTE DE CORNEA (AATRACORT01)",
    name: "ANO ADICIONAL - TRANSPLANTE DE CORNEA (AATRACORT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/ano-adicional/ANO%20ADICIONAL%20-%20TRANSPLANTE%20DE%20CORNEA%20%28AATRACORT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "bb4aa7dd9bfc735d32d0",
    title: "ANO ADICIONAL TRANSPLANTE DE RIM NEFROLOGIA R3 (AATRRINET01)",
    name: "ANO ADICIONAL - TRANSPLANTE DE RIM - NEFROLOGIA R3 (AATRRINET01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/ano-adicional/ANO%20ADICIONAL%20-%20TRANSPLANTE%20DE%20RIM%20-%20NEFROLOGIA%20R3%20%28AATRRINET01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "365db989529b8f3b62e0",
    title: "AREA DE ATUACAO ADMINISTRACAO EM SAUDE (ATADMSAUT01)",
    name: "AREA DE ATUACAO - ADMINISTRACAO EM SAUDE (ATADMSAUT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20ADMINISTRACAO%20EM%20SAUDE%20%28ATADMSAUT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "7c62ca8f7ec095559392",
    title: "AREA DE ATUACAO ALERGIA E IMUNOLOGIA PEDIATRICA (ATALIMPET01)",
    name: "AREA DE ATUACAO - ALERGIA E IMUNOLOGIA PEDIATRICA (ATALIMPET01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20ALERGIA%20E%20IMUNOLOGIA%20PEDIATRICA%20%28ATALIMPET01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "7b182fa16945ebbdfb5d",
    title:
      "AREA DE ATUACAO ANGIORRADIOLOGIA E CIRURGIA ENDOVASCULAR (ATAnCiEnT01)",
    name: "AREA DE ATUACAO - ANGIORRADIOLOGIA E CIRURGIA ENDOVASCULAR (ATAnCiEnT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20ANGIORRADIOLOGIA%20E%20CIRURGIA%20ENDOVASCULAR%20%28ATAnCiEnT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "cf31d218852a5bebd2c1",
    title: "AREA DE ATUACAO ATENDIMENTO AO QUEIMADO (ATAteQueT01)",
    name: "AREA DE ATUACAO - ATENDIMENTO AO QUEIMADO (ATAteQueT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20ATENDIMENTO%20AO%20QUEIMADO%20%28ATAteQueT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "5d58b59678340acf3c7c",
    title: "AREA DE ATUACAO CARDIOLOGIA PEDIATRICA (ATCARPEDT01)",
    name: "AREA DE ATUACAO - CARDIOLOGIA PEDIATRICA (ATCARPEDT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20CARDIOLOGIA%20PEDIATRICA%20%28ATCARPEDT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "7c34598e1d1aa4fd2b5f",
    title: "AREA DE ATUACAO CIRURGIA BARIATRICA (ATCIRBART01)",
    name: "AREA DE ATUACAO - CIRURGIA BARIATRICA (ATCIRBART01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20CIRURGIA%20BARIATRICA%20%28ATCIRBART01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "911a6fe70567f238a1d1",
    title: "AREA DE ATUACAO CIRURGIA CRANIO MAXILO FACIAL (ATCIRCMFT01)",
    name: "AREA DE ATUACAO - CIRURGIA CRANIO-MAXILO-FACIAL (ATCIRCMFT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20CIRURGIA%20CRANIO-MAXILO-FACIAL%20%28ATCIRCMFT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "5da5f29d3a7fd20198a0",
    title: "AREA DE ATUACAO CIRURGIA DO TRAUMA (ATCirTraT01)",
    name: "AREA DE ATUACAO - CIRURGIA DO TRAUMA (ATCirTraT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20CIRURGIA%20DO%20TRAUMA%20%28ATCirTraT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "d50772b2dc307a8bb250",
    title: "AREA DE ATUACAO CITOPATOLOGIA (ATCitopaT01)",
    name: "AREA DE ATUACAO - CITOPATOLOGIA (ATCitopaT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20CITOPATOLOGIA%20%28ATCitopaT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "62ce0a36dc3a49f56de8",
    title: "AREA DE ATUACAO DOR (ATDORT01)",
    name: "AREA DE ATUACAO - DOR (ATDORT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20DOR%20%28ATDORT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "a83244a5c0bd5cb1e38a",
    title: "AREA DE ATUACAO ECOCARDIOGRAFIA (ATEcocarT01)",
    name: "AREA DE ATUACAO - ECOCARDIOGRAFIA (ATEcocarT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20ECOCARDIOGRAFIA%20%28ATEcocarT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "e7bdb1a1086e0c805108",
    title: "AREA DE ATUACAO ECOGRAFIA VASCULAR COM DOPPLER (ATECVADOT01)",
    name: "AREA DE ATUACAO - ECOGRAFIA VASCULAR COM DOPPLER (ATECVADOT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20ECOGRAFIA%20VASCULAR%20COM%20DOPPLER%20%28ATECVADOT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "b9ee83284d5d2a2f0cae",
    title: "AREA DE ATUACAO ELETROFISIOLOGIA CLINICA INVASIVA (ATELCLINT01)",
    name: "AREA DE ATUACAO - ELETROFISIOLOGIA CLINICA INVASIVA (ATELCLINT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20ELETROFISIOLOGIA%20CLINICA%20INVASIVA%20%28ATELCLINT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "839cb5d88d058e5b4c08",
    title: "AREA DE ATUACAO EMERGENCIA PEDIATRICA (ATEMEPEDT01)",
    name: "AREA DE ATUACAO - EMERGENCIA PEDIATRICA (ATEMEPEDT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20EMERGENCIA%20PEDIATRICA%20%28ATEMEPEDT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "2774f0d4be0184ed39ff",
    title: "AREA DE ATUACAO ENDOCRINOLOGIA PEDIATRICA (ATENDPEDT01)",
    name: "AREA DE ATUACAO - ENDOCRINOLOGIA PEDIATRICA (ATENDPEDT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20ENDOCRINOLOGIA%20PEDIATRICA%20%28ATENDPEDT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "774b609487efc0f32755",
    title: "AREA DE ATUACAO ENDOSCOPIA DIGESTIVA (ATENDDIGT01)",
    name: "AREA DE ATUACAO - ENDOSCOPIA DIGESTIVA (ATENDDIGT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20ENDOSCOPIA%20DIGESTIVA%20%28ATENDDIGT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "ce33fb27f8c92e608f32",
    title: "AREA DE ATUACAO ENDOSCOPIA GINECOLOGICA (ATENDGINT01)",
    name: "AREA DE ATUACAO - ENDOSCOPIA GINECOLOGICA (ATENDGINT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20ENDOSCOPIA%20GINECOLOGICA%20%28ATENDGINT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "47a207a62e24656d0f69",
    title: "AREA DE ATUACAO ENDOSCOPIA RESPIRATORIA (ATENDREST01)",
    name: "AREA DE ATUACAO - ENDOSCOPIA RESPIRATORIA (ATENDREST01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20ENDOSCOPIA%20RESPIRATORIA%20%28ATENDREST01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "c19c585130c7de72522d",
    title: "AREA DE ATUACAO ERGOMETRIA (ATErgomeT01)",
    name: "AREA DE ATUACAO - ERGOMETRIA (ATErgomeT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20ERGOMETRIA%20%28ATErgomeT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "4c5631589baaca0e250c",
    title: "AREA DE ATUACAO FONIATRIA (ATFoniatT01)",
    name: "AREA DE ATUACAO - FONIATRIA (ATFoniatT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20FONIATRIA%20%28ATFoniatT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "ac2f354ddd379269e781",
    title: "AREA DE ATUACAO GASTROENTEROLOGIA PEDIATRICA (ATGASPEDT01)",
    name: "AREA DE ATUACAO - GASTROENTEROLOGIA PEDIATRICA (ATGASPEDT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20GASTROENTEROLOGIA%20PEDIATRICA%20%28ATGASPEDT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "ce3c3918a5d7f138cab3",
    title: "AREA DE ATUACAO HANSENOLOGIA (ATHansenT01)",
    name: "AREA DE ATUACAO - HANSENOLOGIA (ATHansenT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20HANSENOLOGIA%20%28ATHansenT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "fd151a4118d507142bed",
    title: "AREA DE ATUACAO HEMATOLOGIA E HEMOTERAPIA PEDIATRICA (ATHeHePeT01)",
    name: "AREA DE ATUACAO - HEMATOLOGIA E HEMOTERAPIA PEDIATRICA (ATHeHePeT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20HEMATOLOGIA%20E%20HEMOTERAPIA%20PEDIATRICA%20%28ATHeHePeT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "8055ea1713bed8876b2b",
    title:
      "AREA DE ATUACAO HEMODINAMICA E CARDIOLOGIA INTERVENCIONISTA (ATHECAINT01)",
    name: "AREA DE ATUACAO - HEMODINAMICA E CARDIOLOGIA INTERVENCIONISTA (ATHECAINT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20HEMODINAMICA%20E%20CARDIOLOGIA%20INTERVENCIONISTA%20%28ATHECAINT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "7bebd04fd0021ba839f4",
    title: "AREA DE ATUACAO HEPATOLOGIA (ATHepatoT01)",
    name: "AREA DE ATUACAO - HEPATOLOGIA (ATHepatoT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20HEPATOLOGIA%20%28ATHepatoT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "b05e75c3e56b356f0fcd",
    title: "AREA DE ATUACAO INFECTOLOGIA PEDIATRICA (ATINFPEDT01)",
    name: "AREA DE ATUACAO - INFECTOLOGIA PEDIATRICA (ATINFPEDT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20INFECTOLOGIA%20PEDIATRICA%20%28ATINFPEDT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "5c088002843ca641c7a4",
    title: "AREA DE ATUACAO MEDICINA DO ADOLESCENTE (ATMEDADOT01)",
    name: "AREA DE ATUACAO - MEDICINA DO ADOLESCENTE (ATMEDADOT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20MEDICINA%20DO%20ADOLESCENTE%20%28ATMEDADOT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "a5f1359143153632063e",
    title: "AREA DE ATUACAO MEDICINA DO SONO (ATMedSonT01)",
    name: "AREA DE ATUACAO - MEDICINA DO SONO (ATMedSonT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20MEDICINA%20DO%20SONO%20%28ATMedSonT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "1309ab7176d98aa4336d",
    title: "AREA DE ATUACAO MEDICINA FETAL (ATMedFetT01)",
    name: "AREA DE ATUACAO - MEDICINA FETAL (ATMedFetT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20MEDICINA%20FETAL%20%28ATMedFetT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "45ca896d5f632a0be25a",
    title: "AREA DE ATUACAO MEDICINA INTENSIVA PEDIATRICA (ATMEINPET01)",
    name: "AREA DE ATUACAO - MEDICINA INTENSIVA PEDIATRICA (ATMEINPET01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20MEDICINA%20INTENSIVA%20PEDIATRICA%20%28ATMEINPET01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "9728de9ef72478968bbc",
    title: "AREA DE ATUACAO MEDICINA PALIATIVA (ATMedPalT01)",
    name: "AREA DE ATUACAO - MEDICINA PALIATIVA (ATMedPalT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20MEDICINA%20PALIATIVA%20%28ATMedPalT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "8b933f01d6434841e899",
    title: "AREA DE ATUACAO NEFROLOGIA PEDIATRICA (ATNEFPEDT01)",
    name: "AREA DE ATUACAO - NEFROLOGIA PEDIATRICA (ATNEFPEDT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20NEFROLOGIA%20PEDIATRICA%20%28ATNEFPEDT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "935255b142110154d3d5",
    title: "AREA DE ATUACAO NEONATOLOGIA (ATNeonatT01)",
    name: "AREA DE ATUACAO - NEONATOLOGIA (ATNeonatT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20NEONATOLOGIA%20%28ATNeonatT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "042ee1647cfb81d00b89",
    title: "AREA DE ATUACAO NEUROFISIOLOGIA CLINICA (ATNEUCLIT01)",
    name: "AREA DE ATUACAO - NEUROFISIOLOGIA CLINICA (ATNEUCLIT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20NEUROFISIOLOGIA%20CLINICA%20%28ATNEUCLIT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "782b40c5292120ad50eb",
    title: "AREA DE ATUACAO NEUROLOGIA PEDIATRICA (ATNEUPEDT01)",
    name: "AREA DE ATUACAO - NEUROLOGIA PEDIATRICA (ATNEUPEDT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20NEUROLOGIA%20PEDIATRICA%20%28ATNEUPEDT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "943ef21bfe657ca2e4f4",
    title: "AREA DE ATUACAO NUTRICAO PARENTERAL E ENTERAL (ATNUPAENT01)",
    name: "AREA DE ATUACAO - NUTRICAO PARENTERAL E ENTERAL (ATNUPAENT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20NUTRICAO%20PARENTERAL%20E%20ENTERAL%20%28ATNUPAENT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "9417b46c88768778a189",
    title: "AREA DE ATUACAO ONCOLOGIA PEDIATRICA (ATONCPEDT01)",
    name: "AREA DE ATUACAO - ONCOLOGIA PEDIATRICA (ATONCPEDT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20ONCOLOGIA%20PEDIATRICA%20%28ATONCPEDT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "cbdb58fc903521c80fdc",
    title: "AREA DE ATUACAO PNEUMOLOGIA PEDIATRICA (ATPNEPEDT01)",
    name: "AREA DE ATUACAO - PNEUMOLOGIA PEDIATRICA (ATPNEPEDT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20PNEUMOLOGIA%20PEDIATRICA%20%28ATPNEPEDT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "f255eda155f78d4ee996",
    title: "AREA DE ATUACAO PSICOGERIATRIA (ATPsicogT01)",
    name: "AREA DE ATUACAO - PSICOGERIATRIA (ATPsicogT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20PSICOGERIATRIA%20%28ATPsicogT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "4ca750be2b436dc0c4b5",
    title: "AREA DE ATUACAO PSICOTERAPIA (ATPsicotT01)",
    name: "AREA DE ATUACAO - PSICOTERAPIA (ATPsicotT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20PSICOTERAPIA%20%28ATPsicotT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "e70f38f6864480104f55",
    title:
      "AREA DE ATUACAO PSIQUIATRIA DA INFANCIA E ADOLESCENCIA (ATPsInAdT01)",
    name: "AREA DE ATUACAO - PSIQUIATRIA DA INFANCIA E ADOLESCENCIA (ATPsInAdT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20PSIQUIATRIA%20DA%20INFANCIA%20E%20ADOLESCENCIA%20%28ATPsInAdT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "39eed4108b4aebb043e3",
    title: "AREA DE ATUACAO PSIQUIATRIA FORENSE (ATPsiForT01)",
    name: "AREA DE ATUACAO - PSIQUIATRIA FORENSE (ATPsiForT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20PSIQUIATRIA%20FORENSE%20%28ATPsiForT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "40a02dbe05ff71c5eb53",
    title: "AREA DE ATUACAO REPRODUCAO ASSISTIDA (ATREPASST01)",
    name: "AREA DE ATUACAO - REPRODUCAO ASSISTIDA (ATREPASST01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20REPRODUCAO%20ASSISTIDA%20%28ATREPASST01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "4dc20fce0ae2a4bda44b",
    title: "AREA DE ATUACAO TRANSPLANTE DE MEDULA OSSEA (ATTRMEOST01)",
    name: "AREA DE ATUACAO - TRANSPLANTE DE MEDULA OSSEA (ATTRMEOST01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20TRANSPLANTE%20DE%20MEDULA%20OSSEA%20%28ATTRMEOST01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "a543de328c7df08d6a12",
    title:
      "AREA DE ATUACAO ULTRASSONOGRAFIA EM GINECOLOGIA E OBSTETRICIA (ATUlGiObT01)",
    name: "AREA DE ATUACAO - ULTRASSONOGRAFIA EM GINECOLOGIA E OBSTETRICIA (ATUlGiObT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/area-de-atuacao/AREA%20DE%20ATUACAO%20-%20ULTRASSONOGRAFIA%20EM%20GINECOLOGIA%20E%20OBSTETRICIA%20%28ATUlGiObT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "6b6c1802e26b882ed192",
    title: "Gabarito Definitivo",
    name: "Gabarito Definitivo.pdf",
    edition: "ENARE_2024-2025",
    type: "Gabarito",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/ENARE%202024%20Gabarito%20Definitivo%20-%20Medica.pdf",
    done: true,
    error: "",
  },
  {
    id: "5dc23905079473f762f2",
    title: "PRE REQUISITO ALERGIA E IMUNOLOGIA (PRALEIMUT01)",
    name: "PRE-REQUISITO - ALERGIA E IMUNOLOGIA (PRALEIMUT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/pre-requisito/PRE-REQUISITO%20-%20ALERGIA%20E%20IMUNOLOGIA%20%28PRALEIMUT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "b77af9c70be90bf71f0e",
    title: "PRE REQUISITO CARDIOLOGIA (PRCardioT01)",
    name: "PRE-REQUISITO - CARDIOLOGIA (PRCardioT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/pre-requisito/PRE-REQUISITO%20-%20CARDIOLOGIA%20%28PRCardioT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "a5e834665833f74f1f9b",
    title: "PRE REQUISITO CIRURGIA DA MAO (PRCirMaoT01)",
    name: "PRE-REQUISITO - CIRURGIA DA MAO (PRCirMaoT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/pre-requisito/PRE-REQUISITO%20-%20CIRURGIA%20DA%20MAO%20%28PRCirMaoT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "870ab5412b46529a0655",
    title: "PRE REQUISITO CIRURGIA DE CABECA E PESCOCO (PRCICAPET01)",
    name: "PRE-REQUISITO - CIRURGIA DE CABECA E PESCOCO (PRCICAPET01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/pre-requisito/PRE-REQUISITO%20-%20CIRURGIA%20DE%20CABECA%20E%20PESCOCO%20%28PRCICAPET01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "c948f4d8b4098f3efcdb",
    title: "PRE REQUISITO CIRURGIA DO APARELHO DIGESTIVO (PRCIAPDIT01)",
    name: "PRE-REQUISITO - CIRURGIA DO APARELHO DIGESTIVO (PRCIAPDIT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/pre-requisito/PRE-REQUISITO%20-%20CIRURGIA%20DO%20APARELHO%20DIGESTIVO%20%28PRCIAPDIT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "7b574049b65c3384d6f1",
    title: "PRE REQUISITO CIRURGIA ONCOLOGICA (PRCirOncT01)",
    name: "PRE-REQUISITO - CIRURGIA ONCOLOGICA (PRCirOncT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/pre-requisito/PRE-REQUISITO%20-%20CIRURGIA%20ONCOLOGICA%20%28PRCirOncT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "6c831263de6f16983875",
    title: "PRE REQUISITO CIRURGIA PEDIATRICA (PRCirPedT01)",
    name: "PRE-REQUISITO - CIRURGIA PEDIATRICA (PRCirPedT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/pre-requisito/PRE-REQUISITO%20-%20CIRURGIA%20PEDIATRICA%20%28PRCirPedT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "f866f27f5b8227c0fb10",
    title: "PRE REQUISITO CIRURGIA PLASTICA (PRCirPlaT01)",
    name: "PRE-REQUISITO - CIRURGIA PLASTICA (PRCirPlaT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/pre-requisito/PRE-REQUISITO%20-%20CIRURGIA%20PLASTICA%20%28PRCirPlaT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "091147122c88b42d40e1",
    title: "PRE REQUISITO CIRURGIA TORACICA (PRCirTorT01)",
    name: "PRE-REQUISITO - CIRURGIA TORACICA (PRCirTorT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/pre-requisito/PRE-REQUISITO%20-%20CIRURGIA%20TORACICA%20%28PRCirTorT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "c6fe472c1f72b7554934",
    title: "PRE REQUISITO CIRURGIA VASCULAR (PRCirVasT01)",
    name: "PRE-REQUISITO - CIRURGIA VASCULAR (PRCirVasT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/pre-requisito/PRE-REQUISITO%20-%20CIRURGIA%20VASCULAR%20%28PRCirVasT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "888c8db54b376188c2d3",
    title: "PRE REQUISITO COLOPROCTOLOGIA (PRColoprT01)",
    name: "PRE-REQUISITO - COLOPROCTOLOGIA (PRColoprT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/pre-requisito/PRE-REQUISITO%20-%20COLOPROCTOLOGIA%20%28PRColoprT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "ff9e5b65f6f061311038",
    title: "PRE REQUISITO ENDOCRINOLOGIA E METABOLOGIA (PRENDMETT01)",
    name: "PRE-REQUISITO - ENDOCRINOLOGIA E METABOLOGIA (PRENDMETT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/pre-requisito/PRE-REQUISITO%20-%20ENDOCRINOLOGIA%20E%20METABOLOGIA%20%28PRENDMETT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "d7b22e40ec892e150ccb",
    title: "PRE REQUISITO ENDOSCOPIA (PREndoscT01)",
    name: "PRE-REQUISITO - ENDOSCOPIA (PREndoscT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/pre-requisito/PRE-REQUISITO%20-%20ENDOSCOPIA%20%28PREndoscT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "53a4d46ce6874c32c62e",
    title: "PRE REQUISITO GASTROENTEROLOGIA (PRGastroT01)",
    name: "PRE-REQUISITO - GASTROENTEROLOGIA (PRGastroT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/pre-requisito/PRE-REQUISITO%20-%20GASTROENTEROLOGIA%20%28PRGastroT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "bb6043cb466263921ead",
    title: "PRE REQUISITO GERIATRIA (PRGeriatT01)",
    name: "PRE-REQUISITO - GERIATRIA (PRGeriatT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/pre-requisito/PRE-REQUISITO%20-%20GERIATRIA%20%28PRGeriatT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "0fca2ea7d2f41f4f6546",
    title: "PRE REQUISITO HEMATOLOGIA E HEMOTERAPIA (PRHEMHEMT01)",
    name: "PRE-REQUISITO - HEMATOLOGIA E HEMOTERAPIA (PRHEMHEMT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/pre-requisito/PRE-REQUISITO%20-%20HEMATOLOGIA%20E%20HEMOTERAPIA%20%28PRHEMHEMT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "b78c769e09a3ff90a02e",
    title: "PRE REQUISITO MASTOLOGIA (PRMastolT01)",
    name: "PRE-REQUISITO - MASTOLOGIA (PRMastolT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/pre-requisito/PRE-REQUISITO%20-%20MASTOLOGIA%20%28PRMastolT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "344d548cdf659ed4432c",
    title: "PRE REQUISITO NEFROLOGIA (PRNefrolT01)",
    name: "PRE-REQUISITO - NEFROLOGIA (PRNefrolT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/pre-requisito/PRE-REQUISITO%20-%20NEFROLOGIA%20%28PRNefrolT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "999ac2885b247a7d809c",
    title: "PRE REQUISITO ONCOLOGIA CLINICA (PROncCliT01)",
    name: "PRE-REQUISITO - ONCOLOGIA CLINICA (PROncCliT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/pre-requisito/PRE-REQUISITO%20-%20ONCOLOGIA%20CLINICA%20%28PROncCliT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "781db2f9df30e368cf2a",
    title: "PRE REQUISITO PNEUMOLOGIA (PRPneumoT01)",
    name: "PRE-REQUISITO - PNEUMOLOGIA (PRPneumoT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/pre-requisito/PRE-REQUISITO%20-%20PNEUMOLOGIA%20%28PRPneumoT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "b00e35050305f04a6c92",
    title: "PRE REQUISITO REUMATOLOGIA (PRReumatT01)",
    name: "PRE-REQUISITO - REUMATOLOGIA (PRReumatT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/pre-requisito/PRE-REQUISITO%20-%20REUMATOLOGIA%20%28PRReumatT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "6598a67d8f8a02f3c2ba",
    title: "PRE REQUISITO UROLOGIA (PRUrologT01)",
    name: "PRE-REQUISITO - UROLOGIA (PRUrologT01).pdf",
    edition: "ENARE_2024-2025",
    type: "Prova",
    url: "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos/medica/pre-requisito/PRE-REQUISITO%20-%20UROLOGIA%20%28PRUrologT01%29.pdf",
    done: true,
    error: "",
  },
  {
    id: "6a719f28892d52d0a2da",
    title: "Ano Adicional Cardiologia Cardio Oncologia Tipo 1",
    name: "Ano Adicional - Cardiologia Cardio-Oncologia - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881688020ebd0014274e9.pdf?v=e0ca34cf",
    done: true,
    error: "",
  },
  {
    id: "be68f54d80b9fd0b600e",
    title: "Ano Adicional Cardiologia R3 Tipo 1",
    name: "Ano Adicional - Cardiologia R3 - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881b6b261dfea7a9a9dde.pdf?v=a452428a",
    done: true,
    error: "",
  },
  {
    id: "83ee39a180e2c795503e",
    title: "Ano Adicional Cirurgia Oncológica R4 Tipo 1",
    name: "Ano Adicional - Cirurgia Oncológica R4 - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/3dba57ca8c6881ab9b75e4aea42deac9.pdf?v=d0263ee6",
    done: true,
    error: "",
  },
  {
    id: "9ad5c0f3c076d5cd2658",
    title: "Ano Adicional Cirurgia Plástica Tipo 1",
    name: "Ano Adicional - Cirurgia Plástica - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/3dba57ca8c68819199fec9e64927c115.pdf?v=82073902",
    done: true,
    error: "",
  },
  {
    id: "91aad6e82e478bd87311",
    title: "Ano Adicional Cirurgia Torácica Tipo 1",
    name: "Ano Adicional - Cirurgia Torácica - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/3dba57ca8c688115b86cdf2884afdaff.pdf?v=7eddf52e",
    done: true,
    error: "",
  },
  {
    id: "07de6420ccc0637914e4",
    title: "Ano Adicional Cirurgia de Cabeça e Pescoço R3 Tipo 1",
    name: "Ano Adicional - Cirurgia de Cabeça e Pescoço R3 - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c68818c8b86c47e22c1d08a.pdf?v=7e39be86",
    done: true,
    error: "",
  },
  {
    id: "5a0347802e28d5cabe84",
    title:
      "Ano Adicional Cirurgia do Aparelho Digestivo em Transplante de Fígado R4 Tipo 1",
    name: "Ano Adicional - Cirurgia do Aparelho Digestivo em Transplante de Fígado R4 - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c68813f98face2f281f2765.pdf?v=d0894983",
    done: true,
    error: "",
  },
  {
    id: "5defb105a9a63b3045b8",
    title: "Ano Adicional Clínica Médica Tipo 1",
    name: "Ano Adicional - Clínica Médica - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c688108ac7afedc6e4bec9f.pdf?v=d55ac99f",
    done: true,
    error: "",
  },
  {
    id: "c1ac72182b6ce63991d7",
    title: "Ano Adicional Ginecologia e Obstetrícia R4 Tipo 1",
    name: "Ano Adicional - Ginecologia e Obstetrícia R4 - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c68816d81c4e9cdc74d72aa.pdf?v=8f6b22a3",
    done: true,
    error: "",
  },
  {
    id: "b7d7665e28a1047df51c",
    title:
      "Ano Adicional Medicina da Família e Comunidade (Saúde Indígena) Tipo 1",
    name: "Ano Adicional - Medicina da Família e Comunidade (Saúde Indígena) - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/3dba57ca8c6881e8bd4cde5706ad8f88.pdf?v=d37da724",
    done: true,
    error: "",
  },
  {
    id: "9dd2ac0587f6d9067071",
    title:
      "Ano Adicional Medicina de Família e Comunidade (Saúde Mental) Tipo 1",
    name: "Ano Adicional - Medicina de Família e Comunidade (Saúde Mental) - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881f39d91ec7b59e43a92.pdf?v=2282331e",
    done: true,
    error: "",
  },
  {
    id: "31a5909a051b32487c23",
    title: "Ano Adicional Medicina de Família e Comunidade R3 Tipo 1",
    name: "Ano Adicional - Medicina de Família e Comunidade R3 - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c688170a2e7f13e13bf80ca.pdf?v=426b9eb1",
    done: true,
    error: "",
  },
  {
    id: "cc657418ca25b0c9c794",
    title: "Ano Adicional Neurologia Tipo 1",
    name: "Ano Adicional - Neurologia - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c68816b84b9f945951e0f13.pdf?v=ac991d20",
    done: true,
    error: "",
  },
  {
    id: "5720a1989b69bae24f14",
    title: "Ano Adicional Oftalmologia R4 Tipo 1",
    name: "Ano Adicional - Oftalmologia R4 - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/3dba57ca8c6881018a08de93f5471506.pdf?v=4ad36ac5",
    done: true,
    error: "",
  },
  {
    id: "b841cb0951194124c4ea",
    title: "Ano Adicional Ortopedia e Traumatologia R4 Tipo 1",
    name: "Ano Adicional - Ortopedia e Traumatologia R4 - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881eda5eee4cca8d5a756.pdf?v=c0be5b74",
    done: true,
    error: "",
  },
  {
    id: "cd5e24941d2fb3de1cc7",
    title: "Ano Adicional Otorrinolaringologia R4 Tipo 1",
    name: "Ano Adicional - Otorrinolaringologia R4 - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881289076e0fa8e21c08c.pdf?v=b90226f3",
    done: true,
    error: "",
  },
  {
    id: "615bd5a78c68a550cfe4",
    title: "Ano Adicional Patologia R4 Tipo 1",
    name: "Ano Adicional - Patologia R4 - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881b88060e9382bd7f549.pdf?v=431f96de",
    done: true,
    error: "",
  },
  {
    id: "4ba4866618ab7dfd32f9",
    title: "Ano Adicional Radiologia e Diagnóstico por Imagem R4 Tipo 1",
    name: "Ano Adicional - Radiologia e Diagnóstico por Imagem R4 - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c688185b997d802266feb50.pdf?v=6d317ea7",
    done: true,
    error: "",
  },
  {
    id: "c519a4b38a72c41cd471",
    title: "Ano Adicional Transplante (Pediatria R3) Tipo 1",
    name: "Ano Adicional - Transplante (Pediatria R3) - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881ffbf24c91410fd692e.pdf?v=d49fe9ed",
    done: true,
    error: "",
  },
  {
    id: "326e0311a07b6c5c6115",
    title: "Ano Adicional Transplante de Córnea Tipo 1",
    name: "Ano Adicional - Transplante de Córnea - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881db987af8d0d9785a8d.pdf?v=0762e32d",
    done: true,
    error: "",
  },
  {
    id: "389a2d80db7d88ae361a",
    title: "Ano Adicional Transplante de Rim (Nefrologia R3) Tipo 1",
    name: "Ano Adicional - Transplante de Rim (Nefrologia R3) - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881af87e6e73bd2e8b52d.pdf?v=0ee0f7fd",
    done: true,
    error: "",
  },
  {
    id: "5ce8b935a1c367328f83",
    title: "Ano Adicional Transplante de Rim (Urologia) Tipo 1",
    name: "Ano Adicional - Transplante de Rim (Urologia) - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/3dba57ca8c6881aeaf9dc2e0ee5b3c5a.pdf?v=eb5f8786",
    done: true,
    error: "",
  },
  {
    id: "bc347eaa86b06f4457a5",
    title: "Área de Atuação Administração em Saúde Tipo 1",
    name: "Área de Atuação - Administração em Saúde - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c68816188f1ff1de30ee6c1.pdf?v=3a3786c8",
    done: true,
    error: "",
  },
  {
    id: "bca58a0f4cec54652ab6",
    title: "Área de Atuação Alergia e Imunologia Pediátrica Tipo 1",
    name: "Área de Atuação - Alergia e Imunologia Pediátrica - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c68818bb5d4dcd9dedf0978.pdf?v=c662ea81",
    done: true,
    error: "",
  },
  {
    id: "dfb3aed1053d5e0449cf",
    title: "Área de Atuação Angiorradiologia e Cirurgia Endovascular Tipo 1",
    name: "Área de Atuação - Angiorradiologia e Cirurgia Endovascular - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881b28754fc97e5d67934.pdf?v=98d70b80",
    done: true,
    error: "",
  },
  {
    id: "020f52c5ea748b68893e",
    title: "Área de Atuação Atendimento ao Queimado Tipo 1",
    name: "Área de Atuação - Atendimento ao Queimado - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881c89082cf9072d798f7.pdf?v=d8bfffe3",
    done: true,
    error: "",
  },
  {
    id: "9b5aafca441ec947131e",
    title: "Área de Atuação Cardiologia Pediátrica Tipo 1",
    name: "Área de Atuação - Cardiologia Pediátrica - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881f6b611f72d29b0c478.pdf?v=d1867ab8",
    done: true,
    error: "",
  },
  {
    id: "d0505fc7105255b413fe",
    title: "Área de Atuação Cirurgia Bariátrica Tipo 1",
    name: "Área de Atuação - Cirurgia Bariátrica - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c68810a824bf441bfa075a3.pdf?v=6f57b4bc",
    done: true,
    error: "",
  },
  {
    id: "f464026f4e83ea32520b",
    title: "Área de Atuação Cirurgia Crânio Maxilo Facial Tipo 1",
    name: "Área de Atuação - Cirurgia Crânio-Maxilo-Facial - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881958950f3bac5882cce.pdf?v=24da7fb6",
    done: true,
    error: "",
  },
  {
    id: "a1b2c11250a9b73cc038",
    title: "Área de Atuação Cirurgia do Trauma Tipo 1",
    name: "Área de Atuação - Cirurgia do Trauma - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c688177bef5f5f85ee28053.pdf?v=3c97d263",
    done: true,
    error: "",
  },
  {
    id: "6a83f5981ce86e8bf014",
    title: "Área de Atuação Citopatologia Tipo 1",
    name: "Área de Atuação - Citopatologia - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c68812fa428f513914e7d0e.pdf?v=d2d31ba8",
    done: true,
    error: "",
  },
  {
    id: "f81c0515d159b3c9cc8b",
    title: "Área de Atuação Dor Tipo 1",
    name: "Área de Atuação - Dor - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c68811e8dcbc34cda8af787.pdf?v=602a0d21",
    done: true,
    error: "",
  },
  {
    id: "1ad7ce97359050e15dfe",
    title: "Área de Atuação Ecocardiografia Tipo 1",
    name: "Área de Atuação - Ecocardiografia - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c68812f902fe51d3fc5c8e6.pdf?v=2d4486b6",
    done: true,
    error: "",
  },
  {
    id: "6324efca6c85e3821e32",
    title: "Área de Atuação Ecografia Vascular Com Doppler Tipo 1",
    name: "Área de Atuação - Ecografia Vascular Com Doppler - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c688103bbe6d22de248a3b9.pdf?v=cc203a63",
    done: true,
    error: "",
  },
  {
    id: "5e52c1cdaf9526322651",
    title: "Área de Atuação Eletrofisiologia Clínica Invasiva Tipo 1",
    name: "Área de Atuação - Eletrofisiologia Clínica Invasiva - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881b8b2a4d040b316431e.pdf?v=c07af22a",
    done: true,
    error: "",
  },
  {
    id: "8261a52d4df3557d38d1",
    title: "Área de Atuação Emergência Pediátrica Tipo 1",
    name: "Área de Atuação - Emergência Pediátrica - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c688162abe4fd4f68b75b3e.pdf?v=8da86169",
    done: true,
    error: "",
  },
  {
    id: "3885cb8e88e16622e61d",
    title: "Área de Atuação Endocrinologia Pediátrica Tipo 1",
    name: "Área de Atuação - Endocrinologia Pediátrica - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c688131875af58fa110de42.pdf?v=469543eb",
    done: true,
    error: "",
  },
  {
    id: "354220f707a0d9008c97",
    title: "Área de Atuação Endoscopia Digestiva Tipo 1",
    name: "Área de Atuação - Endoscopia Digestiva - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881afb283ea65be19a275.pdf?v=fa4f1ef8",
    done: true,
    error: "",
  },
  {
    id: "cc155efd1f105289c92d",
    title: "Área de Atuação Endoscopia Ginecológica Tipo 1",
    name: "Área de Atuação - Endoscopia Ginecológica - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c688115abb0c98e28968099.pdf?v=3fc35240",
    done: true,
    error: "",
  },
  {
    id: "39d9c26f392205838ce9",
    title: "Área de Atuação Endoscopia Respiratória Tipo 1",
    name: "Área de Atuação - Endoscopia Respiratória - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881bb9fcdc1d65538ee77.pdf?v=a26d9156",
    done: true,
    error: "",
  },
  {
    id: "dcbcab29e7d7fb1f6b59",
    title: "Área de Atuação Ergometria Tipo 1",
    name: "Área de Atuação - Ergometria - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881fda08ff43b954bd5c5.pdf?v=0c168185",
    done: true,
    error: "",
  },
  {
    id: "b9a6b0acabc0f1ef2ad7",
    title: "Área de Atuação Foniatria Tipo 1",
    name: "Área de Atuação - Foniatria - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/3dba57ca8c6881b4855cde15f8d69b6f.pdf?v=c2b874fe",
    done: true,
    error: "",
  },
  {
    id: "91a5b4b8e154516f8a3c",
    title: "Área de Atuação Gastroenterologia Pediátrica Tipo 1",
    name: "Área de Atuação - Gastroenterologia Pediátrica - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881379b49ee562d6a00b8.pdf?v=fbcf5b07",
    done: true,
    error: "",
  },
  {
    id: "e1e2e78283142cfd7db8",
    title: "Área de Atuação Hansenologia Tipo 1",
    name: "Área de Atuação - Hansenologia - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c688137979bd3dd684d8663.pdf?v=7b4e499d",
    done: true,
    error: "",
  },
  {
    id: "720b4cf738a362e1d63e",
    title: "Área de Atuação Hematologia e Hemoterapia Pediátrica Tipo 1",
    name: "Área de Atuação - Hematologia e Hemoterapia Pediátrica - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881f4abe3ded927baa31a.pdf?v=39fa83f4",
    done: true,
    error: "",
  },
  {
    id: "83bcb9acfcfca88f9621",
    title: "Área de Atuação Hemodinâmica e Cardiologia Intervencionista Tipo 1",
    name: "Área de Atuação - Hemodinâmica e Cardiologia Intervencionista - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c688185983af761b413183b.pdf?v=a676060c",
    done: true,
    error: "",
  },
  {
    id: "55b1b370e5963f56fcfe",
    title: "Área de Atuação Hepatologia Tipo 1",
    name: "Área de Atuação - Hepatologia - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c68816da341caf90afcbb93.pdf?v=a28e5632",
    done: true,
    error: "",
  },
  {
    id: "050e248d2c50395aea13",
    title: "Área de Atuação Infectologia Hospitalar Tipo 1",
    name: "Área de Atuação - Infectologia Hospitalar - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881bcbfade183a37b176d.pdf?v=3b7b956d",
    done: true,
    error: "",
  },
  {
    id: "8ed01dbd36a3030be0a5",
    title: "Área de Atuação Infectologia Pediátrica Tipo 1",
    name: "Área de Atuação - Infectologia Pediátrica - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c688198beaec98f10844154.pdf?v=d0413398",
    done: true,
    error: "",
  },
  {
    id: "da48d75c6921ace66aee",
    title: "Área de Atuação Medicina Fetal Tipo 1",
    name: "Área de Atuação - Medicina Fetal - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c688179a2bfc53a7b663437.pdf?v=b48033b4",
    done: true,
    error: "",
  },
  {
    id: "bec096788fe32f8841a4",
    title: "Área de Atuação Medicina Intensiva Pediátrica Tipo 1",
    name: "Área de Atuação - Medicina Intensiva Pediátrica - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c68814fa4b2e5b3635e0196.pdf?v=8350cd31",
    done: true,
    error: "",
  },
  {
    id: "387bc68b163793970f39",
    title: "Área de Atuação Medicina Paliativa Tipo 1",
    name: "Área de Atuação - Medicina Paliativa - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881ad9f5cd8dda89c85c6.pdf?v=9fd1a0ef",
    done: true,
    error: "",
  },
  {
    id: "851e088c669a57ce9faa",
    title: "Área de Atuação Medicina do Adolescente Tipo 1",
    name: "Área de Atuação - Medicina do Adolescente - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881268bf6fe943e8fea1c.pdf?v=985dc8b7",
    done: true,
    error: "",
  },
  {
    id: "9e21c694310706c96eda",
    title: "Área de Atuação Medicina do Sono Tipo 1",
    name: "Área de Atuação - Medicina do Sono - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881e3adbcc7f30ae03e10.pdf?v=ce55cc94",
    done: true,
    error: "",
  },
  {
    id: "840240af66803c8436ae",
    title: "Área de Atuação Nefrologia Pediátrica Tipo 1",
    name: "Área de Atuação - Nefrologia Pediátrica - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c68817ebde2c5b117acdf61.pdf?v=6255fd4e",
    done: true,
    error: "",
  },
  {
    id: "0aee2554c6c378310604",
    title: "Área de Atuação Neonatologia Tipo 1",
    name: "Área de Atuação - Neonatologia - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c688114af34cc00c2f47421.pdf?v=eb8a276e",
    done: true,
    error: "",
  },
  {
    id: "a29c8c5a5439ed829628",
    title: "Área de Atuação Neurofisiologia Clínica Tipo 1",
    name: "Área de Atuação - Neurofisiologia Clínica - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c68818b9553ea12e379b515.pdf?v=524ceb3e",
    done: true,
    error: "",
  },
  {
    id: "1b66dda7a16c46ee3b82",
    title: "Área de Atuação Neurologia Pediátrica Tipo 1",
    name: "Área de Atuação - Neurologia Pediátrica - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881468ebde7b4fac99794.pdf?v=6db82b0f",
    done: true,
    error: "",
  },
  {
    id: "85c65b85b5fb4ce9e1dd",
    title: "Área de Atuação Neurorradiologia Tipo 1",
    name: "Área de Atuação - Neurorradiologia - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/3dba57ca8c6881839d98fe98550eec20.pdf?v=c1ab3009",
    done: true,
    error: "",
  },
  {
    id: "1e90cc750595560e3099",
    title: "Área de Atuação Nutrição Parenteral e Enteral Tipo 1",
    name: "Área de Atuação - Nutrição Parenteral e Enteral - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c688171a1bad2f85f96d327.pdf?v=f5ddca9d",
    done: true,
    error: "",
  },
  {
    id: "1529ed90b0c8633edabc",
    title: "Área de Atuação Nutrologia Pediátrica Tipo 1",
    name: "Área de Atuação - Nutrologia Pediátrica - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c68811dad27c8fa3c1f6dd3.pdf?v=ba49dfb2",
    done: true,
    error: "",
  },
  {
    id: "a1743368cd567a63e1bd",
    title: "Área de Atuação Oncologia Pediátrica Tipo 1",
    name: "Área de Atuação - Oncologia Pediátrica - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881f29ecaee4d32cb417a.pdf?v=75d91d5a",
    done: true,
    error: "",
  },
  {
    id: "0dafaffa4cf6ab046726",
    title: "Área de Atuação Pneumologia Pediátrica Tipo 1",
    name: "Área de Atuação - Pneumologia Pediátrica - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881978917cde811179947.pdf?v=c6d62eb9",
    done: true,
    error: "",
  },
  {
    id: "d6b98aac1b8058abd1a8",
    title: "Área de Atuação Psicogeriatria Tipo 1",
    name: "Área de Atuação - Psicogeriatria - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/3dca57ca8c6880f69383d77303f13c33.pdf?v=91b7de55",
    done: true,
    error: "",
  },
  {
    id: "985a9f02cd815fd7f7b4",
    title: "Área de Atuação Psicoterapia Tipo 1",
    name: "Área de Atuação - Psicoterapia - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/3dca57ca8c6880ad8537e6abf90ed15f.pdf?v=28085950",
    done: true,
    error: "",
  },
  {
    id: "e509179139ca406329d0",
    title: "Área de Atuação Psiquiatria Forense Tipo 1",
    name: "Área de Atuação - Psiquiatria Forense - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/3dca57ca8c6880d8adb4ed1f9c72f58a.pdf?v=dde2f338",
    done: true,
    error: "",
  },
  {
    id: "3eba124813e167293ebb",
    title: "Área de Atuação Psiquiatria da Infância e Adolescência Tipo 1",
    name: "Área de Atuação - Psiquiatria da Infância e Adolescência - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/3dca57ca8c6880308676f263231a4c2e.pdf?v=8b4b89f6",
    done: true,
    error: "",
  },
  {
    id: "49ec6fe8e701243e4e7d",
    title: "Área de Atuação Reprodução Assistida Tipo 1",
    name: "Área de Atuação - Reprodução Assistida - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881af9348f6ac83e0553a.pdf?v=e3e2e49f",
    done: true,
    error: "",
  },
  {
    id: "f1eac726f6597864cdf2",
    title: "Área de Atuação Reumatologia Pediátrica Tipo 1",
    name: "Área de Atuação - Reumatologia Pediátrica - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c688133b55fc07fb4bd308f.pdf?v=f0ecc323",
    done: true,
    error: "",
  },
  {
    id: "3cde8c558c86d82ccd95",
    title: "Área de Atuação Transplante de Medula Óssea Tipo 1",
    name: "Área de Atuação - Transplante de Medula Óssea - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881d49b18dddf1a873e62.pdf?v=7d17b179",
    done: true,
    error: "",
  },
  {
    id: "4b97c0713790bbacae43",
    title:
      "Área de Atuação Ultrassonografia em Ginecologia e Obstetrícia Tipo 1",
    name: "Área de Atuação - Ultrassonografia em Ginecologia e Obstetrícia - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881d1b590ddea2fd0ac85.pdf?v=695fcfad",
    done: true,
    error: "",
  },
  {
    id: "cbb8f543248c6a6f85b7",
    title: "Ano adicional Gabarito Definitivo",
    name: "ano-adicional - Gabarito Definitivo.pdf",
    edition: "ENARE_2026-2027",
    type: "Gabarito",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c688100900cd5993be626f5-definitivo.pdf?v=95d58733",
    done: true,
    error: "",
  },
  {
    id: "4700230de8469e1dc329",
    title: "Area de atuacao Gabarito Definitivo",
    name: "area-de-atuacao - Gabarito Definitivo.pdf",
    edition: "ENARE_2026-2027",
    type: "Gabarito",
    url: "https://enare2026.conhecimento.fgv.br/docs/fac2157cb666820ebcb701a966b193e0-definitivo.pdf?v=95d58733",
    done: true,
    error: "",
  },
  {
    id: "44ee3ec70a7750c4ea26",
    title: "Pre requisito Gabarito Definitivo",
    name: "pre-requisito - Gabarito Definitivo.pdf",
    edition: "ENARE_2026-2027",
    type: "Gabarito",
    url: "https://enare2026.conhecimento.fgv.br/docs/1f02157cb6668356a5cc01def8e98bbd-definitivo.pdf?v=95d58733",
    done: true,
    error: "",
  },
  {
    id: "7bc8ae099f54fcdb00cb",
    title: "Pré Requisito Alergia e Imunologia Tipo 1",
    name: "Pré-Requisito - Alergia e Imunologia - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c688145b6bfdde9043ef635.pdf?v=c96c7092",
    done: true,
    error: "",
  },
  {
    id: "7b3e1dea7884021c34dc",
    title: "Pré Requisito Cardiologia Tipo 1",
    name: "Pré-Requisito - Cardiologia - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881b09089ead6aba0016d.pdf?v=3c9fb69b",
    done: true,
    error: "",
  },
  {
    id: "2bd3423b958299a1fa82",
    title: "Pré Requisito Cardiologia Tipo 2",
    name: "Pré-Requisito - Cardiologia - Tipo 2.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/3dba57ca8c6881a59605efd7780bbaaf.pdf?v=d8fd0831",
    done: true,
    error: "",
  },
  {
    id: "b8c957aec57df2c41f7a",
    title: "Pré Requisito Cirurgia Oncológica Tipo 1",
    name: "Pré-Requisito - Cirurgia Oncológica - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c68814f9114d9cab27ac649.pdf?v=81eca755",
    done: true,
    error: "",
  },
  {
    id: "6779d52dec153afa2c1d",
    title: "Pré Requisito Cirurgia Pediátrica Tipo 1",
    name: "Pré-Requisito - Cirurgia Pediátrica - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c68812ea568c75ec674b5f8.pdf?v=42899d55",
    done: true,
    error: "",
  },
  {
    id: "368a5e2ec259c3a7cbb6",
    title: "Pré Requisito Cirurgia Plástica Tipo 1",
    name: "Pré-Requisito - Cirurgia Plástica - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881c7ad97e0cd20184bf3.pdf?v=255ef2e8",
    done: true,
    error: "",
  },
  {
    id: "c72d3aa78bcc565805a4",
    title: "Pré Requisito Cirurgia Plástica Tipo 2",
    name: "Pré-Requisito - Cirurgia Plástica - Tipo 2.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/3dba57ca8c68811795afee0a4549bccd.pdf?v=1a439a69",
    done: true,
    error: "",
  },
  {
    id: "920522452e9e69deadb3",
    title: "Pré Requisito Cirurgia Torácica Tipo 1",
    name: "Pré-Requisito - Cirurgia Torácica - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881518c4cc2effd41a718.pdf?v=ad69ac02",
    done: true,
    error: "",
  },
  {
    id: "dcd2f966661f84e2d2f7",
    title: "Pré Requisito Cirurgia Vascular Tipo 1",
    name: "Pré-Requisito - Cirurgia Vascular - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c68819f9770e848b91e0866.pdf?v=af2ada6d",
    done: true,
    error: "",
  },
  {
    id: "e1aa7c8a18a6b14d141d",
    title: "Pré Requisito Cirurgia da Mão Tipo 1",
    name: "Pré-Requisito - Cirurgia da Mão - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881e992e8f9aa0c9b1316.pdf?v=c14fdad8",
    done: true,
    error: "",
  },
  {
    id: "91ea0ed39b71a69133d5",
    title: "Pré Requisito Cirurgia de Cabeça e Pescoço Tipo 1",
    name: "Pré-Requisito - Cirurgia de Cabeça e Pescoço - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c68811db401e604229545d4.pdf?v=956b0f73",
    done: true,
    error: "",
  },
  {
    id: "54f4b23e4b33512b81b4",
    title: "Pré Requisito Cirurgia do Aparelho Digestivo Tipo 1",
    name: "Pré-Requisito - Cirurgia do Aparelho Digestivo - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c688180a1e0db8f77149dca.pdf?v=165d551c",
    done: true,
    error: "",
  },
  {
    id: "563e208ab28b228b7104",
    title: "Pré Requisito Coloproctologia Tipo 1",
    name: "Pré-Requisito - Coloproctologia - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881e79860d75da480326e.pdf?v=09a83d39",
    done: true,
    error: "",
  },
  {
    id: "15a4708ca8139857f62b",
    title: "Pré Requisito Endocrinologia e Metabologia Tipo 1",
    name: "Pré-Requisito - Endocrinologia e Metabologia - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c68819993b1f7d3925840aa.pdf?v=4129fe4b",
    done: true,
    error: "",
  },
  {
    id: "ddb204b203f5b6cb7e4a",
    title: "Pré Requisito Endocrinologia e Metabologia Tipo 2",
    name: "Pré-Requisito - Endocrinologia e Metabologia - Tipo 2.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/3dba57ca8c6881089766f1c0fc4400db.pdf?v=9ae20557",
    done: true,
    error: "",
  },
  {
    id: "0f4560fa7fba63854edc",
    title: "Pré Requisito Endoscopia Tipo 1",
    name: "Pré-Requisito - Endoscopia - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c68811d91f0ca047cb9384b.pdf?v=47c0f961",
    done: true,
    error: "",
  },
  {
    id: "e1a3c7111dad2d6fc8e8",
    title: "Pré Requisito Gastroenterologia Tipo 1",
    name: "Pré-Requisito - Gastroenterologia - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c68812fb4a1f7876b545112.pdf?v=c44c4e6c",
    done: true,
    error: "",
  },
  {
    id: "5ca3202a61fcc1fb02c6",
    title: "Pré Requisito Gastroenterologia Tipo 2",
    name: "Pré-Requisito - Gastroenterologia - Tipo 2.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/3dba57ca8c6881a081ffdfa68741c097.pdf?v=8aa9ea7d",
    done: true,
    error: "",
  },
  {
    id: "d494eccf1c7007783960",
    title: "Pré Requisito Geriatria Tipo 1",
    name: "Pré-Requisito - Geriatria - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881a59cc3f275cfca3bd9.pdf?v=da93d032",
    done: true,
    error: "",
  },
  {
    id: "997e5a47640ce3c8495a",
    title: "Pré Requisito Hematologia e Hemoterapia Tipo 1",
    name: "Pré-Requisito - Hematologia e Hemoterapia - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881b789bec8773c09b34d.pdf?v=4cd8cd2d",
    done: true,
    error: "",
  },
  {
    id: "b7eef61b881807635044",
    title: "Pré Requisito Mastologia Tipo 1",
    name: "Pré-Requisito - Mastologia - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c688150aea6ec29412a679b.pdf?v=360ccce0",
    done: true,
    error: "",
  },
  {
    id: "e91c256aa5970db30bdc",
    title: "Pré Requisito Nefrologia Tipo 1",
    name: "Pré-Requisito - Nefrologia - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881c58c55da57e7052273.pdf?v=fb1e2fa4",
    done: true,
    error: "",
  },
  {
    id: "24c11a1dadfd81960eaa",
    title: "Pré Requisito Nutrologia Tipo 1",
    name: "Pré-Requisito - Nutrologia - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c68810fb0a6ef444de483ab.pdf?v=8e538ec7",
    done: true,
    error: "",
  },
  {
    id: "f6074d3efff7b152d6fc",
    title: "Pré Requisito Oncologia Clínica Tipo 1",
    name: "Pré-Requisito - Oncologia Clínica - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881399958fb3845874376.pdf?v=975ca112",
    done: true,
    error: "",
  },
  {
    id: "5b705b64c0606747f326",
    title: "Pré Requisito Pneumologia Tipo 1",
    name: "Pré-Requisito - Pneumologia - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c68814b8b46e5aabf5f33b4.pdf?v=cd6b138b",
    done: true,
    error: "",
  },
  {
    id: "78dde575e8a6cee084e8",
    title: "Pré Requisito Reumatologia Tipo 1",
    name: "Pré-Requisito - Reumatologia - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c688175a9e3eb6b193afa4d.pdf?v=2c7d0ce1",
    done: true,
    error: "",
  },
  {
    id: "6077461ae225ac199b30",
    title: "Pré Requisito Urologia Tipo 1",
    name: "Pré-Requisito - Urologia - Tipo 1.pdf",
    edition: "ENARE_2026-2027",
    type: "Prova",
    url: "https://enare2026.conhecimento.fgv.br/docs/32fa57ca8c6881968f7fdea8018c4c46.pdf?v=4661fa68",
    done: true,
    error: "",
  },
  {
    id: "32465a041c8d954ef568",
    title: "Ano adicional cardiologia cardio oncologia tipo 1",
    name: "p1e001-ano-adicional-cardiologia-cardio-oncologia-p1e001-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/ano-ad/p1e001-ano-adicional-cardiologia-cardio-oncologia-p1e001-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "199740d022d4100160c4",
    title: "Ano adicional cardiologia r3 tipo 1",
    name: "p1e002-ano-adicional-cardiologia-r3-p1e002-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/ano-ad/p1e002-ano-adicional-cardiologia-r3-p1e002-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "7ca87c2e64283199c506",
    title: "Ano adicional cirurgia de cabeca e pescoco r3 tipo 1",
    name: "p1e003-ano-adicional-cirurgia-de-cabeca-e-pescoco-r3-p1e003-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/ano-ad/p1e003-ano-adicional-cirurgia-de-cabeca-e-pescoco-r3-p1e003-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "0c7fc36ea9bb13bb0f47",
    title:
      "Ano adicional cirurgia do aparelho digestivo em transplante de figado r4 tipo 1",
    name: "p1e004-ano-adicional-cirurgia-do-aparelho-digestivo-em-transplante-de-figado-r4-p1e004-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/ano-ad/p1e004-ano-adicional-cirurgia-do-aparelho-digestivo-em-transplante-de-figado-r4-p1e004-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "5ca392081dd398f9a6bc",
    title: "Ano adicional clinica medica tipo 1",
    name: "p1e008-ano-adicional-clinica-medica-p1e008-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/ano-ad/p1e008-ano-adicional-clinica-medica-p1e008-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "19afaeea1084db6abb1e",
    title:
      "Ano adicional gastroenterologia r3 com enfase em doencas do figado tipo 1",
    name: "p1e009-ano-adicional-gastroenterologia-r3-com-enfase-em-doencas-do-figado-p1e009-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/ano-ad/p1e009-ano-adicional-gastroenterologia-r3-com-enfase-em-doencas-do-figado-p1e009-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "d0b7241013b7fef4e10f",
    title: "Ano adicional ginecologia e obstetricia r4 tipo 1",
    name: "p1e010-ano-adicional-ginecologia-e-obstetricia-r4-p1e010-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/ano-ad/p1e010-ano-adicional-ginecologia-e-obstetricia-r4-p1e010-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "9bb911a9b3fb3d7765ed",
    title:
      "Ano adicional medicina de familia e comunidade saude mental tipo 1 apl18",
    name: "p1e013-ano-adicional-medicina-de-familia-e-comunidade-saude-mental-p1e013-tipo-1-apl18.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/ano-ad/p1e013-ano-adicional-medicina-de-familia-e-comunidade-saude-mental-p1e013-tipo-1-apl18.pdf",
    done: true,
    error: "",
  },
  {
    id: "92e33e48bc8eb14d32a0",
    title: "Ano adicional medicina de familia e comunidade r3 tipo 1",
    name: "p1e014-ano-adicional-medicina-de-familia-e-comunidade-r3-p1e014-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/ano-ad/p1e014-ano-adicional-medicina-de-familia-e-comunidade-r3-p1e014-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "338781d7c9c794a61465",
    title: "Ano adicional neurologia tipo 1",
    name: "p1e015-ano-adicional-neurologia-p1e015-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/ano-ad/p1e015-ano-adicional-neurologia-p1e015-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "b0be01747ea274b2d31d",
    title: "Ano adicional ortopedia e traumatologia r4 tipo 1",
    name: "p1e016-ano-adicional-ortopedia-e-traumatologia-r4-p1e016-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/ano-ad/p1e016-ano-adicional-ortopedia-e-traumatologia-r4-p1e016-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "915b8eede9f0ba411ac8",
    title: "Ano adicional otorrinolaringologia r4 tipo 1",
    name: "p1e017-ano-adicional-otorrinolaringologia-r4-p1e017-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/ano-ad/p1e017-ano-adicional-otorrinolaringologia-r4-p1e017-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "69e0ffea5bae90306a24",
    title: "Ano adicional patologia r4 tipo 1",
    name: "p1e018-ano-adicional-patologia-r4-p1e018-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/ano-ad/p1e018-ano-adicional-patologia-r4-p1e018-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "eea29129a2c9976e75c1",
    title: "Ano adicional radiologia e diagnostico por imagem r4 tipo 1",
    name: "p1e019-ano-adicional-radiologia-e-diagnostico-por-imagem-r4-p1e019-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/ano-ad/p1e019-ano-adicional-radiologia-e-diagnostico-por-imagem-r4-p1e019-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "868ee846153b87800a28",
    title: "Ano adicional transplante pediatria r3 tipo 1",
    name: "p1e020-ano-adicional-transplante-pediatria-r3-p1e020-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/ano-ad/p1e020-ano-adicional-transplante-pediatria-r3-p1e020-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "958518d1ec1c1e2ff91b",
    title: "Ano adicional transplante de cornea tipo 1",
    name: "p1e021-ano-adicional-transplante-de-cornea-p1e021-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/ano-ad/p1e021-ano-adicional-transplante-de-cornea-p1e021-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "d359020847fbe78ea8b6",
    title: "Ano adicional transplante de rim nefrologia r3 tipo 1",
    name: "p1e022-ano-adicional-transplante-de-rim-nefrologia-r3-p1e022-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/ano-ad/p1e022-ano-adicional-transplante-de-rim-nefrologia-r3-p1e022-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "c78d5c27c40edd4ebb0c",
    title: "Area de atuacao administracao em saude tipo 1",
    name: "p2e024-area-de-atuacao-administracao-em-saude-p2e024-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e024-area-de-atuacao-administracao-em-saude-p2e024-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "4485c37f59310230277b",
    title: "Area de atuacao alergia e imunologia pediatrica tipo 1",
    name: "p2e025-area-de-atuacao-alergia-e-imunologia-pediatrica-p2e025-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e025-area-de-atuacao-alergia-e-imunologia-pediatrica-p2e025-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "2be13ceff36e4e6f6002",
    title: "Area de atuacao angiorradiologia e cirurgia endovascular tipo 1",
    name: "p2e026-area-de-atuacao-angiorradiologia-e-cirurgia-endovascular-p2e026-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e026-area-de-atuacao-angiorradiologia-e-cirurgia-endovascular-p2e026-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "43644064edff966cf6bb",
    title: "Area de atuacao atendimento ao queimado tipo 1",
    name: "p2e027-area-de-atuacao-atendimento-ao-queimado-p2e027-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e027-area-de-atuacao-atendimento-ao-queimado-p2e027-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "9a57e913031556f2ddbc",
    title: "Area de atuacao cardiologia pediatrica tipo 1",
    name: "p2e028-area-de-atuacao-cardiologia-pediatrica-p2e028-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e028-area-de-atuacao-cardiologia-pediatrica-p2e028-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "11e60c76e91c69af579d",
    title: "Area de atuacao cirurgia bariatrica tipo 1",
    name: "p2e029-area-de-atuacao-cirurgia-bariatrica-p2e029-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e029-area-de-atuacao-cirurgia-bariatrica-p2e029-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "a511e7ec2f4b91e0fcbc",
    title: "Area de atuacao cirurgia cranio maxilo facial tipo 1",
    name: "p2e030-area-de-atuacao-cirurgia-cranio-maxilo-facial-p2e030-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e030-area-de-atuacao-cirurgia-cranio-maxilo-facial-p2e030-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "82531bb4454e7e88884b",
    title: "Area de atuacao cirurgia do trauma tipo 1",
    name: "p2e031-area-de-atuacao-cirurgia-do-trauma-p2e031-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e031-area-de-atuacao-cirurgia-do-trauma-p2e031-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "ad6d8ffec30c2d5f2335",
    title: "Area de atuacao citopatologia tipo 1",
    name: "p2e033-area-de-atuacao-citopatologia-p2e033-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e033-area-de-atuacao-citopatologia-p2e033-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "ee17fd63fd060745a7e3",
    title: "Area de atuacao dor tipo 1",
    name: "p2e034-area-de-atuacao-dor-p2e034-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e034-area-de-atuacao-dor-p2e034-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "098e4806c389aecb1631",
    title: "Area de atuacao ecocardiografia tipo 1",
    name: "p2e035-area-de-atuacao-ecocardiografia-p2e035-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e035-area-de-atuacao-ecocardiografia-p2e035-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "f98aa44895f570194897",
    title: "Area de atuacao ecografia vascular com doppler tipo 1",
    name: "p2e036-area-de-atuacao-ecografia-vascular-com-doppler-p2e036-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e036-area-de-atuacao-ecografia-vascular-com-doppler-p2e036-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "90058bc373463fc2631d",
    title: "Area de atuacao eletrofisiologia clinica invasiva tipo 1",
    name: "p2e037-area-de-atuacao-eletrofisiologia-clinica-invasiva-p2e037-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e037-area-de-atuacao-eletrofisiologia-clinica-invasiva-p2e037-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "ea3f2b2ec0d9f938dfc4",
    title: "Area de atuacao emergencia pediatrica tipo 1",
    name: "p2e038-area-de-atuacao-emergencia-pediatrica-p2e038-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e038-area-de-atuacao-emergencia-pediatrica-p2e038-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "49fc4bbfe71cc3736af4",
    title: "Area de atuacao endocrinologia pediatrica tipo 1",
    name: "p2e039-area-de-atuacao-endocrinologia-pediatrica-p2e039-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e039-area-de-atuacao-endocrinologia-pediatrica-p2e039-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "bda4fbc2240ff5bbdfcc",
    title: "Area de atuacao endoscopia digestiva tipo 1",
    name: "p2e040-area-de-atuacao-endoscopia-digestiva-p2e040-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e040-area-de-atuacao-endoscopia-digestiva-p2e040-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "52b2c9188c1b6a58d12c",
    title: "Area de atuacao endoscopia ginecologica tipo 1",
    name: "p2e041-area-de-atuacao-endoscopia-ginecologica-p2e041-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e041-area-de-atuacao-endoscopia-ginecologica-p2e041-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "24b498158f97f94c54b4",
    title: "Area de atuacao endoscopia respiratoria tipo 1",
    name: "p2e042-area-de-atuacao-endoscopia-respiratoria-p2e042-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e042-area-de-atuacao-endoscopia-respiratoria-p2e042-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "9c7619be20400bda9242",
    title: "Area de atuacao ergometria tipo 1",
    name: "p2e043-area-de-atuacao-ergometria-p2e043-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e043-area-de-atuacao-ergometria-p2e043-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "d23c8ba888abd5b54796",
    title: "Area de atuacao gastroenterologia pediatrica tipo 1",
    name: "p2e045-area-de-atuacao-gastroenterologia-pediatrica-p2e045-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e045-area-de-atuacao-gastroenterologia-pediatrica-p2e045-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "0701b8fbfb4c8bc6469a",
    title: "Area de atuacao hansenologia tipo 1",
    name: "p2e046-area-de-atuacao-hansenologia-p2e046-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e046-area-de-atuacao-hansenologia-p2e046-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "688628053f9a1d5f05e6",
    title: "Area de atuacao hematologia e hemoterapia pediatrica tipo 1",
    name: "p2e047-area-de-atuacao-hematologia-e-hemoterapia-pediatrica-p2e047-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e047-area-de-atuacao-hematologia-e-hemoterapia-pediatrica-p2e047-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "3a4ef964425b0c93a985",
    title: "Area de atuacao hemodinamica e cardiologia intervencionista tipo 1",
    name: "p2e048-area-de-atuacao-hemodinamica-e-cardiologia-intervencionista-p2e048-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e048-area-de-atuacao-hemodinamica-e-cardiologia-intervencionista-p2e048-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "61c5ae875be5f97e224a",
    title: "Area de atuacao hepatologia tipo 1",
    name: "p2e049-area-de-atuacao-hepatologia-p2e049-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e049-area-de-atuacao-hepatologia-p2e049-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "cd5b13eacc6b8aadeb65",
    title: "Area de atuacao infectologia hospitalar tipo 1",
    name: "p2e050-area-de-atuacao-infectologia-hospitalar-p2e050-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e050-area-de-atuacao-infectologia-hospitalar-p2e050-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "fa5e4226d387aa96c4fe",
    title: "Area de atuacao infectologia pediatrica tipo 1",
    name: "p2e051-area-de-atuacao-infectologia-pediatrica-p2e051-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e051-area-de-atuacao-infectologia-pediatrica-p2e051-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "9ae2fbbb32ed7d3fd3bd",
    title: "Area de atuacao medicina do adolescente tipo 1",
    name: "p2e052-area-de-atuacao-medicina-do-adolescente-p2e052-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e052-area-de-atuacao-medicina-do-adolescente-p2e052-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "d065e119d4b3fcb6d49a",
    title: "Area de atuacao medicina fetal tipo 1",
    name: "p2e053-area-de-atuacao-medicina-fetal-p2e053-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e053-area-de-atuacao-medicina-fetal-p2e053-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "b0d51bd7c315bdde009b",
    title: "Area de atuacao medicina intensiva pediatrica tipo 1",
    name: "p2e054-area-de-atuacao-medicina-intensiva-pediatrica-p2e054-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e054-area-de-atuacao-medicina-intensiva-pediatrica-p2e054-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "169e0bec6092ba88a2ba",
    title: "Area de atuacao medicina paliativa tipo 1",
    name: "p2e055-area-de-atuacao-medicina-paliativa-p2e055-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e055-area-de-atuacao-medicina-paliativa-p2e055-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "ad13c8447fddfb3434ff",
    title: "Area de atuacao medicina do sono tipo 1",
    name: "p2e056-area-de-atuacao-medicina-do-sono-p2e056-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e056-area-de-atuacao-medicina-do-sono-p2e056-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "558fb2b8e6a7fb8a1d02",
    title: "Area de atuacao nefrologia pediatrica tipo 1",
    name: "p2e057-area-de-atuacao-nefrologia-pediatrica-p2e057-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e057-area-de-atuacao-nefrologia-pediatrica-p2e057-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "9941a54525979c7ca6a3",
    title: "Area de atuacao neonatologia tipo 1",
    name: "p2e058-area-de-atuacao-neonatologia-p2e058-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e058-area-de-atuacao-neonatologia-p2e058-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "fdd803d82dade486ba01",
    title: "Area de atuacao neurofisiologia clinica tipo 1",
    name: "p2e059-area-de-atuacao-neurofisiologia-clinica-p2e059-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e059-area-de-atuacao-neurofisiologia-clinica-p2e059-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "b0db54a9fa63205cf04d",
    title: "Area de atuacao neurologia pediatrica tipo 1",
    name: "p2e060-area-de-atuacao-neurologia-pediatrica-p2e060-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e060-area-de-atuacao-neurologia-pediatrica-p2e060-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "8cacd50dae55f063c36e",
    title: "Area de atuacao nutricao parenteral e enteral tipo 1",
    name: "p2e061-area-de-atuacao-nutricao-parenteral-e-enteral-p2e061-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e061-area-de-atuacao-nutricao-parenteral-e-enteral-p2e061-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "2f786ea6f59bc1a9c1f0",
    title: "Area de atuacao nutrologia pediatrica tipo 1",
    name: "p2e062-area-de-atuacao-nutrologia-pediatrica-p2e062-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e062-area-de-atuacao-nutrologia-pediatrica-p2e062-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "745d49d87169e5fb2c18",
    title: "Area de atuacao oncologia pediatrica tipo 1",
    name: "p2e063-area-de-atuacao-oncologia-pediatrica-p2e063-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e063-area-de-atuacao-oncologia-pediatrica-p2e063-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "1c5c471619cb97a7b169",
    title: "Area de atuacao pneumologia pediatrica tipo 1",
    name: "p2e064-area-de-atuacao-pneumologia-pediatrica-p2e064-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e064-area-de-atuacao-pneumologia-pediatrica-p2e064-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "f1c3febda6858f471e64",
    title: "Area de atuacao psicogeriatria tipo 1",
    name: "p2e065-area-de-atuacao-psicogeriatria-p2e065-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e065-area-de-atuacao-psicogeriatria-p2e065-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "b2731cf7d4476db33491",
    title: "Area de atuacao psicoterapia tipo 1",
    name: "p2e066-area-de-atuacao-psicoterapia-p2e066-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e066-area-de-atuacao-psicoterapia-p2e066-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "91f81d2c52931b51663b",
    title: "Area de atuacao psiquiatria da infancia e adolescencia tipo 1",
    name: "p2e067-area-de-atuacao-psiquiatria-da-infancia-e-adolescencia-p2e067-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e067-area-de-atuacao-psiquiatria-da-infancia-e-adolescencia-p2e067-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "a93d67d76710e28c114c",
    title: "Area de atuacao psiquiatria forense tipo 1",
    name: "p2e068-area-de-atuacao-psiquiatria-forense-p2e068-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e068-area-de-atuacao-psiquiatria-forense-p2e068-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "d6a5eaad585469a70da2",
    title: "Area de atuacao reproducao assistida tipo 1",
    name: "p2e069-area-de-atuacao-reproducao-assistida-p2e069-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e069-area-de-atuacao-reproducao-assistida-p2e069-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "e6630ff71b8eb94e7742",
    title: "Area de atuacao reumatologia pediatrica tipo 1",
    name: "p2e070-area-de-atuacao-reumatologia-pediatrica-p2e070-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e070-area-de-atuacao-reumatologia-pediatrica-p2e070-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "3ee46e76f1afa96b9a14",
    title: "Area de atuacao transplante de figado r3 tipo 1",
    name: "p2e071-area-de-atuacao-transplante-de-figado-r3-p2e071-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e071-area-de-atuacao-transplante-de-figado-r3-p2e071-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "0c65a58446bcb4ea85d4",
    title: "Area de atuacao transplante de medula ossea tipo 1",
    name: "p2e072-area-de-atuacao-transplante-de-medula-ossea-p2e072-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e072-area-de-atuacao-transplante-de-medula-ossea-p2e072-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "fd99b066c76aaaf3ec74",
    title:
      "Area de atuacao ultrassonografia em ginecologia e obstetricia tipo 1",
    name: "p2e073-area-de-atuacao-ultrassonografia-em-ginecologia-e-obstetricia-p2e073-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/area-at/p2e073-area-de-atuacao-ultrassonografia-em-ginecologia-e-obstetricia-p2e073-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "31172aa6e3fc579fee03",
    title: "Pre requisito alergia e imunologia tipo 1",
    name: "p3e074-pre-requisito-alergia-e-imunologia-p3e074-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/pre-req/p3e074-pre-requisito-alergia-e-imunologia-p3e074-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "3c3ddab6f11665ca4097",
    title: "Pre requisito cardiologia tipo 1",
    name: "p3e075-pre-requisito-cardiologia-p3e075-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/pre-req/p3e075-pre-requisito-cardiologia-p3e075-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "286ed9098fb6a3d9c7ce",
    title: "Pre requisito cirurgia da mao tipo 1",
    name: "p3e076-pre-requisito-cirurgia-da-mao-p3e076-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/pre-req/p3e076-pre-requisito-cirurgia-da-mao-p3e076-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "f7c3c97d14e7556f762f",
    title: "Pre requisito cirurgia de cabeca e pescoco tipo 1",
    name: "p3e077-pre-requisito-cirurgia-de-cabeca-e-pescoco-p3e077-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/pre-req/p3e077-pre-requisito-cirurgia-de-cabeca-e-pescoco-p3e077-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "c01b66207df28e49ebb8",
    title: "Pre requisito cirurgia do aparelho digestivo tipo 1",
    name: "p3e078-pre-requisito-cirurgia-do-aparelho-digestivo-p3e078-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/pre-req/p3e078-pre-requisito-cirurgia-do-aparelho-digestivo-p3e078-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "937a802ad1faaa20a1f9",
    title: "Pre requisito cirurgia oncologica tipo 1",
    name: "p3e079-pre-requisito-cirurgia-oncologica-p3e079-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/pre-req/p3e079-pre-requisito-cirurgia-oncologica-p3e079-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "f8534d727bb9fa7a0d05",
    title: "Pre requisito cirurgia pediatrica tipo 1",
    name: "p3e080-pre-requisito-cirurgia-pediatrica-p3e080-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/pre-req/p3e080-pre-requisito-cirurgia-pediatrica-p3e080-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "4984ce4750d3604abb1f",
    title: "Pre requisito cirurgia plastica tipo 1",
    name: "p3e081-pre-requisito-cirurgia-plastica-p3e081-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/pre-req/p3e081-pre-requisito-cirurgia-plastica-p3e081-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "286357a9f66bfccb6449",
    title: "Pre requisito cirurgia toracica tipo 1",
    name: "p3e082-pre-requisito-cirurgia-toracica-p3e082-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/pre-req/p3e082-pre-requisito-cirurgia-toracica-p3e082-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "cf63629f8acf6cad31c7",
    title: "Pre requisito cirurgia vascular tipo 1",
    name: "p3e083-pre-requisito-cirurgia-vascular-p3e083-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/pre-req/p3e083-pre-requisito-cirurgia-vascular-p3e083-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "9ae5376c15b607c19777",
    title: "Pre requisito coloproctologia tipo 1",
    name: "p3e084-pre-requisito-coloproctologia-p3e084-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/pre-req/p3e084-pre-requisito-coloproctologia-p3e084-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "052e27598390c86ae7e6",
    title: "Pre requisito endocrinologia e metabologia tipo 1",
    name: "p3e085-pre-requisito-endocrinologia-e-metabologia-p3e085-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/pre-req/p3e085-pre-requisito-endocrinologia-e-metabologia-p3e085-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "02070b2063aa860ceb9f",
    title: "Pre requisito endoscopia tipo 1",
    name: "p3e086-pre-requisito-endoscopia-p3e086-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/pre-req/p3e086-pre-requisito-endoscopia-p3e086-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "f9b046cf5c94445037ff",
    title: "Pre requisito gastroenterologia tipo 1",
    name: "p3e087-pre-requisito-gastroenterologia-p3e087-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/pre-req/p3e087-pre-requisito-gastroenterologia-p3e087-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "bbbaf1b62a05caabc9a7",
    title: "Pre requisito geriatria tipo 1",
    name: "p3e088-pre-requisito-geriatria-p3e088-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/pre-req/p3e088-pre-requisito-geriatria-p3e088-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "660832024efe2999ab41",
    title: "Pre requisito hematologia e hemoterapia tipo 1",
    name: "p3e089-pre-requisito-hematologia-e-hemoterapia-p3e089-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/pre-req/p3e089-pre-requisito-hematologia-e-hemoterapia-p3e089-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "1d85d1a44fbe8ab5ac1c",
    title: "Pre requisito mastologia tipo 1",
    name: "p3e090-pre-requisito-mastologia-p3e090-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/pre-req/p3e090-pre-requisito-mastologia-p3e090-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "4a70677508e7f66fd971",
    title: "Pre requisito nefrologia tipo 1",
    name: "p3e091-pre-requisito-nefrologia-p3e091-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/pre-req/p3e091-pre-requisito-nefrologia-p3e091-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "c52127dbb2db950414a2",
    title: "Pre requisito nutrologia tipo 1",
    name: "p3e092-pre-requisito-nutrologia-p3e092-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/pre-req/p3e092-pre-requisito-nutrologia-p3e092-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "dab0f663675aeb25a4d5",
    title: "Pre requisito oncologia clinica tipo 1",
    name: "p3e093-pre-requisito-oncologia-clinica-p3e093-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/pre-req/p3e093-pre-requisito-oncologia-clinica-p3e093-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "1a93503feabbc98ba8ee",
    title: "Pre requisito pneumologia tipo 1",
    name: "p3e094-pre-requisito-pneumologia-p3e094-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/pre-req/p3e094-pre-requisito-pneumologia-p3e094-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "3ff247cb1d351168a352",
    title: "Pre requisito reumatologia tipo 1",
    name: "p3e095-pre-requisito-reumatologia-p3e095-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/pre-req/p3e095-pre-requisito-reumatologia-p3e095-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "e2314fb8350a27a0a606",
    title: "Pre requisito urologia tipo 1",
    name: "p3e096-pre-requisito-urologia-p3e096-tipo-1.pdf",
    edition: "ENARE_2025-2026",
    type: "Prova",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/res-med/pre-req/p3e096-pre-requisito-urologia-p3e096-tipo-1.pdf",
    done: true,
    error: "",
  },
  {
    id: "137367056b2bd0ef24ad",
    title: "Enare2025 medicos gabarito definitivo ano adicional",
    name: "enare2025-medicos-gabarito-definitivo-ano-adicional.pdf",
    edition: "ENARE_2025-2026",
    type: "Gabarito",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/gabaritos/enare2025-medicos-gabarito-definitivo-ano-adicional.pdf",
    done: true,
    error: "",
  },
  {
    id: "fdfaa8c5bc128125b0ff",
    title: "Enare2025 medicos gabarito definitivo area de atuacao",
    name: "enare2025-medicos-gabarito-definitivo-area-de-atuacao.pdf",
    edition: "ENARE_2025-2026",
    type: "Gabarito",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/gabaritos/enare2025-medicos-gabarito-definitivo-area-de-atuacao.pdf",
    done: true,
    error: "",
  },
  {
    id: "7fee9c658487ee76fc3c",
    title: "Enare2025 medicos gabarito definitivo pre requisito",
    name: "enare2025-medicos-gabarito-definitivo-pre-requisito.pdf",
    edition: "ENARE_2025-2026",
    type: "Gabarito",
    url: "https://storage.googleapis.com/website-enare-2025/assets/provas/gabaritos/enare2025-medicos-gabarito-definitivo-pre-requisito.pdf",
    done: true,
    error: "",
  },
  {
    id: "7f8859fba210e924b502",
    title: "MEDICINA",
    name: "MEDICINA.pdf",
    edition: "ENADE_MEDICINA_2004",
    type: "Prova",
    url: "https://download.inep.gov.br/download/superior/2004/enade/provas/MEDICINA.pdf",
    done: true,
    error: "",
  },
  {
    id: "9b50219fa59317436cc6",
    title: "Gabarito MEDICINA",
    name: "Gabarito_MEDICINA.pdf",
    edition: "ENADE_MEDICINA_2004",
    type: "Gabarito",
    url: "https://download.inep.gov.br/download/superior/2004/enade/gabaritos/Gabarito_MEDICINA.pdf",
    done: true,
    error: "",
  },
  {
    id: "d003242df0e4823250aa",
    title: "Medicina",
    name: "medicina.pdf",
    edition: "ENADE_MEDICINA_2004",
    type: "Outro",
    url: "https://download.inep.gov.br/download/enade/padroes_resp/medicina.pdf",
    done: true,
    error: "",
  },
  {
    id: "cd20fd9f874da69ffc84",
    title: "Prova.medicina",
    name: "prova.medicina.pdf",
    edition: "ENADE_MEDICINA_2007",
    type: "Prova",
    url: "https://download.inep.gov.br/download/enade/2007/provas_gabaritos/prova.medicina.pdf",
    done: true,
    error: "",
  },
  {
    id: "db4faf9a7880f6dc0166",
    title: "Gabarito.FG",
    name: "gabarito.FG.pdf",
    edition: "ENADE_MEDICINA_2007",
    type: "Gabarito",
    url: "https://download.inep.gov.br/download/enade/2007/provas_gabaritos/gabarito.FG.pdf",
    done: true,
    error: "",
  },
  {
    id: "d424dd431e75282f6394",
    title: "Pr medicina",
    name: "pr_medicina.pdf",
    edition: "ENADE_MEDICINA_2007",
    type: "Outro",
    url: "https://download.inep.gov.br/download/enade/2007/provas_gabaritos/pr_medicina.pdf",
    done: true,
    error: "",
  },
  {
    id: "2d099c6f67d10de82347",
    title: "Medicina 2010",
    name: "medicina_2010.pdf",
    edition: "ENADE_MEDICINA_2010",
    type: "Prova",
    url: "https://download.inep.gov.br/educacao_superior/enade/provas/2010/medicina_2010.pdf",
    done: true,
    error: "",
  },
  {
    id: "0b8fec438824480c3f6c",
    title: "Medicina",
    name: "medicina.pdf",
    edition: "ENADE_MEDICINA_2010",
    type: "Gabarito",
    url: "https://download.inep.gov.br/educacao_superior/enade/gabaritos/2010/medicina.pdf",
    done: true,
    error: "",
  },
  {
    id: "984278b7349f35a3e3bb",
    title: "Padrao respostas discursivas MEDICINA 2010",
    name: "padrao_respostas_discursivas_MEDICINA_2010.pdf",
    edition: "ENADE_MEDICINA_2010",
    type: "Outro",
    url: "https://download.inep.gov.br/educacao_superior/enade/padrao_resposta/2010/padrao_respostas_discursivas_MEDICINA_2010.pdf",
    done: true,
    error: "",
  },
  {
    id: "6c626280ff9312d9930a",
    title: "08 MEDICINA",
    name: "08_MEDICINA.pdf",
    edition: "ENADE_MEDICINA_2013",
    type: "Prova",
    url: "https://download.inep.gov.br/educacao_superior/enade/provas/2013/08_MEDICINA.pdf",
    done: true,
    error: "",
  },
  {
    id: "942a4ee08463296cc72b",
    title: "08 Gab MEDICINA",
    name: "08_Gab_MEDICINA.pdf",
    edition: "ENADE_MEDICINA_2013",
    type: "Gabarito",
    url: "https://download.inep.gov.br/educacao_superior/enade/gabaritos/2013/08_Gab_MEDICINA.pdf",
    done: true,
    error: "",
  },
  {
    id: "66b13c27b41143481ced",
    title: "Padrao resposta medicina",
    name: "padrao_resposta_medicina.pdf",
    edition: "ENADE_MEDICINA_2013",
    type: "Outro",
    url: "https://download.inep.gov.br/educacao_superior/enade/padrao_resposta/2013/padrao_resposta_medicina.pdf",
    done: true,
    error: "",
  },
  {
    id: "b7d401e3d8ecd52f7af2",
    title: "Medicina",
    name: "medicina.pdf",
    edition: "ENADE_MEDICINA_2016",
    type: "Prova",
    url: "https://download.inep.gov.br/educacao_superior/enade/provas/2016/medicina.pdf",
    done: true,
    error: "",
  },
  {
    id: "c1ea9bfb65ddb946e9cb",
    title: "Medicina",
    name: "medicina.pdf",
    edition: "ENADE_MEDICINA_2016",
    type: "Gabarito",
    url: "https://download.inep.gov.br/educacao_superior/enade/gabaritos/2016/medicina.pdf",
    done: true,
    error: "",
  },
  {
    id: "4aaae9e7bec693f86275",
    title: "Medicina prp ok",
    name: "medicina_prp_ok.pdf",
    edition: "ENADE_MEDICINA_2016",
    type: "Outro",
    url: "https://download.inep.gov.br/educacao_superior/enade/padrao_resposta/2016/medicina_prp_ok.pdf",
    done: true,
    error: "",
  },
  {
    id: "434b0f3aad490386e731",
    title: "MEDICINA",
    name: "MEDICINA.pdf",
    edition: "ENADE_MEDICINA_2019",
    type: "Prova",
    url: "https://download.inep.gov.br/educacao_superior/enade/provas/2019/MEDICINA.pdf",
    done: true,
    error: "",
  },
  {
    id: "31f4191e74eba77464bd",
    title: "Medicina",
    name: "medicina.pdf",
    edition: "ENADE_MEDICINA_2019",
    type: "Gabarito",
    url: "https://download.inep.gov.br/educacao_superior/enade/gabaritos/2019/medicina.pdf",
    done: true,
    error: "",
  },
  {
    id: "a532ebcfbee17bdde015",
    title: "Medicina",
    name: "medicina.pdf",
    edition: "ENADE_MEDICINA_2019",
    type: "Outro",
    url: "https://download.inep.gov.br/educacao_superior/enade/padrao_resposta/2019/medicina.pdf",
    done: true,
    error: "",
  },
  {
    id: "6fa35852b90034d802f9",
    title: "2023 PV medicina",
    name: "2023_PV_medicina.pdf",
    edition: "ENADE_MEDICINA_2023",
    type: "Prova",
    url: "https://download.inep.gov.br/enade/provas_e_gabaritos/2023_PV_medicina.pdf",
    done: true,
    error: "",
  },
  {
    id: "61b9e3499c246bbf274c",
    title: "2023 PV medicina ampliada",
    name: "2023_PV_medicina_ampliada.pdf",
    edition: "ENADE_MEDICINA_2023",
    type: "Prova",
    url: "https://download.inep.gov.br/enade/provas_e_gabaritos/2023_PV_medicina_ampliada.pdf",
    done: true,
    error: "",
  },
  {
    id: "d77cd030cc878892d9d4",
    title: "2023 PV medicina super ampliada",
    name: "2023_PV_medicina_super_ampliada.pdf",
    edition: "ENADE_MEDICINA_2023",
    type: "Prova",
    url: "https://download.inep.gov.br/enade/provas_e_gabaritos/2023_PV_medicina_super_ampliada.pdf",
    done: true,
    error: "",
  },
  {
    id: "0f55115e5ccf05947ae4",
    title: "2023 GB medicina",
    name: "2023_GB_medicina.pdf",
    edition: "ENADE_MEDICINA_2023",
    type: "Gabarito",
    url: "https://download.inep.gov.br/enade/provas_e_gabaritos/2023_GB_medicina.pdf",
    done: true,
    error: "",
  },
  {
    id: "59707a33a9f36aba01ed",
    title: "2023 medicina",
    name: "2023_medicina.pdf",
    edition: "ENADE_MEDICINA_2023",
    type: "Outro",
    url: "https://download.inep.gov.br/enade/padrao_resposta/2023_medicina.pdf",
    done: true,
    error: "",
  },
  {
    id: "3b9aa7945427f636d4b9",
    title: "TPN25 Caderno Prova 09h00",
    name: "TPN25_Caderno_Prova_09h00.pdf",
    edition: "ABEM_TPN_2025",
    type: "Prova",
    url: "https://website.abem-educmed.org.br/wp-content/uploads/2025/12/TPN25_Caderno_Prova_09h00.pdf",
    done: true,
    error: "",
  },
  {
    id: "3ccaea47cfccc4bf11fb",
    title: "TPN25 Gabarito Prova 09h00",
    name: "TPN25_Gabarito_Prova_09h00.pdf",
    edition: "ABEM_TPN_2025",
    type: "Gabarito",
    url: "https://website.abem-educmed.org.br/wp-content/uploads/2025/12/TPN25_Gabarito_Prova_09h00.pdf",
    done: true,
    error: "",
  },
  {
    id: "ed66a3a79b6f1f07332c",
    title: "TPN25 Caderno Prova 19h30",
    name: "TPN25_Caderno_Prova_19h30.pdf",
    edition: "ABEM_TPN_2025",
    type: "Prova",
    url: "https://website.abem-educmed.org.br/wp-content/uploads/2025/12/TPN25_Caderno_Prova_19h30.pdf",
    done: true,
    error: "",
  },
  {
    id: "62241ae645f1e856ef35",
    title: "TPN25 Gabarito Prova 19h30",
    name: "TPN25_Gabarito_Prova_19h30.pdf",
    edition: "ABEM_TPN_2025",
    type: "Gabarito",
    url: "https://website.abem-educmed.org.br/wp-content/uploads/2025/12/TPN25_Gabarito_Prova_19h30.pdf",
    done: true,
    error: "",
  },
  {
    id: "c746de7300c3fa14f494",
    title: "TPN2024 Caderno Prova v1",
    name: "TPN2024_Caderno_Prova_v1.pdf",
    edition: "ABEM_TPN_2024",
    type: "Prova",
    url: "https://website.abem-educmed.org.br/wp-content/uploads/2024/10/TPN2024_Caderno_Prova_v1.pdf",
    done: true,
    error: "",
  },
  {
    id: "302b8a81683e8b965833",
    title: "TPN2024 Gabarito Comentado Rev2",
    name: "TPN2024_Gabarito_Comentado_Rev2.pdf",
    edition: "ABEM_TPN_2024",
    type: "Gabarito",
    url: "https://website.abem-educmed.org.br/wp-content/uploads/2024/10/TPN2024_Gabarito_Comentado_Rev2.pdf",
    done: true,
    error: "",
  },
  {
    id: "e5646e77ba76e0d20dbb",
    title: "Enade2007 gab med",
    name: "enade2007_gab_med.pdf",
    edition: "ENADE_MEDICINA_2007",
    type: "Gabarito",
    url: "https://fmj.br/?mdocs-file=15264",
    done: true,
    error: "",
  },
];
const DOC_KEY = "ylume-medical-documents-v1";
const docMap = new Map(documentsData.map((d) => [d.id, d]));
let manualDocs = {};
let currentPage = 1;
let activeMode = "collect";
function cleanDocs(input) {
  const o = {};
  if (!input || typeof input !== "object") return o;
  for (const [id, v] of Object.entries(input))
    if (docMap.has(id) && v === true && !docMap.get(id).done) o[id] = true;
  return o;
}
try {
  manualDocs = cleanDocs(JSON.parse(localStorage.getItem(DOC_KEY) || "{}"));
} catch (e) {}
try {
  if (!localStorage.getItem("ylume-enare-2022-2023-manual-confirmed-v1")) {
    for (const d of documentsData)
      if (d.edition === "ENARE_2022-2023" && !d.done) manualDocs[d.id] = true;
    localStorage.setItem(DOC_KEY, JSON.stringify(manualDocs));
    localStorage.setItem("ylume-enare-2022-2023-manual-confirmed-v1", "1");
  }
} catch (e) {}
function saveDocs() {
  try {
    localStorage.setItem(DOC_KEY, JSON.stringify(manualDocs));
  } catch (e) {
    alert("Não foi possível salvar no navegador. Exporte o progresso.");
  }
}
const editions = [...new Set(documentsData.map((d) => d.edition))].sort(
  (a, b) =>
    a.split("_")[0].localeCompare(b.split("_")[0]) || b.localeCompare(a),
);
const portals = {
  "ENARE_2020-2021":
    "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2020-2021/provas/area-medica",
  "ENARE_2021-2022":
    "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2021-2022/provas/area-medica",
  "ENARE_2022-2023":
    "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2022-2023/provas/area-medica",
  "ENARE_2023-2024":
    "https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores/2023-2024/provas/area-medica",
  "ENARE_2024-2025":
    "https://mapa-vagas-enare-ebserh.conhecimento.fgv.br/provas-gabaritos-medica.html",
  "ENARE_2025-2026":
    "https://enare2025-ebserh.conhecimento.fgv.br/candidatos-med",
  "ENARE_2026-2027": "https://enare2026.conhecimento.fgv.br/provas/",
  ENAMED_2025:
    "https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enamed/provas-e-gabaritos/2025-1",
  ENAMED_2026:
    "https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enamed/provas-e-gabaritos",
};
for (const y of [2004, 2007, 2010, 2013, 2016, 2019, 2023])
  portals["ENADE_MEDICINA_" + y] =
    "https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enade/provas-e-gabaritos/" +
    y;
for (const y of [2024, 2025])
  portals["ABEM_TPN_" + y] =
    "https://website.abem-educmed.org.br/projetos-e-acoes/teste-de-progresso/";
function editionLabel(k) {
  return k.replaceAll("_", " ").replace("-", "/");
}
function typeStatus(d) {
  return d.done
    ? "done"
    : manualDocs[d.id]
      ? "manual"
      : d.error
        ? "error"
        : "pending";
}
function cCounts(arr) {
  return {
    total: arr.length,
    done: arr.filter((d) => d.done).length,
    manual: arr.filter((d) => !d.done && manualDocs[d.id]).length,
  };
}
function cProgress(done, total) {
  return total ? Math.round((100 * done) / total) : 0;
}
function cSetMode(mode) {
  activeMode = mode;
  $("collectPanel").hidden = mode !== "collect";
  $("sourcePanel").hidden = mode !== "sources";
  $("sourceNav").hidden = mode !== "sources";
  for (const [id, m] of [
    ["modeCollect", "collect"],
    ["modeSources", "sources"],
  ]) {
    $(id).classList.toggle("active", m === mode);
    $(id).setAttribute("aria-pressed", m === mode);
  }
}
function renderCollector() {
  const c = cCounts(documentsData),
    p = cProgress(c.done, c.total);
  $("cPercent").textContent = p + "%";
  $("cBar").style.width = p + "%";
  $("cFraction").textContent =
    c.done + " de " + c.total + " documentos catalogados";
  $("cDone").textContent = c.done;
  $("cManual").textContent = c.manual;
  $("cPending").textContent = c.total - c.done - c.manual;
  const cards = $("cEditions");
  cards.replaceChildren();
  for (const edition of editions) {
    const arr = documentsData.filter((d) => d.edition === edition),
      n = cCounts(arr),
      pct = cProgress(n.done, n.total);
    const card = el(
      "article",
      "edition-card" + ($("cEdition").value === edition ? " selected" : ""),
    );
    const head = el("div", "edition-head");
    head.append(
      el("strong", "", editionLabel(edition)),
      el(
        "span",
        "pill " + (n.done === n.total ? "ok" : "pending"),
        n.done === n.total ? "Completo" : n.total - n.done + " por validar",
      ),
    );
    card.append(head);
    const track = el("div", "progress-track"),
      bar = el("div", "progress-bar");
    bar.style.width = pct + "%";
    track.append(bar);
    card.append(track);
    const meta = el("div", "edition-meta");
    meta.append(
      el("span", "", n.done + "/" + n.total + " PDFs validados"),
      el("span", "", pct + "%"),
    );
    card.append(meta);
    if (n.manual)
      card.append(el("span", "hint", n.manual + " marcados por você"));
    const acts = el("div", "edition-actions"),
      btn = el(
        "button",
        "btn",
        n.done === n.total
          ? "Ver arquivos"
          : n.done + n.manual === n.total
            ? "Ver arquivos por validar"
            : "Ver pendências",
      );
    btn.onclick = () => {
      $("cEdition").value = edition;
      $("cStatus").value =
        n.done === n.total
          ? "all"
          : n.done + n.manual === n.total
            ? "manual"
            : "pending";
      currentPage = 1;
      renderCollector();
      $("cDocs").scrollIntoView({ block: "start", behavior: "smooth" });
    };
    acts.append(btn, external("Portal oficial ↗", portals[edition]));
    card.append(acts);
    cards.append(card);
  }
  const q = normalize($("cSearch").value),
    ed = $("cEdition").value,
    st = $("cStatus").value,
    ty = $("cType").value;
  const filtered = documentsData.filter(
    (d) =>
      (!ed || d.edition === ed) &&
      (ty === "all" || d.type === ty) &&
      (!q ||
        normalize(
          d.title + " " + d.name + " " + editionLabel(d.edition),
        ).includes(q)) &&
      (st === "all" ||
        (st === "pending" && !d.done && !manualDocs[d.id]) ||
        (st === "done" && d.done) ||
        (st === "manual" && typeStatus(d) === "manual") ||
        (st === "error" && typeStatus(d) === "error")),
  );
  const pages = Math.max(1, Math.ceil(filtered.length / 35));
  currentPage = Math.min(currentPage, pages);
  $("cListCount").textContent =
    filtered.length + " documentos" + (ed ? " · " + editionLabel(ed) : "");
  $("cPage").textContent = "Página " + currentPage + " de " + pages;
  $("cPrev").disabled = currentPage === 1;
  $("cNext").disabled = currentPage === pages;
  const list = $("cDocs");
  list.replaceChildren();
  for (const d of filtered.slice((currentPage - 1) * 35, currentPage * 35)) {
    const row = el("div", "collect-doc"),
      title = el("div");
    title.append(
      el("div", "doc-title", d.title),
      el("div", "doc-sub", editionLabel(d.edition) + " · " + d.type),
    );
    const filename = el("div", "doc-sub", d.name);
    filename.title = d.name;
    title.append(filename);
    row.append(title);
    const s = typeStatus(d),
      status = el("div");
    status.append(
      el(
        "span",
        "pill " +
          (s === "done"
            ? "ok"
            : s === "manual"
              ? "manual"
              : s === "error"
                ? "fail"
                : "pending"),
        {
          done: "PDF validado",
          manual: "Recebido por você",
          error: "Erro no download",
          pending: "Pendente",
        }[s],
      ),
    );
    if (s === "error") status.append(el("div", "doc-sub", d.error));
    row.append(status);
    const actions = el("div", "doc-actions");
    actions.append(external("Abrir PDF ↗", d.url));
    if (!d.done) {
      const label = el("label"),
        box = el("input");
      box.type = "checkbox";
      box.checked = !!manualDocs[d.id];
      box.setAttribute("aria-label", "Já baixei " + d.title + " " + d.name);
      box.onchange = () => {
        if (box.checked) manualDocs[d.id] = true;
        else delete manualDocs[d.id];
        saveDocs();
        renderCollector();
      };
      label.append(box, el("span", "", "Já baixei"));
      actions.append(label);
    }
    row.append(actions);
    list.append(row);
  }
  if (!filtered.length)
    list.append(
      el(
        "div",
        "collect-empty",
        "Nenhum documento corresponde a estes filtros.",
      ),
    );
}
const editionSelect = $("cEdition");
const allOption = el("option", "", "Todas as edições");
allOption.value = "";
editionSelect.append(allOption);
editions.forEach((k) => {
  const o = el("option", "", editionLabel(k));
  o.value = k;
  editionSelect.append(o);
});
for (const id of ["cEdition", "cStatus", "cType"])
  $(id).onchange = () => {
    currentPage = 1;
    renderCollector();
  };
$("cSearch").oninput = () => {
  currentPage = 1;
  renderCollector();
};
$("cReset").onclick = () => {
  $("cEdition").value = "";
  $("cStatus").value = "pending";
  $("cType").value = "all";
  $("cSearch").value = "";
  currentPage = 1;
  renderCollector();
};
$("cPrev").onclick = () => {
  currentPage--;
  renderCollector();
  $("cDocs").scrollIntoView({ block: "start" });
};
$("cNext").onclick = () => {
  currentPage++;
  renderCollector();
  $("cDocs").scrollIntoView({ block: "start" });
};
$("modeCollect").onclick = () => cSetMode("collect");
$("modeSources").onclick = () => cSetMode("sources");
function combinedExport() {
  download(
    "Ylume_Acervo_Progresso.json",
    JSON.stringify(
      {
        format: "ylume-medical-checklist",
        version: 1,
        exportedAt: new Date().toISOString(),
        state,
        inventario: bundle(),
        manualDocuments: manualDocs,
        receivedFiles: documentsData
          .filter((d) => manualDocs[d.id] && !d.done)
          .map((d) => ({ nome: d.name, url: d.url, edicao: d.edition })),
      },
      null,
      2,
    ),
    "application/json",
  );
}
$("exportBtn").onclick = combinedExport;
$("collectExport").onclick = combinedExport;
$("collectImport").onclick = () => $("fileInput").click();
$("fileInput").onchange = async (e) => {
  const f = e.target.files[0];
  if (!f) return;
  try {
    const data = JSON.parse(await f.text());
    if (
      data.format !== "ylume-medical-checklist" ||
      data.version !== 1 ||
      !data.state ||
      typeof data.state !== "object"
    )
      throw Error("Formato inválido");
    if (!confirm("Importar as marcações e registros deste backup?")) return;
    const entrada = cleanState(data.state);
    for (const [id, v] of Object.entries(entrada)) {
      const a = record(id);
      const add = (p, q) =>
        [...new Set((p + "\n" + q).split("\n").filter(Boolean))].join("\n");
      state[id] = {
        done: a.done || v.done,
        links: add(a.links, v.links),
        years: add(a.years, v.years),
        notes: add(a.notes, v.notes),
      };
    }
    incluirFontes();
    restorePDF(data.inventario);
    savePDF();
    refreshPDF();
    if (data.manualDocuments !== undefined)
      manualDocs = { ...manualDocs, ...cleanDocs(data.manualDocuments) };
    saveDocs();
    save();
    render();
    renderCollector();
  } catch (err) {
    alert("Não foi possível importar este backup.");
  } finally {
    e.target.value = "";
  }
};
renderCollector();
cSetMode("sources");

// A directory handle is stored only in this browser. No files are uploaded.
(() => {
  const choose=$('chooseDir'), sync=$('syncDir'), leave=$('leaveDir'),
    status=$('dirState'), hint=$('dirHint'), original=hint.textContent;
  const links=$('bindRows').parentElement;
  links.addEventListener('toggle',()=>{if(links.open) refreshPDF()});
  if(!window.showDirectoryPicker || !window.crypto?.subtle){
    choose.disabled=true;
    status.textContent='Para conectar uma pasta, abra o site em HTTPS no Chrome ou Edge para computador.';
    return;
  }
  let root=null, epoch=0, busy=false, cache=new Map(), last=0, paused=false, remembered=true;
  function message(text, error=false){status.textContent=text;status.dataset.error=String(error)}
  function controls(){
    sync.hidden=leave.hidden=!root;
    sync.disabled=busy;
    choose.hidden=!!root;
    $('pickCatalog').hidden=!!root;
    $('feedback').hidden=!!root;
    sync.textContent=paused?'Autorizar leitura':busy?'Contando…':'Atualizar agora';
    hint.textContent=root?'Somente PDFs da pasta e subpastas. Cópias idênticas contam uma vez. A instituição e o tipo vêm dos catálogos ou do caminho do arquivo. A verificação roda a cada minuto com esta aba visível. Nenhum PDF é enviado.':original;
  }
  function storage(action,value){
    return new Promise((resolve,reject)=>{
      const req=indexedDB.open('ylume-pasta-v1',1);
      req.onupgradeneeded=()=>req.result.createObjectStore('config');
      req.onerror=()=>reject(req.error);
      req.onsuccess=()=>{
        const db=req.result,tx=db.transaction('config',action==='get'?'readonly':'readwrite'),store=tx.objectStore('config');
        const op=action==='get'?store.get('dir'):action==='put'?store.put(value,'dir'):store.delete('dir');
        tx.oncomplete=()=>{db.close();resolve(op.result)};
        tx.onabort=()=>{db.close();reject(tx.error)};
      };
    });
  }
  const norm=s=>normalize(s).replace(/[^a-z0-9]+/g,' ').trim();
  const generic=/^(?:provas?|pdfs?|arquivos?|gabaritos?|acervo|universidades (?:privadas|publicas)|privadas|publicas|residencias(?: medicas)?|hospitais|concursos|documentos|lote ?\d+|parte ?\d+|20\d\d.*|[a-z]{2})$/;
  function infer(path){
    const parts=path.split('/'),file=parts.pop().replace(/\.pdf$/i,'');
    let name=parts.find(p=>labels.has(keyOf(p))||bindings.has(keyOf(p)));
    if(!name) name=parts.find(p=>!generic.test(norm(p))&&!/^[a-f0-9]{12,}$/i.test(p));
    const national=norm(path).match(/\b(enare|enamed|enade|revalida)\b/);
    if(national&&!name?.match(/^[a-z]{2,6}$/i))name=national[1]==='enade'?'ENADE Medicina':national[1].toUpperCase();
    let words=norm(file);
    if(!/\b(gabaritos?|gab|provas?|cadernos?|questoes)\b/.test(words)) words=norm(parts.join('/'));
    const kind=/\b(gabaritos?|gab)\b/.test(words)?1:/\b(provas?|cadernos?|questoes)\b/.test(words)?0:2;
    return [(name||'Sem instituição').slice(0,130),kind];
  }
  function metadata(json,map){
    const rows=Array.isArray(json)?json:Object.values(json?.arquivos||{});
    for(const r of rows){
      const hash=String(r?.sha256||'').toLowerCase(),name=r?.campus||r?.instituicao||r?.institution;
      if(!/^[a-f0-9]{64}$/.test(hash)||typeof name!=='string'||!name.trim())continue;
      const t=norm(r.tipo||r.type||'');
      map.set(hash,[name.trim().slice(0,130),t.includes('gabarito')?1:t.includes('prova')?0:2]);
    }
  }
  async function digest(file){
    const bytes=await file.arrayBuffer();
    if(!new TextDecoder().decode(bytes.slice(0,1024)).includes('%PDF-'))return null;
    return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),n=>n.toString(16).padStart(2,'0')).join('');
  }
  async function scan(force=false){
    if(!root||busy||paused)return;
    const token=epoch, dir=root, next=new Map(), meta=new Map(), unique=new Map();
    let visited=0,fail=0,badMeta=0,dupes=0,changed=force||diskInventory===null;
    busy=true;controls();
    async function walk(folder,prefix){
      for await (const [name,h] of folder.entries()){
        if(epoch!==token)return;
        const path=prefix+name;
        if(h.kind==='directory'){
          if(!/^\.(git|svn)$/i.test(name))await walk(h,path+'/');
          continue;
        }
        const catalog=/^(lista|catalogo)\.json$/i.test(name);
        if(!catalog&&!/\.pdf$/i.test(name))continue;
        try{
          const f=await h.getFile(),old=cache.get(path);
          const reuse=!force&&old&&old.size===f.size&&old.time===f.lastModified;
          
          let value;
          if(catalog){
            value=reuse?old.value:JSON.parse((await f.text()).replace(/^\uFEFF/,''));
            metadata(value,meta);
          }else{
            visited++;
            if(visited%50===0&&epoch===token&&!reuse)message('Lendo '+dir.name+' · '+visited+' PDFs examinados…');
            value=reuse?old.value:await digest(f);
            if(!value){fail++;continue}
            if(unique.has(value))dupes++;
            else unique.set(value,path);
          }
          if(!reuse)changed=true;next.set(path,{size:f.size,time:f.lastModified,value});
        }catch(e){
          if(e.name==='NotAllowedError')throw e;
          if(catalog)badMeta++;else fail++;
        }
      }
    }
    try{
      if(await dir.queryPermission({mode:'read'})!=='granted')throw new DOMException('Permissão necessária','NotAllowedError');
      if(token!==epoch)return;
      if(!diskInventory)message('Verificando a pasta '+dir.name+'…');
      await walk(dir,'');
      if(token!==epoch)return;
      if(changed||cache.size!==next.size){
        diskInventory=new Map();
        for(const [hash,path] of unique)diskInventory.set(hash,meta.get(hash)||inventory.get(hash)||infer(path));
        cache=next;refreshPDF();const active=document.activeElement;if(active?.matches('#sections input,#sections textarea'))active.addEventListener('blur',()=>setTimeout(render,250),{once:true});else render();
      }
      message('Pasta '+dir.name+' · '+new Date().toLocaleTimeString('pt-BR')+' · '+'PDFs examinados: '+visited+' · Cópias repetidas: '+dupes+(fail?' · Falhas de leitura ou formato: '+fail:'')+(badMeta?' · Catálogos ilegíveis: '+badMeta:'')+(remembered?'':' · conexão apenas nesta sessão'),!!(fail||badMeta));
    }catch(e){
      if(token!==epoch)return;
      paused=e.name==='NotAllowedError';
      message((paused?'Clique em Autorizar leitura para continuar.':'Não foi possível ler a pasta. Verifique se foi movida ou desconectada.')+(diskInventory?' Exibindo a última contagem.':' Exibindo os catálogos.'),true);
    }finally{if(token===epoch){busy=false;last=Date.now();controls()}}
  }
  async function attach(handle,save){
    const token=++epoch;root=handle;paused=true;controls();
    try{
      if(save)try{await storage('put',handle)}catch{remembered=false}
      const ok=await handle.queryPermission({mode:'read'});
      if(token!==epoch)return;
      if(ok!=='granted'){message('Pasta '+handle.name+' · autorize a leitura. Por enquanto, os totais são dos catálogos.');return}
      paused=false;await scan();
    }catch{if(token===epoch)message('Conecte a pasta novamente.',true)}
  }
  choose.onclick=async()=>{
    try{const h=await window.showDirectoryPicker({id:'ylume-provas',mode:'read'});await attach(h,true)}
    catch(e){if(e.name!=='AbortError')message('Selecione diretamente a subpasta provas dentro de Downloads.',true)}
  };
  sync.onclick=async()=>{
    try{
      if(paused&&await root.requestPermission({mode:'read'})!=='granted'){message('Leitura não autorizada. Os números não foram atualizados.',true);return}
      paused=false;await scan(true);
    }catch{message('Desconecte e selecione a pasta novamente.',true)}
  };
  leave.onclick=async()=>{
    epoch++;root=null;cache.clear();diskInventory=null;busy=paused=false;remembered=true;
    controls();refreshPDF();render();message('Pasta desconectada. Exibindo os catálogos.');
    try{await storage('delete')}catch{message('Conexão encerrada. A preferência salva pode permanecer no navegador.',true)}
  };
  function tick(){if(root&&!document.hidden&&Date.now()-last>=59000)scan()}
  setInterval(tick,60000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)scan()});
  controls();
  storage('get').then(handle=>{if(handle&&!epoch)attach(handle,false)}).catch(()=>{});
})();
