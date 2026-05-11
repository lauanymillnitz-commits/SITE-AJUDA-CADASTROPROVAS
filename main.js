let aluno = "";
let editando = null;

// --- FUNÇÕES DO CRUD ---
function criarProva(prova) {
  return db.ref("provas").push(prova);
}

function listarProvas(callback) {
  db.ref("provas").on("value", snap => {
    callback(snap.val());
  });
}

function atualizarProva(id, dados) {
  return db.ref("provas/" + id).update(dados);
}

function deletarProva(id) {
  return db.ref("provas/" + id).remove();
}

// --- FUNÇÃO PARA FORMATAR DATA ---
function formatarDataBR(dataEstrangeira) {
  if (!dataEstrangeira) return "";
  const [ano, mes, dia] = dataEstrangeira.split("-");
  return `${dia}/${mes}/${ano}`;
}

// --- FUNÇÃO PARA CONVERTER DATA PARA O INPUT ---
function formatarDataInput(dataBR) {
  if (!dataBR) return "";
  const [dia, mes, ano] = dataBR.split("/");
  return `${ano}-${mes}-${dia}`;
}

// --- LÓGICA DA INTERFACE ---
function entrar() {
  aluno = document.getElementById("nomeAluno").value;
  if (!aluno) {
    alert("Digite seu nome");
    return;
  }
  document.getElementById("cadastro").classList.add("hidden");
  document.getElementById("sistema").classList.remove("hidden");
  document.getElementById("bemvindo").innerText = "Bem-vindo, " + aluno;
  
  // Carregar provas ao entrar
  carregarProvas();
}

function carregarProvas() {
  listarProvas(dados => {
    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    if (!dados) {
      lista.innerHTML = "<li>Nenhuma prova cadastrada</li>";
      return;
    }

    for (let id in dados) {
      let p = dados[id];
      let dataFormatada = formatarDataBR(p.data);
      let textoConteudo = p.conteudo ? p.conteudo : "Nenhum assunto informado";

      let li = document.createElement("li");
      li.innerHTML = `
        <div class="info-prova">
          <span class="materia-prova">${p.materia}</span>
          <span class="data-prova">📅 ${dataFormatada}</span>
          <div class="conteudo-prova"><strong>Assunto:</strong> ${textoConteudo}</div>
          <span class="aluno-prova">👤 Aluno: ${p.aluno}</span>
        </div>
        <div class="acoes-prova">
          <button class="btn-editar" onclick="editar('${id}', '${p.materia}', '${p.data}', '${(p.conteudo || "").replace(/'/g, "\\'")}')">✏️ Editar</button>
          <button class="btn-excluir" onclick="remover('${id}')">🗑️ Excluir</button>
        </div>
      `;
      lista.appendChild(li);
    }
  });
}

// Função de edição
function editar(id, materia, data, conteudo) {
  editando = id;
  document.getElementById("materia").value = materia;
  document.getElementById("data").value = data; // Já está no formato YYYY-MM-DD
  document.getElementById("conteudo").value = conteudo || "";
  
  // Mudar texto do botão de salvar
  let btnSalvar = document.querySelector("#sistema button");
  if (btnSalvar) {
    btnSalvar.innerText = "Atualizar Prova";
  }
  
  // Rolar para o formulário
  document.querySelector(".form-prova").scrollIntoView({ behavior: "smooth" });
}

// Função de remover
function remover(id) {
  if (confirm("Tem certeza que deseja excluir esta prova?")) {
    deletarProva(id).then(() => {
      alert("Prova excluída com sucesso!");
      carregarProvas(); // Recarregar a lista
    }).catch(erro => {
      console.error("Erro ao excluir:", erro);
      alert("Erro ao excluir prova");
    });
  }
}

function salvar() {
  let materia = document.getElementById("materia").value;
  let data = document.getElementById("data").value;
  let conteudo = document.getElementById("conteudo").value;

  if (!materia) {
    alert("Digite a matéria");
    return;
  }

  if (!data) {
    alert("Escolha a data");
    return;
  }

  let prova = {
    aluno: aluno,
    materia: materia,
    data: data,
    conteudo: conteudo || ""
  };

  if (editando) {
    atualizarProva(editando, prova).then(() => {
      editando = null;
      alert("Prova atualizada com sucesso!");
      
      // Resetar formulário
      document.getElementById("materia").value = "";
      document.getElementById("data").value = "";
      document.getElementById("conteudo").value = "";
      
      // Restaurar texto do botão
      let btnSalvar = document.querySelector("#sistema button");
      if (btnSalvar) {
        btnSalvar.innerText = "Salvar Prova";
      }
      
      carregarProvas(); // Recarregar lista
    }).catch(erro => {
      console.error("Erro ao atualizar:", erro);
      alert("Erro ao atualizar prova");
    });
  } else {
    criarProva(prova).then(() => {
      document.getElementById("data").value = "";
      document.getElementById("conteudo").value = "";
      carregarProvas(); // Recarregar lista
    }).catch(erro => {
      console.error("Erro ao salvar:", erro);
      alert("Erro ao salvar prova");
    });
  }
}

// Adicione este HTML para o formulário completo:
/*
<div class="form-prova">
  <input type="text" id="materia" placeholder="Matéria" required>
  <input type="date" id="data" required>
  <textarea id="conteudo" placeholder="Assuntos da prova (opcional)"></textarea>
  <button onclick="salvar()">Salvar Prova</button>
</div>
*/