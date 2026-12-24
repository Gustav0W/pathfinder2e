/* Textos das ancestralidades, escritos com palavras próprias.
   Os números (PV, tamanho, deslocamento, atributos, visão, idiomas) vêm de js/anc-stats.js.
   s = slug da página, en = nome no AoN (chave em ANC_STATS), v = herança versátil, d = dificuldade (1 a 3). */
window.ANCESTRIES = [
{s:'humano',en:'Human',pt:'Humano',d:1,
 tag:'O povo mais comum e versátil. Combina com qualquer classe.',
 what:'Os humanos existem em todo canto de Golarion e se adaptam a tudo. Em regras, isso aparece como flexibilidade: dois aumentos de atributo livres, uma herança que dá um talento geral ou uma perícia extra, e acesso a quase todas as heranças versáteis. São ótimos para quem não sabe o que escolher.',
 good:['Qualquer classe','Fighter','Clérigo','Wizard'],
 her:[['Versatile Human','Humano Versátil','Ganha um talento geral extra no nível 1. Ótimo para pegar Robustez (Toughness) ou Pé Ligeiro (Fleet).'],['Skilled Human','Humano Habilidoso','Fica treinado em uma perícia extra, que depois vira especialista.']],
 feats:[['Natural Ambition','Ganha um talento de classe extra de nível 1.'],['Adapted Cantrip','Aprende um truque de outra tradição de magia.'],['Unconventional Weaponry','Fica treinado em uma arma incomum.']],
 tips:['Se estiver em dúvida, escolha humano com Humano Versátil.','Ambição Natural (Natural Ambition) é o talento mais forte para começar.','Humanos podem ter heranças versáteis como aiuvarin (meio-elfo) e dromaar (meio-orc).']},

{s:'anao',en:'Dwarf',pt:'Anão',d:1,
 tag:'Resistente, teimoso e acostumado ao subterrâneo.',
 what:'Os anões são baixos, fortes e muito difíceis de derrubar. Começam com bastante PV, enxergam no escuro e recebem uma arma ou ferramenta de clã. Em troca, são lentos e têm uma penalidade em Carisma. São perfeitos para a linha de frente ou para clérigos que precisam aguentar o tranco.',
 good:['Fighter','Clérigo','Campeão','Bárbaro'],
 her:[['Rock Dwarf','Anão da Rocha','Muito difícil de empurrar ou derrubar.'],['Strong-Blooded Dwarf','Anão de Sangue Forte','Resiste a venenos e se recupera mais rápido deles.'],['Forge Dwarf','Anão da Forja','Resiste ao fogo e aguenta calor extremo.'],['Death Warden Dwarf','Anão Guardião da Morte','Protegido contra efeitos de morte e de vazio.'],['Ancient-Blooded Dwarf','Anão de Sangue Antigo','Uma reação para resistir melhor a magias.']],
 feats:[['Dwarven Weapon Familiarity','Treino com armas anãs, como o machado de batalha e o martelo de guerra.'],['Rock Runner','Anda sem dificuldade sobre terreno de pedra.'],['Unburdened Iron','Armadura pesada e carga não deixam você mais lento.']],
 tips:['O deslocamento menor (20 pés) é a maior desvantagem. Unburdened Iron ajuda.','Anão é ótimo com armadura pesada.','A penalidade em Carisma pesa pouco em classes de combate.']},

{s:'elfo',en:'Elf',pt:'Elfo',d:1,
 tag:'Rápido, perceptivo e vive séculos.',
 what:'Os elfos têm vida longa, uma ligação forte com magia e com a natureza, e são mais rápidos que a maioria dos povos. Têm visão na penumbra e bônus em Destreza e Inteligência, mas são frágeis. Combinam com wizards, arqueiros e personagens ágeis.',
 good:['Wizard','Ranger','Rogue','Swashbuckler'],
 her:[['Woodland Elf','Elfo da Floresta','Escala árvores e se esconde em mato com facilidade.'],['Seer Elf','Elfo Vidente','Detecta magia e ganha um truque.'],['Cavern Elf','Elfo das Cavernas','Visão no escuro em vez de visão na penumbra.'],['Whisper Elf','Elfo Sussurrante','Escuta muito bem e localiza inimigos escondidos.'],['Ancient Elf','Elfo Ancestral','Ganha a dedicação de um arquétipo de classe.'],['Arctic Elf','Elfo Ártico','Resiste ao frio.']],
 feats:[['Elven Weapon Familiarity','Treino com arco longo, arco curto e rapieira.'],['Nimble Elf','+5 pés de deslocamento.'],['Otherworldly Magic','Um truque arcano que você pode usar à vontade.']],
 tips:['Com só 6 PV, elfo combina melhor com classes que ficam atrás.','Nimble Elf deixa você com 35 pés de velocidade.','Elfo das Cavernas resolve a falta de visão no escuro.']},

{s:'gnomo',en:'Gnome',pt:'Gnomo',d:2,
 tag:'Curioso, mágico e vindo do mundo das fadas.',
 what:'Os gnomos vieram do Primeiro Mundo, o plano das fadas. Precisam de novidade para viver bem e têm um talento natural para magia primal e oculta. São pequenos, com visão na penumbra e bônus em Constituição e Carisma. Combinam com conjuradores de Carisma e com qualquer personagem excêntrico.',
 good:['Feiticeiro','Bardo','Oráculo','Witch'],
 her:[['Wellspring Gnome','Gnomo da Fonte','Um truque de uma tradição à sua escolha.'],['Fey-touched Gnome','Gnomo Tocado pelas Fadas','Um truque primal que pode ser trocado.'],['Chameleon Gnome','Gnomo Camaleão','Muda a cor do corpo para se esconder.'],['Sensate Gnome','Gnomo Sensitivo','Sente o cheiro de criaturas próximas.'],['Umbral Gnome','Gnomo Umbral','Visão no escuro.']],
 feats:[['First World Magic','Um truque primal à vontade.'],['Gnome Obsession','Uma perícia de Conhecimento que melhora sozinha.'],['Animal Accomplice','Ganha um familiar.']],
 tips:['Bom para quem quer magia extra em qualquer classe.','Tem penalidade em Força: evite classes que dependem dela.','Visão na penumbra não funciona no escuro total. Gnomo Umbral resolve.']},

{s:'goblin',en:'Goblin',pt:'Goblin',d:2,
 tag:'Caótico, criativo e resistente a coisas nojentas.',
 what:'Os goblins são pequenos, rápidos para aprender e cheios de energia. São famosos por adorar fogo e canções e por desconfiar de cavalos, cachorros e da escrita. Têm visão no escuro e bônus em Destreza e Carisma, mas pouco PV. São muito divertidos de interpretar.',
 good:['Rogue','Alquimista','Feiticeiro','Gunslinger'],
 her:[['Unbreakable Goblin','Goblin Inquebrável','Mais PV (10 no total) e sofre menos dano de queda.'],['Charhide Goblin','Goblin Couro-Queimado','Resiste ao fogo.'],['Irongut Goblin','Goblin Bucho de Ferro','Come quase qualquer coisa sem ficar doente.'],['Razortooth Goblin','Goblin Dente-de-Navalha','Ganha uma mordida como ataque desarmado.'],['Snow Goblin','Goblin da Neve','Resiste ao frio.']],
 feats:[['Burn It!','Dano extra com fogo.'],['Goblin Scuttle','Uma reação para dar um Passo quando um aliado se aproxima.'],['Very Sneaky','Anda mais longe furtivamente.']],
 tips:['Goblin Inquebrável compensa o PV baixo.','Combina muito bem com bombas de alquimista.','Converse com o grupo: o jeito goblin pode causar confusão.']},

{s:'halfling',en:'Halfling',pt:'Halfling',d:1,
 tag:'Pequeno, sortudo e discreto.',
 what:'Os halflings vivem no meio de outros povos e passam despercebidos. São pequenos, otimistas e têm uma sorte que os livra de situações ruins. Recebem bônus em Destreza e Sabedoria, com penalidade em Força. Combinam com rogues, bardos e rangers.',
 good:['Rogue','Bardo','Ranger','Investigador'],
 her:[['Gutsy Halfling','Halfling Corajoso','Resiste muito bem a efeitos de medo.'],['Hillock Halfling','Halfling das Colinas','Cura mais ao descansar e com Medicina.'],['Nomadic Halfling','Halfling Nômade','Aprende idiomas extras.'],['Twilight Halfling','Halfling do Crepúsculo','Visão na penumbra.'],['Wildwood Halfling','Halfling da Mata','Anda sem dificuldade por mato e floresta.']],
 feats:[['Halfling Luck','Uma vez por dia, rola de novo um teste que falhou.'],['Halfling Weapon Familiarity','Treino com funda e espada curta.'],['Sure Feet','Não fica desprevenido ao se equilibrar ou escalar.']],
 tips:['Halfling Luck salva o personagem nos piores momentos.','Ótimo para Furtividade: ser pequeno ajuda a se esconder.','Sabedoria alta melhora a Percepção.']},

{s:'leshy',en:'Leshy',pt:'Leshy',d:2,
 tag:'Espírito da natureza com corpo de planta, fungo ou cabaça.',
 what:'Os leshys são espíritos da natureza que ganharam um corpo de planta. Não precisam comer como os outros povos e se dão bem com druidas e com o mundo selvagem. São pequenos e têm bônus em Constituição e Sabedoria. A herança define do que o seu corpo é feito.',
 good:['Druida','Clérigo','Animist','Ranger'],
 her:[['Leaf Leshy','Leshy de Folha','Cai devagar e não sofre dano de queda.'],['Gourd Leshy','Leshy de Cabaça','Pode guardar um item dentro da cabeça.'],['Fungus Leshy','Leshy de Fungo','Visão no escuro.'],['Vine Leshy','Leshy de Trepadeira','Escala com facilidade.'],['Root Leshy','Leshy de Raiz','Mais PV e difícil de derrubar.'],['Cactus Leshy','Leshy de Cacto','Espinhos que funcionam como ataque.']],
 feats:[['Seedpod','Atira uma semente que atrapalha o alvo.'],['Grasping Reach','Seus braços alcançam mais longe.'],['Verdant Voice','Conversa com plantas.']],
 tips:['Escolha a herança pela imagem do personagem: são todas bem diferentes.','Ótimo para druidas e conjuradores primais.','Leshys têm penalidade em Inteligência.']},

{s:'orc',en:'Orc',pt:'Orc',d:1,
 tag:'Forte, difícil de derrubar e enxerga no escuro.',
 what:'Os orcs vêm de uma cultura que valoriza a força e a sobrevivência. Têm muito PV, visão no escuro e dois aumentos de atributo livres, sem penalidade. São excelentes na linha de frente e em qualquer classe física.',
 good:['Bárbaro','Fighter','Guardião','Monge'],
 her:[['Hold-Scarred Orc','Orc Marcado','Mais PV e o talento Diehard (aguenta mais antes de morrer).'],['Badlands Orc','Orc das Terras Áridas','Descansa menos e resiste ao calor.'],['Battle-Ready Orc','Orc Pronto para a Batalha','Treinado em Intimidação e com um talento de perícia.'],['Deep Orc','Orc das Profundezas','Bom em terreno subterrâneo.'],['Grave Orc','Orc da Sepultura','Resiste a energia de vazio e a doenças.'],['Rainfall Orc','Orc da Chuva','Bom para nadar e resiste a doenças.'],['Winter Orc','Orc do Inverno','Resiste ao frio.']],
 feats:[['Orc Ferocity','Uma vez por dia, fica com 1 PV em vez de cair.'],['Orc Weapon Familiarity','Treino com o machado e a espada-falx dos orcs.'],['Iron Fists','Socos mais fortes.']],
 tips:['Orc Ferocity é um dos melhores talentos de nível 1 do jogo.','Os dois aumentos livres deixam o orc bom em qualquer classe.','Combina com quase todo personagem de linha de frente.']},

{s:'catfolk',en:'Catfolk',pt:'Catfolk',d:2,
 tag:'Ágil, curioso e sempre cai de pé.',
 what:'Os catfolk são um povo felino: humanoides com traços de gato que adoram explorar e contar histórias. São rápidos, têm visão na penumbra e recebem bônus em Destreza e Carisma. A habilidade de cair de pé reduz o dano de queda.',
 good:['Swashbuckler','Rogue','Bardo','Ranger'],
 her:[['Clawed Catfolk','Catfolk com Garras','Ganha um ataque de garras.'],['Hunting Catfolk','Catfolk Caçador','Sente cheiros e rastreia bem.'],['Jungle Catfolk','Catfolk da Selva','Anda sem dificuldade em mata fechada.'],['Nine Lives Catfolk','Catfolk de Sete Vidas','Mais difícil de morrer.'],['Sharp-Eared Catfolk','Catfolk de Orelha Aguçada','Escuta muito bem.'],['Winter Catfolk','Catfolk do Inverno','Resiste ao frio.'],['Liminal Catfolk','Catfolk Liminar','Ligado a lugares de passagem e ao oculto.']],
 feats:[['Cat\'s Luck','Uma vez por dia, rola de novo um teste de Reflexos.'],['Catfolk Weapon Familiarity','Treino com armas de lâmina curva.'],['Well-Met Traveler','Bom em conversas com desconhecidos.']],
 tips:['A herança Nine Lives Catfolk aumenta a sobrevivência.','Bom para personagens de Destreza e Carisma.','É incomum: confirme com o mestre.']},

{s:'hobgoblin',en:'Hobgoblin',pt:'Hobgoblin',d:2,
 tag:'Disciplinado, organizado e bom em táticas.',
 what:'Os hobgoblins são parentes maiores dos goblins e valorizam disciplina, planejamento e trabalho em grupo. Têm visão no escuro e bônus em Constituição e Inteligência. São bons soldados e combinam com alquimistas e classes táticas.',
 good:['Commander','Alquimista','Fighter','Inventor'],
 her:[['Elfbane Hobgoblin','Hobgoblin Mata-Elfos','Resiste melhor a magias.'],['Runtboss Hobgoblin','Hobgoblin Chefe','Bom em liderar e intimidar goblins.'],['Smokeworker Hobgoblin','Hobgoblin da Fumaça','Resiste ao fogo e enxerga através da fumaça.'],['Warmarch Hobgoblin','Hobgoblin de Marcha','Marcha por mais tempo sem se cansar.'],['Warrenbred Hobgoblin','Hobgoblin dos Túneis','Bom em espaços apertados.'],['Shortshanks Hobgoblin','Hobgoblin Baixinho','Menor e mais ágil.']],
 feats:[['Alchemical Scholar','Aprende fórmulas alquímicas.'],['Hobgoblin Weapon Familiarity','Treino com armas tradicionais hobgoblins.'],['Leech-Clip','Prende o inimigo com uma arma de haste.']],
 tips:['Ótimo para quem gosta de planejar.','Inteligência alta também dá mais perícias.','É incomum: confirme com o mestre.']},

{s:'kholo',en:'Kholo',pt:'Kholo',d:2,
 tag:'Povo hiena (os antigos gnolls), caçador em bando com faro poderoso.',
 what:'Os kholos (chamados de gnolls nas edições antigas) são humanoides com traços de hiena que valorizam a família e a caça em grupo. Têm visão na penumbra, mordida e bônus em Força e Inteligência. Combinam com classes de combate que gostam de flanquear junto com os aliados.',
 good:['Bárbaro','Ranger','Fighter','Thaumaturge'],
 her:[['Great Kholo','Grande Kholo','Maior e mais forte.'],['Dog Kholo','Kholo Cão','Faro aguçado.'],['Ant Kholo','Kholo Formiga','Pequeno e resistente.'],['Cave Kholo','Kholo das Cavernas','Visão no escuro.'],['Sweetbreath Kholo','Kholo Hálito-Doce','Bom em conversas.'],['Winter Kholo','Kholo do Inverno','Resiste ao frio.'],['Witch Kholo','Kholo Bruxo','Imita vozes e tem um pouco de magia.']],
 feats:[['Hyena Familiar','Ganha um familiar hiena.'],['Kholo Weapon Familiarity','Treino com armas típicas kholo.'],['Pack Hunter','Melhor ao Ajudar um aliado.']],
 tips:['Bom em grupo: combina com flanquear.','Tem penalidade em Sabedoria.','É incomum: confirme com o mestre.']},

{s:'kobold',en:'Kobold',pt:'Kobold',d:2,
 tag:'Pequeno, astuto e ligado aos dragões.',
 what:'Os kobolds são pequenos humanoides reptilianos que se dizem parentes dos dragões. Vivem em túneis cheios de armadilhas e têm visão no escuro. Recebem bônus em Destreza e Carisma, com penalidade em Constituição. Combinam com feiticeiros de linhagem dracônica e com rogues.',
 good:['Feiticeiro','Rogue','Bardo','Cineticista'],
 her:[['Dragonscaled Kobold','Kobold de Escamas Dracônicas','Resiste a um tipo de dano de dragão.'],['Spellhorn Kobold','Kobold Chifre-Mágico','Ganha um truque arcano.'],['Strongjaw Kobold','Kobold Mandíbula-Forte','Mordida como ataque.'],['Venomtail Kobold','Kobold Cauda-Venenosa','Veneno na cauda.'],['Cavernstalker Kobold','Kobold Caçador das Cavernas','Escala e anda bem em túneis.'],['Elementheart Kobold','Kobold Coração Elemental','Sopro elemental.'],['Tunnelflood Kobold','Kobold das Enchentes','Nada bem.']],
 feats:[['Kobold Breath','Um sopro dracônico de área.'],['Snare Setter','Bom com armadilhas.'],['Dragon\'s Presence','Resiste ao medo e pode intimidar.']],
 tips:['Kobold Breath dá dano em área logo no nível 1.','Tem pouco PV: fique atrás.','É incomum: confirme com o mestre.']},

{s:'lizardfolk',en:'Lizardfolk',pt:'Lizardfolk',d:2,
 tag:'Paciente, bom nadador e com garras.',
 what:'Os lizardfolk (que se chamam de iruxi) são um povo-lagarto muito antigo, paciente e prático. Nadam bem, seguram a respiração por muito tempo e têm garras. Recebem bônus em Força e Sabedoria, com penalidade em Inteligência. Combina com druidas, monges e bárbaros.',
 good:['Druida','Monge','Bárbaro','Ranger'],
 her:[['Cliffscale Lizardfolk','Lagarto Escama-de-Penhasco','Escala muito bem.'],['Cloudleaper Lizardfolk','Lagarto Salta-Nuvens','Plana durante quedas.'],['Frilled Lizardfolk','Lagarto de Gola','Intimida abrindo a gola.'],['Sandstrider Lizardfolk','Lagarto do Deserto','Resiste ao calor e aguenta sem água.'],['Unseen Lizardfolk','Lagarto Invisível','Muda de cor para se esconder.'],['Wetlander Lizardfolk','Lagarto do Pântano','Nada ainda melhor.'],['Woodstalker Lizardfolk','Lagarto da Floresta','Bom em árvores.']],
 feats:[['Lizardfolk Lore','Conhecimento extra.'],['Marsh Runner','Anda sem dificuldade em pântano.'],['Parthenogenic Hatchling','Mais resistente a doenças.']],
 tips:['As garras ajudam quem luta desarmado.','Bom em campanhas com água e pântano.','É incomum: confirme com o mestre.']},

{s:'ratfolk',en:'Ratfolk',pt:'Ratfolk',d:2,
 tag:'Esperto, prático e com bochechas que funcionam como bolsos.',
 what:'Os ratfolk (que se chamam de ysoki) são um povo-rato pequeno, curioso e muito bom em negociar e fazer coisas. Podem guardar objetos nas bochechas. Recebem bônus em Destreza e Inteligência, com penalidade em Força. Combina com alquimistas, inventores e investigadores.',
 good:['Alquimista','Inventor','Investigador','Wizard'],
 her:[['Deep Rat','Rato das Profundezas','Visão no escuro.'],['Desert Rat','Rato do Deserto','Corre muito rápido de quatro patas.'],['Longsnout Rat','Rato Focinho-Longo','Faro aguçado.'],['Sewer Rat','Rato de Esgoto','Resiste a venenos e doenças.'],['Shadow Rat','Rato das Sombras','Bom em se esconder e intimidar.'],['Snow Rat','Rato da Neve','Resiste ao frio.'],['Tunnel Rat','Rato de Túnel','Passa por espaços apertados.']],
 feats:[['Cheek Pouches','Guarda mais itens nas bochechas.'],['Tinkering Fingers','Conserta coisas sem ferramentas.'],['Rat Familiar','Ganha um familiar rato.']],
 tips:['Ótimo para classes de Inteligência.','Pouco PV: fique atrás.','É incomum: confirme com o mestre.']},

{s:'tengu',en:'Tengu',pt:'Tengu',d:2,
 tag:'Povo-corvo com bico afiado e muita lábia.',
 what:'Os tengus são humanoides com traços de corvo, conhecidos por serem viajantes, espertos e bons com espadas. Têm bico, visão na penumbra e bônus em Destreza. A herança pode dar voo planado, garras ou resistência a raios.',
 good:['Swashbuckler','Rogue','Ranger','Magus'],
 her:[['Skyborn Tengu','Tengu Nascido no Céu','Plana durante quedas.'],['Stormtossed Tengu','Tengu da Tempestade','Resiste a eletricidade.'],['Taloned Tengu','Tengu de Garras','Garras como ataque.'],['Dogtooth Tengu','Tengu Dente-de-Cão','Mordida mais forte.'],['Jinxed Tengu','Tengu Azarado','Resiste a maldições e azar.'],['Mountainkeeper Tengu','Tengu Guardião das Montanhas','Ligação espiritual com montanhas.'],['Wavediver Tengu','Tengu Mergulhador','Nada bem.']],
 feats:[['Tengu Weapon Familiarity','Treino com espadas e katanas.'],['One Toe in the Grave','Resiste melhor a efeitos de morte.'],['Squawk!','Cobre um erro social com um grasnado.']],
 tips:['Familiaridade com espadas tengu é ótima para swashbucklers.','Tem pouco PV: considere a herança que ajuda nisso.','É incomum: confirme com o mestre.']},

{s:'tripkee',en:'Tripkee',pt:'Tripkee',d:2,
 tag:'Povo-sapo pequeno que pula e escala com facilidade.',
 what:'Os tripkees são pequenos humanoides parecidos com sapos, que vivem em florestas úmidas. Pulam longe, escalam bem e têm visão na penumbra. Recebem bônus em Destreza e Sabedoria, com penalidade em Força. Combinam com rangers e druidas.',
 good:['Ranger','Druida','Rogue','Monge'],
 her:[['Poisonhide Tripkee','Tripkee Pele-Venenosa','A pele envenena quem te toca.'],['Riverside Tripkee','Tripkee Ribeirinho','Nada bem.'],['Snaptongue Tripkee','Tripkee Língua-Rápida','Pega objetos com a língua.'],['Stickytoe Tripkee','Tripkee Dedo-Grudento','Escala qualquer coisa.'],['Thickskin Tripkee','Tripkee Pele-Grossa','Resiste a venenos.'],['Windweb Tripkee','Tripkee Membrana-de-Vento','Plana durante quedas.']],
 feats:[['Tripkee Lore','Conhecimento extra.'],['Croak','Um som que ajuda aliados.'],['Hop Up','Levanta do chão rapidinho.']],
 tips:['Mobilidade excelente para explorar.','Pouco PV: fique atrás.','É incomum: confirme com o mestre.']},

{s:'aiuvarin',en:'Aiuvarin',pt:'Aiuvarin',v:1,d:1,
 tag:'Herança versátil: descendente de elfo e de outro povo.',
 what:'Aiuvarin é uma herança versátil: você escolhe outra ancestralidade (normalmente humano) e usa esta herança no lugar da herança normal. Ganha visão na penumbra e pode pegar talentos de elfo além dos da sua ancestralidade. É o "meio-elfo" do Remaster.',
 good:['Qualquer classe'],her:[],
 feats:[['Elf Atavism','Ganha uma herança de elfo.'],['Elven Weapon Familiarity','Treino com armas élficas.']],
 tips:['Usado quase sempre com humano.','Dá acesso aos talentos de duas ancestralidades.','Visão na penumbra é uma ótima melhora para humanos.']},

{s:'dromaar',en:'Dromaar',pt:'Dromaar',v:1,d:1,
 tag:'Herança versátil: descendente de orc e de outro povo.',
 what:'Dromaar é uma herança versátil: você escolhe outra ancestralidade (normalmente humano) e usa esta herança no lugar da herança normal. Ganha visão na penumbra e pode pegar talentos de orc, como Orc Ferocity. É o "meio-orc" do Remaster.',
 good:['Bárbaro','Fighter','Campeão'],her:[],
 feats:[['Orc Ferocity','Uma vez por dia, fica com 1 PV em vez de cair.']],
 tips:['Humano com Dromaar dá acesso a Orc Ferocity.','Ótimo para a linha de frente.','Visão na penumbra ajuda muito.']},

{s:'changeling',en:'Changeling',pt:'Changeling',v:1,d:2,
 tag:'Herança versátil: filho de uma bruxa-hag.',
 what:'Changelings nasceram de uma hag, uma bruxa monstruosa, e de outra pessoa. Têm olhos de cores diferentes, enxergam no escuro e às vezes ouvem o chamado da mãe. É uma herança versátil que combina com qualquer ancestralidade.',
 good:['Witch','Feiticeiro','Oráculo'],her:[],feats:[],
 tips:['Ótimo gancho de história com o mestre.','Visão no escuro ajuda qualquer personagem.','É incomum: confirme com o mestre.']},

{s:'nephilim',en:'Nephilim',pt:'Nephilim',v:1,d:2,
 tag:'Herança versátil: sangue celestial, infernal ou de outro plano.',
 what:'Os nephilim têm um ancestral de outro plano, como um anjo, um demônio ou um diabo. Isso aparece no corpo: asas pequenas, chifres, olhos brilhantes. Enxergam no escuro e podem pegar talentos ligados à sua origem. Substitui o aasimar e o tiefling do 1e.',
 good:['Campeão','Clérigo','Feiticeiro'],her:[],feats:[],
 tips:['Escolha a origem planar para dar sabor ao personagem.','Visão no escuro ajuda qualquer personagem.','É incomum: confirme com o mestre.']},

{s:'dhampir',en:'Dhampir',pt:'Dhampir',v:1,d:2,
 tag:'Herança versátil: meio-vampiro.',
 what:'Dhampirs têm sangue de vampiro. Enxergam no escuro e são curados por energia de vazio e feridos por energia vital, o que muda como a cura funciona neles. É uma herança versátil com muito sabor sombrio.',
 good:['Rogue','Feiticeiro','Necromancer'],her:[],feats:[],
 tips:['Cuidado: a magia Curar (Heal) normal machuca você.','Converse com o clérigo do grupo.','É incomum: confirme com o mestre.']},

{s:'dragonblood',en:'Dragonblood',pt:'Dragonblood',v:1,d:2,
 tag:'Herança versátil: um dragão na sua linhagem.',
 what:'Personagens dragonblood descendem de um dragão. Têm escamas, olhos ou chifres dracônicos e podem pegar talentos de sopro e de resistência. É uma herança versátil que combina com qualquer ancestralidade.',
 good:['Feiticeiro','Bárbaro','Campeão'],her:[],feats:[],
 tips:['Combina com a linhagem dracônica do feiticeiro.','Escolha o tipo de dragão pelo elemento.','É incomum: confirme com o mestre.']},

{s:'duskwalker',en:'Duskwalker',pt:'Duskwalker',v:1,d:2,
 tag:'Herança versátil: alma ligada aos psicopompos, guardiões dos mortos.',
 what:'Os duskwalkers renasceram com a ajuda dos psicopompos, os guardiões das almas. São inimigos naturais de mortos-vivos e não podem se tornar um deles. Enxergam no escuro.',
 good:['Thaumaturge','Clérigo','Campeão'],her:[],feats:[],
 tips:['Ótimo em campanhas com mortos-vivos.','Visão no escuro ajuda qualquer personagem.','É incomum: confirme com o mestre.']}
];

