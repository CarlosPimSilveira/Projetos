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
        const valGit = validarGit(git)
        if (!valGit) {
            throw new Error('Perfil github invalido!')
        }

        desligaItens()
        resultado.textContent = ''
        const p1 = document.createElement('p')
        p1.classList.add('p1-carregando')
        p1.innerText = 'Buscando perfil GitHub!'
        resultado.appendChild(p1)

        const achaUser = await fetch(`https://api.github.com/users/${git}`)
        if(!achaUser.ok) {
            throw new Error('Erro ao consultar o usuario na API')
        }

        if(achaUser.status === 404) {
            throw new Error('Perfil GitHub não encontrado!')
        }

        if(achaUser.status === 403) {
            throw new Error('Limite de requisições da API atingido! Tente novamente mais tarde!')
        }

        const dados = await achaUser.json()
        if(dados.erro) {
            throw new Error('Perfil GitHub não encontrado!')
        }    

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

