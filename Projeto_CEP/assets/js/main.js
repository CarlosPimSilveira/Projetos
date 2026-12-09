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

async function envioForm(cep) {
    try {
        const valCep = validarCEP(cep)
        if (!valCep) {
            throw new Error('CEP invalido! deve conter 8 dígitos!')
        }
        
    } catch (error) {
        console.log(`${error.message}`)
    }
}


