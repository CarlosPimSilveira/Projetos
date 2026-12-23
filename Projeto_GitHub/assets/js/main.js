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

        if(achaUser.status === 404) {
            throw new Error('Perfil GitHub não encontrado!')
        }

        if(achaUser.status === 403) {
            throw new Error('Limite de requisições da API atingido! Tente novamente mais tarde!')
        }

        if(!achaUser.ok) {
            throw new Error('Erro ao consultar o usuario na API')
        }

        const dados = await achaUser.json()
        if(dados.erro) {
            throw new Error('Perfil GitHub não encontrado!')
        }    
        resultado.textContent = ''
        renderizarPerfil(dados)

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

function renderizarPerfil(dados) {
    const div = document.createElement('div')
    const img = document.createElement('img')
    const nome = document.createElement('p')
    const bio = document.createElement('p')
    const seguidores = document.createElement('p')
    const targ = document.createElement('a')

    div.classList.add('div-dados')
    img.classList.add('img-git')
    nome.classList.add('dados-git')
    bio.classList.add('dados-git')
    seguidores.classList.add('dados-git')
    targ.classList.add('dados-git')
        targ.href = dados.html_url;
        targ.innerText = 'Ver perfil no GitHub';

        targ.target = '_blank';
        targ.rel = 'noopener noreferrer';

    img.src = dados.avatar_url
    img.alt = dados.name || dados.login
    nome.innerText = dados.name || dados.login
    bio.innerText = dados.bio || 'Sem biografia'
    seguidores.innerText = `Seguidores: ${dados.followers} Seguindo: ${dados.following} Repositórios: ${dados.public_repos}`
    targ.innerText = dados.html_url
    div.appendChild(img)
    div.appendChild(nome)
    div.appendChild(bio)
    div.appendChild(seguidores)
    div.appendChild(targ)
    resultado.appendChild(div)
}

