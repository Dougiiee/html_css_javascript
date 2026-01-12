//PRINCIPAIS EVENTOS DE MOUSES!!!

const button = document.querySelector('button');

// const onMouseClick = () =>{
//     button.innerText = 'Clicou!'
// }


const onMouseEnter = () => {
    button.innerText = 'Mouse Entrou!'
}


const onMouseLeave = () => {
    button.innerText = 'Mouse Saiu!'
}

button.addEventListener('click',() =>{
    button.innerText = 'Clicou!'
} );
button.addEventListener('mouseenter', onMouseEnter);
button.addEventListener('mouseleave', onMouseLeave);





//PRINCIPAIS EVENTOS DE TECLADO

document.body.addEventListener('keydown', (evento) =>{
    const novoTexto = document.createElement('h2');
    novoTexto.innerText = `A tecla ${evento.key} foi pressionada!`
    document.body.appendChild(novoTexto);
})
