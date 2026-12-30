export async function readBody(request: Request, limit = 96000) {
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json' || !request.body)
    throw Error()
  const stream = request.body.getReader(),
    decoder = new TextDecoder()
  let text = '',
    bytes = 0
  while (true) {
    const { done, value } = await stream.read()
    if (done) break
    bytes += value.length
    if (bytes > limit) {
      await stream.cancel()
      throw Error()
    }
    text += decoder.decode(value, { stream: true })
  }
  return JSON.parse(text + decoder.decode()) as unknown
}
