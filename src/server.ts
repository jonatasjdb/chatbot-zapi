import axios from 'axios'
import fastify, { type FastifyReply, type FastifyRequest } from 'fastify'
import { env } from './env'

const app = fastify()
const api = axios.create({
  baseURL: env.BASE_URL,
  headers: {
    'Client-Token': env.CLIENT_TOKEN,
  },
})

interface WebhookBody {
  phone: string
  fromApi: boolean
}

app.post(
  '/webhook/zapi',
  async (req: FastifyRequest<{ Body: WebhookBody }>, res: FastifyReply) => {
    const { phone, fromApi } = req.body

    if (fromApi) {
      return res.send('Mensagem ignorada')
    }

    try {
      await api.post('/send-text', {
        phone,
        message: 'Já recebi sua mensagem, em breve te responderei (Teste IA)',
      })
    } catch (error) {
      console.log(error)
    }
    res.status(200).send()
  }
)

app
  .listen({
    port: 3333,
  })
  .then(() => console.log('Server on port 3333'))
