
import { useEffect, useState, type FormEvent } from 'react';
import './App.css';

const API_URL = 'http://localhost:5000';

type Usuario = {
  id: number;
  nome: string;
  email: string;
  perfil: 'paciente' | 'medico' | 'secretaria';
};

type Medico = {
  id: number;
  nome: string;
  crm: string | null;
  especialidade: string | null;
};
type Paciente = {
  id: number;
  nome: string;
  email: string;
};
type Consulta = {
  id: number;
  paciente_id: number;
  medico_id: number;
  paciente: string;
  medico: string;
  data_hora: string;
  status: string;
  observacoes: string | null;
};

type Tela = 'login' | 'cadastro';

function recuperarUsuario(): Usuario | null {
  const salvo =
    localStorage.getItem('usuario') ||
    sessionStorage.getItem('usuario');

  if (!salvo) return null;

  try {
    return JSON.parse(salvo) as Usuario;
  } catch {
    return null;
  }
}
function recuperarToken(): string | null {
  return (
    localStorage.getItem('token') ||
    sessionStorage.getItem('token')
  );
}
function App() {
  const [tela, setTela] = useState<Tela>('login');
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [usuario, setUsuario] = useState<Usuario | null>(recuperarUsuario);
  const [lembrarMe, setLembrarMe] = useState(false);
  const [novoPacienteNome, setNovoPacienteNome] = useState('');
  const [novoPacienteEmail, setNovoPacienteEmail] = useState('');
  const [novaSenhaPaciente, setNovaSenhaPaciente] = useState('');
  const [sucessoCadastroPaciente, setSucessoCadastroPaciente] = useState('');
  const [erroCadastroPaciente, setErroCadastroPaciente] = useState('');

  const [consultas, setConsultas] = useState<Consulta[]>([]);
  const [pacientes, setPacientes] = useState<Paciente[]>([]);
  const [carregandoPacientes, setCarregandoPacientes] = useState(false);
  const [erroPacientes, setErroPacientes] = useState('');
  const [carregandoConsultas, setCarregandoConsultas] = useState(false);
  const [erroConsultas, setErroConsultas] = useState('');

  const [medicos, setMedicos] = useState<Medico[]>([]);
  const [pacienteId, setPacienteId] = useState('');
  const [medicoId, setMedicoId] = useState('');
  const [data, setData] = useState('');
  const [hora, setHora] = useState('');
  const [observacoes, setObservacoes] = useState('');
  const [diagnostico, setDiagnostico] = useState('');
  const [observacoesAtendimento, setObservacoesAtendimento] = useState('');
  const [carregandoMedicos, setCarregandoMedicos] = useState(false);
  const [carregandoAgendamento, setCarregandoAgendamento] = useState(false);
  const [erroAgendamento, setErroAgendamento] = useState('');
  const [sucessoAgendamento, setSucessoAgendamento] = useState('');

async function carregarConsultas(token: string) {
  setCarregandoConsultas(true);
  setErroConsultas('');

  try {
    const resposta = await fetch(`${API_URL}/consultas`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
      throw new Error(dados.erro || 'Não foi possível carregar as consultas.');
    }

    setConsultas(dados);
  } catch (error) {
    setErroConsultas(
      error instanceof Error ? error.message : 'Erro ao carregar consultas.'
    );
  } finally {
    setCarregandoConsultas(false);
  }
}

async function carregarPacientes(token: string) {
  setCarregandoPacientes(true);
  setErroPacientes('');

  try {
    const resposta = await fetch(`${API_URL}/usuarios`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
      throw new Error(dados.erro || 'Não foi possível carregar os pacientes.');
    }

    setPacientes(
      dados.filter((usuario: Usuario) => usuario.perfil === 'paciente')
    );
  } catch (error) {
    setErroPacientes(
      error instanceof Error ? error.message : 'Erro ao carregar pacientes.'
    );
  } finally {
    setCarregandoPacientes(false);
  }
}
  async function carregarMedicos(token: string) {
    setCarregandoMedicos(true);
    setErroAgendamento('');

    try {
      const resposta = await fetch(`${API_URL}/usuarios/medicos`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(dados.erro || 'Não foi possível carregar os médicos.');
      }

      setMedicos(dados);
    } catch (error) {
      setErroAgendamento(
        error instanceof Error ? error.message : 'Erro ao carregar médicos.'
      );
    } finally {
      setCarregandoMedicos(false);
    }
  }

  useEffect(() => {
    if (!usuario) return;

const token = recuperarToken();

    if (!token) {
      sair();
      return;
    }

    carregarConsultas(token);

if (usuario.perfil === 'paciente' || usuario.perfil === 'secretaria') {
  carregarMedicos(token);
}

if (usuario.perfil === 'secretaria') {
  carregarPacientes(token);
}
  }, [usuario]);

  async function fazerLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErro('');
    setSucesso('');
    setCarregando(true);

    try {
      const resposta = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha })
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(dados.erro || 'Falha no login.');
      }

