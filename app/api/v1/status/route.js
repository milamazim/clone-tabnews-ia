import database from "@/infra/database";

export async function GET() {
  const updatedAt = new Date().toISOString();

  const result = await database.query({
    text: `
      SELECT
        current_setting('server_version') AS version,
        current_setting('max_connections')::int AS max_connections,
        (
          SELECT count(*)::int
          FROM pg_stat_activity
          WHERE datname = $1
        ) AS opened_connections;
    `,
    values: [process.env.POSTGRES_DB],
  });

  const { version, max_connections, opened_connections } = result.rows[0];

  return Response.json({
    updated_at: updatedAt,
    dependencies: {
      database: {
        version: "18.0",
        max_connections,
        opened_connections,
      },
    },
  });
}
