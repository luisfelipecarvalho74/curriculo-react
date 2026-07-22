export function Formacao() {
    return (
        <table>
            <tr className="bg-cyan-700 text-slate-400">
                <th className="border">Formação Acadêmica</th>
                <th className="border">Profissionalizante</th>
                <th className="border">Curso técnico</th>
            </tr>
            <tr>
                <td className="bg-blue-900 border text-white font-semibold">Ensino médio </td>
                <td className="bg-blue-900 border text-white font-semibold">Curso de Administração </td>
                <td className="bg-blue-900 border text-white font-semibold">Desenvolvimento de Sistemas</td>
            </tr>
            <tr>
                <td className="bg-blue-900 border text-white font-semibold">Completo</td>
                <td className="bg-blue-900 border text-white font-semibold">Completo</td>
                <td className="bg-blue-900 border text-white font-semibold">Em andamento</td>
            </tr>
            <tr>
                <td className="bg-blue-900 border text-white font-semibold">Liceu Municipal</td>
                <td className="bg-blue-900 border text-white font-semibold">Prepara Cursos</td>
                <td className="bg-blue-900 border text-white font-semibold">Senai Petrópolis</td>
            </tr>
        </table>
    );
}