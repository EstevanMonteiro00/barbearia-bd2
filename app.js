import 'dotenv/config';
import mysql from 'mysql2/promise';
import {MongoClient, Int32, ObjectId} from 'mongodb';
import {createInterface} from 'node:readline/promises';
const rl = createInterface({input:process.stdin,output:process.stdout});
const pergunta = async t => (await rl.question(t+' ')).trim();
const inteiro = async t => {const v=Number(await pergunta(t)); if(!Number.isInteger(v)||v<1||v>2147483647) throw Error('Informe um inteiro positivo válido'); return v;};
const mongo = new MongoClient(process.env.MONGO_URL || 'mongodb://localhost:27017');
let sql;
const tabelas={clientes:['nome'],servicos:['nome','preco'],atendimentos:['cliente_id','servico_id','data']};
try {
 sql = await mysql.createConnection({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
    allowPublicKeyRetrieval: true
});
 await mongo.connect(); await mongo.db('barbearia').command({ping:1});
 const aval=mongo.db('barbearia').collection('avaliacoes');
 if(!(await mongo.db('barbearia').listCollections({name:'avaliacoes'}).hasNext())) throw Error('Execute mongo.js antes de iniciar');
 console.log('MySQL e MongoDB conectados!');
 const existe=async id=>{const [r]=await sql.execute('SELECT id FROM atendimentos WHERE id=?',[id]); if(!r.length) throw Error('Atendimento inexistente');};
 const dados=async campos=>{const valores=[];for(const c of campos) valores.push(c.endsWith('_id')?await inteiro(c):await pergunta(c));return valores;};
 const join='SELECT a.id,c.nome AS cliente,s.nome AS servico,s.preco,a.data FROM atendimentos a JOIN clientes c ON a.cliente_id=c.id JOIN servicos s ON a.servico_id=s.id';
 while(true){
 console.log('\n1 Clientes | 2 Serviços | 3 Atendimentos | 4 Avaliações | 5 JOIN | 6 Relatório integrado | 7 Teste inválido | 0 Sair');
 const op=await pergunta('Opção:'); if(op==='0')break;
 try{
 if(['1','2','3'].includes(op)){
 const tabela=Object.keys(tabelas)[Number(op)-1], campos=tabelas[tabela];
 const ac=await pergunta('1 Incluir | 2 Consultar | 3 Alterar | 4 Excluir:');
 if(ac==='1'){const [r]=await sql.execute(`INSERT INTO ${tabela} (${campos.join(',')}) VALUES (${campos.map(()=>'?').join(',')})`,await dados(campos));console.log('ID criado:',r.insertId);}
 else if(ac==='2'){console.table((await sql.execute(`SELECT * FROM ${tabela}`))[0]);}
 else if(ac==='3'){const id=await inteiro('ID:');const [r]=await sql.execute(`UPDATE ${tabela} SET ${campos.map(c=>c+'=?').join(',')} WHERE id=?`,[...await dados(campos),id]);console.log('Registros afetados:',r.affectedRows);}
 else if(ac==='4'){const id=await inteiro('ID:');if(tabela==='atendimentos' && await aval.findOne({atendimentoId:id}))throw Error('Exclua a avaliação primeiro');const [r]=await sql.execute(`DELETE FROM ${tabela} WHERE id=?`,[id]);console.log('Registros excluídos:',r.affectedRows);}
 }else if(op==='4'){
 const ac=await pergunta('1 Incluir | 2 Consultar | 3 Alterar | 4 Excluir:');
 if(ac==='1'||ac==='3'){
 const id=await inteiro('ID do atendimento:');await existe(id);
 const doc={atendimentoId:new Int32(id),nota:new Int32(await inteiro('Nota (1 a 5):')),comentario:await pergunta('Comentário:'),email:await pergunta('E-mail:')};
 if(ac==='1')console.log('Criado:',(await aval.insertOne(doc)).insertedId);else console.log('Alterados:',(await aval.updateOne({atendimentoId:id},{$set:doc})).matchedCount);
 }else if(ac==='2')console.table(await aval.find().toArray());else if(ac==='4')console.log('Excluídos:',(await aval.deleteOne({atendimentoId:await inteiro('ID do atendimento:')})).deletedCount);
 }else if(op==='5')console.table((await sql.execute(join))[0]);
 else if(op==='6'){
 const [linhas]=await sql.execute(join);const grupos=new Map();
 for(const linha of linhas){const a=await aval.findOne({atendimentoId:linha.id});console.log({...linha,nota:a?.nota??'Sem avaliação',comentario:a?.comentario??''});const g=grupos.get(linha.servico)||{soma:0,total:0};if(a){g.soma+=Number(a.nota);g.total++;}grupos.set(linha.servico,g);}
 console.table([...grupos].map(([servico,g])=>({servico,media:g.total?(g.soma/g.total).toFixed(2):'Sem avaliação'})));
 }else if(op==='7'){try{const r=await aval.insertOne({atendimentoId:new Int32(2147483647),nota:new Int32(9),comentario:'Teste',email:'invalido'});await aval.deleteOne({_id:r.insertedId});console.log('ERRO: validação não bloqueou o documento');}catch(e){if(e.code===121)console.log('Documento inválido rejeitado pelo $jsonSchema (código 121).');else throw e;}}
 else console.log('Opção inválida');
 }catch(e){console.log('Erro:',e.message);}
 }
}catch(e){console.error('Falha:',e.message);}finally{rl.close();if(sql)await sql.end();await mongo.close();}
