function verificar() {
let senha1 = document.getElementById("Senha")
let senha2 = document.getElementById("Confirme sua senha")
let p = document.getElementsByTagName("p")[0] // pegar o elemento sem id ou class

    if (senha1.value != senha2.value) {
        p.innerHTML = "As senhas não coincedem" // aparecer mensagem qndo as senhas nao estiver iguais
        p.style.color = "pink" //colocar estilo na tag sem utilizar o css

        senha1.style.borderColor = "hotpink" //colocar cor na borda para qndo as senhas nao estiver iguais
        senha2.style.borderColor = "hotpink"

        senha1.value = "" //apagar o valor dentro da input caso nao se coincedirem 
        senha2.value = ""
        
    }

}

