const mongoose = require('mongoose');

const TicketSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  descricao: { type: String, required: true },
  prioridade: { type: String, enum: ['Baixa', 'Média', 'Alta'], default: 'Baixa' },
  status: { type: String, enum: ['Aberto', 'Em Andamento', 'Concluído'], default: 'Aberto' },
  dataCriacao: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Ticket', TicketSchema);