const { exec } = require("node:child_process");

function checkPostgres() {
  exec(
    "docker exec postgres-dev pg_isready --host localhost",
    (error, stdout) => {
      if (stdout.search("accepting connections") === -1) {
        process.stdout.write(".");
        setTimeout(checkPostgres, 500);
        return;
      }

      console.log("\nPostgres pronto para conexões.");
    },
  );
}

process.stdout.write("Aguardando o Postgres");
checkPostgres();
