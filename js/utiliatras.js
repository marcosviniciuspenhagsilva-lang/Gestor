//Funções Utlitarias
const obterElemeto = (id) => document.getElementById(id);
const formatoMoeda = (valor) => valor.toFixed(2).replace('.', ',');

export const valorNegativo = (valor) => valor < 0;

//Atualza a Interface
export const atualizarInterface = (gastosporcategoria) =>{

    const categorias =  gastosporcategoria.categorias;

    categorias.forEach(({nome, valor}) => {
        const elemento = obterElemeto(nome)
        elemento.textContent = `${nome}: R$ ${formatoMoeda(valor)}`
    })

    const elementototal = obterElemeto("total");
    elementototal.textContent = `total: R$ ${formatoMoeda(gastosporcategoria.obtertotal())}`
}