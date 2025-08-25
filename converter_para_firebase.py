import json

# Carregar o JSON original
with open('DADOS RA - ALUNOS CEPAR.json', 'r', encoding='utf-8') as f:
    dados = json.load(f)

alunos = []

for turma, lista in dados.items():
    for item in lista:
        # Encontrar o nome do aluno e do responsável
        nome = None
        responsavel = None
        ra = None
        for k, v in item.items():
            if k.isdigit():
                ra = k
                # O valor do RA pode ser irrelevante, pois o nome do aluno já foi pego
            elif v.isdigit():
                ra = v
                nome = k
            else:
                nome = k
                responsavel = v
        if nome and ra and responsavel:
            alunos.append({
                'nome': nome,
                'ra': ra,
                'responsavel': responsavel,
                'turma': turma
            })

# Salvar no novo formato
with open('alunos_firebase.json', 'w', encoding='utf-8') as f:
    json.dump(alunos, f, ensure_ascii=False, indent=2)

print(f"Arquivo 'alunos_firebase.json' gerado com {len(alunos)} alunos.") 