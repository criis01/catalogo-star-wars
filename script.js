const container = document.getElementById("personagens");
const pesquisa = document.getElementById("pesquisa");

let todosOsPersonagens = [];

function mostrarPersonagens(personagens) {
    container.innerHTML = "";

    personagens.forEach(personagem => {
        const card = document.createElement("div");
        card.style.border = "1px solid #333";
        card.style.margin = "10px";
        card.style.padding = "15px";
        card.style.display = "inline-block";
        card.style.textAlign = "center";
        card.style.borderRadius = "10px";
        card.style.backgroundColor = "#1e1e1e"; // Fundo escuro estilo Star Wars
        card.style.color = "#fff"; // Texto branco
        card.style.verticalAlign = "top";
        card.style.width = "200px";
        card.style.boxShadow = "0 4px 8px rgba(0,0,0,0.2)";

        const imagemUrl = document.getElementById("pesquisa");

        // Aqui estão TODAS as informações que você queria da antiga, direto da nova:
        card.innerHTML = `
            <img src="${personagem.image}" width="160" height="220" style="object-fit: cover; border-radius: 6px; border: 2px solid #ffe81f;" alt="${personagem.name}">
            <h3 style="color: #ffe81f; margin: 10px 0 5px 0;">${personagem.name}</h3>
            
            <div style="text-align: left; font-size: 13px; line-height: 1.5;">
                <p><strong>Nascimento:</strong> ${personagem.birthYear || 'N/A'}</p>
                <p><strong>Gênero:</strong> ${personagem.gender || 'N/A'}</p>
                <p><strong>Altura:</strong> ${personagem.height ? personagem.height + 'm' : 'N/A'}</p>
                <p><strong>Peso:</strong> ${personagem.mass ? personagem.mass + 'kg' : 'N/A'}</p>
                <p><strong>Cor dos Olhos:</strong> ${personagem.eyeColor || 'N/A'}</p>
                <p><strong>Planeta Natal:</strong> ${personagem.homeworld || 'Desconhecido'}</p>
            </div>
        `;

        container.appendChild(card);
    });
}
async function carregarPersonagens() {
    try {
        const resposta = await fetch("https://rawcdn.githack.com/akabab/starwars-api/0.2.1/api/all.json");
        todosOsPersonagens = await resposta.json();
        
        mostrarPersonagens(todosOsPersonagens.slice(0, 10));
    } catch (erro) {
        console.error("Erro ao carregar personagens:", erro);
    }
}

pesquisa.addEventListener("input", () => {
    const valor = pesquisa.value.toLowerCase();

    const filtrados = todosOsPersonagens.filter(personagem => 
        personagem.name.toLowerCase().includes(valor)
    );

    mostrarPersonagens(filtrados);
});

carregarPersonagens();