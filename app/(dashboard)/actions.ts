'use server';

import { deleteProductById, insertProduct, updateProductById } from '@/lib/db';
import { revalidatePath } from 'next/cache';

export async function deleteProduct(formData: FormData) {
  // let id = Number(formData.get('id'));
  // await deleteProductById(id);
  // revalidatePath('/');
}

export async function createProduct(formData: FormData) {
  const name = formData.get('name') as string;
  const price = formData.get('price') as string;
  const stock = formData.get('stock') as string;
  const status = formData.get('status') as 'active' | 'inactive' | 'archived';
  const imageUrl = formData.get('imageUrl') as string;

  if (!name || !price || !stock || !status || !imageUrl) {
    throw new Error('All fields are required');
  }

  await insertProduct({
    name,
    price: parseFloat(price),
    stock: parseInt(stock, 10),
    status,
    imageUrl,
    availableAt: new Date()
  });

  revalidatePath('/');
}

export async function updateProduct(formData: FormData) {
  const id = formData.get('id') as string;
  const name = formData.get('name') as string;
  const price = formData.get('price') as string;
  const stock = formData.get('stock') as string;
  const status = formData.get('status') as 'active' | 'inactive' | 'archived';
  const imageUrl = formData.get('imageUrl') as string;

  if (!id || !name || !price || !stock || !status || !imageUrl) {
    throw new Error('All fields are required');
  }

  await updateProductById(Number(id), {
    name,
    price: parseFloat(price),
    stock: parseInt(stock, 10),
    status,
    imageUrl
  });

  revalidatePath('/');
}
