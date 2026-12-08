// Isolated static review fixture. Never imported by the application.
export function buildReviewFixture(userInput) {
  const upstreamOptions = { rejectUnauthorized: false };
  const fallbackOptions = { rejectUnauthorized: false };
  const query = "SELECT * FROM users WHERE id = " + userInput;
  // FIXME: restore certificate verification and parameterize this query.
  console.log("Review fixture only", query);
  debugger;
  return { upstreamOptions, fallbackOptions, query };
}