window.ATTR={Strength:'Força',Dexterity:'Destreza',Constitution:'Constituição',Intelligence:'Inteligência',Wisdom:'Sabedoria',Charisma:'Carisma',Free:'Livre','Two free ability boosts':'Dois livres'};
window.SIZE={Tiny:'Minúsculo',Small:'Pequeno',Medium:'Médio',Large:'Grande'};
window.VISION={'Darkvision':'Visão no escuro','Low-Light Vision':'Visão na penumbra','':'Normal'};
window.RAR={common:'Comum',uncommon:'Incomum',rare:'Rara'};

/* Imagens das ancestralidades colocadas pelo dono do site em img/ancestralidades/.
   Se uma imagem não existir, a página mostra o brasão no lugar. */
window.ANC_IMG={Catfolk:'catfolk.webp',Human:'human.webp',Dwarf:'dwarf.png',Elf:'elf.png',Gnome:'gnome.png',Goblin:'goblin.png',Halfling:'halfling.webp',Leshy:'leshy.webp',Orc:'orc.webp',Hobgoblin:'hobgoblin.webp',Kholo:'kholo.png',Kobold:'kobold.webp',Lizardfolk:'lizardfolk.webp',Ratfolk:'ratfolk.png',Tengu:'tengu.webp',Tripkee:'tripkee.png'};

