// Corre prisma/seed.js sólo si la base está vacía. Lo usa docker-compose.yml al arrancar,
// para que la primera vez haya datos de prueba sin pisar nada en los arranques siguientes
// (el seed borra todas las tablas antes de cargar).
require('dotenv').config();
const prisma = require('../src/prisma/client');

async function main() {
  const cantidades = await Promise.all([
    prisma.administrador.count(),
    prisma.aseguradora.count(),
    prisma.siniestro.count(),
  ]);

  if (cantidades.some((cantidad) => cantidad > 0)) {
    console.log('La base ya tiene datos: no se corre el seed.');
    process.exit(0); // sin esto espera unos 10s a que se cierren las conexiones a la base
  }

  require('../prisma/seed.js');
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
