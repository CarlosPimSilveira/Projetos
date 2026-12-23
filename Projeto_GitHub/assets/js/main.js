const form = document.querySelector('#formGit')
const txtGit = document.querySelector('#txtPerfil')
const btnEnviar = document.querySelector('.btnEnviar')
const resultado = document.querySelector('.Resultado')

form.addEventListener('submit', (evento) => {
    evento.preventDefault()
    envioForm(txtGit.value)
})

function validarGit(git) {
    if (typeof git !== 'string') {
        return false;
    }

    if (git.trim() === '') {
        return false;
    }

    if (git !== git.trim()) {
        return false;
    }

    return true;
}

function desligaItens() {
    btnEnviar.disabled = true;
}

function ligarItens() {
    btnEnviar.disabled = false;
}

async function envioForm(git) {
    try {
        
    } catch (error) {
        
    } finally {
        ligarItens()
    }
}

