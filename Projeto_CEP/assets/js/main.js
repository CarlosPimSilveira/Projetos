const form = document.querySelector('#formCEP')
const txtCEP = document.querySelector('#txtCEP')
const btnEnviar = document.querySelector('#btnEnviar')

form.addEventListener('submit', (evento) => {
    evento.preventDefault()
    envioForm(txtCEP.value)
})

// Mascara para campo CEP
txtCEP.addEventListener('input', (e) => {
    let value = e.target.value;
    value = value.replace(/(\d{5})(\d)/, '$1-$2');
    e.target.value = value;
});

async function envioForm(cep) {
    console.log(cep)
}


