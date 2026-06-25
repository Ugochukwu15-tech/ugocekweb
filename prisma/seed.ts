import bcrypt from 'bcrypt'
import prisma from '../lib/prisma'

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@ugocek.test'
  const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMe123!'

  const hash = await bcrypt.hash(adminPassword, 10)

  const exists = await prisma.user.findUnique({ where: { email: adminEmail } })
  if (!exists) {
    await prisma.user.create({
      data: {
        email: adminEmail,
        name: 'Admin',
        password: hash,
        role: 'ADMIN'
      }
    })
    console.log('Created admin user:', adminEmail)
  } else {
    console.log('Admin user already exists')
  }
  
  // Seed sample products
  const sampleProducts = [
    {
      title: 'Ugocek UltraPhone X',
      slug: 'ugocek-ultraphone-x',
      description: 'Flagship smartphone with top-tier specs.',
      priceCents: 89900,
      currency: 'USD',
      brand: 'Ugocek',
      images: ['https://via.placeholder.com/600x400?text=UltraPhone+X'],
      specs: { ram: '8GB', storage: '256GB' },
      inventory: 25
    },
    {
      title: 'ProBook Z 14"',
      slug: 'probook-z-14',
      description: 'Lightweight laptop for professionals.',
      priceCents: 129900,
      currency: 'USD',
      brand: 'Ugocek',
      images: ['https://via.placeholder.com/600x400?text=ProBook+Z'],
      specs: { cpu: 'Intel i7', ram: '16GB', storage: '512GB' },
      inventory: 12
    },
    {
      title: 'NoiseBuds Pro',
      slug: 'noisebuds-pro',
      description: 'Premium wireless earbuds with ANC.',
      priceCents: 19900,
      currency: 'USD',
      brand: 'Various',
      images: ['https://via.placeholder.com/600x400?text=NoiseBuds+Pro'],
      specs: { battery: '24h' },
      inventory: 100
    }
  ]

  for (const p of sampleProducts) {
    const existsP = await prisma.product.findUnique({ where: { slug: p.slug } })
    if (!existsP) {
      await prisma.product.create({ data: p as any })
      console.log('Created product', p.slug)
    }
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
