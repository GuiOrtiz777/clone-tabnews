test("Get to /api/v1/status should return 200", async () => {
  const response = await fetch("http://localhost:3000/api/v1/status");
  expect(response.status).toBe(200);

  const responseBody = await response.json();
  expect(responseBody.update_at).toBeDefined();

  const parseUpdatedAt = new Date(responseBody.update_at).toISOString();
  expect(responseBody.update_at).toBe(parseUpdatedAt);

  expect(responseBody.dependencies.database.version).toContain("18.7");

  expect(responseBody.dependencies.database.max_connections).toBe(901);

  expect(responseBody.dependencies.database.opened_connections).toBe(1);
});

// test.only("Teste de SQL Injection", async () => {
//   await fetch("http://localhost:3000/api/v1/status");
// });
