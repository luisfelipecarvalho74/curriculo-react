export function  Apresentacao() {
    return (
        <div className="bg-blue-900 p-13 text-slate-400 flex items-center justify-between">
            <img className="w-47 h-47 rounded-full object-cover absolute top-5 left-400" src="imagens/minha-foto.jpg" />
            <h1 className="p-5 text-5xl font-bold my-4">Currículo</h1>
            <h3 className="text-5xl font-bold text-center flex-1">Luis Felipe Carvalho Arcanjo</h3>
        </div>
    );
}