(() => {
  const katoulis = ['Katoulis et al. (2025)', 'https://doi.org/10.3390/jcm14041195'];
  const brunetti = ['Brunetti et al. (2026) · coleção de Cosimo Misciali', 'https://doi.org/10.3390/dermatopathology13030044'];
  const aga = ['biopsy1.jpg', 'Clínica, tricoscopia e histologia', 'Rarefação clínica, heterogeneidade do calibre dos fios e miniaturização folicular na biópsia. Painéis A–D.', brunetti, 1, 550, 414];
  window.DT_CLINICAL_IMAGES = {
    'aga-male': aga,
    'aga-female': aga,
    'lpp': ['jcm3.jpg', 'Clínica e tricoscopia', 'Placas cicatriciais confluentes (A). Observe eritema violáceo (setas) e escama perifolicular (círculos) em B.', katoulis, 3, 550, 330],
    'alopecia-areata': ['jcm4.jpg', 'Clínica e tricoscopia', 'Placa no vértex (A). Em B, pontos amarelos (círculo), fios em ponto de exclamação (seta azul) e fios curtos em repilação (seta preta).', katoulis, 4, 550, 334],
    'folliculitis-decalvans': ['jcm5.jpg', 'Clínica e tricoscopia', 'Placa cicatricial (A). Em B, tufos foliculares (setas pretas) e escamas amareladas (setas azuis).', katoulis, 5, 550, 299],
    'trichotillomania': ['jcm6.jpg', 'Clínica e tricoscopia', 'Placa temporal (A). Em B, pontos pretos (círculo), fios de diferentes comprimentos (setas pretas) e fios em chama (seta azul).', katoulis, 6, 550, 326],
    'cutaneous-lupus': ['biopsy5.jpg', 'Clínica, tricoscopia e histologia', 'Exemplo de lúpus discoide do couro cabeludo. Observe tampões foliculares, perda de óstios, telangiectasias e pontos vermelhos no painel B. Os painéis C–F mostram a histologia.', brunetti, 5, 550, 278],
    'tinea-capitis': ['tinea.jpg', 'Clínica e tricoscopia a 20×', 'Placa no couro cabeludo (A). Em B, fio em vírgula (seta azul), ponto preto (seta preta), fios quebrados (seta verde) e escama branca (seta branca).', ['El-Taweel et al. (2014)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4082839/#fig1'], 1, 600, 1221],
    'ffa': ['ffa.jpg', 'Tricoscopia da linha frontal e da sobrancelha', 'Em A, eritema e hiperqueratose perifoliculares, áreas brancas e perda de óstios. Em B, rarefação da sobrancelha com pontos foliculares vermelhos.', ['Porriño-Bustamante et al. (2021)', 'https://doi.org/10.3390/jcm10091805'], 4, 550, 204]
  };
})();
