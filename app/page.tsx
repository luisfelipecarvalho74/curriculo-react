import { Apresentacao } from "@/componentes/Apresentacao";
import { Experiencia } from "@/componentes/Experiencia";
import { Formacao } from "@/componentes/Formacao";
import { Informacao } from "@/componentes/Informacao";
import { Objetivo } from "@/componentes/Objetivo";
import Image from "next/image";

function Botao() {
  return <footer>
    <button className="bg-blue-900 text-slate-400 rounded-full p-1 overflow-hidden border">
        <a href="https://github.com/luisfelipecarvalho74">Github Pessoal</a>
        </button>
      </footer>
}

export default function Home() {
  return (
    <div>
      <Apresentacao /><br />

      <Informacao /><br />

      <Formacao /><br />

      <Experiencia /><br />

      <Objetivo /><br />

      < Botao/>
    </div>
  );
} 
