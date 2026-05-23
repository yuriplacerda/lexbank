function openTab(tabId, element){

    let tabs = document.querySelectorAll('.tab');
    let buttons = document.querySelectorAll('.tab-btn');

    tabs.forEach(tab => tab.classList.remove('active'));
    buttons.forEach(btn => btn.classList.remove('active'));

    document.getElementById(tabId).classList.add('active');
    element.classList.add('active');
}

function randomNumbers(size){

    let result = '';

    for(let i=0; i<size; i++){

        result += Math.floor(Math.random() * 10);
    }

    return result;
}

function gerarCodigo(){

    let banco = document.getElementById('banco').value || '341';
    let nivel = document.getElementById('nivel').value || '05';
    let valor = document.getElementById('valor').value || '2600';

    let bloco1 = randomNumbers(5);
    let bloco2 = randomNumbers(5);
    let bloco3 = randomNumbers(5);
    let bloco4 = randomNumbers(5);

    let codigo =
    `${banco}${nivel}.${bloco1} ${bloco2}.${bloco3} ${bloco4}.${valor.padStart(10,'0')}`;

    document.getElementById('resultadoGerador').style.display = 'block';

    document.getElementById('codigoGerado').innerText = codigo;
}

function validarCodigo(){

    let codigo = document.getElementById('codigoInput').value.trim();

    // REGEX
    let regex = /^(\d{3})(\d{2})\.(\d{5})\s(\d{5})\.(\d{5})\s(\d{5})\.(\d{10})$/;

    let match = codigo.match(regex);

    document.getElementById('resultadoValidacao').style.display = 'block';

    let status = document.getElementById('status');
    let tokens = document.getElementById('tokens');

    tokens.innerHTML = '';

    if(match){

        status.innerHTML = `<p class="valid">✅ Código válido</p>`;

        let banco = match[1];
        let nivel = match[2];
        let token1 = match[3];
        let token2 = match[4];
        let token3 = match[5];
        let token4 = match[6];
        let dias = parseInt(match[7]);

        let dataBase = new Date('2020-01-01');

        dataBase.setDate(dataBase.getDate() + dias);

        let validade = dataBase.toLocaleDateString('pt-BR');

        tokens.innerHTML += `
            <div class="token"><strong>Banco:</strong> ${banco}</div>
        `;

        tokens.innerHTML += `
            <div class="token"><strong>Nível:</strong> ${nivel}</div>
        `;

        tokens.innerHTML += `
            <div class="token"><strong>Token 1:</strong> ${token1}</div>
        `;

        tokens.innerHTML += `
            <div class="token"><strong>Token 2:</strong> ${token2}</div>
        `;

        tokens.innerHTML += `
            <div class="token"><strong>Token 3:</strong> ${token3}</div>
        `;

        tokens.innerHTML += `
            <div class="token"><strong>Token 4:</strong> ${token4}</div>
        `;

        tokens.innerHTML += `
            <div class="token"><strong>Dias restantes:</strong> ${dias}</div>
        `;

        tokens.innerHTML += `
            <div class="token"><strong>Data calculada:</strong> ${validade}</div>
        `;

    }else{

        status.innerHTML = `
            <p class="invalid">❌ Código inválido</p>
        `;

        tokens.innerHTML = `
            <div class="token">
                O código não corresponde ao padrão esperado.
            </div>
        `;
    }
}