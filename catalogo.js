/* DADOS DO CATÁLOGO DA TUANE
   Este arquivo é o "banco de dados" do site público.
   O admin (admin.html) gera uma versão nova deste arquivo no botão "Publicar mudanças". */
window.CATALOGO = {
  /* endereço do servidor da loja (Apps Script). Vazio = usa só os dados abaixo. */
  api: "",
  loja: {
    nome: "Tuane",
    slogan: "Sofisticação moderna",
    whatsapp: "https://wa.me/message/EVDQXTQI6OVUP1",
    numero: "",
    instagram: "https://www.instagram.com/lojatuane/",
    endereco: "Feira da Moda, Setor Fundac, Quadra B, Rua 15, Box Rosa de esquina, nº 735, Caruaru",
    horario: "Quinta, sexta e domingos em dezembro",
    horariosNota: "Em dezembro",
    horarios: [
      { dia: "Quinta-feira", hora: "" },
      { dia: "Sexta-feira", hora: "" },
      { dia: "Domingo", hora: "" }
    ],
    entregas: "Entregas em Caruaru, Toritama e Santa Cruz",
    atacado: "Atacado e varejo"
  },
  categorias: ["Vestidos", "Calças", "Camisas", "Conjuntos"],
  publicos: ["Feminino", "Masculino", "Infantil", "Juvenil"],
  produtos: [
    {
        "id": "p1",
        "nome": "Vestido verde com babados",
        "preco": null,
        "categoria": "Vestidos",
        "publico": "Infantil",
        "tamanhos": [
            "2",
            "4",
            "6",
            "8"
        ],
        "foto": "img/foto-3.webp",
        "ativo": true,
        "novo": true
    },
    {
        "id": "p2",
        "nome": "Vestido vermelho de festa",
        "preco": null,
        "categoria": "Vestidos",
        "publico": "Infantil",
        "tamanhos": [
            "2",
            "4",
            "6",
            "8"
        ],
        "foto": "img/foto-4.webp",
        "ativo": true,
        "novo": true
    },
    {
        "id": "p3",
        "nome": "Vestido amarelo com laços",
        "preco": null,
        "categoria": "Vestidos",
        "publico": "Infantil",
        "tamanhos": [
            "2",
            "4",
            "6",
            "8"
        ],
        "foto": "img/foto-5.webp",
        "ativo": true,
        "novo": false
    },
    {
        "id": "p4",
        "nome": "Vestido branco com babado",
        "preco": null,
        "categoria": "Vestidos",
        "publico": "Infantil",
        "tamanhos": [
            "2",
            "4",
            "6",
            "8"
        ],
        "foto": "img/f09.webp",
        "ativo": true,
        "novo": true
    },
    {
        "id": "p5",
        "nome": "Vestido branco manga curta",
        "preco": null,
        "categoria": "Vestidos",
        "publico": "Infantil",
        "tamanhos": [
            "2",
            "4",
            "6",
            "8"
        ],
        "foto": "img/f11.webp",
        "ativo": true,
        "novo": false
    },
    {
        "id": "p6",
        "nome": "Calça cargo verde infantil",
        "preco": null,
        "categoria": "Calças",
        "publico": "Infantil",
        "tamanhos": [
            "4",
            "6",
            "8",
            "10"
        ],
        "foto": "img/f12.webp",
        "ativo": true,
        "novo": true
    },
    {
        "id": "p7",
        "nome": "Calça cargo branca infantil",
        "preco": null,
        "categoria": "Calças",
        "publico": "Infantil",
        "tamanhos": [
            "4",
            "6",
            "8",
            "10"
        ],
        "foto": "img/f14.webp",
        "ativo": true,
        "novo": false
    },
    {
        "id": "p8",
        "nome": "Calça cargo branca feminina",
        "preco": null,
        "categoria": "Calças",
        "publico": "Feminino",
        "tamanhos": [
            "P",
            "M",
            "G"
        ],
        "foto": "img/f06.webp",
        "ativo": true,
        "novo": true
    },
    {
        "id": "p9",
        "nome": "Calça cargo preta feminina",
        "preco": null,
        "categoria": "Calças",
        "publico": "Feminino",
        "tamanhos": [
            "P",
            "M",
            "G"
        ],
        "foto": "img/f08.webp",
        "ativo": true,
        "novo": false
    }
]
};
