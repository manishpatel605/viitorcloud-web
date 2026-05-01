export default async function fetcher({
  request,
  method = 'GET',
  data = null,
  cache = 'force-cache',
  headers = {},
}) {
  const response = await fetch(request, {
    method,
    body: data,
    cache,
    headers,
  });
  const result = await response.json();

  if (!response.ok) {
    throw result;
  }

  return result;
}
