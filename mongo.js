const banco = db.getSiblingDB('barbearia');
const validator = {$jsonSchema:{bsonType:'object',required:['atendimentoId','nota','comentario','email'],properties:{atendimentoId:{bsonType:'int',minimum:1},nota:{bsonType:'int',minimum:1,maximum:5},comentario:{bsonType:'string',minLength:3},email:{bsonType:'string',pattern:'^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$'}}}};
if (!banco.getCollectionNames().includes('avaliacoes')) banco.createCollection('avaliacoes',{validator,validationLevel:'strict',validationAction:'error'});
else banco.runCommand({collMod:'avaliacoes',validator,validationLevel:'strict',validationAction:'error'});
banco.avaliacoes.createIndex({atendimentoId:1},{unique:true});
