(function (global) {
  "use strict";

  const STORAGE_KEY = "marcas_2027_state_v1";
  const TARGET_GOAL = 150000;

  const BRANDS = [
    {
      id: "voss",
      brand: "VOSS",
      category: "Bebidas",
      name: "Água Mineral Sparkling VOSS",
      image: "../assets/products/voss-water.jpg",
      question: "O que mais chama a sua atenção nesta garrafa VOSS?",
      options: ["Design minimalista", "Qualidade e pureza"],
      reward: 5000
    },
    {
      id: "loro-piana",
      brand: "Loro Piana",
      category: "Calçado",
      name: "Mocassim Summer Walk",
      image: "../assets/products/loro-piana-summer-walk.jpg",
      question: "O que acha do estilo e acabamento deste calçado?",
      options: ["Elegante e confortável", "Prefiro modelo desportivo"],
      reward: 10000
    },
    {
      id: "apple-watch",
      brand: "Apple",
      category: "Tecnologia",
      name: "Smartwatch Titânio Series Pro",
      image: "../assets/products/smartwatch-pro.jpg",
      question: "Qual característica valoriza mais num smartwatch?",
      options: ["Design e ecrã nítido", "Autonomia e saúde"],
      reward: 12000
    },
    {
      id: "bose-audio",
      brand: "Bose",
      category: "Áudio",
      name: "Auscultadores Sem Fios Quiet Studio",
      image: "../assets/products/wireless-headphones.jpg",
      question: "Como avalia a estética destes auscultadores?",
      options: ["Moderno e discreto", "Confortável para viajar"],
      reward: 13000
    },
    {
      id: "dior-cobalt",
      brand: "Dior",
      category: "Perfumaria",
      name: "Eau de Parfum Cobalt Intense",
      image: "../assets/products/luxury-perfume.jpg",
      question: "O frasco transmite sofisticação para uso diário ou ocasiões especiais?",
      options: ["Ocasiões especiais", "Uso diário elegante"],
      reward: 14000
    },
    {
      id: "asics-run",
      brand: "ASICS",
      category: "Desporto",
      name: "Ténis de Corrida Gel Nimbus Violet",
      image: "../assets/products/running-sneakers.jpg",
      question: "O que mais o atrai neste modelo desportivo?",
      options: ["Amortecimento e leveza", "Combinação de cores"],
      reward: 15000
    },
    {
      id: "nespresso",
      brand: "Nespresso",
      category: "Casa & Café",
      name: "Máquina Espresso Compact Chrome",
      image: "../assets/products/espresso-machine.jpg",
      question: "Compraria esta máquina para a sua casa ou escritório?",
      options: ["Sim, prática e bonita", "Prefiro cafeteira tradicional"],
      reward: 15000
    },
    {
      id: "samsung-ultra",
      brand: "Samsung",
      category: "Smartphones",
      name: "Smartphone Galaxy Titanium Edge",
      image: "../assets/products/flagship-phone.jpg",
      question: "Qual aspeto pesa mais na sua escolha de telemóvel?",
      options: ["Câmara e ecrã", "Bateria e desempenho"],
      reward: 16000
    },
    {
      id: "ysl-bag",
      brand: "Saint Laurent",
      category: "Moda",
      name: "Mala Tiracolo em Pele Matelassê",
      image: "../assets/products/designer-handbag.jpg",
      question: "Como classifica o visual desta mala de pele?",
      options: ["Clássica e atemporal", "Ideal para eventos"],
      reward: 16000
    },
    {
      id: "rayban",
      brand: "Ray-Ban",
      category: "Ótica",
      name: "Óculos de Sol Clubmaster Tartaruga",
      image: "../assets/products/classic-sunglasses.jpg",
      question: "Acha este estilo de óculos versátil para o dia a dia?",
      options: ["Muito versátil", "Prefiro armação desportiva"],
      reward: 17000
    },
    {
      id: "rolex",
      brand: "Rolex",
      category: "Relojoaria",
      name: "Relógio Automático Aço Mostrador Verde",
      image: "../assets/products/steel-watch.jpg",
      question: "Qual detalhe se destaca mais neste relógio?",
      options: ["Mostrador verde esmeralda", "Bracelete em aço escovado"],
      reward: 17000
    }
  ];

  function defaultState() {
    return {
      user: {
        name: "",
        phone: "",
        method: "express",
        holder: "",
        destination: ""
      },
      completedIds: [],
      balance: 0,
      responses: {}
    };
  }

  function getState() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed, {
        user: Object.assign(defaultState().user, parsed.user || {})
      });
    } catch (_) {
      return defaultState();
    }
  }

  function saveState(state) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore storage quota errors in private mode
    }
  }

  function resetState() {
    const fresh = defaultState();
    saveState(fresh);
    return fresh;
  }

  function formatKz(value) {
    const n = Math.max(0, Math.round(Number(value) || 0));
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " Kz";
  }

  global.AvaliadorApp = {
    BRANDS: BRANDS,
    TARGET_GOAL: TARGET_GOAL,
    getState: getState,
    saveState: saveState,
    resetState: resetState,
    formatKz: formatKz
  };
})(window);
