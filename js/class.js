
export class categoria{
    #nome;
    #valor; 

    constructor(nome) {
        this.#nome = nome; 
        this.#valor = 0 ;
    }
    get valor() {
        return this.#valor;
    }
    get nome() {
        return this.#nome
    }
    addValor(valor) {
        this.#valor += parseFloat(valor);
    }
}


export class ligastosporcategoria{
    #categorias

    constructor(...categorias) {
        this.#categorias = categorias;
    }

    get categorias(){
        return this.#categorias
    }

    obtercategoriapornome(nome){
        return this.#categorias.find((categoria)=> categoria.nome == nome);
    }

    obtertotal(){
        return this.#categorias.reduce((total, categoria )=> total + categoria.valor, 0);
    }
}
