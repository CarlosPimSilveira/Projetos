const formPoke = document.querySelector('#formPoke')
const txtPoke = document.querySelector('#txtPoke')
const secResultado = document.querySelector('.secResultado')
const btnEnviar = document.querySelector('.btnEnviar')
const btnAnterior = document.querySelector('.btnAnterior')
const btnProximo = document.querySelector('.btnProximo')

function validarTexto(txt) {
    if (typeof txt !== 'string') {
        return false;
    }

    const textoLimpo = txt.trim();
    return textoLimpo.length > 0;
}


formPoke.addEventListener('submit', (evento) => {
    evento.preventDefault()
    envioForm(txtPoke.value)
})

async function envioForm() {
    try {
        const valPoke = validarCEP(txtPoke)
        if (!valPoke) {
            throw new Error('Nome ou ID invalido!')
        }
    } catch (error) {
        
    }
}