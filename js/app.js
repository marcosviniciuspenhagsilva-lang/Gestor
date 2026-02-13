
import { categoria, ligastosporcategoria} from "./class.js";

import { valorNegativo, atualizarInterface } from "./utiliatras.js";

const gastosporcategoria = new ligastosporcategoria(
    new categoria("alimentação"),
    new categoria("transporte"),
    new categoria("lazer"),
    new categoria("outros"),
    new categoria("total"),
)

const formulario = document.querySelector("form")

formulario.addEventListener("submit",(evento) => {
       evento.preventDefault();

        const ValorInformado = formulario.elements.valor.value

        const categoriainformada = formulario.elements.categoria.value;

        if (valorNegativo(ValorInformado)){
            alert("valor inavalido. O valor não pode ser negativo")
            return;
        }

        const categoria = gastosporcategoria.obtercategoriapornome(categoriainformada);
        
        categoria.addValor(ValorInformado)

    
        atualizarInterface(gastosporcategoria);
        formulario.reset()
})









