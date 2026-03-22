async function carregar() {
  const res = await fetch("/api/users");
  const users = await res.json();

  const lista = document.getElementById("lista");

  users.forEach(u => {
    const li = document.createElement("li");
    li.innerText = `${u.usuario} - ${u.nivel}`;
    lista.appendChild(li);
  });
}

carregar();