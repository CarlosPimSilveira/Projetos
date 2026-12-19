const formPoke = document.querySelector('#formPoke')
const txtPoke = document.querySelector('#txtPoke')
const secResultado = document.querySelector('.secResultado')
const btnEnviar = document.querySelector('.btnEnviar')
const btnAnterior = document.querySelector('.btnAnterior')
const btnProximo = document.querySelector('.btnProximo')
let pokemonAtual = 1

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

btnAnterior.addEventListener('click', (evento) => {
    if (pokemonAtual > 1)
        envioForm(pokemonAtual-1)
})

btnProximo.addEventListener('click', (evento) => {
    envioForm(pokemonAtual+1)
})

function desligaItens() {
    btnProximo.disabled = true;
    btnAnterior.disabled = true;
    btnEnviar.disabled = true;
}

function ligarItens() {
    btnEnviar.disabled = false;
    btnProximo.disabled = false;
    if (pokemonAtual > 1)
        btnAnterior.disabled = false;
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
        if (!achaPoke.ok) {
            throw new Error('Pokémon não encontrado!')
        }

        const img = document.createElement('img')
        img.classList.add('img-poke')
        secResultado.textContent = ''
        const dados = await achaPoke.json()
        img.src = dados.sprites.other['official-artwork'].front_default || dados.sprites.front_default
        img.alt = dados.name

        const div = document.createElement('div')
        const pTipo = document.createElement('p')
        const IdPoke = document.createElement('p')
        const pName = document.createElement('p')
        const pAltura = document.createElement('p')
        const pPeso = document.createElement('p')
        let pHab = document.createElement('p')
        
        div.classList.add('div-types')
        pTipo.classList.add('p-DivType', 'pTipo')
        pName.classList.add('infPoke')
        IdPoke.classList.add('infPoke')
        pAltura.classList.add('infPoke')
        pPeso.classList.add('infPoke')

        pHab.innerText = dados.abilities.map((hab) => hab.ability.name).join(', ')
        pTipo.innerText = 'Tipo: '
        IdPoke.innerText = dados.id
        pName.innerText = dados.name
        pAltura.innerText = `${dados.height / 10} metros` 
        pPeso.innerText = `${dados.weight / 10} kg` 

        secResultado.appendChild(IdPoke)
        secResultado.appendChild(pName)
        div.appendChild(pTipo)
        secResultado.appendChild(pAltura)
        secResultado.appendChild(pPeso)
        dados.types.forEach((tipo) => {
            const span = document.createElement('span')
            span.innerText = `${tipo.type.name}`
            span.classList.add(tipo.type.name, 'DivType')
            div.appendChild(span)
        })
        secResultado.appendChild(pHab)

        secResultado.appendChild(div)
        secResultado.appendChild(img)
        pokemonAtual = dados.id
    } catch (error) {
        secResultado.textContent = ''
        const pError = document.createElement('p')
        pError.classList.add('p-Erro')
        pError.innerText = error.message
        secResultado.appendChild(pError)
    } finally {
        ligarItens()
    }
}