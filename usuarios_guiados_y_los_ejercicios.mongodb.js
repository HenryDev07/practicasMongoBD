// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.

use("admin");
db.auth("admin", "Admin123");
use("gestionAcademica");

db.createUser({
    user: "docente",
    pwd: "Docente123*",
    roles: [
        {
            role: "readWrite",
            db: "gestionAcademica"
        }
    ]
});
//segundo usser
use("admin");
db.auth("admin", "Admin123");
use("gestionAcademica");

db.createUser({
    user: "consulta",
    pwd: "Consulta123*",
    roles: [
        {
            role: "read",
            db: "gestionAcademica"
        }
    ]
});

use("admin");
db.auth("admin", "Admin123");
use("gestionAcademica");

//crar usuario coordinador
db.createUser({
    user: "coordinador",
    pwd: "Coordinador123*",
    roles: [
        { role: "dbAdmin",
          db: "gestion_academica" }
    ]
});
//crear ususario auditor
db.createUser({
    user: "auditor",
    pwd: "Auditor123*",
    roles: [
        { role: "read", 
          db: "gestion_academica" }
    ]
});
// intenter insertar informacion al usuario auditor
use("gestion_academica");
db.auth("auditor", "Auditor123*");

db.alumnos.insertOne({ 
    nombre: "Poncius", 
    carnet: "1234" 
});

// ver todos los usuarios creados en mongodb
use("admin");
db.auth("admin", "Admin123");
db.system.users.find();

// crear roles personalizados y asignarlos a nuevos usuarios

use("admin");
db.auth("admin", "Admin123"); 

use("gestion_academica");

db.createRole({
    role: "soloMatriculas",
    privileges: [
        {
            resource: { db: "gestion_academica", collection: "matriculas" },
            actions: ["find", "insert"]
        }
    ],
    roles: []
});

db.createUser({
    user: "secretaria",
    pwd: "Secretaria123*",
    roles: [
        { role: "soloMatriculas", db: "gestion_academica" }
    ]
});

// actualizar las credenciales y privilegios de un usuario
use("admin");
db.auth("admin", "Admin123"); 
use("gestion_academica");

db.updateUser("auditor", {
    pwd: "1234*"
});

use("admin");
db.auth("admin", "Admin123"); 
use("gestion_academica");

db.grantRolesToUser("auditor", [
    { role: "readWrite",
      db: "gestion_academica" }
]);