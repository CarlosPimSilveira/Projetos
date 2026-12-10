const form = document.querySelector('#formCEP')
const txtCEP = document.querySelector('#txtCEP')
const btnEnviar = document.querySelector('.btnEnviar')
const resultado = document.querySelector('.secResultado')

form.addEventListener('submit', (evento) => {
    evento.preventDefault()
    envioForm(txtCEP.value)
})

// Mascara para campo CEP
txtCEP.addEventListener('input', (e) => {
    let value = e.target.value;
    value = value.replace(/\D/g, '');
    value = value.replace(/(\d{5})(\d)/, '$1-$2');
    e.target.value = value;
});

function validarCEP(cep) {
    if (typeof cep !== 'string') {
        return false;
    }

    const cepLimpo = cep.replace(/\D/g, '');

    if (cepLimpo.length !== 8) {
        return false;
    }

    return cepLimpo;
}

function desligaItens() {
    btnEnviar.disabled = true;
}

function ligarItens() {
    btnEnviar.disabled = false;
}

async function envioForm(cep) {
    try {
        const valCep = validarCEP(cep)
        if (!valCep) {
            throw new Error('CEP invalido! deve conter 8 dígitos!')
        }

        desligaItens()
        resultado.textContent = ''
        const p1 = document.createElement('p')
        p1.classList.add('p1-carregando')
        p1.innerText = 'Buscando CEP!'
        resultado.appendChild(p1)

        const achaCEP = await fetch(`https://viacep.com.br/ws/${valCep}/json/`)
        if (!achaCEP.ok) {
            throw new Error('Erro ao consultar o CEP na API!')
        }
        const dados = await achaCEP.json()
        if(dados.erro) {
            throw new Error('CEP não encontrado!')
        }        

        resultado.textContent = ''
        const p2 = document.createElement('p')
        const p3 = document.createElement('p')
        const p4 = document.createElement('p')
        const p5 = document.createElement('p')
        const p6 = document.createElement('p')

        const paragrafos = [p2, p3, p4, p5, p6]

        paragrafos.forEach(p => {
            p.classList.add('p-retornoCEP')
        })

        p2.innerText = 'CEP: ' + dados.cep
        p3.innerText = 'Rua: ' + (dados.logradouro || 'Não informado!')
        p4.innerText = 'Bairro: ' + (dados.bairro  || 'Não informado!')
        p5.innerText = 'Cidade: ' + dados.localidade
        p6.innerText = 'UF: ' + dados.uf
        paragrafos.forEach(p => {
            resultado.appendChild(p)
        })

    } catch (error) {
        resultado.textContent = ''
        const p7 = document.createElement('p')
        p7.classList.add('p-Erro')
        p7.innerText = error.message
        resultado.appendChild(p7)
    } finally {
        ligarItens()
    }
}


