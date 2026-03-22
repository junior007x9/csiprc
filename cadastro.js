document.getElementById("form").addEventListener("submit", async e => {
  e.preventDefault();

  const usuario = document.getElementById("usuario").value;
  const senha = document.getElementById("senha").value;
  const nivel = document.getElementById("nivel").value;

  const res = await fetch("/api/register", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ usuario, senha, nivel })
  });

  const data = await res.json();

  if (data.sucesso) {
    alert("Usuário criado!");
  } else {
    alert("Erro!");
  }
});