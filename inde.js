//Variável para guardar a última posição de rolagem da tela
let ultimaPosicaoScroll = window.scrollY;

//Seleciona a barra de navegação no HTML através da classe .navbar
const navbar = document.querySelector('.navbar');

//Ouve o evento de rolagem(scroll) da página
window.addEventListener('scroll', () => {
    //pega a posição atual de rolagem
    const posicaoScrollAtual = window.scrollY;

    //Se o usuário rolar para baixo e já tiver passado do topo(50px)
    if (posicaoScrollAtual > ultimaPosicaoScroll && posicaoScrollAtual > 50){
        navbar.classList.add('navbar-hidden');
    }
    //Se o usuário rolar para cima
    else{
        //Remove a classe CSS fazendo o menu voltar para a tela
        navbar.classList.remove('navbar-hidden');
    }

    //Atualiza a variável com a última posição para o próximo cálculo
    ultimaPosicaoScroll = posicaoScrollAtual;
});