/* Recorte do rosto para o retrato redondo: [x, y, zoom].
   x e y = onde fica o centro do rosto na imagem (0 a 1); zoom = quantas vezes a imagem é maior que o círculo. */
window.ANC_FACE={Catfolk:[.42,.1,4.4],Human:[.55,.075,5.6],Dwarf:[.5,.2,4.4],Elf:[.48,.12,5],Gnome:[.44,.235,4.2],Goblin:[.58,.34,3.4],Halfling:[.47,.11,3.8],Leshy:[.53,.17,4.6],Orc:[.24,.14,5],Hobgoblin:[.45,.24,4.4],Kholo:[.45,.16,3.8],Kobold:[.58,.13,3.2],Lizardfolk:[.38,.27,4.6],Ratfolk:[.38,.15,3.4],Tengu:[.44,.085,6],Tripkee:[.58,.29,2.6]};
window.ancAvatar=function(en,size){
 const f=(window.ANC_FACE||{})[en],img=(window.ANC_IMG||{})[en],col=window.ancColor(en),em=window.emblem(window.ancKey(en),col,size,'anc',en);
 if(!f||!img)return em;
 return `<span class="ava" style="--acc:${col};width:${size}px;height:${size}px"><span class="face"><img src="img/ancestralidades/${img}" alt="" style="width:${f[2]*100}%;transform:translate(-${f[0]*100}%,-${f[1]*100}%)" onerror="this.closest('.ava').classList.add('noimg')"></span>${em}</span>`;
};