const armazenamento = lembrarMe ? localStorage : sessionStorage;

armazenamento.setItem('token', dados.token);
armazenamento.setItem('usuario', JSON.stringify(dados.usuario));

setUsuario(dados.usuario);
    } catch (error) {
      setErro(error instanceof Error ? error.message : 'Erro ao fazer login.');
    } finally {
      setCarregando(false);
    }
  }

  async function cadastrarUsuario(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErro('');
    setSucesso('');
    setCarregando(true);

    try {
      const resposta = await fetch(`${API_URL}/usuarios`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome,
          email,
          senha,
          perfil: 'paciente'
        })
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(dados.erro || 'Falha no cadastro.');
      }

      setSucesso('Cadastro realizado! Agora você já pode entrar.');
      setTela('login');
      setNome('');
      setSenha('');
    } catch (error) {
      setErro(error instanceof Error ? error.message : 'Erro ao cadastrar.');
    } finally {
      setCarregando(false);
    }
  }

  async function agendarConsulta(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErroAgendamento('');
    setSucessoAgendamento('');

    const token = recuperarToken();

    if (!token) {
      sair();
      return;
    }

if (!pacienteId || !medicoId || !data || !hora) {
  setErroAgendamento('Selecione paciente, médico, data e horário.');
  return;
}

    const dataHora = `${data} ${hora}:00`;

    setCarregandoAgendamento(true);

    try {
      const resposta = await fetch(`${API_URL}/consultas`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
body: JSON.stringify({
  paciente_id: Number(pacienteId),
  medico_id: Number(medicoId),
  data_hora: dataHora,
  observacoes
})
      });

      const dados = await resposta.json();

      if (resposta.status === 401) {
        sair();
        return;
      }

      if (!resposta.ok) {
        throw new Error(dados.erro || 'Não foi possível agendar a consulta.');
      }

      setSucessoAgendamento('Consulta agendada com sucesso!');
      setMedicoId('');
      setPacienteId('');
      setData('');
      setHora('');
      setObservacoes('');

      await carregarConsultas(token);
    } catch (error) {
      setErroAgendamento(
        error instanceof Error ? error.message : 'Erro ao agendar consulta.'
      );
    } finally {
      setCarregandoAgendamento(false);
    }
  }

