(() => {
  const diseases = window.DERMA_TRICHO_DATA;
  const pubmed = id => `https://pubmed.ncbi.nlm.nih.gov/${id}/`;
  const sources = {
    contact: ['Hwang et al. · revisão de dermatite de contato do couro cabeludo (2024)', pubmed(39076889)],
    ccca: ['Jackson et al. · consenso Delphi para CCCA (2024)', pubmed(38341148)],
    biopsy: ['DermNet · tricoscopia das alopecias cicatriciais localizadas', 'https://dermnetnz.org/topics/trichoscopy-of-localised-cicatricial-hair-loss'],
    scalpBiopsy: ['Scalp Biopsies for Alopecia · revisão (2026)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13605222/'],
    oncology: ['ESMO · diretriz de toxicidades dermatológicas de antineoplásicos (2021)', 'https://doi.org/10.1016/j.annonc.2020.11.005'],
    aa: ['BAD · diretriz viva de alopecia areata, atualização 2025 (publicada em 2026)', pubmed(41234147)],
    anvisa: ['Anvisa · registro de ritlecitinibe para alopecia areata grave', 'https://www.gov.br/anvisa/pt-br/assuntos/medicamentos/novos-medicamentos-e-indicacoes/litfulo-r-tosilato-de-ritlecitinibe-novo-registro'],
    upaa: ['UP-AA · dois ensaios de fase 3 de upadacitinibe (2026)', 'https://doi.org/10.1001/jamadermatol.2026.2853'],
    soffia: ['Meah et al. · consenso internacional SOFFIA (publicado em 2026)', pubmed(40698981)],
    delgo: ['Martin et al. · ensaio de delgocitinibe na AFF (2026)', pubmed(41101628)],
    brepo: ['David et al. · ensaio fase 2a de brepocitinibe (2025)', pubmed(39461505)],
    decalvans: ['EADV · posicionamento sobre foliculite decalvante (2025)', pubmed(40230058)],
    minoxidil: ['Akiska et al. · consenso internacional de minoxidil oral em baixa dose (2025)', pubmed(39565602)],
    pediatric: ['Akiska et al. · consenso pediátrico de minoxidil oral em baixa dose (2026)', pubmed(42814435)],
    glp1: ['Viquez Burboa et al. · revisão sistemática e meta-análise sobre GLP-1 e alopecia (2026)', pubmed(42621629)],
    transplant: ['Lee et al. · revisão sistemática de transplante na AFF e no LPP (2021)', pubmed(32045028)],
    tinea: ['BAD · diretriz de tinea capitis (2014)', 'https://doi.org/10.1111/bjd.13196'],
    traction: ['Billero e Miteva · revisão sobre alopecia por tração (2018)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5896661/'],
    seb: ['Consenso de especialistas sobre dermatite seborreica (2026)', pubmed(42012301)],
    fapd: ['Coorte multicêntrica de alopecia fibrosante em distribuição de padrão (2026)', pubmed(41066610)],
    psoriasis: ['AAD · diretrizes de psoríase', 'https://www.aad.org/member/clinical-quality/guidelines/psoriasis']
  };

  const reviews = {
    'alopecia-areata': {
      tags: ['SALT', 'JAK', 'ritlecitinibe', 'alopecia areata pediátrica'],
      pages: '3–4, 58–79 e 115–121',
      practice: [
        'Registre SALT inicial (percentual de perda no couro cabeludo), fotografias, duração, progressão e acometimento de sobrancelhas, cílios e unhas. Considere impacto funcional e psicossocial mesmo com uma área pequena.',
        'Nas placas limitadas, escolha terapia local conforme idade, sítio e tolerância. Em crianças, o corticoide tópico costuma ser a opção inicial. Na doença grave ou de grande impacto, avalie terapia sistêmica e alinhe a possibilidade de recaída após sua interrupção.',
        'No Brasil, ritlecitinibe tem registro para alopecia areata grave em adultos e adolescentes a partir de 12 anos. Confira a bula de cada agente e sua indicação por idade. Antes de JAK sistêmico, avalie infecção ativa, rastreio de TB/hepatites conforme bula, vacinação, hemograma e riscos trombótico, cardiovascular e oncológico.'
      ],
      research: 'Os estudos UP-AA de fase 3 avaliaram upadacitinibe em adultos e adolescentes. Resultado de ensaio e indicação de bula são verificações distintas. Minoxidil atua como adjuvante de crescimento em casos selecionados. Combinações de JAK com outros imunossupressores, dupilumabe para AA e modulação do microbioma não entram como esquemas de rotina.',
      sources: ['aa', 'anvisa', 'upaa', 'pediatric']
    },
    ffa: {
      tags: ['SOFFIA', 'delgocitinibe', 'pápulas faciais'],
      pages: '36–39 e 91–109',
      practice: [
        'Meça a linha frontal a partir de pontos anatômicos fixos e fotografe têmporas, região periauricular e sobrancelhas. Procure pápulas faciais, alterações pigmentares ou lesões de líquen plano conforme história e exame. Compare imagens para detectar progressão em pacientes assintomáticas.',
        'No SOFFIA, corticoides tópicos foram a primeira opção local e os inibidores da 5α-redutase foram a classe sistêmica preferida, seguidos de hidroxicloroquina. Individualize por atividade e segurança reprodutiva. Minoxidil pode ajudar na densidade dos fios remanescentes, especialmente com miniaturização associada.',
        'Transplante é eletivo e depende de estabilidade sustentada documentada. Discuta reativação e perda tardia dos enxertos mesmo em casos selecionados.'
      ],
      research: 'Delgocitinibe mostrou modulação de biomarcadores em ensaio pequeno e de curta duração. A estabilização clínica duradoura ainda precisa ser estabelecida. Associações genéticas e ambientais não justificam teste preditivo de rotina ou suspensão de fotoproteção.',
      sources: ['soffia', 'delgo', 'transplant']
    },
    lpp: {
      tags: ['biópsia de borda ativa', 'brepocitinibe'],
      pages: '91–102 e 110–115',
      practice: [
        'Se a biópsia for necessária, use tricoscopia para localizar borda ativa com folículos residuais e escama ou eritema perifolicular. Informe as hipóteses ao dermatopatologista e planeje os cortes antes da coleta.',
        'Documente sintomas, atividade perifolicular e expansão nas fotos seriadas. O objetivo é preservar folículos viáveis, inclusive se o prurido já tiver melhorado.'
      ],
      research: 'Brepocitinibe foi avaliado em fase 2a em alopecias cicatriciais. Resultados de biomarcadores e índices de atividade exigem confirmação clínica. Ruxolitinibe tópico aparece em séries retrospectivas com terapias concomitantes. Esses dados não sustentam inclusão automática de um JAK nas prescrições de LPP, AFF ou CCCA.',
      sources: ['scalpBiopsy', 'brepo']
    },
    'folliculitis-decalvans': {
      tags: ['tufting', 'EADV', 'pústulas foliculares'],
      pages: '105–109',
      practice: [
        'Gradue atividade por pústulas, crostas e expansão. Fotografe a borda ativa, registre tufos com óstios compartilhados e considere cultura de pústula antes de antibiótico, especialmente em recidiva ou falha.',
        'O posicionamento EADV favorece antibiótico oral em atividade moderada ou intensa com pústulas/crostas. Isotretinoína é opção em atividade leve sem pústulas/crostas e em doença persistente conforme o cenário. Revise risco reprodutivo e evite sobreposição com tetraciclinas.',
        'Reveja diagnóstico, adesão e microbiologia nas recorrências antes de repetir cursos prolongados. As áreas estabelecidas de cicatriz não recuperam folículos.'
      ],
      sources: ['decalvans']
    },
    'telogen-effluvium': {
      tags: ['GLP-1', 'tirzepatida', 'semaglutida', 'perda ponderal'],
      pages: '16–17, 40–43 e 105–109',
      practice: [
        'Na queda após emagrecimento ou início de semaglutida/tirzepatida, registre início e ajustes da medicação, trajetória ponderal e ingestão proteico-calórica. Investigue também cirurgia, infecção, parto, restrição alimentar, outros fármacos e miniaturização concomitante.',
        'Peça exames dirigidos à história e ao exame. A associação observada com queda não cicatricial não define o mecanismo em cada paciente. Discuta eventual ajuste com o prescritor após avaliar benefício e risco.',
        'Queda abrupta nas primeiras semanas de quimioterapia citotóxica pede avaliação para eflúvio anágeno. Inflamação perifolicular ou perda de óstios exige investigação de alopecia cicatricial.'
      ],
      sources: ['glp1', 'oncology']
    },
    'tinea-capitis': {
      tags: ['kerion', 'fios em vírgula', 'fios em saca-rolhas'],
      pages: '4, 34–36 e 110–115',
      practice: [
        'Descamação focal com fios fraturados em criança merece micologia. Use fios em vírgula, saca-rolhas ou código Morse como pistas e colha, se possível, antes da primeira dose.',
        'Suspeita forte de quérion requer avaliação e início oportuno de antifúngico sistêmico sem aguardar a cultura. O xampu é adjuvante para transmissão. Avalie contatos e possíveis animais quando a exposição sugerir fonte zoonótica.'
      ],
      sources: ['tinea']
    },
    'traction-alopecia': {
      tags: ['fringe sign', 'franja preservada', 'cilindros peripilares'],
      pages: '50–53 e 110–115',
      practice: [
        'Pergunte por dor ou repuxamento após tranças, extensões, rabos e apliques. Negocie alternativas de menor tensão com a paciente. Cilindros peripilares, fios quebrados e franja preservada apoiam o diagnóstico na topografia correspondente.',
        'Rarefação no vértex, halo branco-acinzentado ou perda de óstios fora das zonas de tensão pedem investigação de CCCA ou outra cicatricial. Documente topografia e evolução antes de atribuir todo o quadro ao penteado.'
      ],
      sources: ['traction', 'ccca', 'biopsy']
    },
    'contact-dermatitis': {
      tags: ['dermatite de contato do couro cabeludo', 'PPD', 'teste de contato'],
      pages: '1–2',
      practice: [
        'Eczema palpebral, retroauricular, pré-auricular ou cervical pode vir do enxágue de cosméticos capilares. Examine essas áreas mesmo com pouco eczema no couro cabeludo.',
        'Registre rótulos, tinturas, alisantes, xampus, leave-ins e tratamentos tópicos. Em suspeita persistente, planeje teste de contato com série apropriada e produtos próprios preparados segundo o protocolo do serviço.'
      ],
      sources: ['contact']
    },
    'dermatite-contato-couro-cabeludo': {
      pages: '1–2',
      practice: [
        'Priorize PPD e derivados de tintura, isotiazolinonas, fragrâncias e, conforme exposição, cocamidopropil betaína e suas impurezas. Considere ativos e veículos dos tratamentos tópicos em uso.',
        'Interprete a relevância do teste pela composição e cronologia. Produtos rotulados como naturais, hipoalergênicos ou sem PPD exigem conferência de ingredientes. Alergia de contato a PPD, isoladamente, não fundamenta exclusões amplas de medicamentos.'
      ],
      sources: ['contact']
    },
    ccca: {
      pages: '105–109 e 110–115',
      practice: [
        'Em rarefação centrada no vértex, observe quebra, prurido, ardor, halo peripilar branco-acinzentado e perda de óstios. Pode coexistir com tração e alopecia androgenética. Considere a apresentação em diferentes fototipos.',
        'Selecione para biópsia área ativa com folículos residuais, guiada pela tricoscopia. Fixe locais comparáveis para fotos e medições em retornos.',
        'O consenso Delphi apoia anti-inflamatórios locais e redução de tensão mecânica. Escolha escalonamento conforme atividade. O minoxidil pode atuar como adjuvante nos fios viáveis.'
      ],
      research: 'As observações genéticas e os relatos de tratamento com agonistas de GLP-1 levantam hipóteses. Evite usá-los para atribuir causalidade individual ou indicar medicamento para CCCA.',
      sources: ['ccca', 'biopsy', 'scalpBiopsy']
    },
    'efluvio-anageno': {
      pages: '40–43 e 79–81',
      practice: [
        'Relacione o início da queda ao protocolo oncológico. Compare a cronologia com eflúvio telógeno e avalie outras alopecias por terapias-alvo ou imunoterapia quando houver placas, inflamação ou persistência.',
        'Converse sobre resfriamento do couro cabeludo com a Oncologia antes do início da quimioterapia elegível. O benefício depende do esquema e da elegibilidade. Após o tratamento, acompanhe a recuperação e encaminhe à tricologia se persistente ou atípica.'
      ],
      sources: ['oncology']
    },
    fapd: {
      pages: '5–7 e 36–37',
      practice: [
        'Em rarefação de padrão androgenético, investigue FAPD se houver escama perifolicular, eritema, ardor ou perda de óstios. A miniaturização pode coexistir com inflamação cicatricial.',
        'Procure folículos remanescentes com sinais de atividade para orientar a biópsia. Correlacione a distribuição e a histopatologia antes de atribuir o quadro exclusivamente a AGA ou LPP clássico.',
        'O tratamento visa estabilizar a inflamação e manejar a miniaturização remanescente. A evidência terapêutica é principalmente observacional.'
      ],
      research: 'Associações intradérmicas apresentadas em slides não sustentam protocolos de rotina. Em atividade inflamatória, priorize o controle da doença antes de considerar procedimentos eletivos.',
      sources: ['fapd', 'scalpBiopsy']
    },
    'aga-female': {
      tags: ['menopausa', 'minoxidil oral', 'hiperandrogenismo'],
      pages: '18–24, 43–46 e 105–109',
      practice: [
        'Na mulher com rarefação de padrão feminino, documente miniaturização e investigue perda rápida, sinais de hiperandrogenismo e exposição a testosterona ou anabolizantes. Reavalie o diagnóstico quando houver inflamação ou perda de óstios.',
        'O minoxidil oral em baixa dose é off-label para alopecia. Revise pressão arterial, história cardiovascular/renal, edema, palpitações, medicações e situação reprodutiva. Em crianças, o consenso pediátrico orienta seleção especializada e monitorização, com evidência ainda limitada.'
      ],
      research: 'Terapia hormonal da menopausa deve seguir a indicação própria e a avaliação de risco. Resultados iniciais de novos antiandrógenos e terapias regenerativas exigem confirmação de eficácia e segurança.',
      sources: ['minoxidil', 'pediatric']
    },
    'aga-male': {
      tags: ['anabolizantes', 'minoxidil oral', 'transplante capilar'],
      pages: '8–17, 20–24 e 110–111',
      practice: [
        'Confirme miniaturização e documente fronte, vértex e doadora. Pergunte sobre testosterona e anabolizantes quando a progressão for acelerada. Revise pressão, risco cardiovascular/renal e medicações se for considerar minoxidil oral off-label.',
        'Antes do transplante, avalie diagnóstico, estabilidade e reserva da área doadora. Use fotos comparáveis e tricoscopia para planejar preservação dos fios nativos.'
      ],
      research: 'Robótica e simulação 3D auxiliam etapas do procedimento e do planejamento. A palestra não apresentou comparações suficientes de sobrevida de enxertos. Bioimpressão e novos agentes regenerativos seguem em pesquisa.',
      sources: ['minoxidil', 'transplant']
    },
    'seborrheic-dermatitis': {
      tags: ['caspa', 'Malassezia', 'manutenção'],
      pages: '54–58 e 82–86',
      practice: [
        'Na crise, escolha veículo que alcance o couro cabeludo e seja compatível com a rotina de lavagem. Combine antifúngico tópico e anti-inflamatório de curto prazo conforme intensidade. Planeje manutenção intermitente para recidivas.',
        'Na falha persistente, reveja técnica, adesão e diagnósticos diferenciais. Eczema em pálpebras ou orelhas após uso de cosméticos sugere contato. Fios quebrados e alopecia focal sugerem tinea.'
      ],
      research: 'Estudos de microbioma e antioxidantes levantam hipóteses. A decisão de rotina continua baseada na clínica e na resposta a terapias validadas.',
      sources: ['seb', 'contact', 'tinea']
    },
    'scalp-psoriasis': {
      tags: ['psoríase do couro cabeludo', 'área especial'],
      pages: '86–91',
      practice: [
        'Documente prurido, escamas, extensão, unhas, artralgia e impacto funcional. Considere o couro cabeludo como área de alto impacto mesmo quando a superfície corporal total é pequena.',
        'Use veículo apropriado ao couro cabeludo e ensine a aplicação diretamente na pele. Na resposta insuficiente, reveja adesão, diagnósticos concorrentes e necessidade de escalonamento.'
      ],
      sources: ['psoriasis']
    }
  };

  diseases.push(
    {
      id: 'ccca', name: 'Alopecia cicatricial centrífuga central', area: 'Tricologia',
      category: 'Alopecias cicatriciais', tags: ['CCCA', 'vértex', 'alopecia cicatricial central centrífuga', 'fototipos altos'],
      summary: 'Alopecia cicatricial primária que tipicamente começa no vértex e se expande em direção à periferia.',
      clinic: 'Rarefação ou quebra central. Prurido, ardor e dor podem ocorrer. Examine expansão e doença concomitante em outras áreas.',
      diagnosis: 'Correlacione topografia, tricoscopia e histologia quando indicada. A redução de óstios sustenta cicatrização.',
      differentials: ['Alopecia androgenética feminina', 'Alopecia por tração', 'Líquen plano pilar', 'Lúpus discoide'],
      exams: 'Fotografia de vértex e mapeamento tricoscópico. Se dúvida, biópsia orientada por tricoscopia, com folículos remanescentes.',
      trichoscopy: 'Halo peripilar branco-acinzentado, fios quebrados, áreas brancas e perda de óstios. Compare vias e zonas do couro cabeludo.',
      treatment: 'Controle inflamação e preserve os folículos viáveis. Considere corticoide tópico ou intralesional conforme atividade e extensão, e escalonamento sistêmico especializado se houver progressão. Ajuste penteados tensionantes.',
      prescription: 'Plano individualizável\n• Documentar atividade, extensão e suspeitas concorrentes.\n• Selecionar anti-inflamatório conforme atividade e revisar eventos adversos.\n• Programar seguimento fotográfico.',
      alerts: 'Dano folicular estabelecido é permanente. Quebra central, inflamação ou progressão justificam avaliação precoce.',
      followup: 'Compare fotos, sintomas, extensão e sinais de atividade em intervalos mais curtos durante progressão.',
      references: [sources.ccca[0], sources.biopsy[0]]
    },
    {
      id: 'dermatite-contato-couro-cabeludo', name: 'Dermatite de contato alérgica do couro cabeludo', area: 'Tricologia',
      category: 'Dermatoses inflamatórias', tags: ['PPD', 'rinse-off', 'tintura', 'eczema palpebral', 'patch test'],
      summary: 'Eczema relacionado a alérgenos capilares. O contato durante o enxágue pode levar a lesões na face, pálpebras, orelhas ou pescoço.',
      clinic: 'Prurido, ardor, descamação ou eczema após tintura, xampu, alisante, adesivo capilar ou exposição a medicamentos tópicos.',
      diagnosis: 'Reconstrua a exposição e confirme suspeita alérgica por teste de contato, interpretado em contexto clínico.',
      differentials: ['Dermatite de contato irritativa', 'Dermatite seborreica', 'Psoríase do couro cabeludo', 'Dermatite atópica', 'Tinea capitis'],
      exams: 'Leve embalagens e listas INCI à avaliação. Escolha série padrão e complementares e avalie produtos próprios com preparo supervisionado.',
      trichoscopy: 'Escama superficial e eritema podem ser vistos e são inespecíficos. Priorize padrão de distribuição, cronologia e teste de contato.',
      treatment: 'Afastar exposições suspeitas enquanto investiga. Controlar eczema com terapia apropriada à localização e orientar substitutos por composição após teste.',
      prescription: 'Plano individualizável\n• Listar produtos suspeitos e orientar alternativas temporárias.\n• Individualizar tratamento tópico para couro cabeludo, face ou pálpebras.\n• Planejar teste de contato quando indicado.',
      alerts: 'Edema associado a dispneia, disfonia ou sintomas sistêmicos após exposição requer avaliação de urgência. Evite reexposição caseira após reação importante.',
      followup: 'Revise resposta à evicção, relevância clínica dos testes e exposição inadvertida a ingredientes relacionados.',
      references: [sources.contact[0]]
    },
    {
      id: 'fapd', name: 'Alopecia fibrosante em distribuição de padrão', area: 'Tricologia',
      category: 'Alopecias cicatriciais', tags: ['FAPD', 'alopecia cicatricial em padrão androgenético', 'miniaturização'],
      summary: 'Alopecia cicatricial inflamatória que se distribui em padrão semelhante ao da alopecia androgenética.',
      clinic: 'Rarefação em áreas de padrão androgenético, com possível escama perifolicular, eritema, ardor ou prurido.',
      diagnosis: 'Combine padrão clínico, tricoscopia e biópsia de área representativa com atividade quando necessária.',
      differentials: ['Alopecia androgenética', 'Líquen plano pilar clássico', 'Alopecia fibrosante frontal', 'Alopecia cicatricial centrífuga central'],
      exams: 'Faça mapeamento fotográfico e tricoscópico. Considere biópsia onde coexistem sinais de atividade e folículos remanescentes.',
      trichoscopy: 'Miniaturização e variabilidade do calibre junto a escama/eritema perifolicular e perda focal de óstios.',
      treatment: 'Controle da atividade inflamatória conforme extensão e progressão. Considere terapias adjuvantes para o componente de miniaturização em fios viáveis.',
      prescription: 'Plano individualizável\n• Documentar inflamação, perda de óstios e miniaturização.\n• Considerar terapia anti-inflamatória e seguimento especializado.\n• Reavaliar atividade e densidade longitudinalmente.',
      alerts: 'A progressão cicatricial pode ser irreversível. Rarefação com perda de óstios ou inflamação persistente exige reavaliação diagnóstica.',
      followup: 'Compare áreas fixas quanto a extensão, sinais perifoliculares, sintomas e densidade dos fios remanescentes.',
      references: [sources.fapd[0], sources.scalpBiopsy[0]]
    },
    {
      id: 'efluvio-anageno', name: 'Eflúvio anágeno e alopecia associada à quimioterapia', area: 'Tricologia',
      category: 'Alopecias não cicatriciais', tags: ['oncologia', 'taxanos', 'resfriamento do couro cabeludo', 'alopecia medicamentosa'],
      summary: 'Queda abrupta associada à interrupção do crescimento do fio, típica de alguns esquemas citotóxicos.',
      clinic: 'Perda difusa e rápida após início do tratamento. Registre regime oncológico, cronologia, extensão e impacto psicossocial.',
      diagnosis: 'Correlacione cronologia e padrão com o agente. Reavalie se houver placas, descamação, pústulas, cicatriz ou ausência de recuperação esperada.',
      differentials: ['Eflúvio telógeno', 'Alopecia androgenética desmascarada', 'Alopecia areata', 'Alopecia associada à imunoterapia ou terapia-alvo'],
      exams: 'Na apresentação típica, avaliação clínica e tricoscópica. Testes ou biópsia conforme hipótese de apresentação persistente, inflamatória ou atípica.',
      trichoscopy: 'Podem ocorrer fios distróficos ou quebrados e pontos pretos. Interprete em conjunto com a exposição e a cronologia.',
      treatment: 'Coordene prevenção e suporte com Oncologia. Considere resfriamento do couro cabeludo conforme elegibilidade e protocolo. Ofereça orientação sobre autocuidado, camuflagem e impacto psicossocial.',
      prescription: 'Plano individualizável\n• Registrar esquema antineoplásico e fotos basais.\n• Discutir medidas preventivas e suporte com a equipe assistente.\n• Programar revisão da recuperação.',
      alerts: 'Alopecia persistente pode ocorrer com alguns esquemas. Qualquer ajuste da terapia antineoplásica deve ser definido com a Oncologia.',
      followup: 'Acompanhe a recuperação após o fim do tratamento e investigue rarefação persistente ou padrão atípico.',
      references: [sources.oncology[0]]
    }
  );

  for (const disease of diseases) {
    const review = reviews[disease.id];
    if (!review) continue;
    disease.tags = [...new Set([...disease.tags, ...(review.tags || [])])];
    disease.congressReview = {
      pages: review.pages,
      practice: review.practice,
      research: review.research,
      sources: review.sources.map(key => sources[key])
    };
  }
})();
