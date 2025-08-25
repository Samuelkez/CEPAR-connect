import json
import pandas as pd
import matplotlib.pyplot as plt

# Função para carregar os dados
def carregar_dados(arquivo):
    with open(arquivo, 'r', encoding='utf-8') as f:
        return json.load(f)

# Função para processar os dados
def processar_dados(dados):
    turmas = {}
    for turma, alunos in dados.items():
        turmas[turma] = len(alunos)
    return turmas

# Função para criar gráfico
def criar_grafico(turmas):
    plt.figure(figsize=(10, 6))
    plt.bar(turmas.keys(), turmas.values())
    plt.title('Número de Alunos por Turma')
    plt.xlabel('Turma')
    plt.ylabel('Quantidade de Alunos')
    plt.xticks(rotation=45)
    plt.tight_layout()
    plt.savefig('grafico_turmas.png')
    plt.close()

def main():
    # Carregar dados
    dados = carregar_dados('DADOS RA - ALUNOS CEPAR.json')
    
    # Processar dados
    turmas = processar_dados(dados)
    
    # Criar gráfico
    criar_grafico(turmas)
    
    # Imprimir estatísticas
    print("\nEstatísticas por Turma:")
    for turma, quantidade in turmas.items():
        print(f"{turma}: {quantidade} alunos")
    
    print(f"\nTotal de turmas: {len(turmas)}")
    print(f"Total de alunos: {sum(turmas.values())}")

if __name__ == "__main__":
    main() 