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
        const valGit = validarGit(valGit)
        if (!valGit) {
            throw new Error('Perfil github invalido!')
        }

        desligaItens()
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

