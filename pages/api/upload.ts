import { NextApiRequest, NextApiResponse } from 'next'
import { v2 as cloudinary } from 'cloudinary'
import prisma from '../../lib/prisma'
import { getSession } from 'next-auth/react'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
})

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()

  const session = await getSession({ req })
  try {
    const { file, filename } = req.body
    if (!file) return res.status(400).json({ error: 'No file' })

    // file should be a base64 data URL or raw base64 string
    const upload = await cloudinary.uploader.upload(file, { folder: 'ugocek/uploads' })

    const fileRecord = await prisma.file.create({ data: {
      url: upload.secure_url,
      filename: filename || upload.original_filename || '',
      mimeType: upload.format || 'application/octet-stream',
      size: Number(upload.bytes) || 0,
      uploadedById: session?.user?.id || undefined
    }})

    res.json({ file: fileRecord })
  } catch (err: any) {
    console.error(err)
    res.status(500).json({ error: err.message || 'Upload failed' })
  }
}
