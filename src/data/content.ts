export interface VocabularyItem {
  term: string;
  translation: string;
  context?: string;
  citations?: string;
}

export interface DialogueTurn {
  role: 'Seller' | 'Customer';
  text: string;
  translation: string;
}

export interface Module {
  id: string;
  category: string;
  vocabulary: VocabularyItem[];
  simulation?: DialogueTurn[];
  simulationHotel?: DialogueTurn[];
  simulationRestaurant?: DialogueTurn[];
  technicalTerms?: VocabularyItem[];
  supportPhrases?: VocabularyItem[];
  writing?: {
    opening: string[];
    closing: string[];
  };
}

export const modules: Module[] = [
  {
    id: 'negotiation',
    category: 'Negociação e Vendas',
    vocabulary: [
      { term: 'Price', translation: 'Preço', citations: '[cite: 6-10]' },
      { term: 'Discount', translation: 'Desconto', citations: '[cite: 6-10]' },
      { term: 'Deal', translation: 'Acordo', citations: '[cite: 6-10]' },
      { term: 'Offer', translation: 'Oferta', citations: '[cite: 6-10]' },
      { term: 'Negotiation', translation: 'Negociação', citations: '[cite: 6-10]' },
      { term: 'How much is it?', translation: 'Quanto custa?', citations: '[cite: 14, 17, 18]' },
      { term: 'Total amount', translation: 'Valor total', citations: '[cite: 14, 17, 18]' },
      { term: 'Per person', translation: 'Por pessoa', citations: '[cite: 14, 17, 18]' },
      { term: 'Can we negotiate?', translation: 'Podemos negociar?', citations: '[cite: 11, 12]' },
      { term: 'Best price', translation: 'Melhor preço', citations: '[cite: 11, 12]' },
    ],
    simulation: [
      { role: 'Seller', text: 'Hello! How can I help you today?', translation: 'Olá! Como posso ajudar você hoje?' },
      { role: 'Customer', text: 'I really like this handicraft. How much is it?', translation: 'Eu gostei muito deste artesanato. Quanto custa?' },
      { role: 'Seller', text: 'It is 50 dollars. It is handmade by local artists.', translation: 'Custa 50 dólares. É feito à mão por artistas locais.' },
      { role: 'Customer', text: 'Can we negotiate? Can you give me a discount?', translation: 'Podemos negociar? Você pode me dar um desconto?' },
      { role: 'Seller', text: 'If you buy two pieces, I can give you a 10% discount.', translation: 'Se você comprar duas peças, posso lhe dar 10% de desconto.' },
      { role: 'Customer', text: 'That sounds like a good deal. I will take two.', translation: 'Parece um bom acordo. Vou levar dois.' },
    ],
  },
  {
    id: 'payments',
    category: 'Pagamentos e Formalidades',
    vocabulary: [
      { term: 'Cash', translation: 'Dinheiro vivo', citations: '[cite: 20-24]' },
      { term: 'Credit/Debit Card', translation: 'Cartão de Crédito/Débito', citations: '[cite: 20-24]' },
      { term: 'Pix/Bank transfer', translation: 'Pix/Transferência bancária', citations: '[cite: 20-24]' },
      { term: 'Installments', translation: 'Parcelas', citations: '[cite: 20-24]' },
      { term: 'Do you accept card?', translation: 'Você aceita cartão?', citations: '[cite: 25]' },
    ],
    writing: {
      opening: [
        'Dear Sir/Madam, I would like to...',
        'To whom it may concern,',
      ],
      closing: [
        'Thank you for your attention,',
        'Best regards,',
      ],
    },
  },
  {
    id: 'hospitality',
    category: 'Hotelaria e Restaurante',
    vocabulary: [],
    simulationHotel: [
      { role: 'Customer', text: 'I would like to book a room for two nights.', translation: 'Eu gostaria de reservar um quarto por duas noites.' },
      { role: 'Seller', text: 'Certainly. It is 100 dollars per night.', translation: 'Com certeza. Custa 100 dólares por noite.' },
      { role: 'Customer', text: 'Is breakfast included?', translation: 'O café da manhã está incluído?' },
      { role: 'Seller', text: 'Yes, it is served from 7 to 10 AM.', translation: 'Sim, é servido das 7 às 10 da manhã.' },
    ],
    simulationRestaurant: [
      { role: 'Customer', text: 'I would like to reserve a table for four.', translation: 'Eu gostaria de reservar uma mesa para quatro.' },
      { role: 'Seller', text: 'Of course. What would you like to order?', translation: 'Claro. O que vocês gostariam de pedir?' },
      { role: 'Customer', text: 'I will have the chicken dish and some juice.', translation: 'Eu vou querer o prato de frango e um suco.' },
      { role: 'Seller', text: 'Would you like some water as well?', translation: 'Você gostaria de um pouco de água também?' },
    ],
  },
  {
    id: 'support',
    category: 'Suporte e Pós-Venda',
    technicalTerms: [
      { term: 'Complaint', translation: 'Reclamação', citations: '[cite: 77]' },
      { term: 'Refund', translation: 'Reembolso', citations: '[cite: 77]' },
      { term: 'Feedback', translation: 'Feedback/Retorno', citations: '[cite: 77]' },
      { term: 'Policy', translation: 'Política', citations: '[cite: 77]' },
      { term: 'Delay', translation: 'Atraso', citations: '[cite: 77]' },
      { term: 'Invoice', translation: 'Fatura', citations: '[cite: 77]' },
      { term: 'Warranty', translation: 'Garantia', citations: '[cite: 77]' },
    ],
    supportPhrases: [
      { term: 'I completely understand your concern', translation: 'Eu entendo perfeitamente sua preocupação', citations: '[cite: 81, 86]' },
      { term: 'Your satisfaction is our priority', translation: 'Sua satisfação é nossa prioridade', citations: '[cite: 81, 86]' },
    ],
    vocabulary: [],
  },
];

export const extraSections = [
  {
    title: 'Expressões de Conexão',
    content: 'Frases para ganhar tempo e confirmar entendimento.',
    items: [
      { term: 'Let me check that', translation: 'Deixe-me verificar isso' },
      { term: 'Could you repeat?', translation: 'Você poderia repetir?' },
    ],
  },
  {
    title: 'Diferenças Culturais no Business',
    content: 'Dicas sobre pontualidade e formalidade em diferentes países.',
    tips: [
      'Punctuality is key in most Western cultures.',
      'Formality varies: "Dear" is common in emails.',
    ],
  },
];
