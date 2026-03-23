import styles from "./Comanda.module.css"

function Comanda ({pedidos}){
    const valorTotal= pedidos.reduce((acc, item) =>{
        return acc + (item.precoUnitario * item.quantidade)
},0);
    

    return(
        <div className ={styles.recibo}>
             {/* O conteúdo visual da comanda entrará aqui */}
          <div className={styles.cabecalho}>
            <h2>📖 resumo do pedido</h2>
            <p>Mesa 04 - Atendene: João</p>
          </div>
          
          <ul className={styles.lista}>
        {/* Usando .map() para exibir cada item da lista */}
        {pedidos.map((item) => {
          const subtotal = item.precoUnitario * item.quantidade;
          
          return (
            <li key={item.id} className={styles.itemLista}>
              <div className={styles.nomeQuantidade}>
                <span>{item.quantidade}x</span>
                <span>{item.nome}</span>
              </div>
              {/* O .toFixed(2) garante que mostre sempre 2 casas decimais (ex: 25.50) */}
              <span>R$ {subtotal.toFixed(2)}</span>
            </li>
          );
        })}
      </ul>


         
          <hr className={styles.linhaDivisoria} />

          <div className={styles.Totaldiv}>
            <span>Total a Pagar:</span>
            <span className={styles.valorTotal}>R$ z{valorTotal.toFixed(2)}</span>
          </div>
            </div>
    );
}

export default Comanda;