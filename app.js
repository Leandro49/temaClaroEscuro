const switcher = document.querySelector('.btn');

switcher.addEventListener('click', function() {
    document.body.classList.toggle('dark-theme');
    document.body.classList.toggle('light-theme');
})

function adicionar() {
    let texto = document.getElementById("txt").value;

    let novoTexto = document.createElement("li");
    novoTexto.textContent = texto;

    document.getElementById("list").appendChild(novoTexto);
}