const form = document.querySelector('#formGit')
const txtCEP = document.querySelector('#txtPerfil')
const btnEnviar = document.querySelector('.btnEnviar')
const resultado = document.querySelector('.Resultado')

form.addEventListener('submit', (evento) => {
    evento.preventDefault()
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


