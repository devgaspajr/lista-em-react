import { useState } from "react";

export default function App() {
  const [input, setInput] = useState("");
  const [tarefas, setTarefas] = useState<string[]>([
    "Sair 2:30",
    "Comprar pão",
    "Chegar no lucas",
  ]);
  const [editTask, setEdtiTask] = useState({
    enable: false,
    task: "",
  })

  function TaskConfirm(){
    if(!input){
        alert('preencha todos os campos')
        return
    }

    if(editTask.enable){
        editSaveTask()
        return
    }

    setTarefas(tarefas => {
        if(tarefas.includes(input)){
            alert('essa task ja existe')
            return tarefas
        } return [...tarefas, input ]
    })

  }

  function editSaveTask(){
    const findIndex = tarefas.findIndex(task => task === editTask.task)
    const alltasks = [...tarefas];
    alltasks[findIndex] = input;
    setTarefas(alltasks)

    setEdtiTask({
        enable:false,
        task:""

    })
    setInput("")
  }

  function hanndleDelete(nome: string) {
    const deleteItens = tarefas.filter(task => task !== nome)
    setTarefas(deleteItens)
  }

  function hanndleEdit(nome:string){
    setInput(nome)

    setEdtiTask({
        enable:true,
        task: nome,
    })
  }

  return (
    <div>
      <h1>Minha lista</h1>  
      <input
        type="text"
        placeholder="Ditie a tarefa aqui"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      /> <button onClick={TaskConfirm}>{editTask.enable ? "Atualizar tarefa" : "Adicionar tarefa"}</button>
      <hr />
      {tarefas.map((nome) => (
        <ul key={nome}>
          <li>
            {nome}
            <button onClick={() => hanndleDelete(nome)}>Excluir</button>
            <button onClick={() => hanndleEdit(nome)}>Editar</button>
          </li>
        </ul>
      ))}
    </div>
  );
}
