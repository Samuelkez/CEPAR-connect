import { useState, useEffect } from 'react';
import { alunosService, Aluno } from '../firebase/services';

export function useAlunos() {
  const [alunos, setAlunos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  // Carregar todos os alunos
  const carregarAlunos = async () => {
    try {
      setLoading(true);
      const dados = await alunosService.listar();
      setAlunos(dados);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Erro ao carregar alunos'));
    } finally {
      setLoading(false);
    }
  };

  // Carregar alunos por responsável
  const carregarAlunosPorResponsavel = async (responsavelId: string) => {
    try {
      setLoading(true);
      const dados = await alunosService.buscarPorResponsavel(responsavelId);
      setAlunos(dados);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Erro ao carregar alunos do responsável'));
    } finally {
      setLoading(false);
    }
  };

  // Adicionar novo aluno
  const adicionarAluno = async (aluno: Omit<Aluno, 'id'>) => {
    try {
      setLoading(true);
      const novoAluno = await alunosService.adicionar(aluno);
      setAlunos(prev => [...prev, novoAluno]);
      setError(null);
      return novoAluno;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Erro ao adicionar aluno'));
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Atualizar aluno
  const atualizarAluno = async (id: string, dados: Partial<Aluno>) => {
    try {
      setLoading(true);
      const alunoAtualizado = await alunosService.atualizar(id, dados);
      setAlunos(prev => prev.map(aluno => 
        aluno.id === id ? { ...aluno, ...alunoAtualizado } : aluno
      ));
      setError(null);
      return alunoAtualizado;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Erro ao atualizar aluno'));
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Excluir aluno
  const excluirAluno = async (id: string) => {
    try {
      setLoading(true);
      await alunosService.excluir(id);
      setAlunos(prev => prev.filter(aluno => aluno.id !== id));
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Erro ao excluir aluno'));
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    alunos,
    loading,
    error,
    carregarAlunos,
    carregarAlunosPorResponsavel,
    adicionarAluno,
    atualizarAluno,
    excluirAluno
  };
} 