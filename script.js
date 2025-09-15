fetch('mensagens.json')
  .then(response => response.json())
  .then(data => {
    mensagens = data;
  });
