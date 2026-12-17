const formPoke = document.querySelector('#formPoke')
const txtPoke = document.querySelector('#txtPoke')
const secResultado = document.querySelector('.secResultado')
const btnEnviar = document.querySelector('.btnEnviar')
const btnAnterior = document.querySelector('.btnAnterior')
const btnProximo = document.querySelector('.btnProximo')

function validarPoke(valor) {
    if (typeof valor !== 'string' && typeof valor !== 'number') {
        return null;
    }

    if (typeof valor === 'number' && Number.isNaN(valor)) {
        return null;
    }

    const txt = String(valor).toLowerCase().trim();

    if (txt.length === 0) {
        return null;
    }

    return txt;
}

formPoke.addEventListener('submit', (evento) => {
    evento.preventDefault()
    envioForm(txtPoke.value)
})

function desligaItens() {
    btnEnviar.disabled = true;
}

function ligarItens() {
    btnEnviar.disabled = false;
}


async function envioForm(poke) {
    try {
        const pokeLimpo = validarPoke(poke);
        if (!pokeLimpo) {
            throw new Error('Nome ou ID invalido!');
        }

        desligaItens()
        secResultado.textContent = ''

        const p1 = document.createElement('p')
        p1.classList.add('p1-carregando')
        p1.innerText = 'Buscando pokémon...'
        secResultado.appendChild(p1)

        const achaPoke = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokeLimpo}`)
        if(!achaPoke.ok) {
            throw new Error('Pokémon não encontrado!')
        }                  

        const img = document.createElement('img')
        img.classList.add('img-poke')
        secResultado.textContent = ''
        const dados = await achaPoke.json()
        img.src = dados.sprites.other['official-artwork'].front_default || dados.sprites.front_default
        img.alt = dados.name

        const div = document.createElement('div')
        div.classList.add('div-types')

        const pTipo = document.createElement('p')
        const pTipo1 = document.createElement('p')
        const pTipo2 = document.createElement('p')

        pTipo.classList.add('p-DivType', 'pTipo')
        pTipo1.classList.add('p-DivType')
        pTipo2.classList.add('p-DivType')

        const paragrafos = [pTipo1, pTipo2]

        dados.types.forEach((tipo, ind) => {
            const span = document.createElement('span')
            span.innerText = tipo.type.name

            paragrafos[ind].appendChild(span)
        })

        pTipo.innerText = 'Tipo: '
        div.appendChild(pTipo)
        div.appendChild(pTipo1)
        div.appendChild(pTipo2)

        secResultado.appendChild(div)
        secResultado.appendChild(img)
    } catch (error) {
        secResultado.textContent = ''
        console.log(`${error.message}`)
    } finally {
        ligarItens()
    }
}