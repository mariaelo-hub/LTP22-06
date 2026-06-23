class ValidadorCadastro {

    validarNome(nome) {
        if (nome.length < 3) {
            throw new Error("Nome inválido");
        }
    }

    validarEmail(email) {
        let regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!regexEmail.test(email)) {
            throw new Error("E-mail inválido");
        }
    }
    validarSenha(senha) {
        if (senha.length < 8) {
            throw new Error("Senha inválida");
        }
    }

}

let validador = new ValidadorCadastro();

try {
    validador.validarNome("Malu");
    validador.validarEmail("malu@gmail.com");
    validador.validarSenha("malu1234");

    console.log("Cadastro válido");

} catch (erro) {

    console.log(erro.message);

}