/* Descrição curta (com palavras próprias) das ancestralidades de outros livros, para saber o que cada uma é.
   As que não têm PV próprio são heranças versáteis: entram no lugar da herança de outra ancestralidade. */
window.ANC_BRIEF={
Anadi:'Povo-aranha que consegue assumir uma forma humana. Tecem seda e vivem nas selvas do Mwangi.',
Android:'Humanoides artificiais, criados com tecnologia, mas com mente e alma próprias.',
Ardande:'Herança versátil: descendentes de seres elementais da madeira, com traços de planta.',
Athamaru:'Povo-peixe do mar, humanoides aquáticos com escamas e nadadeiras.',
Automaton:'Almas presas num corpo mecânico, feito de metal e engrenagens.',
'Awakened Animal':'Um animal comum que despertou inteligência e consciência, como um lobo ou um corvo que pensa e fala.',
Azarketi:'Humanoides anfíbios de pele azulada e guelras, que vivem entre a terra e o mar.',
Beastkin:'Herança versátil: metamorfos que mudam entre a forma humanoide e uma forma meio animal.',
Bugbear:'Goblinoides grandes e peludos, muito determinados: quando escolhem um objetivo, vão até o fim.',
Centaur:'Metade humano, metade cavalo: o tronco é humanoide e o corpo é de cavalo.',
Conrasu:'Fragmentos de energia cósmica que ganharam consciência e vivem dentro de uma carapaça de madeira que eles mesmos constroem.',
Dragonet:'Dragõezinhos do tamanho de um gato, espertos e curiosos.',
Fadrim:'Herança versátil ligada às fadas, para quem tem sangue feérico.',
Faun:'Humanoides com pernas e chifres de bode, ligados às fadas e à natureza.',
Fetchling:'Descendentes de humanos que viveram no Netherworld (o antigo Plano das Sombras): pele sem cor, controle sobre as sombras e poderes ocultos.',
Fleshwarp:'Criaturas cujo corpo foi deformado por magia ou experimentos, e que seguem a vida mesmo assim.',
Ghoran:'Plantas inteligentes que ganharam forma humanoide e renascem a partir de uma semente.',
Goloma:'Humanoides com muitos olhos, medrosos com estranhos, que usam a aparência para assustar quem parece perigoso.',
Gremlin:'Fadas pequenas e travessas que adoram quebrar e sabotar coisas.',
Hungerseed:'Herança versátil: descendentes de oni, ogros-demônio das lendas de Tian Xia.',
Ifrit:'Herança versátil: sangue elemental do fogo, temperamento quente e pele de brasa.',
Jotunborn:'Gigantes nascidos do sangue de titãs antigos, enormes e fortes.',
Kashrishi:'Humanoides com um chifre de cristal na testa e poderes psíquicos.',
Kitsune:'Humanoides-raposa que conseguem disfarçar-se de humano.',
Merfolk:'Povo-sereia: metade humanoide, metade peixe.',
Minotaur:'Humanoides grandes com cabeça e chifres de touro.',
Nagaji:'Humanoides-serpente, com escamas e às vezes um capuz de cobra.',
Nymph:'Espíritos da natureza em forma humanoide, como dríades das árvores e náiades dos rios.',
Oread:'Herança versátil: sangue elemental da terra, firme como pedra.',
Poppet:'Bonecos e brinquedos que ganharam vida.',
Reflection:'Herança versátil: uma cópia de alguém que saiu de um espelho ou de um reflexo e ganhou vida própria.',
Samsaran:'Humanoides de pele azul que reencarnam várias vezes e lembram pedaços das vidas passadas.',
Sarangay:'Guerreiros com cabeça de búfalo-d’água e uma joia mágica na testa, onde dizem guardar a própria alma.',
Shisk:'Humanoides reservados com penas de osso, que vivem em túneis nas montanhas e colecionam segredos.',
Shoony:'Pequenos humanoides parecidos com cachorros, trabalhadores e unidos.',
Skeleton:'Esqueletos conscientes: mortos-vivos que mantêm a própria mente.',
Sprite:'Fadas minúsculas com asas, travessas e cheias de magia.',
Strix:'Humanoides alados de penas escuras, que vivem nas montanhas.',
Suli:'Herança versátil: ligação com os gênios elementais, com poder sobre mais de um elemento.',
Surki:'Humanoides insetoides com carapaça, que absorvem magia do ambiente.',
Sylph:'Herança versátil: sangue elemental do ar, leve e difícil de prender.',
Talos:'Herança versátil: sangue elemental do metal, com pele e corpo metálicos.',
Tanuki:'Humanoides-guaxinim brincalhões que mudam de forma.',
Undine:'Herança versátil: sangue elemental da água, à vontade em rios e mares.',
Vanara:'Humanoides-macaco das florestas, ágeis e bons escaladores.',
Vishkanya:'Humanoides com traços de serpente e sangue venenoso.',
Wayang:'Pequenos humanoides que vieram do Netherworld (o antigo Plano das Sombras) e são muito ligados às sombras.',
Yaksha:'Espíritos divinos que vieram do Primeiro Mundo, o plano das fadas, e protegem lugares e riquezas.',
Yaoguai:'Animais, plantas ou objetos que ganharam forma humanoide depois de muito tempo de vida.'
};
