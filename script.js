// MENU MOBILE
const menuToggle = document.getElementById('menu-toggle');
const nav = document.querySelector('.nav');

menuToggle.addEventListener('click', () => {
  nav.classList.toggle('active');
});

// SCROLL SUAVE
document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
    nav.classList.remove('active'); // Fecha menu no mobile
  });
});

// FORMULÁRIO DE AGENDAMENTO
document.getElementById('form-agendamento').addEventListener('submit', function(e) {
  e.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const telefone = document.getElementById('telefone').value.trim();
  const servico = document.getElementById('servico').value;
  const data = document.getElementById('data').value;
  const hora = document.getElementById('hora').value;

  if (!nome || !telefone || !servico || !data || !hora) {
    alert('Preencha todos os campos para agendar.');
    return;
  }

  // Formata data para DD/MM/AAAA
  const dataFormatada = new Date(data).toLocaleDateString('pt-BR');

  // Mensagem para WhatsApp
  const mensagem = `Olá! Quero agendar um horário:%0A
  Nome: ${nome}%0A
  Telefone: ${telefone}%0A
  Serviço: ${servico}%0A
  Data: ${dataFormatada}%0A
  Hora: ${hora}`;

  const telefoneWhats = '5511999999999'; // Coloque o número com DDD
  const url = `https://wa.me/${telefoneWhats}?text=${mensagem}`;

  // Redireciona para o WhatsApp
  window.open(url, '_blank');
});
