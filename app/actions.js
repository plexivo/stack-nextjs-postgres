'use server';

import { revalidatePath } from 'next/cache';
import { add, ready, toggle } from '../lib/db';

export async function addTask(form) {
  const title = String(form.get('title') ?? '').trim().slice(0, 200);
  if (title) {
    await ready();
    await add(title);
  }
  revalidatePath('/');
}

export async function toggleTask(form) {
  const id = Number(form.get('id'));
  if (Number.isInteger(id)) {
    await ready();
    await toggle(id);
  }
  revalidatePath('/');
}
