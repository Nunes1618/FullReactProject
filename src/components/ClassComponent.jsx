import React from "react";

class ClassComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      message: "Hello World",
    };
  }
  render() {
    return <h1>{this.state.message}</h1>;
  }
}

export default ClassComponent;

// ESSE É UM COMPONENTE DE CLASSE QUE FUNCIONA DA MESMA FORMA QUE OS OUTROS, PORÉM MAIS CHATO COMO NOTADO!
// COMPONENTES DE CLASSE NÃO SÃO TÃO UTILIZADOS PELA COMUNIDADE REACT.
