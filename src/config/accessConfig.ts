export const accessConfig = {
  professor: {
    email: 'professor@teste',
    senha: 'professor123',
    tipo: 'professor'
  },
  coordenador: {
    email: 'coordenador@teste',
    senha: 'coordenador123',
    tipo: 'coordenador'
  },
  responsavel: {
    email: 'responsavel@teste',
    senha: 'responsavel123',
    tipo: 'responsavel'
  }
};

export const validateAccess = (email: string, senha: string, tipo: string): boolean => {
  const userConfig = accessConfig[tipo as keyof typeof accessConfig];
  return userConfig && userConfig.email === email && userConfig.senha === senha;
}; 