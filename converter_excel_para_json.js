const XLSX = require('xlsx');
const fs = require('fs');

// Nome do arquivo Excel
const excelFile = 'DADOS RA - ALUNOS CEPAR (1).xlsx';
// Nome do arquivo de saída JSON
const jsonFile = 'alunos_completos.json';

// Lê o arquivo Excel
const workbook = XLSX.readFile(excelFile);

let alunos = [];

workbook.SheetNames.forEach(sheetName => {
  const worksheet = workbook.Sheets[sheetName];
  const data = XLSX.utils.sheet_to_json(worksheet, { header: 1 }); // Lê como matriz
  // Remove linhas vazias e ignora cabeçalho
  const linhasValidas = data.filter(linha => linha[0] && linha[1] && linha[0] !== 'nome' && linha[1] !== 'ra');
  // Adiciona turma baseada no nome da aba
  alunos = alunos.concat(linhasValidas.map(linha => ({
    nome: linha[0],
    ra: String(linha[1]),
    turma: sheetName
  })));
});

const output = { alunos };

fs.writeFileSync(jsonFile, JSON.stringify(output, null, 2), 'utf8');
console.log(`Arquivo ${jsonFile} gerado com sucesso!`); 