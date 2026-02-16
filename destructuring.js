const ferramentas = {
    nome: 'alicate',
    estado: 'novo',
    marca: 'gedore',
};

// 1. Desestruturação simples (extraindo para uma variável)
const { nome } = ferramentas;
console.log(nome); // Saída: alicate

// 2. Desestruturação no parâmetro da função
function revisarFerramenta({ nome, marca }) {
    // Agora você usa as variáveis diretamente, sem precisar de "ferramentas.nome"
    console.log(`Estado do  ${nome} da marca ${marca}.`);
    
}

// 3. EXECUÇÃO (O passo que faltava)
revisarFerramenta(ferramentas);