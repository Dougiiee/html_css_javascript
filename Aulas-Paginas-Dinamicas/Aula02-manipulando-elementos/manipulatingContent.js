//ALTERANDO CONTEUDO DE ELEMENTOS

const buttonsContainer = document.querySelector('.container');

// buttonsContainer.innerHTML = '<button>Novo Botão</button>'

const firstTittle = document.querySelector('h1');

firstTittle.innerText = 'Novo Titulo';



//ALTERANDO ESTILOS

buttonsContainer.style.backgroundColor = 'blue';

//ALTERANDO ATRIBUTOS DAS TAGS

const lastTitle = document.getElementById('title4');
title4.setAttribute('id', 'customTitle');

const thirdTittle = document.querySelector('h2:nth-of-type(3)');
thirdTittle.setAttribute('id', 'orangeTitle');

lastTitle.removeAttribute('id');


//ADICIONANDO E REMOVENDO ELEMENTOS NA TELA

const newLastTitle = document.createElement('h3');
newLastTitle.innerText = 'Titulo Novo!'

document.body.appendChild(newLastTitle);


const newButton = document.createElement('button');
newButton.innerText = 'Novo Botao!';

// newButton.setAttribute('class', 'styledButton' );

newButton.classList.add('styledButton', 'boldText');


buttonsContainer.appendChild(newButton);


