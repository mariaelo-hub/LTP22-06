class Aluno {
    constructor(nome, email, senha) {
        this.nome = nome;
        this.email = email;
        this.senha = senha;
    }
}

class CadastroAluno {
   validar(aluno) {

        if (aluno.nome.length < 3) {
            throw new Error("Nome inválido");
        }

        let regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!regexEmail.test(aluno.email)) {
            throw new Error("E-mail inválido");
        }

        if (aluno.senha.length < 8) {
            throw new Error("Senha inválida");
        }

        let temNumero = /\d/;

        if (!temNumero.test(aluno.senha)) {
            throw new Error("A senha precisa ter pelo menos um número");
        }
    }

    salvar(aluno) {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve("Aluno cadastrado com sucesso");
            }, 3000);
        });
    }
}
    let malu = new Aluno(
    "Malu",
    "malu@gmail.com",
    "malu1234"
);

let cadastro = new CadastroAluno();

async function executar() {

    try {
        cadastro.validar(malu);

   let resultado = await cadastro.salvar(malu);

        console.log(resultado);

    } catch (erro) {
        console.log(erro.message);
    }

}
executar();