async function registrarAtendimento(
  id: number,
  observacoesOriginais: string | null
) {
  const token = recuperarToken();

  if (!token) {
    sair();
    return;
  }

  if (!diagnostico.trim()) {
    setErroConsultas('Informe o diagnóstico.');
    return;
  }

  const registroClinico = [
    observacoesOriginais,
    `Diagnóstico: ${diagnostico.trim()}`,
    `Observações do atendimento: ${observacoesAtendimento.trim() || 'Não informadas'}`
  ].filter(Boolean).join('\n');

  try {
    const resposta = await fetch(`${API_URL}/consultas/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        status: 'realizada',
        observacoes: registroClinico
      })
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
      throw new Error(dados.erro || 'Não foi possível registrar o atendimento.');
    }

    setDiagnostico('');
    setObservacoesAtendimento('');
    setErroConsultas('');

    await carregarConsultas(token);
  } catch (error) {
    setErroConsultas(
      error instanceof Error
        ? error.message
        : 'Erro ao registrar atendimento.'
    );
  }
}

  async function atualizarStatusConsulta(
  id: number,
  status: 'realizada' | 'cancelada'
) {
  const token = recuperarToken();

  if (!token) {
    sair();
    return;
  }

  try {
    const resposta = await fetch(`${API_URL}/consultas/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ status })
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
      throw new Error(dados.erro || 'Não foi possível atualizar a consulta.');
    }

    await carregarConsultas(token);
  } catch (error) {
    setErroConsultas(
      error instanceof Error
        ? error.message
        : 'Erro ao atualizar consulta.'
    );
  }
}
async function cadastrarPaciente(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();

  const token = recuperarToken();

  if (!token) {
    sair();
    return;
  }

  setErroCadastroPaciente('');
  setSucessoCadastroPaciente('');

  try {
    const resposta = await fetch(`${API_URL}/usuarios/secretaria`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        nome: novoPacienteNome,
        email: novoPacienteEmail,
        senha: novaSenhaPaciente
      })
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
      throw new Error(dados.erro || 'Não foi possível cadastrar o paciente.');
    }

    setSucessoCadastroPaciente('Paciente cadastrado com sucesso!');
    setNovoPacienteNome('');
    setNovoPacienteEmail('');
    setNovaSenhaPaciente('');

    await carregarPacientes(token);
  } catch (error) {
    setErroCadastroPaciente(
      error instanceof Error ? error.message : 'Erro ao cadastrar paciente.'
    );
  }
}
  function sair() {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');

    sessionStorage.removeItem('token');
    sessionStorage.removeItem('usuario');

    setUsuario(null);
    setConsultas([]);
    setMedicos([]);
    setEmail('');
    setSenha('');
    setErro('');
    setSucesso('');
    setErroConsultas('');
    setErroAgendamento('');
    setSucessoAgendamento('');
    setTela('login');
  }

  function formatarData(dataHora: string) {
    const dataFormatada = new Date(dataHora);

    if (Number.isNaN(dataFormatada.getTime())) {
      return dataHora;
    }

    return dataFormatada.toLocaleString('pt-BR');
  }

  function exibirConsultas() {
    if (carregandoConsultas) {
      return <p>Carregando consultas...</p>;
    }

    if (erroConsultas) {
      return <p className="mensagem-erro">{erroConsultas}</p>;
    }

    if (consultas.length === 0) {
      return <p>Você ainda não possui consultas cadastradas.</p>;
    }

    return consultas.map((consulta) => (
      <article className="painel-card" key={consulta.id}>
        <h3>Consulta #{consulta.id}</h3>
        {usuario?.perfil !== 'paciente' && (
          <p><strong>Paciente:</strong> {consulta.paciente}</p>
        )}
        <p><strong>Médico:</strong> {consulta.medico}</p>
        <p><strong>Data e horário:</strong> {formatarData(consulta.data_hora)}</p>
        <p><strong>Status:</strong> {consulta.status}</p>
{(usuario?.perfil === 'medico' || usuario?.perfil === 'secretaria') &&
  consulta.status === 'agendada' && (
    <div className="acoes-consulta">
      <button
        type="button"
        onClick={() => atualizarStatusConsulta(consulta.id, 'realizada')}
      >
        Marcar como realizada
      </button>

      <button
        type="button"
        onClick={() => atualizarStatusConsulta(consulta.id, 'cancelada')}
      >
        Cancelar consulta
      </button>
    </div>
)}
{consulta.observacoes && (
  <p><strong>Observações:</strong> {consulta.observacoes}</p>
)}

{usuario?.perfil === 'medico' && (
          <div className="acoes-consulta">
            <h4>Registrar atendimento clínico</h4>

            <label>Diagnóstico</label>
            <textarea
              rows={2}
              value={diagnostico}
              onChange={(e) => setDiagnostico(e.target.value)}
              placeholder="Informe o diagnóstico"
            />

            <label>Observações do atendimento</label>
            <textarea
              rows={3}
              value={observacoesAtendimento}
              onChange={(e) => setObservacoesAtendimento(e.target.value)}
              placeholder="Descreva o atendimento realizado"
            />

            <button
              type="button"
              onClick={() => registrarAtendimento(
                consulta.id,
                consulta.observacoes
              )}
            >
              Registrar atendimento
            </button>
          </div>

        )}
      </article>
    ));
  }

  if (usuario) {
    return (
      <main className="dashboard">
        <header className="dashboard-header">
          <div>
            <h1>Atendimento Médico</h1>
            <p>Sistema de gerenciamento de consultas</p>
          </div>
          <button onClick={sair}>Sair</button>
        </header>

        <section className="welcome">
          <h2>Bem-vindo, {usuario.nome}!</h2>
          <p>Perfil: {usuario.perfil}</p>
        </section>

        {usuario.perfil === 'paciente' && (
          <section className="painel">
            <h2>Painel do Paciente</h2>

            <div className="painel-card">
              <h3>Minhas consultas</h3>
              <p>Consulte seus agendamentos e histórico médico.</p>
            </div>

            {exibirConsultas()}

            <div className="painel-card">
              <h3>Agendar nova consulta</h3>

              {erroAgendamento && (
                <div className="mensagem-erro">{erroAgendamento}</div>
              )}

              {sucessoAgendamento && (
                <div className="mensagem-sucesso">{sucessoAgendamento}</div>
              )}

              <form onSubmit={agendarConsulta}>
                <label htmlFor="medico">Selecione o médico</label>
                <select
                  id="medico"
                  value={medicoId}
                  onChange={(e) => setMedicoId(e.target.value)}
                  required
                >
                  <option value="">Escolha um médico</option>
                  {medicos.map((medico) => (
                    <option key={medico.id} value={medico.id}>
                      {medico.nome}
                      {medico.especialidade ? ` - ${medico.especialidade}` : ''}
                    </option>
                  ))}
                </select>

                {carregandoMedicos && <p>Carregando médicos...</p>}

                {!carregandoMedicos && medicos.length === 0 && (
                  <p>Nenhum médico cadastrado no momento.</p>
                )}

                <label htmlFor="data">Data da consulta</label>
                <input
                  id="data"
                  type="date"
                  value={data}
                  min={new Date().toLocaleDateString('en-CA')}
                  onChange={(e) => setData(e.target.value)}
                  required
                />

                <label htmlFor="hora">Horário</label>
                <input
                  id="hora"
                  type="time"
                  value={hora}
                  onChange={(e) => setHora(e.target.value)}
                  required
                />

                <label htmlFor="observacoes">Observações</label>
                <textarea
                  id="observacoes"
                  rows={3}
                  value={observacoes}
                  onChange={(e) => setObservacoes(e.target.value)}
                  placeholder="Informações adicionais (opcional)"
                />

                <button
                  type="submit"
                  disabled={carregandoAgendamento || carregandoMedicos || medicos.length === 0}
                >
                  {carregandoAgendamento ? 'Agendando...' : 'Confirmar agendamento'}
                </button>
              </form>
            </div>
          </section>
        )}

        {usuario.perfil === 'medico' && (
          <section className="painel">
            <h2>Painel do Médico</h2>
            <div className="painel-card">
              <h3>Minha agenda</h3>
              {exibirConsultas()}
            </div>
            <div className="painel-card">
              <h3>Atendimentos</h3>
              <p>Gerencie os atendimentos dos pacientes.</p>
            </div>
          </section>
        )}

        {usuario.perfil === 'secretaria' && (
          <section className="painel">
            <h2>Painel da Secretária</h2>
            <div className="painel-card">
  <h3>Cadastrar novo paciente</h3>

  {sucessoCadastroPaciente && (
    <p className="mensagem-sucesso">{sucessoCadastroPaciente}</p>
  )}

  {erroCadastroPaciente && (
    <p className="mensagem-erro">{erroCadastroPaciente}</p>
  )}

  <form onSubmit={cadastrarPaciente}>
    <input
      type="text"
      placeholder="Nome completo"
      value={novoPacienteNome}
      onChange={(e) => setNovoPacienteNome(e.target.value)}
      required
    />

    <input
      type="email"
      placeholder="E-mail"
      value={novoPacienteEmail}
      onChange={(e) => setNovoPacienteEmail(e.target.value)}
      required
    />

    <input
      type="password"
      placeholder="Senha inicial"
      value={novaSenhaPaciente}
      onChange={(e) => setNovaSenhaPaciente(e.target.value)}
      minLength={6}
      required
    />

    <button type="submit">Cadastrar paciente</button>
  </form>
</div>
]<div className="painel-card">
  <h3>Agendar nova consulta</h3>

  {sucessoAgendamento && (
    <p className="mensagem-sucesso">{sucessoAgendamento}</p>
  )}

  {erroAgendamento && (
    <p className="mensagem-erro">{erroAgendamento}</p>
  )}

  <form onSubmit={agendarConsulta}>
    <select
      value={pacienteId}
      onChange={(e) => setPacienteId(e.target.value)}
      required
    >
      <option value="">Selecione o paciente</option>
      {pacientes.map((paciente) => (
        <option key={paciente.id} value={paciente.id}>
          {paciente.nome}
        </option>
      ))}
    </select>

    <select
      value={medicoId}
      onChange={(e) => setMedicoId(e.target.value)}
      required
    >
      <option value="">Selecione o médico</option>
      {medicos.map((medico) => (
        <option key={medico.id} value={medico.id}>
          {medico.nome}
        </option>
      ))}
    </select>

    <input
      type="date"
      value={data}
      onChange={(e) => setData(e.target.value)}
      required
    />

    <input
      type="time"
      value={hora}
      onChange={(e) => setHora(e.target.value)}
      required
    />

    <textarea
      placeholder="Observações (opcional)"
      value={observacoes}
      onChange={(e) => setObservacoes(e.target.value)}
    />

    <button type="submit" disabled={carregandoAgendamento}>
      {carregandoAgendamento ? 'Agendando...' : 'Agendar consulta'}
    </button>
  </form>
</div>
            <div className="painel-card">
              <h3>Gerenciar consultas</h3>
              {exibirConsultas()}
            </div>
<div className="painel-card">
  <h3>Gerenciar pacientes</h3>

  {carregandoPacientes && <p>Carregando pacientes...</p>}

  {erroPacientes && (
    <p className="mensagem-erro">{erroPacientes}</p>
  )}

  {!carregandoPacientes && !erroPacientes && pacientes.length === 0 && (
    <p>Nenhum paciente cadastrado.</p>
  )}

  {pacientes.map((paciente) => (
    <article className="painel-card" key={paciente.id}>
      <h3>{paciente.nome}</h3>
      <p><strong>E-mail:</strong> {paciente.email}</p>
      <p><strong>Cadastro:</strong> #{paciente.id}</p>
    </article>
  ))}
</div>
          </section>
        )}
      </main>
    );
  }

  return (
    <main className="login-container">
      <section className="login-card">
        <h1>Atendimento Médico</h1>
        <p>Sistema de gerenciamento de consultas</p>

        {erro && <div className="mensagem-erro">{erro}</div>}
        {sucesso && <div className="mensagem-sucesso">{sucesso}</div>}

        {tela === 'login' ? (
          <><div className="login-avatar">
  👤
</div>
            <h2>Entrar</h2>
            <form onSubmit={fazerLogin}>
              <input
                type="email"
                placeholder="Seu e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <input
                type="password"
                placeholder="Sua senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
              />
              <label>
             <input
                type="checkbox"
                checked={lembrarMe}
                onChange={(e) => setLembrarMe(e.target.checked)}
  />
              Lembrar-me
              </label>
              <p className="forgot-password">
                Forgot Password?
</p>
              <button type="submit" disabled={carregando}>

                {carregando ? 'Entrando...' : 'Entrar'}
              </button>
            </form>

            <p>
              Ainda não tem cadastro?{' '}
              <button type="button" onClick={() => {
                setErro('');
                setSucesso('');
                setTela('cadastro');
              }}>
                Cadastre-se
              </button>
            </p>
          </>
        ) : (
          <>
            <h2>Cadastro de Paciente</h2>
            <form onSubmit={cadastrarUsuario}>
              <input
                type="text"
                placeholder="Nome completo"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
              />

              <input
                type="email"
                placeholder="Seu e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <input
                type="password"
                placeholder="Crie uma senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                minLength={6}
                required
              />

              <button type="submit" disabled={carregando}>
                {carregando ? 'Cadastrando...' : 'Cadastrar'}
              </button>
            </form>

            <p>
              Já possui cadastro?{' '}
              <button type="button" onClick={() => {
                setErro('');
                setSucesso('');
                setTela('login');
              }}>
                Voltar ao login
              </button>
            </p>
          </>
        )}
      </section>
    </main>
  );
}

export default App;
