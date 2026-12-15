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

    const txt = String(valor).trim();

    if (txt.length === 0) {
        return null;
    }

    return txt;
}

formPoke.addEventListener('submit', (evento) => {
    evento.preventDefault()
    envioForm(txtPoke.value)
})

async function envioForm(poke) {
    try {
        const pokeLimpo = validarPoke(poke);
        if (!pokeLimpo) {
            throw new Error('Nome ou ID invalido!');
        }

        secResultado.textContent = ''
        const achaPoke = await fetch(`https://pokeapi.co/api/v2/pokemon/${poke.toLowerCase()}`)
        if(!achaPoke.ok) {
            throw new Error('Pokémon não encontrado!')
        }
        console.log(poke)
    } catch (error) {
        
    }
}